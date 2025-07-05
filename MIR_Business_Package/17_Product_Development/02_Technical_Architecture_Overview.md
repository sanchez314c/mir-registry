# MIR | Model Incident Registry
## Technical Architecture Overview

**Version**: 1.0
**Status**: Draft
**Owner**: Engineering
**Last Updated**: 2026-03-14

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Architecture Diagram](#2-architecture-diagram)
3. [CLI and Agent Hooks](#3-cli-and-agent-hooks)
   - 3.1 [CLI Structure](#31-cli-structure)
   - 3.2 [Claude Code Hook](#32-claude-code-hook)
   - 3.3 [Cursor Hook](#33-cursor-hook)
   - 3.4 [Aider Hook](#34-aider-hook)
   - 3.5 [Copilot Hook](#35-copilot-hook)
   - 3.6 [Integration Depth Trade-offs](#36-integration-depth-trade-offs)
4. [API Layer](#4-api-layer)
   - 4.1 [Framework and Runtime](#41-framework-and-runtime)
   - 4.2 [Endpoint Design](#42-endpoint-design)
   - 4.3 [Authentication and Authorization](#43-authentication-and-authorization)
   - 4.4 [Rate Limiting](#44-rate-limiting)
5. [Processing Pipeline](#5-processing-pipeline)
   - 5.1 [Validation](#51-validation)
   - 5.2 [Taxonomy Classification](#52-taxonomy-classification)
   - 5.3 [Embedding Generation](#53-embedding-generation)
   - 5.4 [Deduplication](#54-deduplication)
6. [Storage Layer](#6-storage-layer)
   - 6.1 [PostgreSQL Schema](#61-postgresql-schema)
   - 6.2 [pgvector for Embeddings](#62-pgvector-for-embeddings)
   - 6.3 [Why PostgreSQL Over Alternatives](#63-why-postgresql-over-alternatives)
   - 6.4 [Caching](#64-caching)
7. [Dashboard](#7-dashboard)
   - 7.1 [Framework](#71-framework)
   - 7.2 [Data Fetching Strategy](#72-data-fetching-strategy)
   - 7.3 [Visualization](#73-visualization)
8. [Anomaly Detection](#8-anomaly-detection)
9. [Infrastructure and Deployment](#9-infrastructure-and-deployment)
10. [Technology Decisions and Trade-offs](#10-technology-decisions-and-trade-offs)
11. [Security Architecture](#11-security-architecture)
12. [Observability](#12-observability)

---

## 1. System Overview

MIR has five main components that work together:

**CLI Client**: A TypeScript/Rust hybrid tool installed by developers. TypeScript handles the UX layer, interactive prompts, configuration, and API communication. Rust handles the performance-sensitive hook intercept layer where latency must stay under 50ms. The CLI is the primary submission interface.

**API Gateway**: A Fastify REST API running on Node.js. Handles authentication, rate limiting, request routing, and response formatting. Sits in front of the processing pipeline and storage layer.

**Processing Pipeline**: After an incident is accepted by the API, it moves through a synchronous validation step and then an asynchronous processing queue. The queue handles taxonomy classification, embedding generation, deduplication checking, and health score updates.

**Storage**: PostgreSQL with the pgvector extension. One database engine for both structured incident data and vector embeddings. Redis for caching and rate limiting.

**Dashboard**: A Next.js 14 application. Server components handle all data fetching. Client components handle interactive filtering, charts, and the real-time anomaly banner.

---

## 2. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         DEVELOPER MACHINE                       │
│                                                                 │
│  ┌──────────────┐    ┌────────────────────────────────────┐    │
│  │  AI Coding   │◄──►│           MIR CLI                  │    │
│  │    Agent     │    │  ┌──────────┐  ┌────────────────┐  │    │
│  │ (Claude Code,│    │  │  Hook    │  │  Capture Flow  │  │    │
│  │  Cursor,etc) │    │  │  Layer   │  │  (TypeScript)  │  │    │
│  │              │    │  │  (Rust)  │  │                │  │    │
│  └──────────────┘    │  └──────────┘  └───────┬────────┘  │    │
│                      │                        │           │    │
│                      │  ~/.mir/queue/  ◄───── │           │    │
│                      └────────────────────────┼───────────┘    │
│                                               │                 │
└───────────────────────────────────────────────┼─────────────────┘
                                                │ HTTPS
                                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                         CLOUD (AWS)                             │
│                                                                 │
│  ┌─────────────┐    ┌────────────────────────────────────────┐  │
│  │   CloudFront│    │           API Gateway (Fastify)        │  │
│  │     CDN     │    │                                        │  │
│  │  (static    │    │  /v1/incidents  /v1/models  /v1/search │  │
│  │   assets,   │    │                                        │  │
│  │   Next.js   │    │  Auth middleware  Rate limit (Redis)   │  │
│  │   pages)    │    └──────────────┬─────────────────────────┘  │
│  └─────────────┘                  │                             │
│                           ┌───────┴──────────┐                  │
│                           │  Sync Validate   │                  │
│                           │  (200ms budget)  │                  │
│                           └───────┬──────────┘                  │
│                                   │                             │
│          ┌────────────────────────┴────────────────────────┐    │
│          │           Async Processing Queue (BullMQ)        │    │
│          │                                                  │    │
│          │  ┌────────────────┐  ┌──────────────────────┐   │    │
│          │  │   Taxonomy     │  │   Embedding Gen      │   │    │
│          │  │ Classifier     │  │  (nomic-embed-text   │   │    │
│          │  │ (rule-based    │  │   or text-embed-3-sm)│   │    │
│          │  │  -> ML later)  │  │                      │   │    │
│          │  └───────┬────────┘  └──────────┬───────────┘   │    │
│          │          │                      │               │    │
│          │          ▼                      ▼               │    │
│          │  ┌────────────────────────────────────────────┐ │    │
│          │  │              Deduplication Check           │ │    │
│          │  │      (cosine similarity via pgvector)      │ │    │
│          │  └──────────────────────┬─────────────────────┘ │    │
│          │                         │                        │    │
│          └─────────────────────────┼────────────────────────┘    │
│                                    │                             │
│                          ┌─────────┴──────────┐                  │
│                          │   Storage Layer    │                  │
│                          │                   │                  │
│   ┌────────────────────┐ │  ┌─────────────┐  │  ┌───────────┐  │
│   │       Redis         │ │  │ PostgreSQL  │  │  │  S3       │  │
│   │  (cache + rate     │ │  │ + pgvector  │  │  │  (code    │  │
│   │   limiting)        │ │  │             │  │  │   context │  │
│   └────────────────────┘ │  └─────────────┘  │  │   blobs)  │  │
│                           └───────────────────┘  └───────────┘  │
│                                    │                             │
│                          ┌─────────┴──────────┐                  │
│                          │  Next.js Dashboard │                  │
│                          │  (App Router, SSR) │                  │
│                          └────────────────────┘                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. CLI and Agent Hooks

### 3.1 CLI Structure

The CLI is a single binary: `mir`. It's built as a TypeScript project compiled to a standalone Node.js bundle for distribution. The Rust component is compiled to a native binary (`mir-hook`) that the TypeScript CLI spawns as a child process or IPC peer when hook monitoring is active.

Directory layout:

```
packages/cli/
  src/
    commands/           # capture.ts, search.ts, init.ts, status.ts, etc.
    hooks/
      claude-code.ts    # TypeScript orchestration layer
      cursor.ts
      aider.ts
      copilot.ts
    schema/             # Zod schemas for incident validation
    api/                # API client with retry logic
    config/             # ~/.mir/config.json read/write
    queue/              # Local queue for offline-first submissions
    sanitize/           # Secret detection and code scrubbing
  src-rust/             # Rust crate for performance-critical hooks
    src/
      lib.rs
      hook_intercept.rs
      session_monitor.rs
  bin/
    mir.ts              # Entrypoint

packages/api/           # Shared types between CLI and API
```

The TypeScript layer handles everything user-facing. The Rust layer handles signal processing in agent sessions where CPU time must be minimal.

### 3.2 Claude Code Hook

Claude Code is the first supported agent and the best-supported hook. Claude Code exposes hooks via its MCP (Model Context Protocol) system. MIR registers as an MCP server.

**How it works**: When `mir hooks enable claude-code` runs, MIR writes a hook configuration to Claude Code's config directory. The configuration registers `mir-mcp-server` as an MCP hook that receives pre-tool-call and post-tool-call events.

The MIR MCP server runs locally as a lightweight process. It receives tool call events from Claude Code and maintains a session record:

```typescript
interface SessionRecord {
  sessionId: string;
  model: string;
  agentVersion: string;
  startedAt: Date;
  toolCalls: ToolCallEvent[];
  errorPatterns: ErrorPattern[];
  inferredIncidentSignals: IncidentSignal[];
}
```

**Signal detection**: The session monitor looks for patterns that suggest a user might want to file an incident. These include tool call loops (same tool called 3+ times with similar arguments and no progress), tool errors (tool calls returning error responses), and long correction sequences (where the user is repeatedly asking the model to fix something). When a signal is detected, the hook sets a flag that `mir capture` reads to offer pre-filling.

**Session context in capture**: When the user runs `mir capture`, the CLI checks if an active session exists and what signals were detected. If signals exist, it pre-fills:

- Model and provider (from session metadata)
- Agent and agent version
- Suggested category (inferred from the signal type)
- A summary of the session context (not the full conversation, just metadata like "12 tool calls, 3 errors, correction loop detected")

The user reviews, edits, and approves before submission. No session content is sent without review.

**Disabling**: `mir hooks disable claude-code` removes the MCP server registration from Claude Code's config. Clean uninstall.

### 3.3 Cursor Hook

Cursor is a VS Code fork with a built-in AI agent. MIR ships a VS Code extension (`mir-vscode`) that works in both VS Code and Cursor.

In VS Code, the extension integrates with GitHub Copilot Chat APIs. In Cursor, it integrates with Cursor's AI APIs.

The extension uses `vscode.window.onDidChangeActiveTextEditor` and workspace events to monitor what the developer is working on. It doesn't read file contents. It monitors:

- When the user switches between files rapidly (indicator of debugging)
- When Cursor AI inline completions are accepted then immediately undone
- When the user opens terminal and runs compiler/test commands after an AI change

These signals are weaker than the Claude Code signals. The VS Code API doesn't give deep access to the AI session. The extension surfaces a status bar item that shows "File Incident (MIR)" and clicking it launches the capture flow with whatever context it has.

### 3.4 Aider Hook

Aider runs as a CLI process. It doesn't have an extension API.

MIR provides a wrapper script: `mir-aider`. Instead of running `aider`, the user runs `mir-aider`, which:

1. Starts the real `aider` process as a child
2. Tees stdin and stdout through a Rust monitoring process
3. Parses Aider's output for error patterns, retry sequences, and explicit signals

The Rust monitoring process reads the Aider output stream. It applies pattern matching against Aider's known output formats. When it detects patterns like "I need to try a different approach" followed by multiple attempts, or explicit error output, it records the signal.

The wrapper approach has a limitation: it captures terminal output, not structured data. The signal quality is lower than the Claude Code hook. But it works without any changes to Aider itself.

The wrapper also reads Aider's `.aider.model.metadata.json` and git metadata to pre-fill the model and project context in the capture flow.

### 3.5 Copilot Hook

Copilot is the most restricted hook environment. GitHub Copilot Chat runs inside VS Code but its internal APIs are not publicly documented and change frequently.

The MIR VS Code extension monitors for public VS Code events that correlate with Copilot activity:

- `vscode.window.activeTextEditor.selection` changes after inline completion events
- Undo/redo sequences following Copilot suggestions (visible via document change events)
- Chat panel open/close events when available through the VS Code API

This is a best-effort hook. It can't capture the actual Copilot model being used or the content of suggestions. It can detect when a developer is in a workflow where they might want to file an incident. The capture flow will ask the user to fill in more fields manually.

Post-MVP, if Copilot exposes richer APIs or if the VS Code extension API adds Copilot-specific hooks, the integration will deepen.

### 3.6 Integration Depth Trade-offs

There's a real tension here between deep integration and portability.

**Deep integration** (like the Claude Code MCP hook) gives:

- Rich session metadata without asking the user
- Accurate model version information
- Automatic signal detection
- Better incident pre-filling

The cost: tight coupling to the agent's internal APIs. When Claude Code changes its hook format, MIR must update. Maintenance overhead scales with the number of deep integrations.

**Lightweight monitoring** (like the Aider wrapper or Copilot VS Code extension) gives:

- Works without changes to the agent
- Less brittle to agent updates
- Easier to add for new agents

The cost: less data, more manual fields for the user, weaker signal detection.

The right answer depends on the agent. Claude Code has a stable, documented hook system. Deep integration is worth it. Copilot has no documented hook system. Lightweight monitoring is the only option.

MIR's hook architecture is designed so the TypeScript layer is agent-agnostic. Each agent gets a hook adapter that implements a common interface:

```typescript
interface HookAdapter {
  agentId: AgentId;
  install(): Promise<void>;
  uninstall(): Promise<void>;
  getSessionContext(): Promise<SessionContext | null>;
  isActive(): boolean;
}
```

Adding a new agent means implementing `HookAdapter`, not refactoring the capture flow.

---

## 4. API Layer

### 4.1 Framework and Runtime

**Fastify** over Express. The reasons are concrete:

- Fastify's JSON schema validation (via ajv) runs automatically on all routes. Input validation is not something developers can forget to add.
- Fastify is measurably faster than Express. At the scale we're targeting, this matters for keeping p95 latencies under budget.
- Fastify's plugin system makes adding authentication, rate limiting, and logging middleware straightforward and composable.
- The TypeScript support is first-class.

**Node.js 22** (LTS). Not edge runtime, not Bun. Node.js because the team knows it, the ecosystem is mature, and there's no performance reason to move away at this scale.

**Drizzle ORM** for database access. Drizzle's TypeScript type safety is better than Prisma's for complex queries, it generates SQL that's readable and debuggable, and it doesn't have a heavyweight query engine process. For a read-heavy API with complex filters, having control over the generated SQL matters.

### 4.2 Endpoint Design

All endpoints are versioned under `/v1/`. The API version is also returned in the `X-API-Version` response header. When breaking changes are needed, `/v2/` is introduced with a migration period.

**Core endpoints**:

```
POST   /v1/incidents                  Submit a new incident
GET    /v1/incidents                  List incidents (filtered, paginated)
GET    /v1/incidents/:id              Fetch single incident
PATCH  /v1/incidents/:id              Update incident (auth required)
GET    /v1/incidents/:id/related      Semantically related incidents

GET    /v1/models                     List models with incident stats
GET    /v1/models/:id                 Model detail with health score
GET    /v1/models/:id/incidents       Incidents for a specific model
GET    /v1/models/:id/anomalies       Current anomalies for a model

GET    /v1/search?q=                  Full-text + semantic search
GET    /v1/taxonomy                   Current taxonomy definition

POST   /v1/auth/token                 Exchange OAuth code for JWT
POST   /v1/auth/api-keys              Create API key
DELETE /v1/auth/api-keys/:id          Revoke API key

GET    /health                        Health check (no auth, no version prefix)
```

**Pagination**: Cursor-based, not offset-based. Offset pagination breaks when new incidents are submitted while a user is paginating. Cursor pagination uses the last incident's `id` as the cursor: `GET /v1/incidents?after=MIR-2026-00042&limit=20`.

**Filtering**: Query parameters. Multiple values for enum fields use comma-separation: `?severity=critical,high`. Date ranges use ISO 8601: `?since=2026-01-01&until=2026-02-01`.

**Error format**: Consistent across all endpoints:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request body has validation errors",
    "details": [
      { "field": "severity", "message": "must be one of: critical, high, medium, low, informational" }
    ]
  }
}
```

### 4.3 Authentication and Authorization

Three auth modes run simultaneously:

**Anonymous**: No credentials. The request is processed with anonymous rate limits. Submissions get no user linkage. Reads are fully open.

**API Key**: A bearer token in the `Authorization: Bearer mir_key_...` header. Used by the CLI for submissions. Keys are scoped to read-only or read-write. Checked via a Redis lookup (hashed key -> user ID + scopes). Redis lookup adds ~1ms latency.

**JWT (OAuth)**: For the dashboard and account features. Users authenticate via GitHub OAuth. On callback, MIR exchanges the GitHub code for a GitHub access token, fetches the user's GitHub ID and email, creates or fetches the MIR account, and issues a signed JWT. JWTs are RS256-signed with a rotating key pair. Short TTL (2 hours), refresh tokens for persistent sessions.

**Authorization**: Three roles:

- `anonymous`: Read-only, rate-limited
- `user`: Authenticated, can submit incidents, manage own API keys, update own incidents
- `admin`: Can moderate incidents, manage taxonomy, access admin endpoints

Admin role is set directly in the database. There's no UI to self-promote to admin.

### 4.4 Rate Limiting

Rate limiting uses a sliding window counter in Redis. The window is 60 minutes. Each request decrements the remaining counter for the requester's key (IP for anonymous, API key for authenticated).

Limits:

| Endpoint Type | Anonymous (per IP) | Authenticated (per key) |
|---|---|---|
| POST /v1/incidents | 10/hr | 100/hr |
| GET endpoints | 1000/hr | 5000/hr |
| GET /v1/search | 200/hr | 1000/hr |

Response headers on every request:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 847
X-RateLimit-Reset: 1741957200
```

When rate limited, the response is 429 with a `Retry-After` header. The CLI respects this and queues the submission for retry.

---

## 5. Processing Pipeline

### 5.1 Validation

Synchronous validation runs before the incident is stored. It completes within the 200ms budget of the POST handler.

Validation steps:

1. **Schema validation** (Fastify/ajv): Required fields present, types correct, string lengths within limits.
2. **Enum validation**: `model` is a free-form string (we can't enumerate all models) but `provider`, `agent`, `category`, and `severity` must match the current taxonomy.
3. **Content policy check**: Regex scan for likely secrets in `code_context` if included. Patterns: AWS key format, `ghp_` GitHub tokens, `sk-` OpenAI keys, `.env` variable patterns. If detected, the submission is rejected with a clear message telling the user to sanitize the context.
4. **Spam check**: Basic heuristics. Title that's all caps, all punctuation, or under 10 characters gets flagged for review rather than rejected.

Items that fail hard validation return 422. Items that pass validation but hit soft flags are accepted but marked `status: under_review` instead of `status: published`.

### 5.2 Taxonomy Classification

After submission, the incident enters the async processing queue (BullMQ backed by Redis).

The first job is taxonomy classification. Even though the user selects a category, the classifier runs independently and may suggest a different category. This serves two purposes: it catches misclassifications and it builds a training dataset for the future ML classifier.

**v1: Rule-based classifier**

A set of keyword and pattern rules maps incident text to categories. Rules are defined in a JSON config file (not hardcoded) so the taxonomy team can update them without a code deploy.

Example rules:

```json
{
  "code-hallucination": {
    "patterns": [
      "does not exist",
      "no such method",
      "made up",
      "invented",
      "hallucin"
    ],
    "title_weight": 2.0,
    "description_weight": 1.0
  },
  "regression": {
    "required_fields": ["prior_behavior"],
    "patterns": ["used to", "previously", "stopped working", "broke after"]
  }
}
```

The classifier returns a confidence score and the top 3 suggested categories. If the classifier's top suggestion differs from the user's selection with confidence > 0.8, the incident is flagged for moderator review.

**v2: ML classifier**

After accumulating 10K labeled incidents, a fine-tuned text classifier (BERT or similar, hosted on a GPU inference instance) will replace the rule-based classifier. The transition will be gradual: ML and rule-based run in parallel, ML confidence must exceed 0.9 before overriding the rule-based result.

### 5.3 Embedding Generation

Every incident gets an embedding generated from its title and description concatenated. This embedding is stored in the `incident_embeddings` table via pgvector and is used for semantic deduplication and related incident lookup.

**Model**: `nomic-embed-text-v1.5` (768 dimensions). This is the default choice. Reasons:

- Runs locally on a small GPU or CPU (unlike OpenAI's embedding API, there's no per-request cost at scale)
- Strong performance on code-adjacent text (technical vocabulary, library names, error messages)
- Open weights, permissive license, self-hostable
- 768 dimensions is a reasonable trade-off between representation quality and storage cost (vs 1536 for OpenAI's text-embedding-3-small)

Fallback option: `text-embedding-3-small` from OpenAI. Higher quality, but adds API cost and external dependency. Decision can be revisited when cost projections are clearer.

The embedding job runs in the processing queue, not in the request handler. An incident is fully published before its embedding is ready. Semantic search falls back to full-text search for incidents whose embedding hasn't been generated yet (typically < 5 seconds after submission).

### 5.4 Deduplication

After the embedding is generated, a deduplication check runs.

**v1: Title-based exact match**

Before embedding is ready, a simple title normalization check runs: lowercase, strip punctuation, collapse whitespace. If the normalized title matches an existing incident's normalized title, the new submission is flagged as a potential duplicate and routed to the moderation queue.

**v2: Embedding-based similarity**

After embedding is generated, the dedup job runs a cosine similarity query against the recent incidents in pgvector (incidents submitted in the last 90 days). Incidents with similarity > 0.92 are flagged as likely duplicates.

The similarity query:

```sql
SELECT i.id, i.title, 1 - (e.embedding <=> $1::vector) AS similarity
FROM incident_embeddings e
JOIN incidents i ON i.id = e.incident_id
WHERE i.submitted_at > NOW() - INTERVAL '90 days'
  AND 1 - (e.embedding <=> $1::vector) > 0.92
ORDER BY similarity DESC
LIMIT 5;
```

Flagged duplicates show up in the moderation queue. Moderators decide whether to merge, dismiss the flag, or add a `related_incidents` link between them.

---

## 6. Storage Layer

### 6.1 PostgreSQL Schema

Core tables:

**`incidents`**

```sql
CREATE TABLE incidents (
  id              TEXT PRIMARY KEY,          -- MIR-YYYY-NNNNN
  title           TEXT NOT NULL,
  model           TEXT NOT NULL,
  provider        TEXT NOT NULL,
  agent           TEXT NOT NULL,
  category        TEXT NOT NULL,
  severity        TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'published',
  description     TEXT,
  reproduction_steps TEXT,
  prior_behavior  TEXT,
  expected_behavior TEXT,
  workaround      TEXT,
  os_platform     TEXT,
  language        TEXT,
  project_type    TEXT,
  agent_version   TEXT,
  anonymous       BOOLEAN NOT NULL DEFAULT true,
  submitted_by    UUID REFERENCES users(id),
  submitted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  classifier_category TEXT,
  classifier_confidence FLOAT,
  review_flags    TEXT[]
);

CREATE INDEX idx_incidents_model ON incidents(model);
CREATE INDEX idx_incidents_category ON incidents(category);
CREATE INDEX idx_incidents_severity ON incidents(severity);
CREATE INDEX idx_incidents_submitted_at ON incidents(submitted_at DESC);
CREATE INDEX idx_incidents_status ON incidents(status);
CREATE INDEX idx_incidents_provider ON incidents(provider);

-- Full-text search index
ALTER TABLE incidents ADD COLUMN search_vector TSVECTOR
  GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, ''))
  ) STORED;
CREATE INDEX idx_incidents_search ON incidents USING GIN(search_vector);
```

**`incident_embeddings`**

```sql
CREATE TABLE incident_embeddings (
  incident_id   TEXT PRIMARY KEY REFERENCES incidents(id),
  embedding     VECTOR(768),
  model_name    TEXT NOT NULL DEFAULT 'nomic-embed-text-v1.5',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_embeddings_vector ON incident_embeddings
  USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
```

**`incident_relations`**

```sql
CREATE TABLE incident_relations (
  incident_id   TEXT REFERENCES incidents(id),
  related_id    TEXT REFERENCES incidents(id),
  relation_type TEXT NOT NULL DEFAULT 'related',  -- related, duplicate, supersedes
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (incident_id, related_id)
);
```

**`model_health_scores`**

```sql
CREATE TABLE model_health_scores (
  model         TEXT NOT NULL,
  score_date    DATE NOT NULL,
  health_score  FLOAT NOT NULL,
  incident_count INT NOT NULL,
  severity_breakdown JSONB,
  category_breakdown JSONB,
  computed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (model, score_date)
);
```

**`anomalies`**

```sql
CREATE TABLE anomalies (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model         TEXT NOT NULL,
  category      TEXT,
  detected_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  baseline_mean FLOAT NOT NULL,
  baseline_std  FLOAT NOT NULL,
  observed_value FLOAT NOT NULL,
  z_score       FLOAT NOT NULL,
  resolved_at   TIMESTAMPTZ,
  active        BOOLEAN NOT NULL DEFAULT true
);
```

**`users`** and **`api_keys`** are standard auth tables.

### 6.2 pgvector for Embeddings

pgvector is a PostgreSQL extension that adds vector data types and approximate nearest neighbor (ANN) search.

Key pgvector configuration decisions:

**IVFFlat index vs HNSW**: HNSW has better query performance but takes longer to build and uses more memory. IVFFlat is faster to build and sufficient for the scale. With 1M vectors and `lists = 100`, each query scans ~10K vectors. At 768 dimensions, this is fast enough for our p95 targets.

**`lists` parameter for IVFFlat**: Should be roughly `sqrt(num_rows)`. At 100K incidents, that's ~316. We start with 100 and reindex as the dataset grows. Reindexing takes a few minutes and can be done without downtime using `REINDEX CONCURRENTLY`.

**`probes` parameter**: Controls how many lists are scanned per query. Higher = more accurate, slower. Default is 1. Setting it to 10 improves recall significantly with minimal latency impact.

### 6.3 Why PostgreSQL Over Alternatives

Several alternatives were evaluated. Here's the actual reasoning.

**vs. MongoDB**: MIR's data is relational. Incidents have relationships to users, to each other (related incidents, duplicates), to model health score records. Joins are common: fetching an incident with its relations and the submitter's display name is a natural join. MongoDB's document model requires application-level joins. PostgreSQL handles this with standard SQL. Additionally, pgvector eliminates the need for a separate vector database.

**vs. Dedicated Vector DB (Pinecone, Weaviate, Qdrant)**: Pinecone and Weaviate are excellent tools. For MIR, adding a dedicated vector database means operating two databases: one for structured incident data and one for embeddings. The operational overhead scales: two backup processes, two monitoring pipelines, two failover configurations. pgvector at our scale (1-10M vectors at 768 dimensions) performs within acceptable latency bounds. If we reach 50M+ vectors and query latency becomes a problem, migrating the vector layer to Qdrant (which has excellent PostgreSQL-like self-hosting) is straightforward. But we don't optimize for a problem we don't have yet.

**vs. MySQL/MariaDB**: PostgreSQL's support for advanced indexing (GIN for full-text search, IVFFlat/HNSW for vectors, partial indexes), JSONB for semi-structured data, and generated columns makes it the better fit. MySQL can do some of this but requires more workarounds.

**vs. SQLite**: Good for development, not appropriate for the production scale and concurrency requirements.

### 6.4 Caching

Redis handles two caching layers:

**Rate limit counters**: Sliding window counters per IP/API key. Fast, ephemeral.

**Application cache**:

- Model health score objects (TTL: 5 minutes). Health scores are computed hourly via a cron job. Caching avoids recomputing on every model detail page load.
- Taxonomy definition (TTL: 1 hour). The taxonomy changes rarely. Serving it from cache avoids a database round-trip on every CLI validation.
- Recent incidents list for the home page feed (TTL: 30 seconds). The home page shows recent incidents. A 30-second cache is acceptable and reduces database load significantly.
- Search result sets for popular queries (TTL: 60 seconds).

Cache invalidation: explicit invalidation on writes. When an incident is submitted, the recent incidents cache is cleared. When a health score is recomputed, the model cache entry is cleared. No TTL-only caching for data that changes on write.

---

## 7. Dashboard

### 7.1 Framework

**Next.js 14** with the App Router. The reasoning:

- Server Components handle all data fetching. No client-side API calls for initial page load. Incident detail pages and model pages render fully on the server.
- The App Router's layouts allow the nav and filters to persist across page transitions without re-rendering.
- Next.js handles static page generation for the taxonomy reference and documentation pages. These are built at deploy time and served from CDN.
- The public registry pages (incident detail, model detail) are SSR. This is important for SEO: search engines index these pages, and incident IDs appearing in search results is a discovery channel.

**Why not a pure SPA (React/Vite)**: The public registry pages need to be crawlable. A pure SPA would require additional SSR setup. Next.js makes this the default.

**Why not Remix**: Remix is a valid choice. We chose Next.js because it has a larger ecosystem, more deployment options, and the team has more experience with it.

### 7.2 Data Fetching Strategy

Server Components fetch data directly from the database using Drizzle. The API is not the intermediary for dashboard data fetching. This removes a network hop and keeps the dashboard fast.

```typescript
// app/incidents/[id]/page.tsx
export default async function IncidentPage({ params }: { params: { id: string } }) {
  const incident = await db.query.incidents.findFirst({
    where: eq(incidents.id, params.id),
    with: { relations: true }
  });

  if (!incident) notFound();

  return <IncidentDetail incident={incident} />;
}
```

Client components are used for:

- Incident list with live filtering (filter changes trigger client-side fetches via SWR)
- Model health charts (Recharts is a client-side library)
- Anomaly banner (polls for active anomalies on model pages, 60-second interval)
- Search (real-time results as the user types)

The `use client` boundary is kept as deep in the component tree as possible. The page layout, incident metadata, and static content are all server-rendered.

### 7.3 Visualization

**Recharts** for charts. The alternatives were D3 and Chart.js.

D3 is powerful but requires writing a lot of imperative code for basic charts. MIR's visualization needs are not complex: line charts for incident trends, bar charts for category breakdowns, simple health score sparklines. Recharts wraps D3 with a React-friendly API and handles responsiveness.

Chart.js is lighter but has weaker TypeScript support and requires a canvas-based rendering approach that makes server-side rendering awkward.

Recharts renders SVG, integrates naturally with React Server Components (for the static parts), and handles the interactive hover/tooltip behavior we need for the model detail page.

---

## 8. Anomaly Detection

Anomaly detection runs as a scheduled job, not in the request path. It executes every 15 minutes via a cron-style job in BullMQ.

**The detection algorithm**:

For each active model (any model with incidents in the past 90 days), for each incident category, the job computes:

1. A 30-day baseline: daily incident count for the last 30 days, excluding the most recent day.
2. Mean and standard deviation of the baseline.
3. The incident count for the current day (or the last completed day if running at a point where today's data is incomplete).
4. Z-score: `(observed - mean) / std`. If std is 0 (no variation in baseline), skip the test.
5. If z-score > 2.0, create an anomaly record if one doesn't already exist for this model + category + day.

```typescript
const zScore = (observedCount - baselineMean) / baselineStd;
if (zScore > ANOMALY_THRESHOLD && baselineStd > 0) {
  await createAnomalyIfNotExists({ model, category, zScore, baselineMean, observedCount });
}
```

**Known limitations of z-score**:

- Requires a baseline of at least 7-10 data points to be meaningful. New models with few incidents may generate false anomalies.
- Doesn't detect gradual trends, only sudden spikes.
- Assumes the baseline is normally distributed. Incident counts are closer to Poisson-distributed. This is a known inaccuracy we accept for v1.

Mitigation: anomalies for models with fewer than 5 baseline data points are marked `low_confidence` and not shown prominently in the UI.

**Anomaly resolution**: An anomaly is automatically resolved when the z-score for that model/category drops below 1.5 on two consecutive checks. It can also be manually resolved by a moderator (to dismiss false positives).

---

## 9. Infrastructure and Deployment

**Cloud**: AWS. Specific services:

- **ECS Fargate** for the API and processing workers. No instances to manage, scales based on CPU/memory metrics.
- **RDS PostgreSQL** (Multi-AZ) with a read replica in us-west-2 for dashboard reads.
- **ElastiCache Redis** for rate limiting and application cache.
- **S3** for code context blobs (incident submissions that include large code context are stored in S3, the incidents table stores the S3 key).
- **CloudFront** in front of the Next.js app and S3 assets.
- **Route 53** for DNS.
- **ACM** for TLS certificates.

**Self-hosted option**: The entire stack is designed to run with Docker Compose for self-hosting. A `docker-compose.yml` ships in the repository with all services configured. The self-hosted option is post-MVP but the architecture must support it from the start. No hard dependencies on AWS-specific services in the application code. S3 access uses the AWS SDK with configurable endpoint, so MinIO works as a substitute.

**CI/CD**: GitHub Actions. On merge to `main`: run tests, build Docker images, push to ECR, deploy to ECS via `aws ecs update-service`. Database migrations run as a one-off ECS task before the new app version goes live.

**Environments**: `development` (local), `staging` (mirrors production), `production`. Staging runs on smaller instances but the same architecture.

---

## 10. Technology Decisions and Trade-offs

| Decision | Chosen | Alternative(s) | Reasoning |
|---|---|---|---|
| API framework | Fastify | Express, Hono | Schema validation built-in, faster, better TypeScript |
| ORM | Drizzle | Prisma, Kysely | Type-safe, readable SQL output, no query engine process |
| CLI language | TypeScript + Rust | Pure TypeScript, Go | TS for maintainability, Rust for hook performance |
| Vector store | pgvector (PostgreSQL) | Pinecone, Qdrant, Weaviate | One database, sufficient scale, lower ops overhead |
| Embedding model | nomic-embed-text | OpenAI text-embedding-3-small | No per-request cost, self-hostable, strong performance |
| Dashboard | Next.js 14 | Remix, SvelteKit, Astro | SSR for SEO, React ecosystem, team familiarity |
| Charts | Recharts | D3, Chart.js | React-native API, good enough for our chart types |
| Queue | BullMQ + Redis | SQS, Sidekiq | Self-contained (reuses Redis), no additional AWS service |
| Database | PostgreSQL | MongoDB, MySQL | Relational data, joins, pgvector, GIN indexes |

### The TypeScript + Rust Split

The CLI has two distinct performance zones.

The interactive user experience (prompts, confirmation screens, output formatting, API calls) runs in TypeScript. Iteration speed on UX improvements is more important than raw performance here. Node.js startup time is acceptable because the user is waiting for an interactive prompt.

The hook monitoring layer is different. It runs continuously inside or alongside an active AI coding session. Every millisecond of overhead is felt. JavaScript's garbage collector introduces unpredictable pauses. A Rust native binary with no GC pressure is the right tool.

The Rust component compiles to a small binary (`mir-hook`, ~2MB) that the TypeScript CLI spawns and communicates with via stdin/stdout JSON protocol. This is a well-established pattern (VS Code's language server protocol uses the same approach). The interface between them is simple and versioned.

---

## 11. Security Architecture

**Input validation**: All API inputs validated via Fastify's schema validation before they touch application code. Validation schemas are co-located with route definitions.

**SQL injection**: Drizzle ORM uses parameterized queries exclusively. No raw SQL with string interpolation in application code. One exception: the full-text search query, which uses PostgreSQL's `plainto_tsquery` function with a parameterized input.

**XSS**: The dashboard never renders raw HTML from incident fields. All incident text is rendered via React's default escaping. The only HTML in the system is in Markdown-rendered fields (like incident descriptions), which run through a sanitizer (DOMPurify or equivalent) before rendering.

**Secret scanning in code context**: The API applies regex-based secret detection to `code_context` fields. The patterns cover common secret formats (AWS keys, GitHub tokens, OpenAI keys, generic `password =`, `api_key =` patterns). Matches cause a 422 rejection with a specific error code that the CLI surfaces clearly.

**CORS**: The API allows requests from the dashboard domain and `localhost` (for development). CLI requests use API keys, not CORS.

**Transport**: TLS 1.2 minimum on all endpoints. TLS termination at the load balancer.

---

## 12. Observability

**Logging**: Pino for structured JSON logging in the API. Log level configurable via environment variable. Request logs include trace ID, route, duration, status code, and rate limit key (API key prefix or IP hash, never full IP or credentials).

**Metrics**: Prometheus metrics exposed at `/metrics` (internal, not public). Key metrics: request rate by route, response time percentiles, processing queue depth, embedding generation latency, anomaly detection runs, error rate by status code.

**Tracing**: OpenTelemetry instrumentation on the API and processing workers. Traces exported to a local collector in development, AWS X-Ray in production.

**Alerting**: CloudWatch alarms on API error rate > 1%, queue depth > 1000, p99 response time > 2s, database CPU > 80%. Pages on-call.

**Uptime monitoring**: External uptime check on `/health` every 60 seconds from two regions. Alerts if unhealthy for 3 consecutive checks.

---

*Cross-references: [01_Product_Requirements_Document.md](01_Product_Requirements_Document.md), [03_MVP_Definition_and_Scope.md](03_MVP_Definition_and_Scope.md)*
