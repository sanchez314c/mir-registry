import chalk from "chalk";
import ora from "ora";
import { createCommand } from "commander";
import type { Incident } from "@mir/shared";
import { MirApiClient, type SearchParams } from "../api/client.js";

// ─── Severity Color ───────────────────────────────────────────────────────────

function severityColor(n: number): string {
  if (n >= 5) return chalk.bgRed.white(` ${n} `);
  if (n >= 4) return chalk.red(` ${n} `);
  if (n >= 3) return chalk.yellow(` ${n} `);
  if (n >= 2) return chalk.blue(` ${n} `);
  return chalk.dim(` ${n} `);
}

// ─── Table Renderer ───────────────────────────────────────────────────────────

function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 1) + "…";
}

function renderTable(incidents: Incident[]): void {
  if (incidents.length === 0) {
    console.log(chalk.dim("  No incidents found."));
    return;
  }

  const COL_MIR = 18;
  const COL_SEV = 4;
  const COL_MODEL = 28;
  const COL_CAT = 24;
  const COL_DATE = 12;
  const TITLE_WIDTH =
    Math.max(process.stdout.columns ?? 120, 80) -
    COL_MIR -
    COL_SEV -
    COL_MODEL -
    COL_CAT -
    COL_DATE -
    10;

  const header = [
    chalk.bold("MIR ID").padEnd(COL_MIR),
    chalk.bold("SEV").padEnd(COL_SEV),
    chalk.bold("Model").padEnd(COL_MODEL),
    chalk.bold("Category").padEnd(COL_CAT),
    chalk.bold("Title").padEnd(TITLE_WIDTH),
    chalk.bold("Date").padEnd(COL_DATE),
  ].join("  ");

  const separator = "─".repeat(
    COL_MIR + COL_SEV + COL_MODEL + COL_CAT + TITLE_WIDTH + COL_DATE + 10
  );

  console.log();
  console.log(chalk.dim("  " + separator));
  console.log("  " + header);
  console.log(chalk.dim("  " + separator));

  for (const incident of incidents) {
    const date = new Date(incident.created_at).toISOString().slice(0, 10);
    const row = [
      chalk.cyan(incident.mir_id).padEnd(COL_MIR + 10), // +10 for ANSI escape codes
      severityColor(incident.severity).padEnd(COL_SEV + 10),
      truncate(incident.model_identifier, COL_MODEL).padEnd(COL_MODEL),
      truncate(incident.category, COL_CAT).padEnd(COL_CAT),
      truncate(incident.title, TITLE_WIDTH).padEnd(TITLE_WIDTH),
      chalk.dim(date).padEnd(COL_DATE + 10),
    ].join("  ");
    console.log("  " + row);
  }

  console.log(chalk.dim("  " + separator));
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function searchCommand() {
  return createCommand("search")
    .description("Search the MIR incident registry")
    .argument("[query]", "Search query string")
    .option("--model <model>", "Filter by model identifier")
    .option("--severity <level>", "Filter by severity (1-5)", (v) => {
      const n = parseInt(v, 10);
      if (isNaN(n) || n < 1 || n > 5) throw new Error("Severity must be 1-5");
      return n;
    })
    .option("--category <slug>", "Filter by behavior category")
    .option("--since <date>", "Filter incidents since date (ISO 8601)")
    .option("--limit <n>", "Result limit (default: 25)", "25")
    .option("--json", "Output raw JSON (machine-readable)")
    .action(
      async (
        query: string | undefined,
        options: {
          model?: string;
          severity?: number;
          category?: string;
          since?: string;
          limit?: string;
          json?: boolean;
        }
      ) => {
        if (!query && !options.model && !options.category) {
          console.error(
            chalk.red(
              "Provide a search query or at least one filter (--model, --category, etc.)"
            )
          );
          process.exit(1);
        }

        const params: SearchParams = {
          q: query,
          model_id: options.model,
          severity: options.severity,
          category: options.category,
          since: options.since,
          limit: Math.min(parseInt(options.limit ?? "25", 10), 100),
        };

        const spinner = options.json ? null : ora("Searching...").start();

        const client = new MirApiClient();
        let result: Awaited<ReturnType<typeof client.searchIncidents>>;

        try {
          result = await client.searchIncidents(params);
        } catch (err) {
          spinner?.fail("Search failed");
          const message = err instanceof Error ? err.message : String(err);
          console.error(chalk.red(`  Error: ${message}`));
          process.exit(1);
        }

        spinner?.stop();

        if (options.json) {
          console.log(JSON.stringify(result.incidents, null, 2));
          return;
        }

        const { incidents, pagination } = result;
        console.log();
        console.log(
          `  Found ${chalk.bold(String(incidents.length))} incident(s)` +
            (pagination.has_more ? chalk.dim(" (more available)") : "")
        );

        renderTable(incidents);

        if (pagination.has_more) {
          console.log(
            chalk.dim(
              `\n  ${incidents.length} of ${pagination.count} results shown. Use --limit to fetch more.\n`
            )
          );
        }

        console.log();
      }
    );
}
