import chalk from "chalk";
import ora from "ora";
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { createCommand } from "commander";
import inquirer from "inquirer";
import { readConfig, writeConfig, getMirDir } from "../config/index.js";
import { MirApiClient } from "../api/client.js";

// ─── Agent Detection ──────────────────────────────────────────────────────────

interface DetectedAgent {
  name: string;
  id: string;
  detected: boolean;
  configPath: string;
}

function detectAgents(): DetectedAgent[] {
  return [
    {
      name: "Claude Code",
      id: "claude-code",
      detected: existsSync(join(homedir(), ".claude")),
      configPath: join(homedir(), ".claude"),
    },
    {
      name: "Cursor",
      id: "cursor",
      detected:
        existsSync(join(homedir(), ".cursor")) ||
        existsSync(join(homedir(), ".config", "Cursor")),
      configPath: join(homedir(), ".cursor"),
    },
    {
      name: "Aider",
      id: "aider",
      detected:
        existsSync(join(homedir(), ".aider")) ||
        existsSync(join(homedir(), ".aider.conf.yml")),
      configPath: join(homedir(), ".aider"),
    },
  ];
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function initCommand() {
  return createCommand("init")
    .description("Interactive setup — configure MIR CLI and install hooks")
    .option("--api-url <url>", "Override API URL")
    .option("--skip-hooks", "Skip hook installation")
    .action(async (options: { apiUrl?: string; skipHooks?: boolean }) => {
      console.log();
      console.log(chalk.bold.cyan("  MIR - Model Incident Registry"));
      console.log(chalk.dim("  Setting up your environment...\n"));

      const config = readConfig();

      // ── Step 1: API URL ──────────────────────────────────────────────────
      const { apiUrl } = await inquirer.prompt<{ apiUrl: string }>([
        {
          type: "input",
          name: "apiUrl",
          message: "API endpoint URL:",
          default: options.apiUrl ?? config.api_url ?? "https://api.mir-registry.org",
          validate: (val: string) => {
            try {
              new URL(val);
              return true;
            } catch {
              return "Please enter a valid URL";
            }
          },
        },
      ]);

      // ── Step 2: API key (optional) ───────────────────────────────────────
      const { hasApiKey } = await inquirer.prompt<{ hasApiKey: boolean }>([
        {
          type: "confirm",
          name: "hasApiKey",
          message: "Do you have an API key? (optional — anonymous submissions work without one)",
          default: !!config.api_key,
        },
      ]);

      let apiKey: string | null = config.api_key;

      if (hasApiKey) {
        const { key } = await inquirer.prompt<{ key: string }>([
          {
            type: "password",
            name: "key",
            message: "API key:",
            mask: "*",
            validate: (val: string) =>
              val.trim().length > 0 ? true : "API key cannot be empty",
          },
        ]);
        apiKey = key.trim();
      }

      // ── Step 3: Anonymous default ────────────────────────────────────────
      const { anonymousDefault } = await inquirer.prompt<{ anonymousDefault: boolean }>([
        {
          type: "confirm",
          name: "anonymousDefault",
          message: "Submit incidents anonymously by default?",
          default: config.anonymous_default ?? true,
        },
      ]);

      // ── Step 4: Generate user ID if not already set ──────────────────────
      const userId = config.user_id ?? randomUUID();

      // ── Step 5: Detect agents & offer hook install ───────────────────────
      const agents = detectAgents();
      const detectedAgents = agents.filter((a) => a.detected);

      let enableClaudeCodeHook = config.hooks.claude_code;

      if (!options.skipHooks && detectedAgents.length > 0) {
        console.log();
        console.log(chalk.bold("  Detected AI agents:"));
        for (const agent of detectedAgents) {
          console.log(
            `  ${chalk.green("✓")} ${agent.name} ${chalk.dim(`(${agent.configPath})`)}`
          );
        }
        console.log();

        // v1 only supports Claude Code hooks
        const claudeCode = agents.find((a) => a.id === "claude-code");
        if (claudeCode?.detected) {
          const { enableHook } = await inquirer.prompt<{ enableHook: boolean }>([
            {
              type: "confirm",
              name: "enableHook",
              message: "Install MIR hook for Claude Code? (tracks tool call patterns, not conversation content)",
              default: true,
            },
          ]);
          enableClaudeCodeHook = enableHook;

          if (enableHook) {
            const { installHook } = await import("../hooks/claude-code.js");
            const result = installHook();
            if (result.success) {
              console.log(`  ${chalk.green("✓")} ${result.message}`);
            } else {
              console.log(`  ${chalk.yellow("!")} ${result.message}`);
            }
          }
        }

        if (!agents.find((a) => a.id === "claude-code")?.detected) {
          console.log(chalk.dim("  Note: Only Claude Code hooks are supported in v1."));
        }
      }

      // ── Step 6: Write config ─────────────────────────────────────────────
      const newConfig = {
        ...config,
        api_url: apiUrl,
        api_key: apiKey,
        user_id: userId,
        anonymous_default: anonymousDefault,
        hooks: {
          claude_code: enableClaudeCodeHook,
        },
      };

      writeConfig(newConfig);

      // ── Step 7: Test API connectivity ────────────────────────────────────
      console.log();
      const spinner = ora("Testing API connectivity...").start();

      const client = new MirApiClient(apiUrl, apiKey);
      const healthy = await client.healthCheck();

      if (healthy) {
        spinner.succeed(chalk.green("API is reachable"));
      } else {
        spinner.warn(
          chalk.yellow(`Could not reach ${apiUrl}. Submissions will be queued locally.`)
        );
      }

      // ── Success ──────────────────────────────────────────────────────────
      console.log();
      console.log(chalk.bold.green("  MIR initialized successfully!"));
      console.log();
      console.log(chalk.dim(`  Config: ${join(getMirDir(), "config.json")}`));
      console.log(chalk.dim(`  User ID: ${userId}`));
      console.log();
      console.log("  Next steps:");
      console.log(`  ${chalk.cyan("mir capture")}     — report an incident interactively`);
      console.log(`  ${chalk.cyan("mir search")} <q>  — search the registry`);
      console.log(`  ${chalk.cyan("mir status")}      — view your configuration`);
      console.log();
    });
}
