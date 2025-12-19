import { homedir } from "node:os";
import { join } from "node:path";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ─── Config Schema ────────────────────────────────────────────────────────────

export interface MirConfig {
  api_url: string;
  api_key: string | null;
  user_id: string | null;
  anonymous_default: boolean;
  hooks: {
    claude_code: boolean;
  };
  last_drain_attempt: string | null;
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_CONFIG: MirConfig = {
  api_url: "https://api.mir-registry.org",
  api_key: null,
  user_id: null,
  anonymous_default: true,
  hooks: {
    claude_code: false,
  },
  last_drain_attempt: null,
};

// ─── Paths ────────────────────────────────────────────────────────────────────

export function getMirDir(): string {
  return join(homedir(), ".mir");
}

export function getConfigPath(): string {
  return join(getMirDir(), "config.json");
}

export function getQueueDir(): string {
  return join(getMirDir(), "queue");
}

// ─── Ensure Dir ───────────────────────────────────────────────────────────────

function ensureMirDir(): void {
  const dir = getMirDir();
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
  const queueDir = getQueueDir();
  if (!existsSync(queueDir)) {
    mkdirSync(queueDir, { recursive: true, mode: 0o700 });
  }
}

// ─── Read Config ──────────────────────────────────────────────────────────────

export function readConfig(): MirConfig {
  const configPath = getConfigPath();
  if (!existsSync(configPath)) {
    return { ...DEFAULT_CONFIG };
  }
  try {
    const raw = readFileSync(configPath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<MirConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      hooks: {
        ...DEFAULT_CONFIG.hooks,
        ...(parsed.hooks ?? {}),
      },
    };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

// ─── Write Config ─────────────────────────────────────────────────────────────

export function writeConfig(config: MirConfig): void {
  ensureMirDir();
  writeFileSync(getConfigPath(), JSON.stringify(config, null, 2), {
    encoding: "utf-8",
    mode: 0o600,
  });
}

// ─── Update Config ────────────────────────────────────────────────────────────

export function updateConfig(updates: Partial<MirConfig>): MirConfig {
  const current = readConfig();
  const merged: MirConfig = {
    ...current,
    ...updates,
    hooks: {
      ...current.hooks,
      ...(updates.hooks ?? {}),
    },
  };
  writeConfig(merged);
  return merged;
}

// ─── Typed Get / Set ──────────────────────────────────────────────────────────

type FlatConfigKey =
  | "api_url"
  | "api_key"
  | "user_id"
  | "anonymous_default"
  | "hooks.claude_code"
  | "last_drain_attempt";

export function getConfigValue(key: FlatConfigKey): unknown {
  const config = readConfig();
  if (key === "hooks.claude_code") return config.hooks.claude_code;
  return config[key as keyof MirConfig];
}

export function setConfigValue(key: FlatConfigKey, value: string): void {
  const config = readConfig();

  const mutable = config as unknown as Record<string, unknown>;
  if (key === "hooks.claude_code") {
    config.hooks.claude_code = value === "true" || value === "1";
  } else if (key === "anonymous_default") {
    mutable[key] = value === "true" || value === "1";
  } else {
    mutable[key] = value === "null" ? null : value;
  }

  writeConfig(config);
}

export function listConfig(): Record<string, unknown> {
  const config = readConfig();
  return {
    api_url: config.api_url,
    api_key: config.api_key ? "[set]" : "[not set]",
    user_id: config.user_id ?? "[not set]",
    anonymous_default: config.anonymous_default,
    "hooks.claude_code": config.hooks.claude_code,
    last_drain_attempt: config.last_drain_attempt ?? "[never]",
  };
}
