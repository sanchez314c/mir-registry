import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  smallint,
  bigint,
  integer,
  date,
  timestamp,
  numeric,
  jsonb,
  bigserial,
  smallserial,
  char,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// ─── providers ───────────────────────────────────────────────────────────────

export const providers = pgTable("providers", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  website: text("website"),
  hqCountry: char("hq_country", { length: 2 }),
  isOpenSource: boolean("is_open_source").default(false),
  foundedYear: smallint("founded_year"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─── models ──────────────────────────────────────────────────────────────────

export const models = pgTable(
  "models",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    providerId: uuid("provider_id")
      .notNull()
      .references(() => providers.id, { onDelete: "restrict" }),
    slug: varchar("slug", { length: 128 }).notNull(),
    displayName: varchar("display_name", { length: 255 }).notNull(),
    family: varchar("family", { length: 128 }),
    versionTag: varchar("version_tag", { length: 64 }),
    parameterCount: bigint("parameter_count", { mode: "number" }),
    contextWindow: integer("context_window"),
    isMultimodal: boolean("is_multimodal").default(false),
    isOpenWeights: boolean("is_open_weights").default(false),
    trainingCutoff: date("training_cutoff"),
    releaseDate: date("release_date"),
    deprecatedAt: date("deprecated_at"),
    apiIdentifier: varchar("api_identifier", { length: 255 }),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (t) => ({
    providerSlugUniq: uniqueIndex("models_provider_slug_uniq").on(
      t.providerId,
      t.slug
    ),
    providerIdIdx: index("models_provider_id_idx").on(t.providerId),
  })
);

// ─── taxonomy_versions ───────────────────────────────────────────────────────

export const taxonomyVersions = pgTable("taxonomy_versions", {
  id: smallserial("id").primaryKey(),
  version: varchar("version", { length: 16 }).notNull().unique(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  notes: text("notes"),
});

// ─── taxonomy_categories ─────────────────────────────────────────────────────

export const taxonomyCategories = pgTable(
  "taxonomy_categories",
  {
    id: smallserial("id").primaryKey(),
    taxonomyVerId: smallint("taxonomy_ver_id")
      .notNull()
      .references(() => taxonomyVersions.id, { onDelete: "restrict" }),
    slug: varchar("slug", { length: 64 }).notNull(),
    parentSlug: varchar("parent_slug", { length: 64 }),
    label: varchar("label", { length: 128 }).notNull(),
    description: text("description"),
    examples: text("examples"),
    sortOrder: smallint("sort_order"),
    deprecated: boolean("deprecated").default(false),
  },
  (t) => ({
    taxonomyVersionSlugUniq: uniqueIndex("taxonomy_ver_slug_uniq").on(
      t.taxonomyVerId,
      t.slug
    ),
  })
);

// ─── users ───────────────────────────────────────────────────────────────────

export const users = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  pseudonymHash: varchar("pseudonym_hash", { length: 64 }).notNull().unique(),
  emailHash: varchar("email_hash", { length: 64 }),
  displayName: varchar("display_name", { length: 128 }),
  accountType: varchar("account_type", { length: 20 }).default("community"),
  apiKeyHash: varchar("api_key_hash", { length: 64 }),
  submissionCount: integer("submission_count").default(0),
  reputationScore: numeric("reputation_score", { precision: 5, scale: 2 }).default("50"),
  countryCode: char("country_code", { length: 2 }),
  emailVerified: boolean("email_verified").default(false),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
  gdprErasureAt: timestamp("gdpr_erasure_at", { withTimezone: true }),
});

// ─── incidents ───────────────────────────────────────────────────────────────

export const incidents = pgTable(
  "incidents",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    mirId: varchar("mir_id", { length: 20 }).unique(),
    modelId: uuid("model_id").references(() => models.id, {
      onDelete: "set null",
    }),
    providerId: uuid("provider_id").references(() => providers.id, {
      onDelete: "set null",
    }),
    reporterId: uuid("reporter_id").references(() => users.id, {
      onDelete: "set null",
    }),
    taxonomyVerId: smallint("taxonomy_ver_id").references(
      () => taxonomyVersions.id,
      { onDelete: "restrict" }
    ),
    categorySlug: varchar("category_slug", { length: 64 }),
    subcategorySlug: varchar("subcategory_slug", { length: 64 }),
    severityReported: smallint("severity_reported"),
    severityComputed: numeric("severity_computed", { precision: 3, scale: 1 }),
    agent: varchar("agent", { length: 64 }),
    agentVersion: varchar("agent_version", { length: 64 }),
    cliVersion: varchar("cli_version", { length: 64 }),
    title: varchar("title", { length: 200 }).notNull(),
    description: text("description"),
    reproductionSteps: text("reproduction_steps"),
    hasCodeContext: boolean("has_code_context").default(false),
    osType: varchar("os_type", { length: 16 }),
    submitterCountry: char("submitter_country", { length: 2 }),
    status: varchar("status", { length: 20 }).default("open"),
    duplicateOf: uuid("duplicate_of"),
    confirmationCount: integer("confirmation_count").default(0),
    disputeCount: integer("dispute_count").default(0),
    modelIdentifierRaw: varchar("model_identifier_raw", { length: 255 }),
    modelVersionRaw: varchar("model_version_raw", { length: 128 }),
    unknownModelFlag: boolean("unknown_model_flag").default(false),
    occurredAt: timestamp("occurred_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
    resolutionNotes: text("resolution_notes"),
  },
  (t) => ({
    modelIdIdx: index("incidents_model_id_idx").on(t.modelId),
    providerIdIdx: index("incidents_provider_id_idx").on(t.providerId),
    statusIdx: index("incidents_status_idx").on(t.status),
    createdAtIdx: index("incidents_created_at_idx").on(t.createdAt),
    fulltextIdx: index("incidents_fulltext_idx").using(
      "gin",
      sql`to_tsvector('english', coalesce(${t.title}, '') || ' ' || coalesce(${t.description}, ''))`
    ),
  })
);

// ─── incident_code_context ───────────────────────────────────────────────────

export const incidentCodeContext = pgTable("incident_code_context", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  incidentId: uuid("incident_id")
    .notNull()
    .unique()
    .references(() => incidents.id, { onDelete: "cascade" }),
  promptSnippet: text("prompt_snippet"),
  responseSnippet: text("response_snippet"),
  redactionLog: jsonb("redaction_log"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).default(
    sql`now()`
  ),
});

// ─── confirmations ───────────────────────────────────────────────────────────

export const confirmations = pgTable(
  "confirmations",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    incidentId: uuid("incident_id")
      .notNull()
      .references(() => incidents.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    confirmationType: varchar("confirmation_type", { length: 20 }),
    severityVote: smallint("severity_vote"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (t) => ({
    incidentUserUniq: uniqueIndex("confirmations_incident_user_uniq").on(
      t.incidentId,
      t.userId
    ),
    incidentIdIdx: index("confirmations_incident_id_idx").on(t.incidentId),
  })
);

// ─── incident_embeddings ─────────────────────────────────────────────────────

export const incidentEmbeddings = pgTable("incident_embeddings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  incidentId: uuid("incident_id")
    .notNull()
    .unique()
    .references(() => incidents.id, { onDelete: "cascade" }),
  // text type as placeholder; swap to vector(1536) once pgvector is confirmed
  embedding: text("embedding"),
  embeddingModel: varchar("embedding_model", { length: 128 }).default(
    "text-embedding-3-small"
  ),
  generatedAt: timestamp("generated_at", { withTimezone: true }),
});

// ─── duplicate_candidates ────────────────────────────────────────────────────

export const duplicateCandidates = pgTable(
  "duplicate_candidates",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    incidentId: uuid("incident_id")
      .notNull()
      .references(() => incidents.id, { onDelete: "cascade" }),
    candidateId: uuid("candidate_id")
      .notNull()
      .references(() => incidents.id, { onDelete: "cascade" }),
    similarity: numeric("similarity", { precision: 5, scale: 4 }),
    reviewed: boolean("reviewed").default(false),
    outcome: varchar("outcome", { length: 20 }),
    reviewedBy: uuid("reviewed_by").references(() => users.id, {
      onDelete: "set null",
    }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (t) => ({
    incidentCandidateUniq: uniqueIndex("dup_candidates_pair_uniq").on(
      t.incidentId,
      t.candidateId
    ),
  })
);

// ─── model_health_snapshots ──────────────────────────────────────────────────

export const modelHealthSnapshots = pgTable("model_health_snapshots", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  modelId: uuid("model_id")
    .notNull()
    .references(() => models.id, { onDelete: "cascade" }),
  snapshotAt: timestamp("snapshot_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
  totalIncidents: integer("total_incidents"),
  openIncidents: integer("open_incidents"),
  confirmedIncidents: integer("confirmed_incidents"),
  resolvedIncidents: integer("resolved_incidents"),
  avgSeverity: numeric("avg_severity", { precision: 3, scale: 1 }),
  p95Severity: numeric("p95_severity", { precision: 3, scale: 1 }),
  healthScore: numeric("health_score", { precision: 5, scale: 2 }),
  scoreComponents: jsonb("score_components"),
  incidents30d: integer("incidents_30d"),
  incidents7d: integer("incidents_7d"),
  trendDirection: varchar("trend_direction", { length: 8 }),
});

// ─── api_keys ────────────────────────────────────────────────────────────────

export const apiKeys = pgTable("api_keys", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 128 }).notNull(),
  keyPrefix: varchar("key_prefix", { length: 8 }).notNull(),
  keyHash: varchar("key_hash", { length: 128 }).notNull(),
  scopes: text("scopes")
    .array()
    .default(sql`ARRAY['submit:incident','read:incidents']`),
  lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  revoked: boolean("revoked").default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─── audit_events ─────────────────────────────────────────────────────────────

export const auditEvents = pgTable(
  "audit_events",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    eventType: varchar("event_type", { length: 64 }).notNull(),
    actorId: uuid("actor_id"),
    targetTable: varchar("target_table", { length: 64 }),
    targetId: uuid("target_id"),
    changes: jsonb("changes"),
    ipCountry: char("ip_country", { length: 2 }),
    occurredAt: timestamp("occurred_at", { withTimezone: true })
      .notNull()
      .default(sql`now()`),
  },
  (t) => ({
    occurredAtIdx: index("audit_events_occurred_at_idx").on(t.occurredAt),
  })
);

// ─── Type exports ─────────────────────────────────────────────────────────────

export type Provider = typeof providers.$inferSelect;
export type NewProvider = typeof providers.$inferInsert;

export type Model = typeof models.$inferSelect;
export type NewModel = typeof models.$inferInsert;

export type TaxonomyVersion = typeof taxonomyVersions.$inferSelect;
export type NewTaxonomyVersion = typeof taxonomyVersions.$inferInsert;

export type TaxonomyCategory = typeof taxonomyCategories.$inferSelect;
export type NewTaxonomyCategory = typeof taxonomyCategories.$inferInsert;

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Incident = typeof incidents.$inferSelect;
export type NewIncident = typeof incidents.$inferInsert;

export type IncidentCodeContext = typeof incidentCodeContext.$inferSelect;
export type NewIncidentCodeContext = typeof incidentCodeContext.$inferInsert;

export type Confirmation = typeof confirmations.$inferSelect;
export type NewConfirmation = typeof confirmations.$inferInsert;

export type IncidentEmbedding = typeof incidentEmbeddings.$inferSelect;
export type NewIncidentEmbedding = typeof incidentEmbeddings.$inferInsert;

export type DuplicateCandidate = typeof duplicateCandidates.$inferSelect;
export type NewDuplicateCandidate = typeof duplicateCandidates.$inferInsert;

export type ModelHealthSnapshot = typeof modelHealthSnapshots.$inferSelect;
export type NewModelHealthSnapshot = typeof modelHealthSnapshots.$inferInsert;

export type ApiKey = typeof apiKeys.$inferSelect;
export type NewApiKey = typeof apiKeys.$inferInsert;

export type AuditEvent = typeof auditEvents.$inferSelect;
export type NewAuditEvent = typeof auditEvents.$inferInsert;
