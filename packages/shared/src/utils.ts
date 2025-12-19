import { MIR_ID_PATTERN } from "./constants.js";

/**
 * Generates a unique request ID prefixed with "req_" followed by 20 random hex characters.
 */
export function generateRequestId(): string {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `req_${hex}`;
}

export interface ParsedMirId {
  year: number;
  sequence: number;
  raw: string;
}

/**
 * Validates a MIR ID string and extracts the year and sequence number.
 * Returns null if the ID does not match the expected format MIR-YYYY-NNNNN.
 */
export function parseMirId(id: string): ParsedMirId | null {
  if (!MIR_ID_PATTERN.test(id)) {
    return null;
  }

  const parts = id.split("-");
  const year = parseInt(parts[1], 10);
  const sequence = parseInt(parts[2], 10);

  return { year, sequence, raw: id };
}

/**
 * Formats a year and sequence number into a MIR ID string.
 * Year is left as-is; sequence is zero-padded to 5 digits.
 *
 * @example formatMirId(2024, 42) => "MIR-2024-00042"
 */
export function formatMirId(year: number, seq: number): string {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new RangeError(`Year must be a 4-digit integer, got: ${year}`);
  }
  if (!Number.isInteger(seq) || seq < 0 || seq > 99999) {
    throw new RangeError(`Sequence must be between 0 and 99999, got: ${seq}`);
  }

  const paddedSeq = seq.toString().padStart(5, "0");
  return `MIR-${year}-${paddedSeq}`;
}

/**
 * Converts arbitrary text into a URL-safe slug.
 * Lowercases, replaces whitespace runs with dashes, strips non-alphanumeric characters
 * (except dashes), and trims leading/trailing dashes.
 *
 * @example slugify("Code Hallucination!") => "code-hallucination"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
