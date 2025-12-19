import chalk from "chalk";
import ora from "ora";
import { createCommand } from "commander";
import { readConfig, getConfigPath, getMirDir } from "../config/index.js";
import { getPendingCount } from "../queue/index.js";
import { detectClaudeCode, isHookInstalled } from "../hooks/claude-code.js";
import { MirApiClient } from "../api/client.js";

// ─── Version from package.json ────────────────────────────────────────────────

const CLI_VERSION = "0.1.0";

// ─── Label helper ─────────────────────────────────────────────────────────────

function row(label: string, value: string): void {
  console.log(`  ${chalk.bold(label.padEnd(26))} ${value}`);
}

function section(title: string): void {
  console.log();
  console.log(chalk.bold.dim(`  ── ${title} ──`));
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function statusCommand() {
  return createCommand("status")
    .description("Show MIR CLI status, hooks, and pending queue")
    .action(async () => {
      const config = readConfig();

      console.log();
      console.log(chalk.bold.cyan("  MIR CLI Status"));

      // ── Configuration ────────────────────────────────────────────────────
      section("Configuration");
      row("Config file:", getConfigPath());
      row("API endpoint:", config.api_url);
      row("User ID:", config.user_id ?? chalk.dim("[not set — run mir init]"));
      row(
        "API key:",
        config.api_key ? chalk.green("[set]") : chalk.dim("[not set — anonymous mode]")
      );
      row(
        "Anonymous default:",
        config.anonymous_default ? chalk.green("yes") : "no"
      );

      // ── Connectivity ─────────────────────────────────────────────────────
      section("Connectivity");
      const spinner = ora("Checking API...").start();
      const client = new MirApiClient();
      const healthy = await client.healthCheck();
      spinner.stop();

      row(
        "API connectivity:",
        healthy ? chalk.green("online") : chalk.red("offline — submissions will queue")
      );

      // ── Hooks ────────────────────────────────────────────────────────────
      section("Hooks");

      const claude = detectClaudeCode();
      if (claude.installed) {
        const hookInstalled = isHookInstalled();
        row(
          "Claude Code:",
          `detected${claude.version ? ` v${claude.version}` : ""} — hook: ${hookInstalled ? chalk.green("installed") : chalk.dim("not installed")}`
        );
        row(
          "Config path:",
          chalk.dim(claude.configPath ?? "[unknown]")
        );
      } else {
        row("Claude Code:", chalk.dim("not detected"));
      }

      // ── Queue ────────────────────────────────────────────────────────────
      section("Pending Queue");
      const pending = getPendingCount();
      if (pending === 0) {
        row("Pending submissions:", chalk.green("none"));
      } else {
        row(
          "Pending submissions:",
          chalk.yellow(`${pending} queued — will retry on next successful API call`)
        );
      }

      if (config.last_drain_attempt) {
        row(
          "Last drain attempt:",
          chalk.dim(new Date(config.last_drain_attempt).toLocaleString())
        );
      }

      // ── CLI Info ─────────────────────────────────────────────────────────
      section("CLI");
      row("Version:", `@mir/cli v${CLI_VERSION}`);
      row("Node.js:", process.version);
      row("Platform:", `${process.platform}/${process.arch}`);
      row("Queue dir:", chalk.dim(getMirDir()));
      console.log();
    });
}
