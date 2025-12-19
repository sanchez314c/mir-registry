import chalk from "chalk";
import { createCommand } from "commander";
import {
  getConfigValue,
  setConfigValue,
  listConfig,
} from "../config/index.js";

// ─── Valid Keys ───────────────────────────────────────────────────────────────

type ValidKey =
  | "api_url"
  | "api_key"
  | "user_id"
  | "anonymous_default"
  | "hooks.claude_code"
  | "last_drain_attempt";

const VALID_KEYS: ValidKey[] = [
  "api_url",
  "api_key",
  "user_id",
  "anonymous_default",
  "hooks.claude_code",
  "last_drain_attempt",
];

function validateKey(key: string): asserts key is ValidKey {
  if (!VALID_KEYS.includes(key as ValidKey)) {
    console.error(
      chalk.red(`Unknown config key: ${key}`),
      "\n",
      chalk.dim("Valid keys: " + VALID_KEYS.join(", "))
    );
    process.exit(1);
  }
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function configCommand() {
  const cfg = createCommand("config").description("View and edit MIR CLI configuration");

  // mir config set <key> <value>
  cfg
    .command("set <key> <value>")
    .description("Set a config value")
    .action((key: string, value: string) => {
      validateKey(key);
      setConfigValue(key, value);
      const stored = key === "api_key" ? "[redacted]" : value;
      console.log(chalk.green(`  ✓ Set ${key} = ${stored}`));
    });

  // mir config get <key>
  cfg
    .command("get <key>")
    .description("Get a config value")
    .action((key: string) => {
      validateKey(key);
      const value = getConfigValue(key);

      if (value === null || value === undefined) {
        console.log(chalk.dim(`  ${key}: [not set]`));
        return;
      }

      const display = key === "api_key" ? "[redacted]" : String(value);
      console.log(`  ${chalk.bold(key)}: ${display}`);
    });

  // mir config list
  cfg
    .command("list")
    .description("Show all configuration values")
    .option("--json", "Output as JSON")
    .action((options: { json?: boolean }) => {
      const all = listConfig();

      if (options.json) {
        console.log(JSON.stringify(all, null, 2));
        return;
      }

      console.log();
      console.log(chalk.bold("  MIR Configuration"));
      console.log(chalk.dim("  ─".repeat(30)));

      for (const [key, value] of Object.entries(all)) {
        const display =
          typeof value === "boolean"
            ? value
              ? chalk.green("true")
              : chalk.dim("false")
            : chalk.white(String(value));
        console.log(`  ${chalk.bold(key.padEnd(26))} ${display}`);
      }
      console.log();
    });

  return cfg;
}
