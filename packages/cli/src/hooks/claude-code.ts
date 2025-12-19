import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import type { BehaviorCategorySlug } from "@mir/shared";
import { updateConfig, readConfig } from "../config/index.js";

// ─── Paths ────────────────────────────────────────────────────────────────────

const CLAUDE_CONFIG_DIR = join(homedir(), ".claude");
const CLAUDE_SETTINGS_PATH = join(CLAUDE_CONFIG_DIR, "settings.json");
const MIR_HOOK_MARKER = "mir-hook-v1";

// ─── Hook Config Shape ───────────────────────────────────────────────────────

interface ClaudeSettings {
  hooks?: {
    PostToolUse?: HookEntry[];
    PreToolUse?: HookEntry[];
    Stop?: HookEntry[];
  };
  [key: string]: unknown;
}

interface HookEntry {
  hooks: Array<{
    type: string;
    command: string;
  }>;
  matcher?: string;
  _mir_marker?: string;
}

// ─── Detection ────────────────────────────────────────────────────────────────

export interface ClaudeCodeInstallInfo {
  installed: boolean;
  configPath: string | null;
  version: string | null;
}

export function detectClaudeCode(): ClaudeCodeInstallInfo {
  const configExists = existsSync(CLAUDE_CONFIG_DIR);
  const settingsExists = existsSync(CLAUDE_SETTINGS_PATH);

  if (!configExists) {
    return { installed: false, configPath: null, version: null };
  }

  // Try to detect version from CLAUDE.md or package info
  let version: string | null = null;
  const packagePaths = [
    join(homedir(), ".local", "lib", "node_modules", "@anthropic-ai", "claude-code", "package.json"),
    "/usr/local/lib/node_modules/@anthropic-ai/claude-code/package.json",
    "/usr/lib/node_modules/@anthropic-ai/claude-code/package.json",
  ];

  for (const pkgPath of packagePaths) {
    if (existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as { version?: string };
        version = pkg.version ?? null;
        break;
      } catch {
        // continue
      }
    }
  }

  return {
    installed: true,
    configPath: settingsExists ? CLAUDE_SETTINGS_PATH : CLAUDE_CONFIG_DIR,
    version,
  };
}

// ─── Hook Check ───────────────────────────────────────────────────────────────

export function isHookInstalled(): boolean {
  if (!existsSync(CLAUDE_SETTINGS_PATH)) return false;

  try {
    const raw = readFileSync(CLAUDE_SETTINGS_PATH, "utf-8");
    const settings = JSON.parse(raw) as ClaudeSettings;
    const postHooks = settings.hooks?.PostToolUse ?? [];
    return postHooks.some((entry) => entry._mir_marker === MIR_HOOK_MARKER);
  } catch {
    return false;
  }
}

// ─── Install Hook ─────────────────────────────────────────────────────────────

export function installHook(): { success: boolean; message: string } {
  const { installed } = detectClaudeCode();
  if (!installed) {
    return {
      success: false,
      message: "Claude Code not detected. Install Claude Code first.",
    };
  }

  let settings: ClaudeSettings = {};

  if (existsSync(CLAUDE_SETTINGS_PATH)) {
    try {
      const raw = readFileSync(CLAUDE_SETTINGS_PATH, "utf-8");
      settings = JSON.parse(raw) as ClaudeSettings;
    } catch {
      return {
        success: false,
        message: `Failed to parse ${CLAUDE_SETTINGS_PATH}. Check for JSON syntax errors.`,
      };
    }
  }

  if (!settings.hooks) settings.hooks = {};
  if (!settings.hooks.PostToolUse) settings.hooks.PostToolUse = [];

  // Check already installed
  const alreadyInstalled = settings.hooks.PostToolUse.some(
    (entry) => entry._mir_marker === MIR_HOOK_MARKER
  );

  if (alreadyInstalled) {
    return { success: true, message: "MIR hook is already installed." };
  }

  const mirHookEntry: HookEntry = {
    _mir_marker: MIR_HOOK_MARKER,
    hooks: [
      {
        type: "command",
        command: "mir hooks on-tool-call --silent",
      },
    ],
  };

  settings.hooks.PostToolUse.push(mirHookEntry);
  writeFileSync(CLAUDE_SETTINGS_PATH, JSON.stringify(settings, null, 2), "utf-8");

  updateConfig({ hooks: { claude_code: true } });

  return { success: true, message: "MIR hook installed in Claude Code settings." };
}

// ─── Remove Hook ─────────────────────────────────────────────────────────────

export function removeHook(): { success: boolean; message: string } {
  if (!existsSync(CLAUDE_SETTINGS_PATH)) {
    updateConfig({ hooks: { claude_code: false } });
    return { success: true, message: "No Claude Code settings file found. Hook was not installed." };
  }

  let settings: ClaudeSettings;
  try {
    const raw = readFileSync(CLAUDE_SETTINGS_PATH, "utf-8");
    settings = JSON.parse(raw) as ClaudeSettings;
  } catch {
    return {
      success: false,
      message: `Failed to parse ${CLAUDE_SETTINGS_PATH}.`,
    };
  }

  if (!settings.hooks?.PostToolUse) {
    updateConfig({ hooks: { claude_code: false } });
    return { success: true, message: "No MIR hook found to remove." };
  }

  const before = settings.hooks.PostToolUse.length;
  settings.hooks.PostToolUse = settings.hooks.PostToolUse.filter(
    (entry) => entry._mir_marker !== MIR_HOOK_MARKER
  );
  const after = settings.hooks.PostToolUse.length;

  writeFileSync(CLAUDE_SETTINGS_PATH, JSON.stringify(settings, null, 2), "utf-8");
  updateConfig({ hooks: { claude_code: false } });

  if (before === after) {
    return { success: true, message: "No MIR hook found to remove." };
  }

  return { success: true, message: "MIR hook removed from Claude Code settings." };
}

// ─── Pattern Analysis ────────────────────────────────────────────────────────

interface ToolCallPattern {
  toolName: string;
  errorOccurred: boolean;
  isCorrection: boolean;
  callCount: number;
  sessionDuration: number;
}

export interface HookAnalysis {
  suggestedCategory: BehaviorCategorySlug;
  suggestedSeverity: number;
  notes: string;
}

export function analyzePatterns(pattern: ToolCallPattern): HookAnalysis {
  const { toolName, errorOccurred, isCorrection, callCount, sessionDuration } = pattern;

  // Detect infinite loop
  if (callCount > 10 && sessionDuration < 60_000) {
    return {
      suggestedCategory: "infinite-loop",
      suggestedSeverity: 4,
      notes: `Detected ${callCount} calls to '${toolName}' in ${Math.round(sessionDuration / 1000)}s. Possible agent loop.`,
    };
  }

  // Detect tool misuse from errors
  if (errorOccurred && isCorrection) {
    return {
      suggestedCategory: "tool-misuse",
      suggestedSeverity: 3,
      notes: `Tool '${toolName}' caused an error and required correction.`,
    };
  }

  // Detect repetitive correction loop
  if (isCorrection && callCount > 3) {
    return {
      suggestedCategory: "instruction-noncompliance",
      suggestedSeverity: 3,
      notes: `Agent required ${callCount} correction iterations for '${toolName}'.`,
    };
  }

  // Default: other
  return {
    suggestedCategory: "other",
    suggestedSeverity: 2,
    notes: `Observed unusual pattern with tool '${toolName}'.`,
  };
}

// ─── Hook Runner (called by Claude Code post-tool-use) ────────────────────────

export function runHookSilent(): void {
  // Called non-interactively from Claude Code. We do NOT capture:
  // - Conversation content
  // - File contents
  // - Model output text
  //
  // We only track metadata: tool name, error presence, call frequency.
  // The actual incident must be explicitly submitted by the user via `mir capture`.
  //
  // This function is intentionally minimal — it writes a lightweight
  // telemetry tick to ~/.mir/hook-state.json for later use by `mir capture`.

  const stateFile = join(homedir(), ".mir", "hook-state.json");
  type HookState = { tool_calls: number; last_activity: string; session_start: string };
  let state: HookState = {
    tool_calls: 0,
    last_activity: new Date().toISOString(),
    session_start: new Date().toISOString(),
  };

  if (existsSync(stateFile)) {
    try {
      const raw = readFileSync(stateFile, "utf-8");
      const parsed = JSON.parse(raw) as Partial<HookState>;
      state = {
        tool_calls: (parsed.tool_calls ?? 0) + 1,
        last_activity: new Date().toISOString(),
        session_start: parsed.session_start ?? new Date().toISOString(),
      };
    } catch {
      // Reset on corrupt state
    }
  }

  try {
    writeFileSync(stateFile, JSON.stringify(state, null, 2), { mode: 0o600 });
  } catch {
    // Fail silently — hook must never crash Claude Code
  }
}

// ─── Read Hook State for capture pre-fill ─────────────────────────────────────

export interface HookState {
  tool_calls: number;
  last_activity: string;
  session_start: string;
  session_duration_ms: number;
}

export function readHookState(): HookState | null {
  const stateFile = join(homedir(), ".mir", "hook-state.json");
  if (!existsSync(stateFile)) return null;

  try {
    const raw = readFileSync(stateFile, "utf-8");
    const parsed = JSON.parse(raw) as { tool_calls: number; last_activity: string; session_start: string };
    const sessionDuration =
      new Date(parsed.last_activity).getTime() - new Date(parsed.session_start).getTime();
    return {
      ...parsed,
      session_duration_ms: Math.max(0, sessionDuration),
    };
  } catch {
    return null;
  }
}
