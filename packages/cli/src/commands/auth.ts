import chalk from "chalk";
import ora from "ora";
import { createCommand } from "commander";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomBytes } from "node:crypto";
import { readConfig, updateConfig } from "../config/index.js";
import { MirApiClient } from "../api/client.js";

// ─── Constants ────────────────────────────────────────────────────────────────

const OAUTH_PORT = 45821;
const OAUTH_TIMEOUT_MS = 120_000; // 2 minutes
const GITHUB_CLIENT_ID = "Ov23liXXXXXXXXXXXXXX"; // Filled at publish time

// ─── OAuth flow ───────────────────────────────────────────────────────────────

async function startOAuthFlow(apiUrl: string): Promise<string> {
  const state = randomBytes(16).toString("hex");
  const redirectUri = `http://localhost:${OAUTH_PORT}/callback`;

  const params = new URLSearchParams({
    client_id: GITHUB_CLIENT_ID,
    redirect_uri: redirectUri,
    scope: "read:user user:email",
    state,
  });

  const authUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;

  // Open browser
  const open = await import("node:child_process").then((m) =>
    m.spawnSync.bind(m)
  );

  const platform = process.platform;
  const openCmd =
    platform === "darwin" ? "open" : platform === "win32" ? "start" : "xdg-open";

  // Use dynamic import to open URL cross-platform
  const { execSync } = await import("node:child_process");
  try {
    execSync(`${openCmd} "${authUrl}"`, { stdio: "ignore" });
  } catch {
    // Browser open failed — show URL manually
  }

  console.log();
  console.log(`  ${chalk.bold("Opening browser for GitHub OAuth...")}`);
  console.log(`  If your browser did not open, visit:`);
  console.log(`  ${chalk.cyan(authUrl)}`);
  console.log();

  // Local callback server
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      server.close();
      reject(new Error("OAuth timeout — no response received within 2 minutes."));
    }, OAUTH_TIMEOUT_MS);

    const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
      const url = new URL(req.url ?? "/", `http://localhost:${OAUTH_PORT}`);

      if (url.pathname !== "/callback") {
        res.writeHead(404);
        res.end("Not found");
        return;
      }

      const code = url.searchParams.get("code");
      const returnedState = url.searchParams.get("state");
      const error = url.searchParams.get("error");

      if (error || !code) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end(
          "<html><body><h2>Authorization failed. You may close this tab.</h2></body></html>"
        );
        clearTimeout(timeout);
        server.close();
        reject(new Error(`GitHub OAuth error: ${error ?? "No code returned"}`));
        return;
      }

      if (returnedState !== state) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end(
          "<html><body><h2>State mismatch. Possible CSRF. Please try again.</h2></body></html>"
        );
        clearTimeout(timeout);
        server.close();
        reject(new Error("State mismatch in OAuth callback."));
        return;
      }

      // Exchange code for API key with MIR API
      try {
        const { fetch } = await import("undici");
        const exchangeRes = await fetch(`${apiUrl}/v1/auth/github/callback`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, redirect_uri: redirectUri }),
        });

        if (!exchangeRes.ok) {
          throw new Error(`API returned ${exchangeRes.status}`);
        }

        const body = (await exchangeRes.json()) as { data?: { api_key?: string } };
        const apiKey = body.data?.api_key;

        if (!apiKey) throw new Error("No API key returned from server.");

        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(
          "<html><body><h2>Authenticated! You may close this tab and return to your terminal.</h2></body></html>"
        );

        clearTimeout(timeout);
        server.close();
        resolve(apiKey);
      } catch (err) {
        res.writeHead(500, { "Content-Type": "text/html" });
        res.end(
          "<html><body><h2>Exchange failed. Check your terminal for details.</h2></body></html>"
        );
        clearTimeout(timeout);
        server.close();
        reject(err);
      }
    });

    server.listen(OAUTH_PORT, "127.0.0.1");
  });
}

// ─── Command ──────────────────────────────────────────────────────────────────

export function authCommand() {
  const auth = createCommand("auth").description("Manage MIR authentication");

  // mir auth login
  auth
    .command("login")
    .description("Log in via GitHub OAuth to get an API key")
    .action(async () => {
      const config = readConfig();
      const spinner = ora("Starting OAuth flow...").start();

      try {
        spinner.stop();
        const apiKey = await startOAuthFlow(config.api_url);
        updateConfig({ api_key: apiKey });

        // Verify it works
        const verifySpinner = ora("Verifying credentials...").start();
        const client = new MirApiClient(config.api_url, apiKey);
        const authStatus = await client.getAuthStatus();
        verifySpinner.stop();

        if (authStatus.authenticated) {
          console.log(chalk.green("  Authenticated successfully!"));
          if (authStatus.user_id) {
            console.log(chalk.dim(`  User ID: ${authStatus.user_id}`));
          }
          if (authStatus.scopes?.length) {
            console.log(chalk.dim(`  Scopes: ${authStatus.scopes.join(", ")}`));
          }
        } else {
          console.log(chalk.yellow("  API key stored but could not verify with server."));
        }
        console.log();
      } catch (err) {
        spinner.stop();
        const message = err instanceof Error ? err.message : String(err);
        console.error(chalk.red(`  Login failed: ${message}`));
        process.exit(1);
      }
    });

  // mir auth logout
  auth
    .command("logout")
    .description("Clear stored credentials")
    .action(() => {
      const config = readConfig();

      if (!config.api_key) {
        console.log(chalk.dim("  No credentials stored."));
        return;
      }

      updateConfig({ api_key: null });
      console.log(chalk.green("  Logged out. API key cleared."));
      console.log(chalk.dim("  Submissions will continue anonymously."));
      console.log();
    });

  // mir auth status
  auth
    .command("status")
    .description("Show current authentication state")
    .action(async () => {
      const config = readConfig();

      console.log();

      if (!config.api_key) {
        console.log(`  ${chalk.dim("●")} Not authenticated — submitting anonymously`);
        console.log(chalk.dim(`  Run ${chalk.cyan("mir auth login")} to authenticate.`));
        console.log();
        return;
      }

      const spinner = ora("Checking auth...").start();
      const client = new MirApiClient();
      const authStatus = await client.getAuthStatus();
      spinner.stop();

      if (authStatus.authenticated) {
        console.log(`  ${chalk.green("●")} Authenticated`);
        if (authStatus.user_id) {
          console.log(chalk.dim(`  User ID: ${authStatus.user_id}`));
        }
        if (authStatus.scopes?.length) {
          console.log(chalk.dim(`  Scopes: ${authStatus.scopes.join(", ")}`));
        }
      } else {
        console.log(`  ${chalk.yellow("●")} API key stored but rejected by server`);
        console.log(chalk.dim(`  Run ${chalk.cyan("mir auth login")} to re-authenticate.`));
      }

      console.log();
    });

  return auth;
}
