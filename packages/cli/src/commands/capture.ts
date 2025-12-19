import chalk from "chalk";
import ora from "ora";
import { createCommand } from "commander";
import inquirer from "inquirer";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync, writeFileSync, unlinkSync, existsSync } from "node:fs";
import { randomUUID } from "node:crypto";
import {
  BEHAVIOR_CATEGORIES,
  SEVERITY_LEVELS,
  AGENT_PLATFORMS,
  PROVIDERS,
} from "@mir/shared";
import type { IncidentSubmission } from "@mir/shared";
import { MirApiClient } from "../api/client.js";
import { sanitizeFields, formatRedactionSummary } from "../sanitize/index.js";
import { enqueue } from "../queue/index.js";
import { readConfig } from "../config/index.js";
import { readHookState, analyzePatterns } from "../hooks/claude-code.js";

// ─── Editor Helper ────────────────────────────────────────────────────────────

function openEditor(initialContent: string, suffix = ".txt"): string {
  const tmpFile = join(tmpdir(), `mir-${randomUUID()}${suffix}`);
  writeFileSync(tmpFile, initialContent, "utf-8");

  const editor = process.env.VISUAL ?? process.env.EDITOR ?? "nano";
  const result = spawnSync(editor, [tmpFile], { stdio: "inherit" });

  if (result.error) {
    console.log(chalk.yellow(`Could not open editor (${editor}). Enter text inline.`));
    unlinkSync(tmpFile);
    return "";
  }

  const content = existsSync(tmpFile) ? readFileSync(tmpFile, "utf-8").trim() : "";
  try {
    unlinkSync(tmpFile);
  } catch {
    // ignore
  }
  return content;
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function captureCommand() {
  return createCommand("capture")
    .description("Submit an incident to the MIR registry")
    .option("-q, --quick", "Quick mode: title + description only, auto-classify on server")
    .option("--model <model>", "Pre-fill model identifier")
    .option("--non-interactive", "Read submission from stdin as JSON")
    .action(async (options: { quick?: boolean; model?: string; nonInteractive?: boolean }) => {
      const config = readConfig();

      // ── Non-interactive (pipe) mode ──────────────────────────────────────
      if (options.nonInteractive) {
        let raw = "";
        process.stdin.setEncoding("utf-8");
        for await (const chunk of process.stdin) raw += chunk;

        let data: IncidentSubmission;
        try {
          data = JSON.parse(raw) as IncidentSubmission;
        } catch {
          console.error(chalk.red("Invalid JSON on stdin"));
          process.exit(1);
        }

        await submitIncident(data, config);
        return;
      }

      console.log();
      console.log(chalk.bold.cyan("  Report an Incident"));
      console.log(chalk.dim("  All text fields are sanitized before submission.\n"));

      // Pre-fill hints from Claude Code hook state
      const hookState = readHookState();
      let hookSuggestion: ReturnType<typeof analyzePatterns> | null = null;
      if (hookState) {
        hookSuggestion = analyzePatterns({
          toolName: "unknown",
          errorOccurred: false,
          isCorrection: false,
          callCount: hookState.tool_calls,
          sessionDuration: hookState.session_duration_ms,
        });
      }

      // ── Title ────────────────────────────────────────────────────────────
      const { title } = await inquirer.prompt<{ title: string }>([
        {
          type: "input",
          name: "title",
          message: "Incident title:",
          validate: (val: string) =>
            val.trim().length >= 5 ? true : "Title must be at least 5 characters",
        },
      ]);

      // ── Quick mode: skip detailed fields ─────────────────────────────────
      if (options.quick) {
        const { description } = await inquirer.prompt<{ description: string }>([
          {
            type: "input",
            name: "description",
            message: "Brief description:",
            validate: (val: string) =>
              val.trim().length >= 10 ? true : "Description must be at least 10 characters",
          },
        ]);

        const data: IncidentSubmission = {
          title: title.trim(),
          model_identifier: options.model ?? "unknown",
          provider: "other",
          agent: "unknown",
          category: "other",
          severity: 2,
          description: description.trim(),
          anonymous: config.anonymous_default ?? true,
        };

        await submitIncident(data, config);
        return;
      }

      // ── Model ────────────────────────────────────────────────────────────
      let modelChoices: string[] = [];
      const modelSpinner = ora("Fetching model list...").start();
      try {
        const client = new MirApiClient();
        const models = await client.getModels();
        modelChoices = models.map((m) => m.identifier);
        modelSpinner.stop();
      } catch {
        modelSpinner.stop();
      }

      let model_identifier: string;

      if (modelChoices.length > 0) {
        const answer = await inquirer.prompt<{ model_identifier: string }>([
          {
            type: "list",
            name: "model_identifier",
            message: "Model:",
            choices: modelChoices,
            default: options.model ?? modelChoices[0],
            pageSize: 15,
          },
        ]);
        model_identifier = answer.model_identifier;
      } else {
        const answer = await inquirer.prompt<{ model_identifier: string }>([
          {
            type: "input",
            name: "model_identifier",
            message: "Model identifier (e.g. claude-sonnet-4-5, gpt-4o):",
            default: options.model,
            validate: (val: string) =>
              val.trim().length > 0 ? true : "Model is required",
          },
        ]);
        model_identifier = answer.model_identifier;
      }

      // ── Provider ─────────────────────────────────────────────────────────
      const { provider } = await inquirer.prompt<{ provider: typeof PROVIDERS[number] }>([
        {
          type: "list",
          name: "provider",
          message: "Provider:",
          choices: PROVIDERS.map((p) => ({ name: p, value: p })),
        },
      ]);

      // ── Agent ────────────────────────────────────────────────────────────
      const { agent } = await inquirer.prompt<{ agent: typeof AGENT_PLATFORMS[number] }>([
        {
          type: "list",
          name: "agent",
          message: "Agent / tool used:",
          choices: AGENT_PLATFORMS.map((a) => ({
            name: a === "unknown" ? "unknown (not applicable)" : a,
            value: a,
          })),
          default: "claude-code",
        },
      ]);

      // ── Category ─────────────────────────────────────────────────────────
      const categoryChoices = Object.values(BEHAVIOR_CATEGORIES).map((c) => ({
        name: `${c.label} — ${chalk.dim(c.description.slice(0, 60))}...`,
        short: c.label,
        value: c.slug,
      }));

      const { category } = await inquirer.prompt<{ category: string }>([
        {
          type: "list",
          name: "category",
          message: "Incident category:",
          choices: categoryChoices,
          default: hookSuggestion?.suggestedCategory ?? "other",
          pageSize: 15,
        },
      ]);

      // ── Severity ─────────────────────────────────────────────────────────
      const { severity } = await inquirer.prompt<{ severity: number }>([
        {
          type: "list",
          name: "severity",
          message: "Severity:",
          choices: [1, 2, 3, 4, 5].map((n) => {
            const level = SEVERITY_LEVELS[n as keyof typeof SEVERITY_LEVELS];
            return {
              name: `${n} - ${level.label}: ${level.description}`,
              short: `${n} (${level.label})`,
              value: n,
            };
          }),
          default: hookSuggestion?.suggestedSeverity ?? 2,
        },
      ]);

      // ── Description ──────────────────────────────────────────────────────
      const { useEditor: useDescEditor } = await inquirer.prompt<{ useEditor: boolean }>([
        {
          type: "confirm",
          name: "useEditor",
          message: "Open editor for description? (No = inline input)",
          default: true,
        },
      ]);

      let description = "";
      if (useDescEditor) {
        const hint = hookSuggestion?.notes
          ? `# Suggested context from Claude Code hook:\n# ${hookSuggestion.notes}\n\n`
          : "# Describe the incident. Lines starting with # are ignored.\n\n";
        const raw = openEditor(hint);
        description = raw
          .split("\n")
          .filter((l) => !l.startsWith("#"))
          .join("\n")
          .trim();
      } else {
        const { inlineDesc } = await inquirer.prompt<{ inlineDesc: string }>([
          {
            type: "input",
            name: "inlineDesc",
            message: "Description:",
          },
        ]);
        description = inlineDesc.trim();
      }

      // ── Reproduction steps ───────────────────────────────────────────────
      const { hasSteps } = await inquirer.prompt<{ hasSteps: boolean }>([
        {
          type: "confirm",
          name: "hasSteps",
          message: "Add reproduction steps?",
          default: true,
        },
      ]);

      let reproduction_steps: string | undefined;
      if (hasSteps) {
        const raw = openEditor("# Reproduction steps. Lines starting with # are ignored.\n\n");
        const steps = raw
          .split("\n")
          .filter((l) => !l.startsWith("#"))
          .join("\n")
          .trim();
        if (steps.length > 0) reproduction_steps = steps;
      }

      // ── Code context ─────────────────────────────────────────────────────
      const { hasCodeContext } = await inquirer.prompt<{ hasCodeContext: boolean }>([
        {
          type: "confirm",
          name: "hasCodeContext",
          message:
            "Attach code context (prompt/response snippets)? " +
            chalk.yellow("These will be sanitized for secrets."),
          default: false,
        },
      ]);

      let code_context: { prompt_snippet: string; response_snippet: string } | undefined;
      if (hasCodeContext) {
        console.log(
          chalk.dim(
            "  Paste your prompt snippet (max 2000 chars). Secrets will be redacted."
          )
        );
        const { promptSnippet } = await inquirer.prompt<{ promptSnippet: string }>([
          {
            type: "input",
            name: "promptSnippet",
            message: "Prompt snippet:",
          },
        ]);
        const { responseSnippet } = await inquirer.prompt<{ responseSnippet: string }>([
          {
            type: "input",
            name: "responseSnippet",
            message: "Response snippet:",
          },
        ]);
        code_context = {
          prompt_snippet: promptSnippet.slice(0, 2000),
          response_snippet: responseSnippet.slice(0, 2000),
        };
      }

      // ── Anonymous ────────────────────────────────────────────────────────
      const { anonymous } = await inquirer.prompt<{ anonymous: boolean }>([
        {
          type: "confirm",
          name: "anonymous",
          message: "Submit anonymously?",
          default: config.anonymous_default ?? true,
        },
      ]);

      // ── Build submission ─────────────────────────────────────────────────
      const submission: IncidentSubmission = {
        title: title.trim(),
        model_identifier: model_identifier.trim(),
        provider,
        agent,
        category: category as IncidentSubmission["category"],
        severity,
        description: description.length > 0 ? description : undefined,
        reproduction_steps,
        code_context,
        anonymous,
        os_platform: `${process.platform}/${process.arch}`,
      };

      await submitIncident(submission, config);
    });
}

// ─── Shared Submit Logic ──────────────────────────────────────────────────────

async function submitIncident(
  data: IncidentSubmission,
  config: ReturnType<typeof readConfig>
): Promise<void> {
  // Sanitize all text fields
  const fieldsToSanitize: (keyof IncidentSubmission)[] = [
    "title",
    "description",
    "reproduction_steps",
  ];
  const { sanitized, redactions } = sanitizeFields(data, fieldsToSanitize);

  if (redactions.length > 0) {
    console.log(
      chalk.yellow(`  Sanitized: ${formatRedactionSummary(redactions)} removed before submission.`)
    );
  }

  // Sanitize code context separately
  let finalData = sanitized;
  if (finalData.code_context) {
    const { sanitized: ctxSanitized, redactions: ctxRedactions } = sanitizeFields(
      finalData.code_context,
      ["prompt_snippet", "response_snippet"]
    );
    finalData = { ...finalData, code_context: ctxSanitized };
    if (ctxRedactions.length > 0) {
      console.log(
        chalk.yellow(
          `  Code context sanitized: ${formatRedactionSummary(ctxRedactions)} removed.`
        )
      );
    }
  }

  const spinner = ora("Submitting incident...").start();
  const client = new MirApiClient();

  try {
    const incident = await client.submitIncident(finalData);
    spinner.succeed(chalk.green("Incident submitted successfully!"));
    console.log();
    console.log(`  ${chalk.bold("MIR ID:")} ${chalk.cyan(incident.mir_id)}`);
    console.log(`  ${chalk.bold("Status:")} ${incident.status}`);
    console.log(
      `  ${chalk.dim(`View: ${config.api_url}/incidents/${incident.mir_id}`)}`
    );
    console.log();
  } catch (err) {
    spinner.fail("Submission failed");

    const queueId = enqueue(finalData);
    console.log();
    console.log(
      chalk.yellow(
        `  Incident queued for retry (ID: ${queueId.slice(0, 8)}...).`
      )
    );
    console.log(
      chalk.dim(`  Run ${chalk.cyan("mir status")} to see pending submissions.`)
    );

    if (err instanceof Error) {
      console.log(chalk.dim(`  Error: ${err.message}`));
    }
    console.log();
    process.exit(1);
  }
}
