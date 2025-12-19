import chalk from "chalk";
import { createCommand } from "commander";
import { readConfig } from "../config/index.js";

const CLI_VERSION = "0.1.0";

export function versionCommand() {
  return createCommand("version")
    .description("Print version and environment info")
    .option("--json", "Output as JSON")
    .action((options: { json?: boolean }) => {
      const config = readConfig();

      if (options.json) {
        console.log(
          JSON.stringify(
            {
              cli: CLI_VERSION,
              node: process.version,
              platform: `${process.platform}/${process.arch}`,
              api_endpoint: config.api_url,
            },
            null,
            2
          )
        );
        return;
      }

      console.log();
      console.log(`  ${chalk.bold("@mir/cli")}         v${CLI_VERSION}`);
      console.log(`  ${chalk.bold("Node.js")}          ${process.version}`);
      console.log(`  ${chalk.bold("Platform")}         ${process.platform}/${process.arch}`);
      console.log(`  ${chalk.bold("API endpoint")}     ${chalk.dim(config.api_url)}`);
      console.log();
    });
}
