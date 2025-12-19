import chalk from "chalk";
import { createCommand } from "commander";
import {
  detectClaudeCode,
  installHook,
  removeHook,
  isHookInstalled,
} from "../hooks/claude-code.js";
import { readConfig } from "../config/index.js";

// ─── Supported hooks ──────────────────────────────────────────────────────────

type HookTarget = "claude-code";
const HOOK_TARGETS: HookTarget[] = ["claude-code"];

function validateTarget(target: string): asserts target is HookTarget {
  if (!HOOK_TARGETS.includes(target as HookTarget)) {
    console.error(
      chalk.red(`Unknown hook target: ${target}`),
      "\n",
      chalk.dim("Supported: " + HOOK_TARGETS.join(", "))
    );
    process.exit(1);
  }
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function hooksCommand() {
  const hooks = createCommand("hooks").description(
    "Install and manage MIR agent hooks"
  );

  // mir hooks enable <agent>
  hooks
    .command("enable <agent>")
    .description("Install a hook for the given agent (claude-code)")
    .action((target: string) => {
      validateTarget(target);

      if (target === "claude-code") {
        const detection = detectClaudeCode();

        if (!detection.installed) {
          console.log();
          console.error(
            chalk.red(
              "  Claude Code not detected. Install Claude Code first: https://claude.ai/code"
            )
          );
          console.log();
          process.exit(1);
        }

        console.log();
        const result = installHook();

        if (result.success) {
          console.log(`  ${chalk.green("✓")} ${result.message}`);
          console.log();
          console.log(
            chalk.dim(
              "  The hook tracks tool call patterns only. It does NOT capture conversation content."
            )
          );
          console.log(
            chalk.dim(
              "  When you encounter an incident, run `mir capture` to submit with pre-filled context."
            )
          );
        } else {
          console.error(`  ${chalk.red("✗")} ${result.message}`);
          process.exit(1);
        }
        console.log();
      }
    });

  // mir hooks disable <agent>
  hooks
    .command("disable <agent>")
    .description("Remove a hook for the given agent")
    .action((target: string) => {
      validateTarget(target);

      if (target === "claude-code") {
        console.log();
        const result = removeHook();

        if (result.success) {
          console.log(`  ${chalk.green("✓")} ${result.message}`);
        } else {
          console.error(`  ${chalk.red("✗")} ${result.message}`);
          process.exit(1);
        }
        console.log();
      }
    });

  // mir hooks status
  hooks
    .command("status")
    .description("Show installed hooks and their state")
    .action(() => {
      const config = readConfig();

      console.log();
      console.log(chalk.bold("  Hook Status"));
      console.log(chalk.dim("  " + "─".repeat(40)));

      const claude = detectClaudeCode();
      const hookInstalled = isHookInstalled();
      const configEnabled = config.hooks.claude_code;

      const claudeStatus = !claude.installed
        ? chalk.dim("not installed")
        : hookInstalled
        ? chalk.green("active")
        : chalk.yellow("detected, hook not installed");

      console.log(
        `  ${chalk.bold("claude-code".padEnd(20))} ${claudeStatus}`
      );

      if (claude.installed) {
        if (claude.version) {
          console.log(chalk.dim(`    version: ${claude.version}`));
        }
        if (claude.configPath) {
          console.log(chalk.dim(`    config:  ${claude.configPath}`));
        }
        console.log(
          chalk.dim(
            `    config enabled: ${configEnabled ? "yes" : "no"} | hook file: ${hookInstalled ? "yes" : "no"}`
          )
        );
      }

      console.log();

      if (claude.installed && !hookInstalled) {
        console.log(
          chalk.dim(
            `  Run ${chalk.cyan("mir hooks enable claude-code")} to install the hook.`
          )
        );
        console.log();
      }
    });

  // mir hooks on-tool-call (internal — called by Claude Code)
  hooks
    .command("on-tool-call")
    .description("Internal: called by Claude Code post-tool-use hook")
    .option("--silent", "Run silently (for hook invocation)")
    .action(async (options: { silent?: boolean }) => {
      const { runHookSilent } = await import("../hooks/claude-code.js");
      runHookSilent();
      if (!options.silent) {
        process.stdout.write("MIR hook tick recorded.\n");
      }
    });

  return hooks;
}
