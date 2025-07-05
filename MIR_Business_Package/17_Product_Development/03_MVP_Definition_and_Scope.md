# MIR | Model Incident Registry
## MVP Definition and Scope

**Version**: 1.0
**Status**: Draft
**Owner**: Product + Engineering
**Last Updated**: 2026-03-14

---

## Table of Contents

1. [What MVP Means for MIR](#1-what-mvp-means-for-mir)
2. [What's In v1.0](#2-whats-in-v10)
3. [What's Not in v1.0](#3-whats-not-in-v10)
4. [MVP Architecture](#4-mvp-architecture)
5. [8-Week Sprint Plan](#5-8-week-sprint-plan)
6. [Success Criteria](#6-success-criteria)
7. [Risk Register](#7-risk-register)
8. [Launch Checklist](#8-launch-checklist)

---

## 1. What MVP Means for MIR

MVP does not mean demo. It does not mean a prototype you show at a conference and then rebuild. For MIR, MVP means the smallest version of the product that proves the core concept works in the real world and creates real value for developers who actually use it.

The core concept of MIR is a feedback loop: developers submit incidents, the registry accumulates structured data, developers search the registry before debugging model problems. That loop has to actually close in v1. If developers can submit incidents but the search is so thin it returns nothing useful, the loop doesn't close. If the registry has good data but the CLI is too painful to install, the loop doesn't close.

So MVP is defined by the loop, not by feature count. Every feature in v1 must be justified by its role in making that loop work. Every feature not in v1 is a feature that, if included, would slow down the launch without adding enough loop value to justify the delay.

The audience for MVP is early adopters: developers who are already annoyed by the lack of visibility into model quality, who will tolerate rough edges, and who will give honest feedback. Not the enterprise engineering lead persona. Not the researcher. The individual developer who has already hit a model regression and thought "I wish there was a place to report this."

One more thing: the MVP must be real infrastructure. It can't be a form that dumps to a Google Sheet. It needs a real database, a real API, a real CLI that installs from npm. The early adopters we're targeting are engineers. They will check the GitHub repo. They will look at the API schema. A toy backend destroys credibility immediately.

---

## 2. What's In v1.0

### 2.1 CLI

**Install**: `npm install -g @mir/cli`

That's the install command. One line. Works on macOS, Linux, and Windows via WSL. No system dependencies beyond Node.js 18+.

**`mir init`**: Interactive setup. Detects Claude Code if installed. Offers to enable the hook. Generates an anonymous user ID. Tests connectivity to the registry API. Completes in under 2 minutes.

**`mir capture`**: The core command. Interactive flow that walks the user through the incident schema fields. Required fields must be filled. Optional fields can be skipped. Confirmation screen before submission. Returns incident ID on success.

For the Claude Code hook: if an active hook session exists, `mir capture` pre-fills the model, agent version, and any detected signals. The user reviews and can edit everything before submitting.

**`mir search <query>`**: Full-text search against incident titles and descriptions. Returns top 10 results with ID, title, severity badge, model, and date. Supports `--model`, `--severity`, `--category`, and `--since` flags.

**`mir get <id>`**: Fetch and display a full incident by ID.

**`mir status`**: Show local config, hook status (enabled/disabled), and any queued (unsubmitted) incidents.

**`mir version`**: CLI version and API endpoint.

**Offline queue**: If the API is unreachable, `mir capture` queues the incident locally (`~/.mir/queue/`). The queue retries in the background with exponential backoff. The user sees "Queued for submission" instead of an error.

### 2.2 Claude Code Hook

The Claude Code hook is the only agent hook in v1. This is a deliberate scope decision. Building one hook well is better than building four hooks poorly.

**Install**: `mir hooks enable claude-code` writes the MCP server configuration to Claude Code's config. The `mir-mcp-server` process starts when Claude Code starts.

**What the hook captures**: Model identifier, agent version, tool call count, error patterns in tool calls, and signals that suggest the user might be debugging a model issue (repeated corrections, tool error loops).

**What the hook does NOT capture**: Conversation content, file contents, code the model generated. None of that leaves the user's machine from the hook alone. The `code_context` field in incident submissions is separately opt-in and requires explicit user review before submission.

**Overhead**: The hook runs asynchronously. It does not block Claude Code's tool execution. All session monitoring is non-blocking. If the hook process crashes, Claude Code continues normally (the hook is not in the execution path, it's an observer).

### 2.3 Incident Capture and Schema

The incident schema in v1 is the full schema defined in the PRD. Required fields: title, model, provider, agent, category, severity. Optional fields: description, reproduction steps, code context (opt-in), language, OS, prior behavior, expected behavior, workaround, related incidents, external references.

Taxonomy in v1: all 15 categories from the PRD. Severity: all 5 levels. These are locked for v1 and only change via a community process post-launch.

The anonymous flag defaults to true. The user must explicitly opt in to linking their identity.

Code context sanitization: a regex-based secret scanner runs before submission. Common secret patterns (AWS keys, GitHub tokens, OpenAI/Anthropic API keys, generic `password =` and `token =` patterns) are detected and the user is told to remove them before proceeding.

### 2.4 Registry API

The API in v1 covers the core endpoints:

- `POST /v1/incidents`: Submit an incident
- `GET /v1/incidents`: List incidents with filtering and pagination
- `GET /v1/incidents/:id`: Fetch single incident
- `GET /v1/models`: List models with incident counts
- `GET /v1/models/:id`: Model detail with incident breakdown
- `GET /v1/models/:id/incidents`: Incidents for a model
- `GET /v1/search?q=`: Full-text search (PostgreSQL `tsvector`, not semantic search)
- `GET /v1/taxonomy`: Current taxonomy definition
- `GET /health`: Health check

Authentication in v1:

- Anonymous submissions (rate-limited by IP)
- API key authentication (created via the dashboard after GitHub OAuth login)
- GitHub OAuth for dashboard sessions

The public read API requires no authentication. Anyone can query incidents, models, and search without a key.

### 2.5 Dashboard

The dashboard in v1 is a Next.js 14 app with five main public pages:

**Home**: Recent incidents feed. Sortable by date and severity. Filterable by model, category, severity. Incident cards show ID, title, model, severity badge, category, and relative time.

**Incident Detail**: Full incident record with all fields. Structured layout. Canonical URL for sharing. Server-rendered for SEO.

**Model Index**: All models in the registry with incident counts and last incident date. Sortable by provider, incident count, last seen.

**Model Detail**: Per-model page. 30-day incident count trend (line chart). Category breakdown (bar chart). Severity distribution. Recent incidents for the model. No health score in v1 (that's post-MVP).

**Taxonomy Reference**: Documentation of all 15 categories and 5 severity levels. Static page, generated at build time.

Authenticated pages:

- **Account dashboard**: Incidents the user submitted. Edit controls.
- **API key management**: Create and revoke API keys.

The dashboard is responsive and works on desktop browsers. Mobile is not actively supported in v1 but shouldn't be broken.

### 2.6 Manual Incident Submission via Web Form

Not everyone will install the CLI. The web form lets users submit incidents directly from the browser. It uses the same schema as the CLI submission. Required fields are marked. The form validates on submission and shows field-level errors inline.

This is important for launch: blog posts and social posts about MIR incidents should be able to link to the incident page AND provide a path for readers to submit their own. A reader who hit the same problem won't install a CLI just to submit one incident. The web form covers this.

### 2.7 Public Read API

Third parties can read all public incident data via the API without authentication. This is intentional. Researchers, AI companies, and tool builders should be able to build on top of MIR data. Read access is open.

Rate limits apply (1000 requests/hour per IP for unauthenticated reads). For higher volume access, users create a free account and get an API key with higher limits.

---

## 3. What's Not in v1.0

These are explicitly deferred. They're real needs, but they slow down the MVP launch more than they help it.

### Agent Hooks for Cursor, Aider, and Copilot

Claude Code only at launch. The hook architecture is built to support multiple agents (via the `HookAdapter` interface), but building and validating hooks for all four agents in the same sprint is too much. Cursor and Aider hooks are the most requested post-MVP features and will be built first after launch.

### Embedding-Based Deduplication

v1 uses exact-match title deduplication (normalized title comparison). This is simple, fast, and catches obvious duplicates. Embedding-based semantic deduplication (finding incidents that are the same problem described differently) requires the vector pipeline to be stable first. It's the first post-MVP processing pipeline feature.

### Model Health Scores

Health scores require a stable formula, community buy-in on the scoring methodology, and enough incident data to be meaningful. Launching with health scores that are based on 10 incidents per model would be misleading. Health scores ship when the registry has enough volume to make them credible.

### Anomaly Detection

Same reasoning as health scores. Anomaly detection on sparse data generates noise, not signal. The detection infrastructure (rolling baseline computation, z-score calculation) is built in the codebase from the start, but it won't surface to users until there's sufficient baseline data per model. The conservative trigger: anomaly detection activates for a model when it has 30+ days of incident history.

### Enterprise Features

No enterprise API tier, no SLAs, no private registries, no SSO, no team management. The first wave of users are individual developers. Enterprise needs come later.

### Self-Hosted Deployment Package

The code is open source. Someone with engineering knowledge can self-host using Docker Compose and the public repo. A polished, documented, supported self-hosted package (with Helm charts, Terraform, upgrade scripts) is a post-MVP deliverable.

### Real-Time Notifications

No webhooks, no email alerts for new incidents, no push notifications. Users check the dashboard or poll the API. Subscriptions and notifications require a more complex account system than v1 has.

### Community Features

No comments, no votes, no reputation scores. These create moderation complexity that we can't staff for at launch. They also don't help the core loop in v1.

### Advanced Analytics

No model comparison views, no cross-model category analysis, no exportable datasets. The analytics build as the data grows.

---

## 4. MVP Architecture

The MVP architecture is a simplified version of the full system. No vector store. No processing pipeline. No anomaly detection jobs.

```
Developer Machine
  └── mir CLI (TypeScript)
       └── mir-hook (Rust, Claude Code only)
       └── ~/.mir/queue/ (offline queue)

Cloud (AWS, single region: us-east-1)
  ├── CloudFront (CDN for static assets)
  ├── ALB (Application Load Balancer)
  │    ├── ECS Fargate: API (Fastify)
  │    └── ECS Fargate: Next.js Dashboard
  ├── RDS PostgreSQL (Multi-AZ from day 1)
  │    └── pgvector extension installed (not used in MVP, ready for v2)
  └── ElastiCache Redis
       └── Rate limiting counters only (no app cache in MVP)
```

**What's omitted from the full architecture in MVP**:

- BullMQ processing queue: incident submission is fully synchronous in v1. Validation, basic dedup, and database write all happen in the POST handler. This works at MVP scale.
- Embedding generation: no embeddings in MVP. The `incident_embeddings` table exists in the schema but stays empty.
- Separate read replica: single PostgreSQL instance for MVP. Add the read replica when dashboard performance requires it.
- S3 for code context blobs: code context is stored inline in the incidents table in MVP. Column size limit of 10,000 characters enforced at the API level. S3 offloading added when the table size warrants it.

**What stays the same**:

- Multi-AZ RDS from day 1. The registry's data is valuable from the first submission. No data loss risk is acceptable.
- TLS everywhere. No shortcuts on transport security.
- Rate limiting. Launch without rate limiting means a single bad actor can abuse the API before we notice.
- Database schema. The full schema (including columns for embedding model name, classifier confidence, etc.) is in place from day 1. Adding functionality later doesn't require schema migrations that touch 100K rows.

---

## 5. 8-Week Sprint Plan

The target is a soft launch to alpha testers at the end of week 8. Alpha testers are developers who have specifically requested access and are willing to provide feedback.

### Week 1-2: CLI Scaffold and Incident Schema

**Deliverables**:

- npm package scaffolded (`@mir/cli`)
- `mir init`, `mir capture`, `mir status`, `mir version` commands functional (local-only, no API required)
- Incident schema finalized (Zod schemas for validation)
- Offline queue implemented (`~/.mir/queue/`)
- Claude Code MCP hook installed and verified (captures model and agent version)
- Basic secret scanner for code context

**Definition of done**: A developer can install the CLI, run `mir init`, enable the Claude Code hook, start a Claude Code session, run `mir capture`, and get a valid incident JSON file with pre-filled model and agent fields. No API connectivity required at this stage.

### Week 3-4: API and Database

**Deliverables**:

- PostgreSQL schema deployed (full schema, not MVP-reduced)
- Fastify API with all v1 endpoints
- GitHub OAuth and API key authentication
- Rate limiting (Redis)
- Anonymous and authenticated submission working end-to-end
- Health check endpoint
- Integration between CLI and live API (submission and retrieval working)

**Definition of done**: `mir capture` submits an incident to the real API. `GET /v1/incidents/:id` returns it. `GET /v1/search?q=hallucination` returns matching incidents. Rate limiting blocks requests over the threshold.

### Week 5-6: Dashboard

**Deliverables**:

- Next.js app deployed to ECS Fargate behind CloudFront
- Home page with recent incidents feed and filters
- Incident detail pages (server-rendered, SEO-optimized)
- Model index page
- Model detail page with 30-day trend chart and category breakdown
- Taxonomy reference page
- Web form for manual incident submission
- Account dashboard and API key management (GitHub OAuth login required)

**Definition of done**: A developer can visit the dashboard, browse recent incidents, view a model detail page with a real chart, log in with GitHub, and manage their API keys. The web form submits incidents and they appear in the feed.

### Week 7: Integration Testing and Bug Fixes

No new features in week 7. The week is for:

- End-to-end testing with real Claude Code sessions
- Load testing the API (simulated burst writes, high read volume)
- Security review: input validation edge cases, auth bypass attempts, rate limit verification
- Bug fixes from integration testing
- Performance profiling (are any endpoints over the p95 budget?)
- Final schema review (are there columns we'll regret not having at launch?)

**Definition of done**: The system handles a simulated burst of 500 submissions in 10 minutes without error. All P0 and P1 bugs are resolved. Load test shows p95 API response times within budget.

### Week 8: Documentation, Deploy, Soft Launch

**Deliverables**:

- README with install instructions, quick start, and schema reference
- `mir --help` output comprehensive and accurate
- Taxonomy reference page reviewed by at least 2 external developers
- Production environment verified (Multi-AZ database, CloudFront, TLS)
- Monitoring and alerting configured (CloudWatch alarms, uptime checks)
- Alpha tester invitations sent (target: 20-30 developers)

**Soft launch**: The registry is publicly accessible. The CLI is published to npm. Alpha testers are notified. No press, no social media push yet. The goal is to collect real incident data and feedback before broader promotion.

---

## 6. Success Criteria

These are the criteria for calling MVP a success. They're evaluated 30 days after soft launch.

**50 incidents submitted in the first month.** This proves developers are actually using the CLI or web form to report incidents, not just visiting the dashboard passively. 50 is a low bar intentionally. If we can't get 50 reports from alpha testers who asked for access, the adoption problem is severe and needs immediate attention.

**20 unique CLI users.** Distinct anonymous user IDs (generated at `mir init`) that have made at least one API call. This shows the CLI is installed and used, not just downloaded.

**API uptime > 99%.** The registry must be reliable. Developers who hit 502 errors when submitting an incident will not retry. They'll just stop reporting.

**Positive feedback from 5+ alpha testers.** Qualitative bar: at least 5 of the alpha testers, when asked "would you use this regularly?", say yes. We'll collect this via a structured feedback form sent at day 14 and day 30.

**At least 3 incidents with high-quality reproduction steps.** This validates the schema design. If three incidents have detailed, actionable reproduction steps, other developers can actually use those reports to understand the issue. If zero incidents have useful reproduction steps, the capture flow needs to be redesigned.

These are intentionally modest. MVP success doesn't mean product-market fit. It means the concept is validated enough to justify building toward v2.

---

## 7. Risk Register

### Risk 1: Developer Adoption (High Probability, High Impact)

**The risk**: Developers don't bother filing incident reports. The motivation to report is low ("it's extra work, someone else will report it"), the benefit is diffuse ("it helps the community"), and the friction of installing a CLI and filling in a form is real. This is the biggest risk facing MIR.

**Mitigation strategies**:

First, reduce capture friction as far as possible. The Claude Code hook should make the capture flow feel like it's three questions, not a form. Pre-fill everything that can be pre-filled. Default everything that can be defaulted. The target for a user with the hook active is under 60 seconds to submit.

Second, close the value loop immediately. When a developer runs `mir search` and finds an incident someone else filed about the exact problem they're seeing, that's the moment they understand why they should report. Make the search surface valuable results from day one by seeding the registry with real incidents before soft launch. The MIR team should file 20-30 high-quality incidents manually from known public reports (Twitter posts, GitHub issues, Reddit threads) before the alpha launch.

Third, developer communities. The MIR team should be active in communities where developers discuss AI coding agent problems (Claude Discord, Cursor community, r/LocalLLaMA, AI engineer Slacks). When someone posts about a model regression, engage and offer to help them submit a MIR incident. Personal outreach converts better than passive discovery.

### Risk 2: Data Quality (Medium Probability, High Impact)

**The risk**: Submitted incidents are too vague to be useful. "Model gave wrong answer" with no model version, no reproduction steps, no context. A registry full of low-quality incidents is not valuable to anyone.

**Mitigation strategies**:

First, the schema design itself. Required fields force the user to specify model, provider, agent, category, and severity. These are the minimum for a useful incident. Optional fields are truly optional, so they don't create friction, but their presence in the schema signals to the user that more detail is better.

Second, a post-submission quality nudge. After submission, if the incident doesn't have reproduction steps or a description, the dashboard shows: "Your incident was submitted. Adding reproduction steps makes it more useful. Add them now." One-click to edit.

Third, moderator review for high-severity incidents. Critical and high severity incidents go through a review queue where a moderator checks quality and can request more detail before publishing.

Fourth, examples. The capture flow shows example content for the description and reproduction steps fields. Seeing a good example makes it easier to write a good report.

### Risk 3: Scope Creep (Medium Probability, Medium Impact)

**The risk**: The MVP grows to include health scores, Cursor hooks, anomaly detection, and team features "because they're almost done." The launch slips 2 months. The alpha testers who asked for access in January lose interest by April.

**Mitigation**: The "not in v1" list in section 3 is explicit and non-negotiable. Any request to add a feature to v1 must pass the loop test: does this feature make the submit-accumulate-search loop close more effectively? If the answer is no, it's post-MVP. The loop test is the single decision criterion.

### Risk 4: Single-Agent Dependency (Low Probability, High Impact)

**The risk**: MIR launches with Claude Code as the only supported hook. If Anthropic changes Claude Code's hook system, MIR's primary hook integration breaks.

**Mitigation**: The Claude Code hook is built around the MCP hook specification, which is an open standard (not just a Claude Code implementation). Anthropic's interest in keeping MCP stable is strong. That said, the CLI is designed so incidents can be submitted without any hook. The hook improves the experience but isn't required. If the hook breaks, the CLI still works: users capture incidents manually.

Additionally, the Rust monitoring layer is relatively hook-agnostic. The TypeScript `HookAdapter` interface makes it feasible to update the Claude Code adapter if the hook API changes without rewriting the whole system.

### Risk 5: Spam and Abuse (Low Probability, High Impact)

**The risk**: Bad actors flood the registry with fake incidents. A botnet submits 10,000 incidents about a competitor's model. The registry loses credibility.

**Mitigation**: Rate limiting by IP is the first line of defense. Anonymous submissions are capped at 10/hour per IP. For a coordinated attack, this is an inconvenience, not a stopper.

Second line: the moderation queue. Anonymous submissions from IPs with no history that contain certain patterns (repetitive titles, same code context submitted multiple times, extreme severity on every submission) get flagged for review before publishing.

Third line: velocity alerting. The operations team gets an alert if more than 500 incidents are submitted in a 1-hour window. That's an obvious anomaly.

The goal isn't to prevent all spam, it's to detect and respond to it quickly enough that it doesn't damage the registry's credibility.

---

## 8. Launch Checklist

### Technical

- [ ] CLI published to npm as `@mir/cli` with version 1.0.0
- [ ] API passing all integration tests in staging
- [ ] Load test completed: 500 concurrent submissions in 10 minutes without errors
- [ ] Database Multi-AZ verified in AWS console
- [ ] TLS certificates valid, auto-renew configured
- [ ] CloudFront CDN serving dashboard assets
- [ ] Uptime monitoring active, alerts configured
- [ ] Rate limiting verified (confirm 429 after threshold)
- [ ] OAuth login verified end-to-end (GitHub login -> API key creation)
- [ ] Anonymous submission verified (no user ID stored, no IP stored)
- [ ] Code context secret scanner tested against 10 known patterns

### Content

- [ ] Registry seeded with 20+ high-quality incidents (manually submitted from public sources)
- [ ] Taxonomy reference page reviewed and accurate
- [ ] CLI `--help` text accurate for all commands
- [ ] README reflects current install and quick start flow
- [ ] Alpha tester invite email written and reviewed

### Operational

- [ ] Runbook written for common operational tasks (restart services, check logs, handle abuse)
- [ ] On-call rotation defined for launch week
- [ ] Moderation queue has at least 2 people ready to review flagged submissions
- [ ] Backup and restore procedure tested

### Legal

- [ ] Terms of Service published (covering incident data, anonymization, and moderation policies)
- [ ] Privacy Policy published (covering what data is collected and what isn't)
- [ ] Content policy written (what types of submissions are rejected)

---

*Cross-references: [01_Product_Requirements_Document.md](01_Product_Requirements_Document.md), [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md)*
