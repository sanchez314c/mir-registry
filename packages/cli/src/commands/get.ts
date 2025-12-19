import chalk from "chalk";
import ora from "ora";
import { createCommand } from "commander";
import type { Incident } from "@mir/shared";
import { BEHAVIOR_CATEGORIES, SEVERITY_LEVELS, MIR_ID_PATTERN } from "@mir/shared";
import { MirApiClient } from "../api/client.js";

// ─── Formatters ───────────────────────────────────────────────────────────────

function severityLabel(n: number): string {
  const level = SEVERITY_LEVELS[n as keyof typeof SEVERITY_LEVELS];
  if (!level) return String(n);
  const colors: Record<number, (s: string) => string> = {
    1: chalk.dim,
    2: chalk.blue,
    3: chalk.yellow,
    4: chalk.red,
    5: chalk.bgRed.white,
  };
  const color = colors[n] ?? chalk.white;
  return color(`${n} (${level.label})`);
}

function categoryLabel(slug: string): string {
  const cat = BEHAVIOR_CATEGORIES[slug as keyof typeof BEHAVIOR_CATEGORIES];
  return cat ? `${cat.label} — ${chalk.dim(cat.description.slice(0, 80))}` : slug;
}

function statusBadge(status: string): string {
  const badges: Record<string, string> = {
    open: chalk.yellow("● open"),
    confirmed: chalk.green("● confirmed"),
    investigating: chalk.blue("● investigating"),
    resolved: chalk.greenBright("● resolved"),
    duplicate: chalk.dim("● duplicate"),
    invalid: chalk.dim("● invalid"),
    wontfix: chalk.dim("● wontfix"),
  };
  return badges[status] ?? chalk.white(`● ${status}`);
}

function field(label: string, value: string | number | boolean | null | undefined): void {
  if (value === null || value === undefined || value === "") return;
  console.log(`  ${chalk.bold(label.padEnd(22))} ${value}`);
}

function divider(): void {
  console.log(chalk.dim("  " + "─".repeat(60)));
}

// ─── Display ─────────────────────────────────────────────────────────────────

function displayIncident(incident: Incident): void {
  console.log();
  divider();
  console.log(
    `  ${chalk.bold.cyan(incident.mir_id)}   ${statusBadge(incident.status)}`
  );
  divider();
  console.log();

  console.log(`  ${chalk.bold(incident.title)}`);
  console.log();

  field("Model:", incident.model_identifier);
  field("Provider:", incident.provider);
  field("Agent:", incident.agent);
  field("Category:", categoryLabel(incident.category));
  field("Severity:", severityLabel(incident.severity));

  if (incident.confirmed_severity !== null && incident.confirmed_severity !== undefined) {
    field(
      "Confirmed severity:",
      `${incident.confirmed_severity} ${chalk.dim("(community)")}`
    );
  }

  field("Anonymous:", incident.anonymous ? "yes" : "no");
  field("OS:", incident.os_platform ?? "");
  field("Agent version:", incident.agent_version ?? "");

  console.log();
  divider();

  if (incident.description) {
    console.log();
    console.log(`  ${chalk.bold("Description")}`);
    console.log();
    for (const line of incident.description.split("\n")) {
      console.log(`    ${line}`);
    }
    console.log();
  }

  if (incident.reproduction_steps) {
    console.log();
    console.log(`  ${chalk.bold("Reproduction Steps")}`);
    console.log();
    for (const line of incident.reproduction_steps.split("\n")) {
      console.log(`    ${line}`);
    }
    console.log();
  }

  if (incident.code_context) {
    console.log();
    divider();
    console.log(`  ${chalk.bold("Code Context")}`);
    console.log();
    if (incident.code_context.prompt_snippet) {
      console.log(`  ${chalk.dim("Prompt:")}`);
      console.log(chalk.dim("    " + incident.code_context.prompt_snippet.slice(0, 200)));
    }
    if (incident.code_context.response_snippet) {
      console.log(`  ${chalk.dim("Response:")}`);
      console.log(chalk.dim("    " + incident.code_context.response_snippet.slice(0, 200)));
    }
    console.log();
  }

  divider();
  console.log();

  // Community signals
  const total =
    incident.confirmation_count +
    incident.dispute_count +
    incident.cannot_reproduce_count;

  console.log(`  ${chalk.bold("Community Signals")} ${chalk.dim(`(${total} total)`)}`);
  console.log(
    `  ${chalk.green("✓")} Confirmed: ${incident.confirmation_count}  ` +
      `${chalk.red("✗")} Disputed: ${incident.dispute_count}  ` +
      `${chalk.yellow("?")} Cannot reproduce: ${incident.cannot_reproduce_count}`
  );

  console.log();
  const created = new Date(incident.created_at).toLocaleString();
  const updated = new Date(incident.updated_at).toLocaleString();
  console.log(chalk.dim(`  Created: ${created}   Updated: ${updated}`));

  if (incident.resolved_at) {
    console.log(
      chalk.dim(`  Resolved: ${new Date(incident.resolved_at).toLocaleString()}`)
    );
  }

  console.log();
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function getCommand() {
  return createCommand("get")
    .description("Fetch a single incident by MIR ID")
    .argument("<mir-id>", "Incident ID (e.g. MIR-2025-00042)")
    .option("--json", "Output raw JSON")
    .action(async (mirId: string, options: { json?: boolean }) => {
      const normalized = mirId.toUpperCase().trim();

      if (!MIR_ID_PATTERN.test(normalized)) {
        console.error(
          chalk.red(
            `Invalid MIR ID format: ${mirId}. Expected format: MIR-YYYY-NNNNN`
          )
        );
        process.exit(1);
      }

      const spinner = options.json ? null : ora(`Fetching ${normalized}...`).start();

      const client = new MirApiClient();
      let incident: Incident;

      try {
        incident = await client.getIncident(normalized);
      } catch (err) {
        spinner?.fail("Not found");
        const message = err instanceof Error ? err.message : String(err);
        console.error(chalk.red(`  ${message}`));
        process.exit(1);
      }

      spinner?.stop();

      if (options.json) {
        console.log(JSON.stringify(incident, null, 2));
        return;
      }

      displayIncident(incident);
    });
}
