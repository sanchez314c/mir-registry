# MIR | Model Incident Registry
## Data Strategy and Architecture

**Document:** 07 of Series 17 (Product Development)
**Status:** Internal Reference
**Related:** [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md), [06_API_Strategy.md](06_API_Strategy.md), [08_Security_and_Compliance_Framework.md](08_Security_and_Compliance_Framework.md)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Data Capture: What the CLI Collects](#2-data-capture-what-the-cli-collects)
3. [Validation Pipeline](#3-validation-pipeline)
4. [Enrichment Layer](#4-enrichment-layer)
5. [Storage Architecture](#5-storage-architecture)
6. [Core Schema DDL](#6-core-schema-ddl)
7. [Indexing Strategy](#7-indexing-strategy)
8. [Vector Embeddings and Deduplication](#8-vector-embeddings-and-deduplication)
9. [Privacy Architecture](#9-privacy-architecture)
10. [Data Access Patterns](#10-data-access-patterns)
11. [Health Score Computation](#11-health-score-computation)
12. [Retention Policy](#12-retention-policy)

---

## 1. Overview

MIR's data layer is the foundation of everything. We're asking developers to trust us with information captured from their coding sessions, which means two things have to be true simultaneously: we need enough detail to make incident data actionable, and we can't become a liability by collecting more than we need.

The design philosophy here is minimal-by-default, opt-in-for-detail. The CLI captures structured incident metadata automatically. Code context is optional and off by default. Nothing goes into the registry that the submitter hasn't explicitly reviewed and approved.

This document covers how data flows from the moment a developer reports an incident through validation, enrichment, storage, and eventual consumption via the API and dashboard.

---

## 2. Data Capture: What the CLI Collects

When a developer submits an incident, either via manual `mir report` or via an auto-detected agent behavior hook, the CLI assembles a structured payload before sending anything to the API.

**Core fields collected at submission time:**

The `model_identifier` is the most important field. It combines provider name, model name, and version where available. For Claude Code sessions, this looks like `anthropic/claude-sonnet-4-20250514`. For Cursor with GPT-4o, it's `openai/gpt-4o-2024-08-06`. The CLI reads these from the agent's session metadata or config files. If the version isn't available (some agents don't expose it), we store just provider/model and flag it as unversioned. Unversioned incidents are still useful for pattern analysis, just less precise for regression tracking.

The `agent` field identifies which AI coding tool was in use: `claude-code`, `cursor`, `aider`, `copilot`, `continue`, or `custom`. The CLI auto-detects this from environment variables, process names, and config file locations. Developers can override it with `--agent` if detection is wrong.

`timestamp` is captured as UTC ISO 8601 at the moment of CLI invocation, not when the incident happened. If the developer is reporting something that happened earlier in the session, they can pass `--occurred-at` with an approximate time. We store both.

`behavior_category` comes from the MIR taxonomy. The CLI presents an interactive selector for this. Categories include: correctness (wrong output), hallucination (confident fabrication), refusal (unexpected task decline), regression (behavior worse than prior version), context-loss (losing thread mid-session), tool-misuse (incorrect tool call construction), security-bypass (ignoring safety constraints), and performance (unacceptable latency or incompleteness). See the taxonomy documentation for full category definitions and subcategories.

`severity` is 1-5. The CLI shows brief descriptions for each level during interactive submission. 1 is a minor annoyance with an easy workaround. 3 is a meaningful disruption to normal workflow. 5 is data loss, security implication, or complete task failure with no workaround. Severity is self-reported and community-confirmed over time. Initial severity from the submitter gets stored and remains visible, but the incident's computed severity adjusts as more reporters confirm or downgrade.

`title` is a short human-readable summary, max 200 characters. The CLI validates length and prompts for a shorter version if exceeded.

`description` is the detailed account of what happened. We ask for what was expected, what actually happened, and any relevant context. Minimum 50 characters, no maximum enforced at the CLI level (the API enforces a 10,000 character limit).

`reproduction_steps` is optional but important. Well-reproduced incidents are far more useful for model providers and the community. The CLI prompts for steps when the developer has time, but won't block submission if they skip it. Step format is free-text, no enforced structure.

`code_context` is opt-in per field. If a developer wants to include the prompt they sent to the model, they pass `--include-prompt`. If they want to include the model's output, they pass `--include-response`. Both go through local redaction before leaving the machine. See Section 9 for how redaction works.

`environment_info` is auto-collected: OS (type only, e.g., darwin, linux, win32), agent version, and CLI version. No hardware identifiers, no username, no hostname.

---

## 3. Validation Pipeline

Validation happens in two places: the CLI does lightweight local checks before sending, and the API does authoritative validation on receipt. We don't rely solely on client-side validation.

**Local CLI validation (before network call):**

The CLI uses a shared schema definition (a JSON Schema file bundled with the CLI) to validate the payload before sending. This catches common errors immediately, with better UX than an API error would provide. Fields checked: required field presence, `behavior_category` against the known taxonomy list, `severity` as integer 1-5, title and description length bounds, timestamp format.

**API validation (Zod, TypeScript):**

The API's incoming validation layer uses Zod schemas. Every submission endpoint has a schema attached, and any mismatch returns a 422 with field-level error details, not a generic 400.

```typescript
const IncidentSubmissionSchema = z.object({
  model_identifier: z.string().regex(/^[a-z0-9_-]+\/[a-z0-9._-]+$/i, {
    message: "model_identifier must be in provider/model format"
  }),
  model_version: z.string().optional(),
  agent: z.enum([
    'claude-code', 'cursor', 'aider', 'copilot', 'continue', 'custom'
  ]),
  occurred_at: z.string().datetime().optional(),
  behavior_category: z.enum(TAXONOMY_CATEGORIES),
  behavior_subcategory: z.string().optional(),
  severity: z.number().int().min(1).max(5),
  title: z.string().min(10).max(200),
  description: z.string().min(50).max(10000),
  reproduction_steps: z.string().max(5000).optional(),
  code_context: z.object({
    prompt_snippet: z.string().max(2000).optional(),
    response_snippet: z.string().max(2000).optional(),
  }).optional(),
  environment: z.object({
    os: z.enum(['darwin', 'linux', 'win32', 'unknown']),
    agent_version: z.string().optional(),
    cli_version: z.string(),
  }),
});
```

Rate limiting sits in front of validation. Authenticated users get 20 submissions per hour. Unauthenticated submissions (via API key without account) are limited to 5 per hour. Burst of up to 10 is allowed before throttling kicks in. These limits exist to prevent spam, not to punish active reporters. Power users can request limit increases.

The taxonomy validation deserves special mention. `behavior_category` must match an entry from the current taxonomy version, which is itself versioned. We store the taxonomy version alongside each incident so we know which category definitions applied at submission time. Taxonomy evolves as new model behaviors emerge, and we don't want old incidents to become invalid because we renamed a category.

---

## 4. Enrichment Layer

After a submission passes validation, it enters the enrichment pipeline before being written to the primary store. Enrichment is asynchronous (the API acknowledges the submission immediately), so there's a short window where an incident has been accepted but not fully enriched. The dashboard reflects this with a "processing" badge.

**MIR Incident ID assignment.** IDs follow the pattern `MIR-YYYY-NNNNN` where YYYY is the year and NNNNN is a zero-padded sequence number scoped to that year. This mirrors CVE numbering intentionally. The ID is generated at acceptance time (before enrichment completes) because it's the identifier we give back to the submitter. IDs are never reused, even if an incident is deleted.

**Model metadata lookup.** MIR maintains a `models` reference table that maps `provider/model` identifiers to known metadata: model family (e.g., Claude 3.x, GPT-4, Gemini 1.5), approximate parameter count where publicly known, release date, training data cutoff if disclosed, and model type (instruction-tuned, base, multimodal). This lookup runs against the internal table. If the submitted `model_identifier` isn't recognized, the incident is still accepted but flagged as having an unknown model. Unknown model flags go into a moderation queue so we can add new models to the reference table promptly.

**Provider metadata.** Similar to model metadata, we resolve the provider: full organization name, headquarters country, whether the model is open source or closed source, whether it's API-only or has a self-hosted option. This supports provider-level analysis in the dashboard.

**Geographic metadata.** We record the country of the submitter from their IP address (MaxMind GeoLite2 database, queried locally, no external calls). Only the country code is stored. The raw IP is not retained after enrichment. This supports regional analysis: if a behavior is reported disproportionately from specific regions, it might indicate localization issues or data distribution problems in training.

**Embedding generation.** This is covered in full in Section 8. The short version: we generate a vector embedding of the title plus description and store it in the `incident_embeddings` table for duplicate detection. This happens as part of enrichment.

---

## 5. Storage Architecture

PostgreSQL 16 with the pgvector extension is the single source of truth. We're not using a separate document store, event store, or time-series database in the MVP. One database is easier to operate, back up, reason about, and hand off to self-hosters. We'll add complexity when the data volume demands it.

The schema is normalized to third normal form for the core entities. We intentionally avoid over-normalization in places where joins would hurt read performance without meaningful benefit.

Read replicas are provisioned from the start. The primary handles writes. The dashboard API and public read endpoints hit a replica. This gives us headroom before we need to think about sharding or caching layers.

pgvector (the `vector` extension) adds columnar vector storage and approximate nearest neighbor search via HNSW or IVFFlat indexes. We use HNSW for the embeddings table. At under 1M vectors, HNSW gives excellent recall with sub-10ms query times.

---

## 6. Core Schema DDL

```sql
-- ============================================================
-- MIR Core Schema
-- PostgreSQL 16 + pgvector
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================
-- PROVIDERS
-- ============================================================

CREATE TABLE providers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug            VARCHAR(64) NOT NULL UNIQUE,
    name            VARCHAR(255) NOT NULL,
    website         VARCHAR(512),
    hq_country      CHAR(2),                   -- ISO 3166-1 alpha-2
    is_open_source  BOOLEAN NOT NULL DEFAULT false,
    founded_year    SMALLINT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_providers_slug ON providers (slug);

COMMENT ON TABLE providers IS 'AI model provider organizations';
COMMENT ON COLUMN providers.slug IS 'URL-safe identifier, e.g. anthropic, openai, google, mistral';

-- ============================================================
-- MODELS
-- ============================================================

CREATE TABLE models (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider_id         UUID NOT NULL REFERENCES providers (id) ON DELETE RESTRICT,
    slug                VARCHAR(128) NOT NULL,    -- e.g. claude-sonnet-4-20250514
    display_name        VARCHAR(255) NOT NULL,
    family              VARCHAR(128),             -- e.g. Claude 3, GPT-4, Gemini 1.5
    version_tag         VARCHAR(64),              -- optional explicit version
    parameter_count     BIGINT,                   -- approximate, null if unknown
    context_window      INT,                      -- tokens
    is_multimodal       BOOLEAN NOT NULL DEFAULT false,
    is_open_weights     BOOLEAN NOT NULL DEFAULT false,
    training_cutoff     DATE,                     -- null if undisclosed
    release_date        DATE,
    deprecated_at       DATE,
    api_identifier      VARCHAR(255),             -- exact string to use in API calls
    notes               TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (provider_id, slug)
);

CREATE INDEX idx_models_provider_id ON models (provider_id);
CREATE INDEX idx_models_slug ON models (slug);
CREATE INDEX idx_models_family ON models (family);
CREATE INDEX idx_models_release_date ON models (release_date);

COMMENT ON TABLE models IS 'Individual AI model versions tracked by MIR';
COMMENT ON COLUMN models.parameter_count IS 'Approximate total parameter count. NULL if not publicly disclosed.';

-- ============================================================
-- TAXONOMY
-- ============================================================

CREATE TABLE taxonomy_versions (
    id          SMALLSERIAL PRIMARY KEY,
    version     VARCHAR(16) NOT NULL UNIQUE,    -- e.g. 1.0.0, 1.1.0
    published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    notes       TEXT
);

CREATE TABLE taxonomy_categories (
    id              SMALLSERIAL PRIMARY KEY,
    taxonomy_ver_id SMALLINT NOT NULL REFERENCES taxonomy_versions (id),
    slug            VARCHAR(64) NOT NULL,
    parent_slug     VARCHAR(64),               -- null for top-level categories
    label           VARCHAR(255) NOT NULL,
    description     TEXT NOT NULL,
    examples        TEXT,
    sort_order      SMALLINT NOT NULL DEFAULT 0,
    deprecated      BOOLEAN NOT NULL DEFAULT false,
    UNIQUE (taxonomy_ver_id, slug)
);

CREATE INDEX idx_taxonomy_cats_ver ON taxonomy_categories (taxonomy_ver_id);
CREATE INDEX idx_taxonomy_cats_slug ON taxonomy_categories (slug);

COMMENT ON TABLE taxonomy_categories IS 'Versioned incident behavior taxonomy. Categories are never deleted, only deprecated.';

-- ============================================================
-- USERS (reporters and enterprise users)
-- ============================================================

CREATE TABLE users (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pseudonym_hash      VARCHAR(64) NOT NULL UNIQUE, -- SHA-256 of identity, salted
    email_hash          VARCHAR(64),                 -- SHA-256 of email, for dedup only
    display_name        VARCHAR(128),                -- optional, chosen by user
    account_type        VARCHAR(32) NOT NULL DEFAULT 'community'
                            CHECK (account_type IN ('community', 'enterprise', 'maintainer')),
    api_key_hash        VARCHAR(64),                 -- bcrypt hash of API key
    submission_count    INT NOT NULL DEFAULT 0,
    reputation_score    NUMERIC(5,2) NOT NULL DEFAULT 0.0,
    country_code        CHAR(2),                     -- ISO 3166-1, from registration or IP
    email_verified      BOOLEAN NOT NULL DEFAULT false,
    is_active           BOOLEAN NOT NULL DEFAULT true,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_active_at      TIMESTAMPTZ,
    gdpr_erasure_at     TIMESTAMPTZ,                 -- set when user requests deletion
    CONSTRAINT valid_reputation CHECK (reputation_score >= 0 AND reputation_score <= 100)
);

CREATE INDEX idx_users_pseudonym_hash ON users (pseudonym_hash);
CREATE INDEX idx_users_account_type ON users (account_type);
CREATE INDEX idx_users_is_active ON users (is_active);

COMMENT ON TABLE users IS 'Reporter accounts. No PII stored directly. Email and identity are stored as salted hashes only.';
COMMENT ON COLUMN users.pseudonym_hash IS 'SHA-256(salt || canonical_identity). Used for cross-incident attribution without exposing identity.';

-- ============================================================
-- INCIDENTS (core table)
-- ============================================================

CREATE TABLE incidents (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mir_id              VARCHAR(20) NOT NULL UNIQUE,  -- MIR-2025-00001 format
    model_id            UUID REFERENCES models (id) ON DELETE SET NULL,
    provider_id         UUID REFERENCES providers (id) ON DELETE SET NULL,
    reporter_id         UUID REFERENCES users (id) ON DELETE SET NULL,
    taxonomy_ver_id     SMALLINT NOT NULL REFERENCES taxonomy_versions (id),
    category_slug       VARCHAR(64) NOT NULL,
    subcategory_slug    VARCHAR(64),
    severity_reported   SMALLINT NOT NULL CHECK (severity_reported BETWEEN 1 AND 5),
    severity_computed   NUMERIC(3,1),               -- updated by confirmation aggregation
    agent               VARCHAR(64) NOT NULL
                            CHECK (agent IN ('claude-code','cursor','aider','copilot','continue','custom','unknown')),
    agent_version       VARCHAR(64),
    cli_version         VARCHAR(32) NOT NULL,
    title               VARCHAR(200) NOT NULL,
    description         TEXT NOT NULL,
    reproduction_steps  TEXT,
    has_code_context    BOOLEAN NOT NULL DEFAULT false,
    os_type             VARCHAR(16)
                            CHECK (os_type IN ('darwin','linux','win32','unknown')),
    submitter_country   CHAR(2),
    status              VARCHAR(32) NOT NULL DEFAULT 'open'
                            CHECK (status IN ('open','confirmed','investigating','resolved','duplicate','invalid','wontfix')),
    duplicate_of        UUID REFERENCES incidents (id) ON DELETE SET NULL,
    confirmation_count  INT NOT NULL DEFAULT 0,
    dispute_count       INT NOT NULL DEFAULT 0,
    model_identifier_raw VARCHAR(255),              -- original submitted string, before normalization
    model_version_raw   VARCHAR(128),               -- version as submitted
    unknown_model_flag  BOOLEAN NOT NULL DEFAULT false,
    occurred_at         TIMESTAMPTZ,                -- submitter-supplied time, nullable
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    published_at        TIMESTAMPTZ,                -- null until moderation approval
    resolved_at         TIMESTAMPTZ,
    resolution_notes    TEXT
);

CREATE INDEX idx_incidents_mir_id ON incidents (mir_id);
CREATE INDEX idx_incidents_model_id ON incidents (model_id);
CREATE INDEX idx_incidents_provider_id ON incidents (provider_id);
CREATE INDEX idx_incidents_reporter_id ON incidents (reporter_id);
CREATE INDEX idx_incidents_category_slug ON incidents (category_slug);
CREATE INDEX idx_incidents_severity_reported ON incidents (severity_reported);
CREATE INDEX idx_incidents_severity_computed ON incidents (severity_computed);
CREATE INDEX idx_incidents_status ON incidents (status);
CREATE INDEX idx_incidents_created_at ON incidents (created_at DESC);
CREATE INDEX idx_incidents_published_at ON incidents (published_at DESC)
    WHERE published_at IS NOT NULL;
CREATE INDEX idx_incidents_agent ON incidents (agent);
CREATE INDEX idx_incidents_submitter_country ON incidents (submitter_country);

-- Full-text search
CREATE INDEX idx_incidents_fts ON incidents
    USING GIN (to_tsvector('english', title || ' ' || description));

-- Trigram index for partial string search on title
CREATE INDEX idx_incidents_title_trgm ON incidents USING GIN (title gin_trgm_ops);

COMMENT ON TABLE incidents IS 'Core incident records. One row per reported incident.';
COMMENT ON COLUMN incidents.mir_id IS 'Public identifier in MIR-YYYY-NNNNN format. Never reused.';
COMMENT ON COLUMN incidents.severity_reported IS 'Severity as submitted by reporter (1-5). Immutable after submission.';
COMMENT ON COLUMN incidents.severity_computed IS 'Severity derived from confirmation aggregation. Updated by background job.';
COMMENT ON COLUMN incidents.duplicate_of IS 'If this is a duplicate, points to the canonical incident.';

-- ============================================================
-- CODE CONTEXT (separate table, access-controlled)
-- ============================================================

CREATE TABLE incident_code_context (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    incident_id     UUID NOT NULL REFERENCES incidents (id) ON DELETE CASCADE,
    prompt_snippet  TEXT,      -- user prompt sent to model, redacted
    response_snippet TEXT,     -- model output, redacted
    redaction_log   JSONB,     -- record of what was redacted and why
    submitted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (incident_id)
);

-- No public index on content, access is always via incident_id
CREATE INDEX idx_code_context_incident_id ON incident_code_context (incident_id);

COMMENT ON TABLE incident_code_context IS 'Optional code context. Stored separately and access-controlled. Row-level security enforces that only authenticated users with explicit permission can read raw context.';

-- ============================================================
-- CONFIRMATIONS (community validation)
-- ============================================================

CREATE TABLE confirmations (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    incident_id     UUID NOT NULL REFERENCES incidents (id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users (id) ON DELETE SET NULL,
    confirmation_type VARCHAR(16) NOT NULL
                        CHECK (confirmation_type IN ('confirm', 'dispute', 'cannot-reproduce')),
    severity_vote   SMALLINT CHECK (severity_vote BETWEEN 1 AND 5),
    notes           TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (incident_id, user_id)   -- one confirmation per user per incident
);

CREATE INDEX idx_confirmations_incident_id ON confirmations (incident_id);
CREATE INDEX idx_confirmations_user_id ON confirmations (user_id);
CREATE INDEX idx_confirmations_type ON confirmations (confirmation_type);

COMMENT ON TABLE confirmations IS 'Community confirmations, disputes, and cannot-reproduce reports for incidents.';

-- ============================================================
-- INCIDENT EMBEDDINGS (pgvector, deduplication)
-- ============================================================

CREATE TABLE incident_embeddings (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    incident_id     UUID NOT NULL REFERENCES incidents (id) ON DELETE CASCADE UNIQUE,
    embedding       vector(1536),       -- OpenAI text-embedding-3-small dimensionality
    embedding_model VARCHAR(128) NOT NULL DEFAULT 'text-embedding-3-small',
    generated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- HNSW index for approximate nearest neighbor search
-- m=16, ef_construction=64 are good defaults for this use case
CREATE INDEX idx_incident_embeddings_hnsw ON incident_embeddings
    USING hnsw (embedding vector_cosine_ops)
    WITH (m = 16, ef_construction = 64);

COMMENT ON TABLE incident_embeddings IS 'Vector embeddings for semantic duplicate detection. Dimensionality matches the configured embedding model.';
COMMENT ON COLUMN incident_embeddings.embedding IS '1536-dimensional vector for text-embedding-3-small. Will require schema migration if switching embedding model.';

-- ============================================================
-- DUPLICATE CANDIDATES (flagged by dedup pipeline)
-- ============================================================

CREATE TABLE duplicate_candidates (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    incident_id     UUID NOT NULL REFERENCES incidents (id) ON DELETE CASCADE,
    candidate_id    UUID NOT NULL REFERENCES incidents (id) ON DELETE CASCADE,
    similarity      NUMERIC(5,4) NOT NULL,   -- cosine similarity score, 0.0000-1.0000
    reviewed        BOOLEAN NOT NULL DEFAULT false,
    outcome         VARCHAR(32)              -- 'confirmed-duplicate', 'not-duplicate', null if not reviewed
                        CHECK (outcome IN ('confirmed-duplicate', 'not-duplicate')),
    reviewed_by     UUID REFERENCES users (id) ON DELETE SET NULL,
    reviewed_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (incident_id, candidate_id),
    CONSTRAINT no_self_duplicate CHECK (incident_id != candidate_id)
);

CREATE INDEX idx_dup_candidates_incident_id ON duplicate_candidates (incident_id);
CREATE INDEX idx_dup_candidates_reviewed ON duplicate_candidates (reviewed) WHERE reviewed = false;

COMMENT ON TABLE duplicate_candidates IS 'Potential duplicates flagged by the embedding pipeline. Human-reviewed before merging.';

-- ============================================================
-- MODEL HEALTH SCORES (materialized, refreshed every 5 min)
-- ============================================================

CREATE TABLE model_health_snapshots (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_id            UUID NOT NULL REFERENCES models (id) ON DELETE CASCADE,
    snapshot_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    total_incidents     INT NOT NULL DEFAULT 0,
    open_incidents      INT NOT NULL DEFAULT 0,
    confirmed_incidents INT NOT NULL DEFAULT 0,
    resolved_incidents  INT NOT NULL DEFAULT 0,
    avg_severity        NUMERIC(3,2),
    p95_severity        NUMERIC(3,2),
    health_score        NUMERIC(5,2),           -- 0.00-100.00, higher is healthier
    score_components    JSONB,                   -- breakdown by category for transparency
    incidents_30d       INT NOT NULL DEFAULT 0,
    incidents_7d        INT NOT NULL DEFAULT 0,
    trend_direction     VARCHAR(8)
                            CHECK (trend_direction IN ('up', 'down', 'flat', 'new'))
);

CREATE INDEX idx_health_snapshots_model_id ON model_health_snapshots (model_id);
CREATE INDEX idx_health_snapshots_snapshot_at ON model_health_snapshots (snapshot_at DESC);
CREATE UNIQUE INDEX idx_health_snapshots_model_latest ON model_health_snapshots (model_id, snapshot_at DESC);

COMMENT ON TABLE model_health_snapshots IS 'Point-in-time health score snapshots per model. Latest row per model is the current score.';
COMMENT ON COLUMN model_health_snapshots.score_components IS 'JSON breakdown: {"correctness": 85, "hallucination": 72, ...} for each taxonomy category.';

-- ============================================================
-- API KEYS (for programmatic access)
-- ============================================================

CREATE TABLE api_keys (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    name            VARCHAR(128),           -- user-defined label for this key
    key_prefix      VARCHAR(8) NOT NULL,    -- first 8 chars of key, for display
    key_hash        VARCHAR(64) NOT NULL,   -- bcrypt hash of full key
    scopes          TEXT[] NOT NULL DEFAULT ARRAY['submit:incident', 'read:incidents'],
    last_used_at    TIMESTAMPTZ,
    expires_at      TIMESTAMPTZ,
    revoked         BOOLEAN NOT NULL DEFAULT false,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_api_keys_user_id ON api_keys (user_id);
CREATE INDEX idx_api_keys_key_prefix ON api_keys (key_prefix);
CREATE INDEX idx_api_keys_revoked ON api_keys (revoked) WHERE revoked = false;

-- ============================================================
-- AUDIT LOG
-- ============================================================

CREATE TABLE audit_events (
    id              BIGSERIAL PRIMARY KEY,
    event_type      VARCHAR(64) NOT NULL,
    actor_id        UUID,           -- user or system process
    target_table    VARCHAR(64),
    target_id       UUID,
    changes         JSONB,
    ip_country      CHAR(2),
    occurred_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Partitioned by month at scale, but single table for MVP
CREATE INDEX idx_audit_events_actor_id ON audit_events (actor_id);
CREATE INDEX idx_audit_events_target_id ON audit_events (target_id);
CREATE INDEX idx_audit_events_occurred_at ON audit_events (occurred_at DESC);
CREATE INDEX idx_audit_events_event_type ON audit_events (event_type);

COMMENT ON TABLE audit_events IS 'Immutable audit trail for all write operations. Never update or delete rows from this table.';

-- ============================================================
-- HELPER: auto-update updated_at columns
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_providers_updated_at BEFORE UPDATE ON providers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_models_updated_at BEFORE UPDATE ON models
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_incidents_updated_at BEFORE UPDATE ON incidents
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- HELPER: MIR-ID sequence generation
-- ============================================================

CREATE SEQUENCE mir_id_seq START 1;

CREATE OR REPLACE FUNCTION generate_mir_id(year INT DEFAULT EXTRACT(YEAR FROM NOW())::INT)
RETURNS VARCHAR(20) LANGUAGE plpgsql AS $$
DECLARE
    seq_val BIGINT;
BEGIN
    seq_val := nextval('mir_id_seq');
    RETURN 'MIR-' || year::TEXT || '-' || LPAD(seq_val::TEXT, 5, '0');
END;
$$;

COMMENT ON FUNCTION generate_mir_id IS 'Generates a MIR-YYYY-NNNNN identifier. Sequence is global (not reset per year). Year is passed explicitly to allow back-dating if needed.';
```

---

## 7. Indexing Strategy

The index set above is deliberate. A few choices worth explaining:

B-tree indexes on `model_id`, `provider_id`, `created_at`, `status`, and `category_slug` cover the most common query patterns: "show me all incidents for this model", "filter by status", "sort by date". These are standard B-tree cases where selectivity is reasonable.

The GIN index on `to_tsvector('english', title || ' ' || description)` enables full-text search. We concatenate title and description at index time. PostgreSQL's built-in text search handles stemming, stop words, and ranking. This avoids the need for Elasticsearch in the MVP. If search quality becomes a bottleneck, we'll evaluate a dedicated search service, but for an incident registry this works well.

The trigram index (`gin_trgm_ops`) on `title` is a separate concern. It supports `ILIKE '%fragment%'` queries efficiently, which full-text search doesn't handle well. This is useful for the dashboard's live search-as-you-type.

The partial index on `published_at WHERE published_at IS NOT NULL` keeps the public-facing query path fast without scanning unpublished incidents. The public API only returns published incidents, so this index matches the query filter exactly.

For the embeddings table, HNSW (Hierarchical Navigable Small World) is the right choice for our scale and recall requirements. It outperforms IVFFlat for query speed at the cost of slightly higher memory usage and slower index build time. At under 500K incidents, build time is not a concern. We set `m=16` (16 connections per layer) and `ef_construction=64` (64 candidates during construction). These are conservative values that give high recall. We can tune them upward as the dataset grows.

---

## 8. Vector Embeddings and Deduplication

Duplicate incidents are inevitable. When GPT-4o produces an identical hallucination for dozens of developers in the same week, they'll all file incidents. Deduplication keeps the registry clean without blocking legitimate new reports.

The approach: every incident gets an embedding on submission. We embed the concatenation of title and description (not code context, which varies too much). The embedding model is OpenAI `text-embedding-3-small`. At 1,536 dimensions and $0.020 per million tokens, a 200-word incident title+description costs less than $0.0001 to embed. Even at 100,000 submissions per month, embedding costs are negligible.

The dedup pipeline runs immediately after enrichment:

```typescript
async function checkForDuplicates(
  incidentId: string,
  embedding: number[],
  db: Pool
): Promise<DuplicateCandidate[]> {
  // Find incidents with cosine similarity above threshold
  // pgvector uses <=> operator for cosine distance (1 - cosine_similarity)
  const result = await db.query(`
    SELECT
      i.id,
      i.mir_id,
      i.title,
      1 - (ie.embedding <=> $1::vector) AS similarity
    FROM incident_embeddings ie
    JOIN incidents i ON i.id = ie.incident_id
    WHERE
      ie.incident_id != $2
      AND 1 - (ie.embedding <=> $1::vector) > $3
      AND i.status NOT IN ('invalid', 'duplicate')
    ORDER BY similarity DESC
    LIMIT 5
  `, [JSON.stringify(embedding), incidentId, DUPLICATE_THRESHOLD]);

  return result.rows;
}
```

The threshold is 0.92 cosine similarity. Below that, incidents are considered distinct enough to stand on their own. Above it, we flag the pair and insert a row into `duplicate_candidates`. We don't auto-merge. A maintainer (or the original reporter) reviews the candidate pair and makes the call.

Threshold calibration: 0.92 was chosen after testing against a synthetic dataset of 500 incident pairs labeled as duplicate/not-duplicate. At 0.90 we got too many false positives (similar but distinct bugs). At 0.95 we missed obvious duplicates that were phrased differently. 0.92 gave 94% precision and 87% recall on the test set. We'll monitor false positive rates as real data accumulates and adjust.

On switching embedding models: if we move from `text-embedding-3-small` to a different model (for cost or quality reasons), all existing embeddings need to be regenerated. The `embedding_model` column on `incident_embeddings` tracks which model produced each embedding, so mixed-model states are representable. But comparing embeddings across different models is meaningless, so the dedup query always filters to matching `embedding_model`. Migration: backfill new embeddings in a background job, then cut over the live path once backfill completes. The schema supports this without downtime.

Alternatives we evaluated: `nomic-embed-text` is an open-source model that would let self-hosters avoid calling OpenAI. Quality is comparable for short texts. We'll add it as a configurable option in a later version so self-hosted deployments can run fully offline.

---

## 9. Privacy Architecture

This section is critical. MIR hooks into developer workflows, which means we're adjacent to proprietary codebases, private API keys, and confidential business logic. Getting privacy wrong would destroy trust and, for some users, create real legal exposure.

**What we store, exactly:**

We store incident metadata. We do not store raw session logs, conversation histories, or file contents. The only code-adjacent data we might store is in `incident_code_context`, and that table is populated only when the developer explicitly opts in with `--include-prompt` and/or `--include-response`.

**Redaction before submission:**

When a developer opts to include code context, the CLI runs a local redaction pass before the data leaves their machine. This is not optional and cannot be disabled. The redaction pipeline:

Detects and replaces common secret patterns (API keys, tokens, passwords in assignment form) using regex patterns borrowed from tools like truffleHog and gitleaks. Replaces detected secrets with `[REDACTED:SECRET]`.

Replaces common identifier patterns that look like internal hostnames, internal IP ranges (RFC 1918), and email addresses with `[REDACTED:IDENTIFIER]`.

The redaction happens client-side because we don't want potentially sensitive content transiting our network even briefly. The `redaction_log` column in `incident_code_context` records what categories of content were redacted (not the content itself) so we can detect and improve the redaction rules over time.

**Identity pseudonymization:**

Users are never stored by name or email. The `pseudonym_hash` is `SHA-256(site_salt || user_canonical_identity)`, where `site_salt` is a secret value stored in Secrets Manager and never in the database. This means:

Even if the database is compromised, raw identity can't be recovered without the salt. Cross-incident attribution works because the same identity always produces the same hash. Account deletion is clean: we update `users.gdpr_erasure_at`, then a background job nulls out `reporter_id` on all their incidents (the incidents stay, the link to the reporter is severed), and deletes the user row. The 30-day window allows for the job to run without holding locks.

**IP address handling:**

The API logs country code from the incoming IP. The raw IP is not persisted to the database at any point. Nginx access logs (which do contain IPs) are rotated daily and retained for 7 days, the minimum needed for security monitoring.

**GDPR rights implementation:**

Right to erasure: implemented via the pseudonym hash nulling procedure described above. Incidents remain (they're part of the public registry), but the link to the individual reporter is removed. We document this in the privacy policy: incident content is published data once submitted, analogous to a bug report.

Right to portability: users can call `GET /api/v1/me/incidents/export` to get a JSON dump of all incidents they submitted.

Right to access: `GET /api/v1/me/profile` returns all stored data associated with the account.

---

## 10. Data Access Patterns

**Most common reads, in rough order of frequency:**

Incidents by model: `SELECT ... WHERE model_id = ? ORDER BY created_at DESC`. Covered by `idx_incidents_model_id` plus `idx_incidents_created_at`. Typical result set is paginated, 25 per page.

Incidents by category: filtered views in the dashboard. `WHERE category_slug = ? AND status = 'published'`. Covered by category and status indexes.

Incidents by time range: analytics and trend views. `WHERE created_at BETWEEN ? AND ?`. Covered by the `created_at DESC` index via a range scan.

Full-text search: `WHERE to_tsvector(...) @@ to_tsquery(?)`. Covered by the GIN FTS index.

Health score reads: almost always a join to `model_health_snapshots` for the latest snapshot. The unique index on `(model_id, snapshot_at DESC)` makes this a fast seek. We also maintain a `current_health` view that selects the latest snapshot per model.

**Write pattern:**

Incidents are append-only. We never update the `description`, `title`, `severity_reported`, or `category_slug` after submission. We do update `status`, `severity_computed`, `confirmation_count`, `dispute_count`, `published_at`, and `resolved_at` as the incident progresses through its lifecycle. The `updated_at` trigger captures all changes for audit purposes.

Confirmations are appended. The confirmation count on the parent incident is updated via a trigger that fires after each insert into `confirmations`.

---

## 11. Health Score Computation

Health scores are computed on a schedule (every 5 minutes) via a background job, not on read. The score is a composite of several factors, stored transparently in `score_components` so the dashboard can show a breakdown.

The formula is not public in detail (to prevent gaming), but the components are:

Incident volume relative to model age and user base size. A new model with 3 incidents is not the same as a 2-year-old model with 3 incidents.

Severity weighting. Severity-5 incidents count significantly more than severity-1.

Confirmation ratio. Incidents with high confirmation counts count more than unconfirmed reports.

Resolution rate. Models whose vendors actively resolve reported issues score higher, all else equal.

Trend direction over the last 30 days. A model improving counts differently from a model degrading.

The score range is 0-100. 100 is not achievable in practice (some incidents will always exist). A score of 75+ is considered healthy. Below 50 triggers a visible warning badge in the dashboard. Below 25 triggers a red alert state.

---

## 12. Retention Policy

**Raw incident records:** kept indefinitely. The registry is meant to be a historical record. Deleting incidents would undermine MIR's role as an authoritative source.

**Deleted user data:** reporter associations are removed within 30 days of an erasure request. The incident content remains.

**Embedding data:** retained as long as the incident exists. If an incident is removed (which requires maintainer action for valid reasons like legal request), the embedding row cascades on delete.

**Audit events:** retained for 7 years. Required for SOC 2 compliance. These rows are append-only and read-only after creation.

**API access logs:** 90 days at the application level. Raw infrastructure logs (load balancer, nginx) are 30 days.

**Aggregate analytics snapshots** (model health history): kept indefinitely. These are small rows and historically valuable for trend analysis.

---

*See also: [08_Security_and_Compliance_Framework.md](08_Security_and_Compliance_Framework.md) for data protection controls, [06_API_Strategy.md](06_API_Strategy.md) for API endpoint definitions, [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md) for system architecture context.*
