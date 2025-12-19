import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { getQueueDir } from "../config/index.js";
import type { IncidentSubmission } from "@mir/shared";
import { updateConfig, readConfig } from "../config/index.js";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface QueuedSubmission {
  id: string;
  data: IncidentSubmission;
  queued_at: string;
  attempts: number;
  last_attempt: string | null;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const MAX_AGE_DAYS = 7;
const MAX_AGE_MS = MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
const MAX_BACKOFF_ATTEMPTS = 5;

// ─── Ensure Queue Dir ─────────────────────────────────────────────────────────

function ensureQueueDir(): string {
  const dir = getQueueDir();
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
  return dir;
}

// ─── Enqueue ──────────────────────────────────────────────────────────────────

export function enqueue(data: IncidentSubmission): string {
  const dir = ensureQueueDir();
  const id = randomUUID();
  const entry: QueuedSubmission = {
    id,
    data,
    queued_at: new Date().toISOString(),
    attempts: 0,
    last_attempt: null,
  };
  const filePath = join(dir, `${id}.json`);
  writeFileSync(filePath, JSON.stringify(entry, null, 2), { mode: 0o600 });
  return id;
}

// ─── Load All ─────────────────────────────────────────────────────────────────

export function loadQueue(): QueuedSubmission[] {
  const dir = ensureQueueDir();
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  const now = Date.now();
  const valid: QueuedSubmission[] = [];
  const expired: string[] = [];

  for (const file of files) {
    const filePath = join(dir, file);
    try {
      const raw = readFileSync(filePath, "utf-8");
      const entry = JSON.parse(raw) as QueuedSubmission;
      const age = now - new Date(entry.queued_at).getTime();

      if (age > MAX_AGE_MS) {
        expired.push(filePath);
      } else {
        valid.push(entry);
      }
    } catch {
      // Corrupt file — remove it
      try {
        rmSync(filePath);
      } catch {
        // ignore
      }
    }
  }

  // Discard expired entries
  for (const filePath of expired) {
    try {
      rmSync(filePath);
    } catch {
      // ignore
    }
  }

  if (expired.length > 0) {
    process.stderr.write(
      `[MIR] Discarded ${expired.length} queued submission(s) older than ${MAX_AGE_DAYS} days.\n`
    );
  }

  return valid.sort((a, b) =>
    new Date(a.queued_at).getTime() - new Date(b.queued_at).getTime()
  );
}

// ─── Pending Count ────────────────────────────────────────────────────────────

export function getPendingCount(): number {
  return loadQueue().length;
}

// ─── Remove from Queue ────────────────────────────────────────────────────────

export function dequeue(id: string): void {
  const dir = ensureQueueDir();
  const filePath = join(dir, `${id}.json`);
  if (existsSync(filePath)) {
    rmSync(filePath);
  }
}

// ─── Mark Attempt ────────────────────────────────────────────────────────────

export function markAttempt(id: string): void {
  const dir = ensureQueueDir();
  const filePath = join(dir, `${id}.json`);
  if (!existsSync(filePath)) return;

  try {
    const raw = readFileSync(filePath, "utf-8");
    const entry = JSON.parse(raw) as QueuedSubmission;
    entry.attempts += 1;
    entry.last_attempt = new Date().toISOString();
    writeFileSync(filePath, JSON.stringify(entry, null, 2));
  } catch {
    // ignore
  }
}

// ─── Drain Queue ─────────────────────────────────────────────────────────────

export async function drainQueue(
  submitFn: (data: IncidentSubmission) => Promise<{ mir_id: string }>
): Promise<{ drained: number; failed: number }> {
  const config = readConfig();
  const now = Date.now();

  // Exponential backoff for drain attempts
  if (config.last_drain_attempt) {
    const lastAttempt = new Date(config.last_drain_attempt).getTime();
    const elapsed = now - lastAttempt;
    const minInterval = 60_000; // At minimum 1 minute between drain attempts
    if (elapsed < minInterval) {
      return { drained: 0, failed: 0 };
    }
  }

  updateConfig({ last_drain_attempt: new Date().toISOString() });

  const pending = loadQueue();
  if (pending.length === 0) return { drained: 0, failed: 0 };

  let drained = 0;
  let failed = 0;

  for (const entry of pending) {
    // Skip if too many attempts (exponential give-up)
    if (entry.attempts >= MAX_BACKOFF_ATTEMPTS) {
      continue;
    }

    try {
      markAttempt(entry.id);
      await submitFn(entry.data);
      dequeue(entry.id);
      drained++;
    } catch {
      failed++;
    }
  }

  return { drained, failed };
}
