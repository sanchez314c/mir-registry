import { z } from "zod";
import { AGENT_PLATFORMS, BEHAVIOR_CATEGORIES, PROVIDERS } from "./constants.js";

// ─── Incident Submission ──────────────────────────────────────────────────────

export const incidentSubmissionSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be 200 characters or fewer"),

  model_identifier: z
    .string()
    .min(1, "Model identifier is required")
    .describe("e.g. claude-sonnet-4-5, gpt-4o, gemini-1.5-pro"),

  provider: z.enum(PROVIDERS),

  agent: z.enum(AGENT_PLATFORMS),

  category: z.enum(
    Object.keys(BEHAVIOR_CATEGORIES) as [
      keyof typeof BEHAVIOR_CATEGORIES,
      ...Array<keyof typeof BEHAVIOR_CATEGORIES>,
    ]
  ),

  severity: z
    .number()
    .int()
    .min(1, "Severity must be at least 1")
    .max(5, "Severity must be at most 5"),

  description: z
    .string()
    .max(10000, "Description must be 10,000 characters or fewer")
    .optional(),

  reproduction_steps: z
    .string()
    .max(5000, "Reproduction steps must be 5,000 characters or fewer")
    .optional(),

  code_context: z
    .object({
      prompt_snippet: z
        .string()
        .max(2000, "Prompt snippet must be 2,000 characters or fewer"),
      response_snippet: z
        .string()
        .max(2000, "Response snippet must be 2,000 characters or fewer"),
    })
    .optional(),

  agent_version: z.string().optional(),

  os_platform: z.string().optional(),

  anonymous: z.boolean().default(true),
});

// ─── Incident Update ──────────────────────────────────────────────────────────

export const incidentUpdateSchema = z.object({
  description: z
    .string()
    .max(10000, "Description must be 10,000 characters or fewer")
    .optional(),

  reproduction_steps: z
    .string()
    .max(5000, "Reproduction steps must be 5,000 characters or fewer")
    .optional(),

  severity: z
    .number()
    .int()
    .min(1, "Severity must be at least 1")
    .max(5, "Severity must be at most 5")
    .optional(),
});

// ─── Incident Query ───────────────────────────────────────────────────────────

export const incidentQuerySchema = z.object({
  model_id: z.string().optional(),

  severity: z
    .union([
      z.literal("1"),
      z.literal("2"),
      z.literal("3"),
      z.literal("4"),
      z.literal("5"),
    ])
    .transform((v) => parseInt(v, 10))
    .optional(),

  category: z
    .enum(
      Object.keys(BEHAVIOR_CATEGORIES) as [
        keyof typeof BEHAVIOR_CATEGORIES,
        ...Array<keyof typeof BEHAVIOR_CATEGORIES>,
      ]
    )
    .optional(),

  agent: z.enum(AGENT_PLATFORMS).optional(),

  confirmed: z
    .union([z.literal("true"), z.literal("false")])
    .transform((v) => v === "true")
    .optional(),

  since: z.string().datetime({ offset: true }).optional(),

  until: z.string().datetime({ offset: true }).optional(),

  q: z.string().optional(),

  limit: z
    .union([z.string(), z.number()])
    .transform((v) => (typeof v === "string" ? parseInt(v, 10) : v))
    .pipe(
      z.number().int().min(1, "Limit must be at least 1").max(100, "Limit must be at most 100")
    )
    .default(25),

  cursor: z.string().optional(),

  sort: z
    .enum([
      "created_at_desc",
      "created_at_asc",
      "severity_desc",
      "severity_asc",
      "confirmation_count_desc",
    ])
    .default("created_at_desc"),
});

// ─── Confirmation ─────────────────────────────────────────────────────────────

export const confirmationSchema = z.object({
  confirmation_type: z.enum(["confirm", "dispute", "cannot-reproduce"]),

  severity_vote: z
    .number()
    .int()
    .min(1, "Severity vote must be at least 1")
    .max(5, "Severity vote must be at most 5")
    .optional(),

  notes: z
    .string()
    .max(2000, "Notes must be 2,000 characters or fewer")
    .optional(),
});

// ─── API Key ──────────────────────────────────────────────────────────────────

export const apiKeyCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name must be 100 characters or fewer"),

  scopes: z
    .array(z.enum(["read", "submit", "admin"]))
    .min(1, "At least one scope is required"),
});

// ─── Search Query ─────────────────────────────────────────────────────────────

export const searchQuerySchema = z.object({
  q: z.string().min(2, "Search query must be at least 2 characters"),

  model_id: z.string().optional(),

  severity: z
    .union([
      z.literal("1"),
      z.literal("2"),
      z.literal("3"),
      z.literal("4"),
      z.literal("5"),
    ])
    .transform((v) => parseInt(v, 10))
    .optional(),

  category: z
    .enum(
      Object.keys(BEHAVIOR_CATEGORIES) as [
        keyof typeof BEHAVIOR_CATEGORIES,
        ...Array<keyof typeof BEHAVIOR_CATEGORIES>,
      ]
    )
    .optional(),

  agent: z.enum(AGENT_PLATFORMS).optional(),

  confirmed: z
    .union([z.literal("true"), z.literal("false")])
    .transform((v) => v === "true")
    .optional(),

  since: z.string().datetime({ offset: true }).optional(),

  until: z.string().datetime({ offset: true }).optional(),

  limit: z
    .union([z.string(), z.number()])
    .transform((v) => (typeof v === "string" ? parseInt(v, 10) : v))
    .pipe(
      z.number().int().min(1, "Limit must be at least 1").max(100, "Limit must be at most 100")
    )
    .default(25),

  cursor: z.string().optional(),

  sort: z
    .enum([
      "created_at_desc",
      "created_at_asc",
      "severity_desc",
      "severity_asc",
      "confirmation_count_desc",
    ])
    .default("created_at_desc"),
});
