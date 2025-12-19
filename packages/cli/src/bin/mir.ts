#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import { initCommand } from "../commands/init.js";
import { captureCommand } from "../commands/capture.js";
import { searchCommand } from "../commands/search.js";
import { getCommand } from "../commands/get.js";
import { statusCommand } from "../commands/status.js";
import { versionCommand } from "../commands/version.js";
import { authCommand } from "../commands/auth.js";
import { configCommand } from "../commands/config.js";
import { hooksCommand } from "../commands/hooks.js";

// ─── Program ──────────────────────────────────────────────────────────────────

const program = new Command();

program
  .name("mir")
  .version("0.1.0", "-v, --version", "Print CLI version")
  .description(
    "MIR - Model Incident Registry CLI. Report and track AI model incidents."
  )
  .addHelpText(
    "after",
    `
${chalk.bold("Examples:")}
  ${chalk.cyan("mir init")}                     Interactive setup
  ${chalk.cyan("mir capture")}                  Report an incident
  ${chalk.cyan("mir capture --quick")}          Quick report (title + description)
  ${chalk.cyan("mir search hallucination")}     Search the registry
  ${chalk.cyan("mir get MIR-2025-00001")}       Fetch incident by ID
  ${chalk.cyan("mir auth login")}               Log in via GitHub
  ${chalk.cyan("mir hooks enable claude-code")} Install Claude Code hook
  ${chalk.cyan("mir status")}                   View CLI status
  ${chalk.cyan("mir config list")}              Show all config values

${chalk.dim("Docs: https://mir-registry.org/docs/cli")}
`
  );

// ─── Register Commands ────────────────────────────────────────────────────────

program.addCommand(initCommand());
program.addCommand(captureCommand());
program.addCommand(searchCommand());
program.addCommand(getCommand());
program.addCommand(statusCommand());
program.addCommand(versionCommand());
program.addCommand(authCommand());
program.addCommand(configCommand());
program.addCommand(hooksCommand());

// ─── Error Handling ───────────────────────────────────────────────────────────

program.configureOutput({
  outputError(str, write) {
    write(chalk.red(str));
  },
});

process.on("uncaughtException", (err) => {
  console.error();
  console.error(chalk.red("  Unexpected error:"), err.message);
  if (process.env.MIR_DEBUG) {
    console.error(err.stack);
  } else {
    console.error(chalk.dim("  Set MIR_DEBUG=1 for full stack trace."));
  }
  console.error();
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error();
  console.error(
    chalk.red("  Unhandled rejection:"),
    reason instanceof Error ? reason.message : String(reason)
  );
  if (process.env.MIR_DEBUG && reason instanceof Error) {
    console.error(reason.stack);
  }
  console.error();
  process.exit(1);
});

// ─── Parse ───────────────────────────────────────────────────────────────────

program.parse(process.argv);

// Show help if no command given
if (process.argv.length < 3) {
  program.outputHelp();
}
