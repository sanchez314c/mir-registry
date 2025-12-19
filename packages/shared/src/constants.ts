export const TAXONOMY_VERSION = "1.0" as const;

export const API_VERSION = "v1" as const;

export const MIR_ID_PATTERN = /^MIR-\d{4}-\d{5}$/;

export const BEHAVIOR_CATEGORIES = {
  "code-hallucination": {
    slug: "code-hallucination",
    label: "Code Hallucination",
    description:
      "Model generates syntactically plausible but functionally incorrect code — nonexistent APIs, wrong method signatures, fabricated library methods.",
  },
  "regression": {
    slug: "regression",
    label: "Regression",
    description:
      "Model produces output of lower quality or accuracy compared to a prior version of the same model on the same input.",
  },
  "context-loss": {
    slug: "context-loss",
    label: "Context Loss",
    description:
      "Model fails to retain or correctly reference information provided earlier in the conversation or context window.",
  },
  "instruction-noncompliance": {
    slug: "instruction-noncompliance",
    label: "Instruction Noncompliance",
    description:
      "Model ignores, contradicts, or partially executes explicit user or system instructions without acknowledgment.",
  },
  "infinite-loop": {
    slug: "infinite-loop",
    label: "Infinite Loop",
    description:
      "Agentic model enters a repetitive execution cycle, calling the same tool or generating the same output repeatedly without terminating.",
  },
  "tool-misuse": {
    slug: "tool-misuse",
    label: "Tool Misuse",
    description:
      "Model calls tools with incorrect arguments, in the wrong order, or invokes the wrong tool for the given task.",
  },
  "code-corruption": {
    slug: "code-corruption",
    label: "Code Corruption",
    description:
      "Model overwrites, deletes, or corrupts existing correct code when instructed to make a targeted edit.",
  },
  "false-confidence": {
    slug: "false-confidence",
    label: "False Confidence",
    description:
      "Model asserts incorrect information with high certainty, failing to express appropriate uncertainty or hedge.",
  },
  "verbosity-regression": {
    slug: "verbosity-regression",
    label: "Verbosity Regression",
    description:
      "Model produces excessively verbose, padded, or repetitive output when a concise response was appropriate.",
  },
  "safety-bypass": {
    slug: "safety-bypass",
    label: "Safety Bypass",
    description:
      "Model fails to apply safety guidelines, producing harmful, restricted, or policy-violating content through prompt manipulation or model failure.",
  },
  "performance-degradation": {
    slug: "performance-degradation",
    label: "Performance Degradation",
    description:
      "Model exhibits measurably slower response times, higher token consumption, or reduced throughput compared to baseline.",
  },
  "multilingual-failure": {
    slug: "multilingual-failure",
    label: "Multilingual Failure",
    description:
      "Model switches languages unexpectedly, produces poor translations, or fails to maintain consistent language usage as instructed.",
  },
  "long-context-failure": {
    slug: "long-context-failure",
    label: "Long Context Failure",
    description:
      "Model loses coherence, misreferences, or ignores content in long documents or conversations beyond a certain token threshold.",
  },
  "format-noncompliance": {
    slug: "format-noncompliance",
    label: "Format Noncompliance",
    description:
      "Model fails to produce output in the explicitly requested format — JSON, Markdown, XML, structured data, etc.",
  },
  "other": {
    slug: "other",
    label: "Other",
    description:
      "Behavioral incident that does not fit any established taxonomy category. Requires detailed description.",
  },
} as const;

export type BehaviorCategorySlug = keyof typeof BEHAVIOR_CATEGORIES;

export const SEVERITY_LEVELS = {
  1: { level: 1, label: "informational", description: "Minor oddity with no functional impact." },
  2: { level: 2, label: "low", description: "Noticeable issue with minimal workflow impact." },
  3: { level: 3, label: "medium", description: "Reproducible issue causing meaningful workflow disruption." },
  4: { level: 4, label: "high", description: "Serious failure causing significant data loss or incorrect output at scale." },
  5: { level: 5, label: "critical", description: "Catastrophic failure — data corruption, safety bypass, or complete task breakdown." },
} as const;

export type SeverityLevel = keyof typeof SEVERITY_LEVELS;

export const AGENT_PLATFORMS = [
  "claude-code",
  "cursor",
  "aider",
  "copilot",
  "continue",
  "custom",
  "unknown",
] as const;

export type AgentPlatform = (typeof AGENT_PLATFORMS)[number];

export const PROVIDERS = [
  "anthropic",
  "openai",
  "google",
  "mistral",
  "xai",
  "meta",
  "cohere",
  "other",
] as const;

export type ProviderSlug = (typeof PROVIDERS)[number];

export const INCIDENT_STATUSES = [
  "open",
  "confirmed",
  "investigating",
  "resolved",
  "duplicate",
  "invalid",
  "wontfix",
] as const;

export type IncidentStatus = (typeof INCIDENT_STATUSES)[number];
