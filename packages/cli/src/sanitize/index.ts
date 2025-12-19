// ─── Secret Detection & Redaction ────────────────────────────────────────────

export interface RedactionSummary {
  category: string;
  count: number;
}

export interface SanitizeResult {
  sanitized: string;
  redactions: RedactionSummary[];
}

interface RedactionPattern {
  category: string;
  pattern: RegExp;
  replacement: string;
}

// ─── Patterns ─────────────────────────────────────────────────────────────────

const REDACTION_PATTERNS: RedactionPattern[] = [
  // AWS Access Keys
  {
    category: "AWS_KEY",
    pattern: /\bAKIA[0-9A-Z]{16}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // AWS Secret Access Keys (40-char base64-ish after assignment)
  {
    category: "AWS_SECRET",
    pattern: /(?:aws_secret_access_key|AWS_SECRET_ACCESS_KEY)\s*[=:]\s*["']?([A-Za-z0-9/+=]{40})["']?/gi,
    replacement: "[REDACTED:SECRET]",
  },
  // GitHub tokens — personal access (classic)
  {
    category: "GITHUB_TOKEN",
    pattern: /\bghp_[A-Za-z0-9]{36,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // GitHub OAuth
  {
    category: "GITHUB_TOKEN",
    pattern: /\bgho_[A-Za-z0-9]{36,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // GitHub server-to-server
  {
    category: "GITHUB_TOKEN",
    pattern: /\bghs_[A-Za-z0-9]{36,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // GitHub refresh token
  {
    category: "GITHUB_TOKEN",
    pattern: /\bghr_[A-Za-z0-9]{36,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // OpenAI keys
  {
    category: "OPENAI_KEY",
    pattern: /\bsk-[A-Za-z0-9\-_]{20,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // Anthropic keys
  {
    category: "ANTHROPIC_KEY",
    pattern: /\bsk-ant-[A-Za-z0-9\-_]{20,}\b/g,
    replacement: "[REDACTED:SECRET]",
  },
  // Generic password= / api_key= / token= / secret= assignments
  {
    category: "GENERIC_SECRET",
    pattern: /(?:password|passwd|api_key|apikey|api_secret|token|secret|credential)\s*[=:]\s*["']?([^\s"',;}{]+)["']?/gi,
    replacement: (match: string, captured: string) =>
      match.replace(captured, "[REDACTED:SECRET]"),
  } as unknown as RedactionPattern,
  // .env file content pattern (KEY=VALUE)
  {
    category: "ENV_FILE",
    pattern: /^([A-Z_]{2,}(?:_KEY|_SECRET|_TOKEN|_PASSWORD|_PASS|_API|_CREDENTIAL)[A-Z_]*)\s*=\s*(.+)$/gm,
    replacement: (match: string, key: string, val: string) =>
      match.replace(val, "[REDACTED:SECRET]"),
  } as unknown as RedactionPattern,
  // Email addresses
  {
    category: "EMAIL",
    pattern: /\b[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}\b/g,
    replacement: "[REDACTED:EMAIL]",
  },
  // RFC 1918 private IPs
  {
    category: "PRIVATE_IP",
    pattern: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3})\b/g,
    replacement: "[REDACTED:IP]",
  },
];

// ─── Sanitize ─────────────────────────────────────────────────────────────────

export function sanitize(input: string): SanitizeResult {
  const counts: Record<string, number> = {};
  let text = input;

  for (const { category, pattern, replacement } of REDACTION_PATTERNS) {
    const before = text;

    if (typeof replacement === "function") {
      // Function replacements: count matches first
      const matches = [...text.matchAll(pattern)];
      if (matches.length > 0) {
        counts[category] = (counts[category] ?? 0) + matches.length;
        text = text.replace(pattern, replacement as (...args: string[]) => string);
      }
    } else {
      const matches = [...text.matchAll(pattern)];
      if (matches.length > 0) {
        counts[category] = (counts[category] ?? 0) + matches.length;
        text = text.replace(pattern, replacement);
      }
    }

    // Reset lastIndex if global flag used
    pattern.lastIndex = 0;
  }

  const redactions: RedactionSummary[] = Object.entries(counts).map(
    ([category, count]) => ({ category, count })
  );

  return { sanitized: text, redactions };
}

// ─── Sanitize Multiple Fields ─────────────────────────────────────────────────

export function sanitizeFields<T extends Record<string, unknown>>(
  obj: T,
  fields: (keyof T)[]
): { sanitized: T; redactions: RedactionSummary[] } {
  const result = { ...obj };
  const allRedactions: RedactionSummary[] = [];

  for (const field of fields) {
    const value = result[field];
    if (typeof value === "string") {
      const { sanitized, redactions } = sanitize(value);
      (result as Record<string, unknown>)[field as string] = sanitized;
      allRedactions.push(...redactions);
    }
  }

  // Merge redactions by category
  const merged: Record<string, number> = {};
  for (const { category, count } of allRedactions) {
    merged[category] = (merged[category] ?? 0) + count;
  }

  return {
    sanitized: result,
    redactions: Object.entries(merged).map(([category, count]) => ({ category, count })),
  };
}

// ─── Format Redaction Summary for Display ────────────────────────────────────

export function formatRedactionSummary(redactions: RedactionSummary[]): string {
  if (redactions.length === 0) return "";
  return redactions.map((r) => `${r.category}(${r.count})`).join(", ");
}
