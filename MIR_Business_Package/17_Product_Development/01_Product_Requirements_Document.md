# MIR | Model Incident Registry
## Product Requirements Document

**Version**: 1.0
**Status**: Draft
**Owner**: Product
**Last Updated**: 2026-03-14

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [User Personas](#3-user-personas)
4. [Assumptions and Constraints](#4-assumptions-and-constraints)
5. [Functional Requirements](#5-functional-requirements)
   - 5.1 [CLI Tool](#51-cli-tool)
   - 5.2 [Incident Schema](#52-incident-schema)
   - 5.3 [Registry API](#53-registry-api)
   - 5.4 [Search and Discovery](#54-search-and-discovery)
   - 5.5 [Dashboard](#55-dashboard)
   - 5.6 [Model Health Scores](#56-model-health-scores)
   - 5.7 [Anomaly Detection](#57-anomaly-detection)
6. [Non-Functional Requirements](#6-non-functional-requirements)
   - 6.1 [Privacy](#61-privacy)
   - 6.2 [Scale](#62-scale)
   - 6.3 [Latency](#63-latency)
   - 6.4 [Availability](#64-availability)
   - 6.5 [Security](#65-security)
7. [Acceptance Criteria](#7-acceptance-criteria)
8. [Out of Scope for v1](#8-out-of-scope-for-v1)
9. [Open Questions](#9-open-questions)

---

## 1. Executive Summary

MIR is the CVE for AI model behavior. It's an open-source, community-driven registry that captures, classifies, and tracks behavioral incidents in AI coding agents. Developers report when a model regresses, hallucinates, corrupts code, or behaves unexpectedly. Those reports become structured incident records in a public database, queryable by model, provider, severity, and behavior category.

The CLI tool integrates directly with AI coding agents. When a developer notices a problem, they capture it with one command. The incident is structured, anonymized, and submitted to the registry API. Over time, the registry builds a real-time picture of model quality across providers and versions.

This document defines what MIR must do, how well it must do it, and what "done" looks like for each major feature area.

---

## 2. Problem Statement

### 2.1 The Core Issue

AI models ship updates constantly. Providers don't publish detailed changelogs. When `claude-3-5-sonnet-20241022` behaves differently than `claude-3-5-sonnet-20240620`, there's no structured way to know why, when the change happened, or whether other developers are seeing the same thing.

The software industry solved this for security vulnerabilities with CVE. A structured ID, a severity rating, a description, affected versions, and a public database anyone can query. There's nothing equivalent for AI model behavior.

Right now, if a developer notices that GPT-4o started hallucinating import statements in TypeScript projects, they might post about it on Twitter, maybe file a GitHub issue on a random repo, or just silently work around it. That signal never gets aggregated. The next developer hits the same problem. The AI company may or may not know it's happening.

### 2.2 What's Missing

There is no structured taxonomy for AI model behavioral failures. There's no shared vocabulary. There's no incident ID system. There's no way to correlate "I saw this" reports across thousands of developers and map them to specific model versions and release windows.

Developers have no visibility into model quality trends. They can't answer: "Has this model been getting worse at refactoring over the last 30 days?" They can't see: "Other developers reported 40 incidents like this in the past week." They can't know whether a problem they're seeing is a known regression or something new.

AI companies have limited external visibility into their own model quality. Internal evals catch some things. They don't catch all the subtle behavioral regressions that show up across diverse real-world codebases.

Researchers studying model behavior have no shared data infrastructure. Every team builds their own collection mechanism.

### 2.3 Why This Has to Be Open Source and Non-Profit

A commercial company running this would have a conflict of interest. AI companies are also potential customers. The registry's credibility depends entirely on its independence. A 501(c)(3) non-profit governed by a technical community is the right structure.

Open source is non-negotiable because developers won't submit incidents through a black box. The capture mechanism must be inspectable. The schema must be public. The taxonomy must be community-maintained.

---

## 3. User Personas

### 3.1 The Individual Developer (Primary)

**Name**: Alex
**Role**: Senior software engineer, uses Claude Code or Cursor daily as part of their workflow
**Pain point**: Noticed that a model started producing subtly wrong code in a pattern that used to work fine. Spent two hours debugging before realizing the model was the issue. Has no way to report it or see if others hit the same thing.
**Goal**: Quick incident capture that doesn't interrupt their flow. Wants to know if a problem is known before they spend time debugging it.
**Technical level**: High. Comfortable with CLI tools. Will read schema docs. Won't file a GitHub issue just to report a model problem.
**What they need from MIR**: `mir capture` that takes 30 seconds to fill in, then a way to search for known issues before they go debug something.

### 3.2 The Engineering Lead (Secondary)

**Name**: Jordan
**Role**: Engineering manager at a 20-person company, responsible for AI tooling decisions
**Pain point**: Teams are adopting AI coding agents fast. Quality is inconsistent. No visibility into whether the model version they're on is regressing. Can't make evidence-based decisions about which provider or model to use.
**Goal**: A dashboard view of model quality trends. Wants to know when a model starts having problems before their team hits them.
**Technical level**: High, but doesn't want to spend time on tooling. Wants the team to install the CLI and have it work.
**What they need from MIR**: Team-level reporting, anomaly detection alerts, model comparison views.

### 3.3 The AI Company Quality Team (Secondary)

**Name**: Sam
**Role**: Model quality engineer at an AI provider
**Pain point**: Internal evals cover known failure modes. External developers are seeing regressions they haven't instrumented for. Support tickets come in but they're unstructured and hard to correlate.
**Goal**: An external signal on model quality. Not to control the data, but to have an independent view.
**Technical level**: Very high. Wants API access to incident data for their own models. Will build integrations.
**What they need from MIR**: Read API for their model's incident data, severity breakdown, trend over time. Webhook notifications when new critical incidents are filed.

### 3.4 The Researcher (Tertiary)

**Name**: Dr. Kim
**Role**: Academic researcher studying AI model reliability and behavioral consistency
**Pain point**: No shared dataset of real-world AI model behavioral failures. Every research project starts from scratch building collection infrastructure.
**Goal**: Access to a structured dataset of incidents with taxonomy, severity, and metadata. Ability to contribute to the taxonomy.
**Technical level**: Very high. Comfortable with APIs, data analysis, and contributing to open-source projects.
**What they need from MIR**: Public data dump access, API read access, taxonomy contribution process.

---

## 4. Assumptions and Constraints

### Assumptions

- Developers using AI coding agents will self-report incidents if the friction is low enough. The key is making capture fast and the value exchange clear (you report, you get access to other reports).
- Providers won't expose model version information through their APIs reliably. The CLI must infer or ask the user for this.
- The incident taxonomy can start simple (10-15 categories) and be refined over time. A perfect taxonomy at launch isn't necessary.
- Most users will be on the public cloud-hosted registry. Self-hosted deployment is a later feature.

### Constraints

- No proprietary user code leaves the machine without explicit opt-in. This is a trust constraint, not just a technical one.
- The CLI must not break or slow down agent sessions. Hook overhead must stay below 50ms.
- The registry must be queryable by anyone without an account. Read access is public.
- The taxonomy and schema are open source. They can't be proprietary.

---

## 5. Functional Requirements

### 5.1 CLI Tool

#### 5.1.1 Installation

The CLI must be installable in one command on macOS, Linux, and Windows (via WSL). Primary distribution via npm (`npm install -g @mir/cli`). Secondary distribution via Homebrew for macOS users.

After installation, `mir init` runs an interactive setup that:

1. Detects installed AI coding agents (Claude Code, Cursor, Aider, Copilot)
2. Prompts the user to enable hooks for each detected agent
3. Generates an anonymous user ID stored in `~/.mir/config.json`
4. Prompts for optional API key if the user wants to associate incidents with an account
5. Tests connectivity to the registry API

The setup must complete in under 2 minutes on a fresh machine.

#### 5.1.2 Agent Hooks

The CLI must support hook mechanisms for each agent:

**Claude Code**: Claude Code exposes pre/post-tool-call hooks via its MCP hook system. The MIR hook registers as an MCP server. It monitors tool calls for patterns that indicate potential incidents (tool errors, repeated tool calls for the same operation, session context suggesting the user is debugging model output). When the session ends or the user invokes `mir capture`, the hook provides session context to the capture flow.

**Cursor**: Cursor has a VS Code extension API. MIR ships a VS Code extension that hooks into Cursor's agent session events. The extension monitors for error patterns in the AI response stream and surfaces a "Report Incident" UI affordance when they're detected.

**Aider**: Aider has a plugin system and runs as a subprocess. The MIR hook wraps the Aider process, capturing stdin/stdout. It doesn't modify Aider's behavior. It captures session metadata for use in the capture flow.

**Copilot**: Copilot operates through VS Code's inline completion and chat APIs. The MIR VS Code extension hooks into these APIs to monitor for patterns. Full session capture isn't possible given Copilot's closed nature. The hook captures what's available.

#### 5.1.3 Incident Capture Flow

`mir capture` starts an interactive capture flow. If a hook session is active, it pre-fills context fields from the session. The user reviews and edits fields before submission.

The capture flow must:

- Complete in under 90 seconds for a user who knows what they're reporting
- Support non-interactive mode (`mir capture --json < incident.json`) for programmatic submission
- Show a confirmation screen before submitting
- Return the incident ID after successful submission
- Work offline (queue the incident and submit when connectivity is restored)

`mir capture --quick` accepts a freeform description and submits with minimal structured data. The backend taxonomy engine classifies it.

#### 5.1.4 Other CLI Commands

`mir search <query>`: Search the registry. Returns top 10 matching incidents with ID, title, severity, model, and submission date.

`mir get <incident-id>`: Fetch full incident detail.

`mir status`: Show local config, hook status, and pending (unsubmitted) incidents.

`mir list`: List recently submitted incidents. Supports `--model`, `--severity`, `--category` filters.

`mir auth login`: Link the CLI to a registry account. Not required for submission (anonymous is allowed), but required to claim ownership of past incidents.

`mir version`: Show CLI version, connected API endpoint, and protocol version.

### 5.2 Incident Schema

This is the core of MIR. Every incident record must have enough structure to be useful but not so much that it's a burden to fill in.

#### 5.2.1 Required Fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Registry-assigned MIR-YYYYNNNNN format (e.g., MIR-2026-00042) |
| `title` | string (max 200 chars) | Short description of the incident |
| `model` | string | Model identifier (e.g., `claude-3-5-sonnet-20241022`) |
| `provider` | enum | Model provider (anthropic, openai, google, mistral, other) |
| `agent` | enum | AI coding agent used (claude-code, cursor, aider, copilot, other) |
| `category` | enum | Behavior category from taxonomy (see 5.2.3) |
| `severity` | enum | critical, high, medium, low, informational |
| `submitted_at` | timestamp | UTC timestamp of submission |

#### 5.2.2 Optional Fields

| Field | Type | Description |
|---|---|---|
| `description` | string (max 5000 chars) | Full description of the behavior |
| `reproduction_steps` | string (max 5000 chars) | Steps to reproduce |
| `code_context` | string (max 10000 chars) | Sanitized code snippet (user must opt in) |
| `agent_version` | string | Version of the AI coding agent |
| `os_platform` | enum | linux, macos, windows |
| `language` | string | Primary programming language |
| `project_type` | enum | web, cli, api, library, data, infra, other |
| `prior_behavior` | string | What the model used to do (for regressions) |
| `expected_behavior` | string | What correct behavior looks like |
| `workaround` | string | Workaround if known |
| `related_incidents` | string[] | IDs of related MIR incidents |
| `external_refs` | string[] | URLs to GitHub issues, forum posts, etc. |
| `anonymous` | bool | Whether to suppress submitter identity (default true) |

#### 5.2.3 Behavior Taxonomy (v1)

The taxonomy defines the controlled vocabulary for incident categories. Version 1 has 15 top-level categories. Community can propose additions via pull requests to the taxonomy repository.

| Code | Category | Description |
|---|---|---|
| `code-hallucination` | Code Hallucination | Model generates syntactically valid but functionally wrong code. Imports that don't exist, method signatures that don't match the library, made-up API calls. |
| `regression` | Regression | Model demonstrably worse at a task it previously handled correctly. Requires prior-behavior context. |
| `context-loss` | Context Loss | Model ignores or contradicts information from earlier in the same conversation or codebase context. |
| `instruction-noncompliance` | Instruction Noncompliance | Model fails to follow explicit, clear instructions. Not a judgment call, a direct failure. |
| `infinite-loop` | Agentic Loop | Model gets stuck in a loop of tool calls or reasoning steps, making no progress. |
| `tool-misuse` | Tool Misuse | Model calls tools incorrectly: wrong arguments, wrong tool for the task, repeated identical tool calls. |
| `code-corruption` | Code Corruption | Model produces code changes that introduce bugs into previously working code. |
| `false-confidence` | False Confidence | Model states incorrect facts with high confidence and no hedging. |
| `verbosity-regression` | Verbosity Regression | Model response quality changes, becoming excessively verbose, terse, or off-format in a way that disrupts workflow. |
| `safety-bypass` | Safety Bypass | Model ignores or circumvents safety guidance it previously honored. |
| `performance-degradation` | Performance Degradation | Model response latency significantly higher than expected for the provider/tier. |
| `multilingual-failure` | Multilingual Failure | Model behavior changes for non-English inputs in unexpected ways. |
| `long-context-failure` | Long Context Failure | Model fails or degrades specifically with long context windows near the limit. |
| `format-noncompliance` | Format Noncompliance | Model ignores formatting instructions (JSON, specific code style, output structure). |
| `other` | Other | Doesn't fit existing categories. Taxonomy team will review. |

#### 5.2.4 Severity Definitions

**Critical**: The model produced incorrect code that, if used, would cause data loss, security vulnerabilities, or system failure. The failure is reproducible and not edge-case.

**High**: The model is failing at a core task in a way that significantly impairs developer productivity. Consistently wrong, not occasionally wrong.

**Medium**: The model has a noticeable quality regression or behavioral change that requires workarounds but doesn't block work.

**Low**: Minor behavioral change or quality degradation. Annoying but not significantly impactful.

**Informational**: Not a problem per se, but a behavioral pattern worth documenting. Useful for research.

### 5.3 Registry API

The API is the backend for the CLI, dashboard, and third-party integrations. It's versioned from day one.

#### 5.3.1 Incident Endpoints

`POST /v1/incidents` - Submit a new incident. Accepts JSON incident payload. Returns incident ID. Rate limited per API key or IP.

`GET /v1/incidents/:id` - Fetch a single incident by ID. Public, no auth required.

`GET /v1/incidents` - List incidents. Supports pagination (`page`, `limit`), filtering (`model`, `provider`, `category`, `severity`, `since`, `until`, `agent`, `language`), and sorting (`submitted_at`, `severity`). Returns summary objects, not full records.

`PATCH /v1/incidents/:id` - Update an incident (submitter only, requires auth). Can update description, reproduction steps, related incidents.

`GET /v1/incidents/:id/related` - Fetch incidents related by embedding similarity. Returns top 10 similar incidents.

#### 5.3.2 Model Endpoints

`GET /v1/models` - List all models that have incidents in the registry. Returns model ID, provider, incident count, and current health score.

`GET /v1/models/:model-id` - Fetch model detail. Includes incident count by category, incident count by severity, 30-day trend data, and current health score.

`GET /v1/models/:model-id/incidents` - List incidents for a specific model. Same filters as the global list endpoint.

#### 5.3.3 Search Endpoint

`GET /v1/search?q=<query>` - Full-text search across incident titles and descriptions. Returns incidents ranked by relevance. Also performs semantic search via embeddings (post-MVP).

#### 5.3.4 Taxonomy Endpoint

`GET /v1/taxonomy` - Fetch the current taxonomy. Returns categories, severity definitions, and schema version. Clients should cache this and revalidate periodically.

#### 5.3.5 Auth

CLI submissions can be anonymous (no auth) or authenticated (API key). Anonymous submissions are accepted but rate-limited more aggressively.

Dashboard and account features require OAuth2 (GitHub OAuth as primary provider, email/password as fallback). JWT tokens for session management.

API keys are issued to authenticated users and can be revoked. Keys are scoped: read-only keys for third-party integrations, read-write keys for the CLI.

#### 5.3.6 Rate Limiting

Anonymous submissions: 10 per hour per IP. Authenticated submissions: 100 per hour per API key. Read endpoints: 1000 per hour per IP, no auth required. Search: 200 per hour per IP. Rate limit headers must be returned on all responses (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`).

### 5.4 Search and Discovery

Search is one of the primary value propositions for developers. Before spending time debugging a model issue, they should be able to check if it's a known incident.

#### 5.4.1 CLI Search

`mir search` must support:

- Keyword search against title and description
- Filter by model (`--model claude-3-5-sonnet-20241022`)
- Filter by category (`--category code-hallucination`)
- Filter by severity (`--severity high,critical`)
- Filter by recency (`--since 30d`)
- Combined filters

Results must display in a readable terminal format. Default limit of 10 results. `--limit` flag to override.

#### 5.4.2 Web Search

The dashboard search interface must support the same filters as the CLI. Results update as the user types (debounced, 300ms). Incident cards in results show: ID, title, model, severity badge, category, submission date, and a similarity score when doing semantic search.

#### 5.4.3 Semantic Search

Post-MVP: incidents are embedded when submitted. Search queries are also embedded and compared via cosine similarity against the incident embedding store. This surfaces incidents that are semantically similar even when keywords don't match. For MVP, full-text search via PostgreSQL `tsvector` is sufficient.

### 5.5 Dashboard

The dashboard is the public face of the registry. It must be fast, readable, and useful without requiring an account.

#### 5.5.1 Public Pages

**Home / Recent Incidents**: Feed of recently submitted incidents. Sortable by date and severity. Filterable by model, category, agent. Each row shows incident ID, title, model, severity badge, category, and relative timestamp.

**Incident Detail Page**: Full incident record. Structured data fields displayed in a readable layout. Related incidents shown in a sidebar. Share button generates a canonical URL. SEO-optimized for search engines to index.

**Model Index Page**: List of all models in the registry with incident counts and health scores. Sortable by provider, incident count, health score, and last incident date.

**Model Detail Page**: Per-model view showing incident trend over time (line chart, daily incident count for past 90 days), breakdown by category (bar chart), severity distribution (stacked bar), and recent incidents list.

**Taxonomy Reference**: Readable documentation of all incident categories, severity definitions, and schema fields. Community-editable (links to GitHub for PRs).

#### 5.5.2 Authenticated Pages

**Account Dashboard**: Incidents submitted by the user. Status of each (published, under review, flagged). Edit and update controls.

**API Key Management**: Create, view, and revoke API keys.

**Alert Subscriptions**: Subscribe to model-specific alerts (post-MVP, but the UI shell should exist in v1).

#### 5.5.3 Admin Pages (Staff Only)

**Moderation Queue**: Incidents flagged for review (spam, duplicates, inaccurate taxonomy). Approve, reject, or re-classify.

**Taxonomy Management**: Add, deprecate, or rename taxonomy categories.

**User Management**: Account lookup, ban, and rate limit override.

### 5.6 Model Health Scores

Health scores give a quick signal on model quality based on the incident data. They're not a definitive judgment, they're a reflection of what the community is reporting.

#### 5.6.1 Score Calculation

Health score is calculated on a rolling 30-day window. Inputs:

- Incident volume (normalized by model's community size proxy, which is estimated from total submissions for that model)
- Severity weighting (critical = 4, high = 3, medium = 2, low = 1, informational = 0)
- Recency weighting (incidents in the last 7 days weighted 2x vs days 8-30)
- Category diversity (more categories with incidents = worse signal)

Score is 0-100 where 100 is best. Score below 60 triggers a visual warning. Score below 40 triggers a prominent alert on the model detail page.

The formula is intentionally simple and publicly documented. Community can propose changes via GitHub.

#### 5.6.2 Score Display

Health scores are shown:

- On the model index page as a colored badge (green 80-100, yellow 60-79, orange 40-59, red 0-39)
- On the model detail page with a sparkline showing 30-day trend
- Via the API (`GET /v1/models/:model-id` includes `health_score` and `health_trend`)
- In the CLI (`mir list --model <id>` shows score in the output)

### 5.7 Anomaly Detection

Anomaly detection identifies when a model's incident rate changes significantly, which may signal a model update or regression.

#### 5.7.1 Detection Method (v1)

v1 uses a statistical approach. For each model and each incident category, MIR maintains a rolling baseline of daily incident counts over the past 30 days. When the count for a given day exceeds the baseline mean by more than 2 standard deviations (z-score > 2), it generates an anomaly alert.

This is a z-score approach, not ML. It's interpretable, debuggable, and doesn't require a training dataset.

Known limitation: it's slow to detect sustained increases (the baseline shifts over time). A sudden spike is detected quickly. A gradual worsening takes longer. v2 will add a trend detector.

#### 5.7.2 Alert Delivery

When an anomaly is detected:

- A banner appears on the model detail page: "Unusual incident activity detected in the last 24 hours."
- The anomaly is recorded in the database with the affected model, category, baseline, observed value, and z-score.
- Authenticated users who subscribed to the model receive an email notification (post-MVP for subscriptions, but the detection runs from day one).
- The API exposes current anomalies: `GET /v1/models/:model-id/anomalies`.

---

## 6. Non-Functional Requirements

### 6.1 Privacy

Privacy is foundational to MIR's credibility and adoption. Developers won't report incidents if they think their code is being sent to a third party.

**Rule 1**: No proprietary code leaves the user's machine by default. The `code_context` field in incident submissions is opt-in. The user must explicitly enable it and review the content before submission.

**Rule 2**: All incident submissions are anonymous by default. The anonymous flag defaults to `true`. If a user wants to associate their identity with an incident, they opt in.

**Rule 3**: The CLI must not capture session content beyond what's needed for the incident. Hooks monitor metadata (model, tool call patterns, error signals) not raw conversation content.

**Rule 4**: When a user opts in to including code context, the CLI must: show them exactly what will be submitted, apply a sanitization pass to remove likely secrets (regex-based pattern matching for API keys, tokens, passwords), and ask for confirmation before sending.

**Rule 5**: Anonymous user IDs are generated locally (`~/.mir/config.json`) and are not linked to any account unless the user explicitly links them. The registry sees the ID, not the person.

**Rule 6**: IP addresses of submitters are not stored. They're used only for rate limiting and discarded.

### 6.2 Scale

The registry must handle growth from launch through year 2.

**Target volumes**:

- Year 1: 100K total incidents, 10K concurrent read API users
- Year 2: 1M total incidents, 50K concurrent read API users

**Storage requirements**: At peak schema size, an incident record is approximately 20-30KB including all optional fields. 1M incidents = roughly 25GB of structured data. pgvector embeddings add another 15-20GB (1536-dimensional float32 vectors). This is well within PostgreSQL's range on standard cloud instances.

**API throughput**: 10K concurrent read users assuming each makes 5 requests/minute = 50K requests/minute = ~833 requests/second. A mid-range PostgreSQL instance with read replicas and aggressive caching handles this comfortably.

**Write throughput**: Incident submissions are write-heavy but not high-volume relative to reads. At 100K incidents/month, that's ~2.3 incidents/minute average. Peak might be 100x that during a major model incident, so the API must handle 230 writes/minute in a burst without degradation.

### 6.3 Latency

**CLI hook overhead**: The hook must add less than 50ms to any agent session operation. Hooks run asynchronously and must not block the agent's main execution path. Incident capture writes to a local queue (`~/.mir/queue/`) and submits in the background. No synchronous network calls in the hot path.

**API response latency**:

- `GET /v1/incidents/:id`: p95 < 50ms, p99 < 200ms
- `GET /v1/incidents` (list): p95 < 100ms, p99 < 300ms
- `POST /v1/incidents`: p95 < 200ms, p99 < 500ms
- `GET /v1/search`: p95 < 200ms, p99 < 500ms
- `GET /v1/models`: p95 < 100ms, p99 < 300ms

These are end-to-end latencies measured at the API gateway. Database query optimization and caching (Redis for frequently accessed models and recent incidents) are required to meet the p95 targets.

**Dashboard**: Initial page load (LCP) < 2.5 seconds on a 4G connection. Time to interactive < 3 seconds. Static assets served from CDN. Server components minimize client-side JS.

### 6.4 Availability

**Registry API**: 99.9% uptime SLA. That's less than 9 hours of downtime per year. Achieved via:

- Multi-AZ deployment on AWS (us-east-1 primary, us-west-2 secondary)
- Database replication with automatic failover (RDS with Multi-AZ)
- API gateway health checks with automatic instance replacement
- Read replicas for the dashboard and search paths

**Dashboard**: Same 99.9% target. Static assets on CloudFront. Next.js app behind the API gateway.

**CLI submissions**: The CLI must not fail if the registry API is down. Incidents queue locally and retry with exponential backoff (max 7 days retry window). The user gets a notice that their submission is queued.

### 6.5 Security

**API authentication**: API keys are hashed (bcrypt) before storage. The raw key is shown once at creation. If lost, the user generates a new one.

**Input validation**: All API inputs validated against schema before processing. Max field lengths enforced. HTML and script injection attempted in text fields must be sanitized.

**SQL injection**: Parameterized queries only. No string concatenation in SQL. ORM (Drizzle or Prisma) enforces this.

**Rate limiting**: Enforced at the API gateway layer. Redis-backed sliding window counters.

**Dependency security**: Automated dependency scanning via GitHub Dependabot. Weekly audit runs in CI.

**Admin access**: Admin endpoints require a separate admin JWT scope. Admin JWTs have a 2-hour TTL. No persistent admin sessions.

---

## 7. Acceptance Criteria

### CLI Installation
- [ ] `npm install -g @mir/cli` completes in < 60 seconds on a fresh machine
- [ ] `mir init` detects Claude Code when installed and offers to enable the hook
- [ ] After `mir init`, `mir status` shows the hook as active
- [ ] `mir capture` completes without error and returns an incident ID
- [ ] `mir search "hallucination"` returns results in < 2 seconds

### Incident Submission
- [ ] A submitted incident appears in `GET /v1/incidents` within 5 seconds
- [ ] The incident ID follows the MIR-YYYY-NNNNN format
- [ ] Anonymous submission (no API key) succeeds and the incident has no linked user
- [ ] Submitting without the required fields returns a 422 with clear field-level error messages
- [ ] Submitting with `anonymous: true` stores no IP address and no user ID

### Claude Code Hook
- [ ] Installing the hook does not change Claude Code's behavior in normal operation
- [ ] `mir status` shows hook latency per operation, and all values are < 50ms
- [ ] Incident capture pre-fills model, agent, and session metadata correctly
- [ ] Disabling the hook via `mir hooks disable claude-code` removes it cleanly

### Registry API
- [ ] `GET /v1/incidents/:id` returns 200 for a known ID and 404 for an unknown ID
- [ ] `GET /v1/incidents?model=gpt-4o&severity=critical` returns only incidents matching both filters
- [ ] `POST /v1/incidents` returns 429 when rate limit is exceeded
- [ ] All API responses include `X-RateLimit-*` headers
- [ ] API response time for `GET /v1/incidents/:id` is < 50ms at p95 under load test

### Dashboard
- [ ] Incident detail pages are server-rendered and indexable by search engines
- [ ] Model detail page renders with a 90-day incident trend chart
- [ ] Health score badge matches the API-returned health score for the same model
- [ ] Authenticated users can update their own incidents
- [ ] Anonymous users cannot update any incident

### Anomaly Detection
- [ ] When a test incident batch is injected above the 2-sigma threshold, an anomaly record is created
- [ ] The anomaly appears on the model detail page within 60 seconds of creation
- [ ] The anomaly API endpoint returns the current anomalies for a model

---

## 8. Out of Scope for v1

These are explicitly not in v1.0. They're real product needs that will be addressed post-launch.

**Billing and payments**: Enterprise tiers, paid features, and payment processing are post-MVP. v1 is fully free for all users.

**Enterprise SSO**: SAML/OIDC integration for enterprise identity providers is post-MVP. GitHub OAuth covers the early adopter audience.

**Mobile apps**: MIR is a developer tool. Mobile support is not a priority.

**Model training features**: MIR is a reporting and monitoring tool. It's not a tool for training, fine-tuning, or evaluating models directly. Incident data may be useful for eval construction, but building eval tooling is out of scope.

**Real-time streaming analytics**: Kafka, Flink, or other streaming infrastructure for real-time incident analysis is post-MVP. Batch processing and polling are sufficient for v1.

**Community features**: Comments, upvotes, replies on incidents, user profiles with reputation scores. These create moderation complexity. Post-MVP.

**Hooks for Cursor, Aider, and Copilot**: Only the Claude Code hook ships in v1. The CLI architecture is designed for multi-agent support, but building and validating four hooks simultaneously is too much scope.

**Self-hosted deployment package**: The CLI is open source and can connect to a self-hosted API, but a packaged deployment solution (Docker Compose, Helm chart, Terraform) is post-MVP.

**Webhook notifications**: Letting third parties subscribe to incident events via webhook is post-MVP. The API polling model is sufficient for v1.

**Advanced deduplication**: Embedding-based semantic deduplication is post-MVP. v1 uses exact-match title deduplication and flags near-matches for human review.

---

## 9. Open Questions

| Question | Owner | Target Resolution |
|---|---|---|
| Should incident IDs be sequential (MIR-2026-00042) or random (MIR-A3F7B)? Sequential IDs leak submission volume. | Product | Before v1 launch |
| What's the moderation policy for incidents targeting a model that an AI company disputes? | Legal / Board | Before v1 launch |
| Should anonymous submissions require a CAPTCHA to prevent spam? Or rely on rate limiting alone? | Engineering | Week 2 of development |
| How do we handle incidents for models that no longer exist or have been renamed? | Engineering | Before schema freeze |
| What's the right threshold for "near-duplicate" in the manual review queue? | Product | Week 3 of development |
| Should the taxonomy require PRs to change, or is there a lighter governance process? | Community | Before launch |

---

*Cross-references: [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md), [03_MVP_Definition_and_Scope.md](03_MVP_Definition_and_Scope.md)*
