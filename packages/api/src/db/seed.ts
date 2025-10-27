import "dotenv/config";
import { db } from "./index.js";
import {
  providers,
  models,
  taxonomyVersions,
  taxonomyCategories,
} from "./schema.js";
import { BEHAVIOR_CATEGORIES } from "@mir/shared";

async function seed() {
  console.log("Seeding database...");

  // ── Providers ─────────────────────────────────────────────────────────────
  console.log("Inserting providers...");
  const providerRows = await db
    .insert(providers)
    .values([
      {
        slug: "anthropic",
        name: "Anthropic",
        website: "https://www.anthropic.com",
        hqCountry: "US",
        isOpenSource: false,
        foundedYear: 2021,
      },
      {
        slug: "openai",
        name: "OpenAI",
        website: "https://openai.com",
        hqCountry: "US",
        isOpenSource: false,
        foundedYear: 2015,
      },
      {
        slug: "google",
        name: "Google DeepMind",
        website: "https://deepmind.google",
        hqCountry: "US",
        isOpenSource: false,
        foundedYear: 2010,
      },
      {
        slug: "mistral",
        name: "Mistral AI",
        website: "https://mistral.ai",
        hqCountry: "FR",
        isOpenSource: true,
        foundedYear: 2023,
      },
      {
        slug: "xai",
        name: "xAI",
        website: "https://x.ai",
        hqCountry: "US",
        isOpenSource: false,
        foundedYear: 2023,
      },
      {
        slug: "meta",
        name: "Meta AI",
        website: "https://ai.meta.com",
        hqCountry: "US",
        isOpenSource: true,
        foundedYear: 2013,
      },
      {
        slug: "cohere",
        name: "Cohere",
        website: "https://cohere.com",
        hqCountry: "CA",
        isOpenSource: false,
        foundedYear: 2019,
      },
    ])
    .onConflictDoNothing()
    .returning();

  const providerMap = new Map(providerRows.map((p) => [p.slug, p.id]));

  // ── Models ────────────────────────────────────────────────────────────────
  console.log("Inserting models...");

  const anthropicId = providerMap.get("anthropic");
  const openaiId = providerMap.get("openai");
  const googleId = providerMap.get("google");
  const mistralId = providerMap.get("mistral");
  const xaiId = providerMap.get("xai");
  const metaId = providerMap.get("meta");
  const cohereId = providerMap.get("cohere");

  const modelValues = [
    // Anthropic
    ...(anthropicId
      ? [
          {
            providerId: anthropicId,
            slug: "claude-3-5-sonnet",
            displayName: "Claude 3.5 Sonnet",
            family: "claude-3",
            versionTag: "20241022",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "claude-3-5-sonnet-20241022",
            releaseDate: "2024-10-22",
            trainingCutoff: "2024-04-01",
          },
          {
            providerId: anthropicId,
            slug: "claude-3-5-haiku",
            displayName: "Claude 3.5 Haiku",
            family: "claude-3",
            versionTag: "20241022",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "claude-3-5-haiku-20241022",
            releaseDate: "2024-11-04",
            trainingCutoff: "2024-07-01",
          },
          {
            providerId: anthropicId,
            slug: "claude-3-opus",
            displayName: "Claude 3 Opus",
            family: "claude-3",
            versionTag: "20240229",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "claude-3-opus-20240229",
            releaseDate: "2024-03-04",
            trainingCutoff: "2023-08-01",
          },
          {
            providerId: anthropicId,
            slug: "claude-sonnet-4",
            displayName: "Claude Sonnet 4",
            family: "claude-4",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "claude-sonnet-4-5",
            releaseDate: "2025-07-22",
            trainingCutoff: "2025-04-01",
          },
        ]
      : []),
    // OpenAI
    ...(openaiId
      ? [
          {
            providerId: openaiId,
            slug: "gpt-4o",
            displayName: "GPT-4o",
            family: "gpt-4",
            contextWindow: 128000,
            isMultimodal: true,
            apiIdentifier: "gpt-4o",
            releaseDate: "2024-05-13",
            trainingCutoff: "2023-10-01",
          },
          {
            providerId: openaiId,
            slug: "gpt-4o-mini",
            displayName: "GPT-4o Mini",
            family: "gpt-4",
            contextWindow: 128000,
            isMultimodal: true,
            apiIdentifier: "gpt-4o-mini",
            releaseDate: "2024-07-18",
            trainingCutoff: "2023-10-01",
          },
          {
            providerId: openaiId,
            slug: "o1",
            displayName: "o1",
            family: "o-series",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "o1",
            releaseDate: "2024-12-05",
            trainingCutoff: "2023-10-01",
          },
          {
            providerId: openaiId,
            slug: "o3",
            displayName: "o3",
            family: "o-series",
            contextWindow: 200000,
            isMultimodal: true,
            apiIdentifier: "o3",
            releaseDate: "2025-04-16",
            trainingCutoff: "2024-06-01",
          },
        ]
      : []),
    // Google
    ...(googleId
      ? [
          {
            providerId: googleId,
            slug: "gemini-2-0-flash",
            displayName: "Gemini 2.0 Flash",
            family: "gemini-2",
            contextWindow: 1048576,
            isMultimodal: true,
            apiIdentifier: "gemini-2.0-flash",
            releaseDate: "2025-02-05",
            trainingCutoff: "2025-01-01",
          },
          {
            providerId: googleId,
            slug: "gemini-2-5-pro",
            displayName: "Gemini 2.5 Pro",
            family: "gemini-2",
            contextWindow: 1048576,
            isMultimodal: true,
            apiIdentifier: "gemini-2.5-pro-preview-06-05",
            releaseDate: "2025-06-05",
            trainingCutoff: "2025-01-01",
          },
        ]
      : []),
    // Mistral
    ...(mistralId
      ? [
          {
            providerId: mistralId,
            slug: "mistral-large-2",
            displayName: "Mistral Large 2",
            family: "mistral-large",
            contextWindow: 128000,
            isOpenWeights: true,
            apiIdentifier: "mistral-large-2407",
            releaseDate: "2024-07-24",
            trainingCutoff: "2024-04-01",
          },
          {
            providerId: mistralId,
            slug: "codestral",
            displayName: "Codestral",
            family: "codestral",
            contextWindow: 32768,
            isOpenWeights: false,
            apiIdentifier: "codestral-2501",
            releaseDate: "2025-01-13",
            trainingCutoff: "2024-10-01",
          },
        ]
      : []),
    // xAI
    ...(xaiId
      ? [
          {
            providerId: xaiId,
            slug: "grok-3",
            displayName: "Grok 3",
            family: "grok",
            contextWindow: 131072,
            isMultimodal: true,
            apiIdentifier: "grok-3",
            releaseDate: "2025-02-17",
            trainingCutoff: "2025-01-01",
          },
          {
            providerId: xaiId,
            slug: "grok-3-mini",
            displayName: "Grok 3 Mini",
            family: "grok",
            contextWindow: 131072,
            apiIdentifier: "grok-3-mini",
            releaseDate: "2025-02-17",
            trainingCutoff: "2025-01-01",
          },
        ]
      : []),
    // Meta
    ...(metaId
      ? [
          {
            providerId: metaId,
            slug: "llama-3-3-70b",
            displayName: "Llama 3.3 70B",
            family: "llama-3",
            parameterCount: 70000000000,
            contextWindow: 128000,
            isOpenWeights: true,
            apiIdentifier: "meta-llama/Llama-3.3-70B-Instruct",
            releaseDate: "2024-12-06",
            trainingCutoff: "2023-12-01",
          },
          {
            providerId: metaId,
            slug: "llama-4-scout",
            displayName: "Llama 4 Scout",
            family: "llama-4",
            contextWindow: 10000000,
            isMultimodal: true,
            isOpenWeights: true,
            apiIdentifier: "meta-llama/Llama-4-Scout-17B-16E-Instruct",
            releaseDate: "2025-04-05",
            trainingCutoff: "2025-02-01",
          },
        ]
      : []),
    // Cohere
    ...(cohereId
      ? [
          {
            providerId: cohereId,
            slug: "command-r-plus",
            displayName: "Command R+",
            family: "command-r",
            contextWindow: 128000,
            apiIdentifier: "command-r-plus-08-2024",
            releaseDate: "2024-08-30",
            trainingCutoff: "2024-03-01",
          },
          {
            providerId: cohereId,
            slug: "command-a",
            displayName: "Command A",
            family: "command",
            contextWindow: 256000,
            apiIdentifier: "command-a-03-2025",
            releaseDate: "2025-03-13",
            trainingCutoff: "2024-10-01",
          },
        ]
      : []),
  ];

  await db.insert(models).values(modelValues).onConflictDoNothing();

  // ── Taxonomy v1 ───────────────────────────────────────────────────────────
  console.log("Inserting taxonomy v1...");
  const [taxVersion] = await db
    .insert(taxonomyVersions)
    .values({
      version: "1.0",
      publishedAt: new Date("2024-01-01"),
      notes: "Initial MIR taxonomy — 15 behavior categories",
    })
    .onConflictDoNothing()
    .returning();

  if (taxVersion) {
    const categoryEntries = Object.values(BEHAVIOR_CATEGORIES).map(
      (cat, idx) => ({
        taxonomyVerId: taxVersion.id,
        slug: cat.slug,
        label: cat.label,
        description: cat.description,
        sortOrder: idx,
      })
    );

    await db
      .insert(taxonomyCategories)
      .values(categoryEntries)
      .onConflictDoNothing();
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
