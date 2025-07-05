# MIR | Model Incident Registry
## Product Roadmap: Month 1 through Month 12

**Document Type:** Product Roadmap
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Product

---

## Table of Contents

1. [Roadmap Philosophy](#roadmap-philosophy)
2. [Phase 1: Build and Ship (M1-M2)](#phase-1-build-and-ship-m1-m2)
3. [Phase 2: Go Public (M3)](#phase-2-go-public-m3)
4. [Phase 3: Dashboard and Community (M4-M5)](#phase-3-dashboard-and-community-m4-m5)
5. [Phase 4: Deduplication (M6)](#phase-4-deduplication-m6)
6. [Phase 5: Health Scores (M7-M8)](#phase-5-health-scores-m7-m8)
7. [Phase 6: Anomaly Detection (M9-M10)](#phase-6-anomaly-detection-m9-m10)
8. [Phase 7: Enterprise (M11-M12)](#phase-7-enterprise-m11-m12)
9. [Go/No-Go Gates](#gogono-go-gates)
10. [Risk Register](#risk-register)

---

## Roadmap Philosophy

This roadmap is opinionated. We're not building everything at once, and we're not going to pretend the second half of the year is as certain as the first. The early months are tight specs. The later months are directional.

The core bet is this: if we ship a useful CLI in month one and get real incident data flowing, the rest of the product builds itself around that data. Every decision downstream, from health scores to anomaly detection, depends on incident volume and quality. That's why we dogfood aggressively before opening to the public.

We'll revisit this roadmap at the end of each phase. If a go/no-go gate fails, we pause and fix before moving forward. Shipping features on a broken foundation doesn't help anyone.

---

## Phase 1: Build and Ship (M1-M2)

### Month 1: CLI Foundation

The goal of month one is simple: build the CLI and get it working against Claude Code. Nothing else matters yet.

**Architecture decisions made in M1:**

The CLI is a TypeScript wrapper with a Rust core for performance-sensitive operations (incident serialization, local deduplication hashing). This is a deliberate trade-off: TypeScript gives us fast iteration and npm distribution, Rust gives us a consistent binary for the hot path. The hook into Claude Code uses the `claude-code` session file and process stdout. We intercept tool call completions and model responses, not keystrokes.

Incident schema v1 is finalized in M1 and frozen until M3. It needs to be stable before external users touch it. Fields: `incident_id` (UUID v4), `timestamp`, `model_id` (e.g., `claude-sonnet-4-6`), `agent_platform`, `session_id` (local, hashed before transmission), `incident_type` (taxonomy code), `description` (freetext, required), `tool_calls` (array, optional), `reproduction_steps` (optional), `severity` (critical/high/medium/low), `reporter_id` (anonymous or authenticated), `schema_version`.

The submission flow in M1 is fire-and-forget: CLI collects the incident, signs it with a local key, and POSTs to the API. The API returns an incident ID. That's it. No confirmation loop, no duplicate detection yet. We add those later.

**Key deliverables:**
- `mir` CLI installable via `npm install -g @mir-registry/cli`
- Claude Code hook that intercepts session data and surfaces the `mir report` command at appropriate moments
- Incident schema v1 (frozen)
- Local incident draft storage (SQLite in `~/.mir/`) so nothing is lost if submission fails
- API endpoint: `POST /v1/incidents` (unauthenticated submissions allowed, rate limited)
- Basic API key generation (email-based, no OAuth yet)

**Success metrics:**
- CLI installs without errors on macOS, Linux, and WSL2
- Claude Code hook triggers correctly on at least 3 tested incident scenarios
- Internal team submitting real incidents from real sessions
- Zero data loss on submission failures (retry queue works)

**Dependencies:**
- PostgreSQL schema finalized (see `02_Technical_Architecture_Overview.md`)
- API infrastructure deployed to staging environment
- npm org registered (`@mir-registry`)

**Risks:**
- Claude Code's session file format may change without notice. We pin to the current format and add a version check that fails gracefully.
- The TypeScript/Rust build pipeline adds complexity. If Rust compilation becomes a blocker, we delay Rust until M3 and ship TypeScript-only first.

---

### Month 2: Internal Dogfooding and Hardening

Month 2 is not about new features. It's about using what we built and fixing what breaks.

The whole team runs MIR on every AI coding session for 30 days. We collect incidents. We file bugs. We make the submission flow feel natural rather than interruptive. If the CLI gets ignored or feels annoying, that's a product problem we fix now, not after public launch.

**Key deliverables:**
- Friction reduction in the `mir report` flow based on dogfood feedback (target: under 60 seconds to file an incident)
- CLI `--dry-run` mode so contributors can test hooks without submitting
- `mir status` command showing local draft queue, submission history, and API connectivity
- `mir config` command for setting API key, preferred defaults, opt-out settings
- Basic incident admin view (internal only, not public dashboard): list submissions, flag for review, mark spam
- API: `GET /v1/incidents/:id` endpoint so reporters can retrieve what they submitted
- Error handling hardened: every API failure surfaces a useful message, not a stack trace
- Test coverage for CLI core: unit tests at 80%+, integration tests against staging API

**Success metrics:**
- Team submits 50+ real incidents from actual AI coding sessions
- Zero silent data loss incidents
- Submission P95 latency under 3 seconds on normal connections
- No critical bugs in the submission pipeline

**M1-M2 Milestone: CLI Beta Release**

At the end of M2, we cut a `0.9.0` beta release and share it with a small group of trusted early testers outside the team. This is private beta, invite-only, 20-50 developers. Their feedback directly shapes the public launch.

**Go/No-Go Gate: End of M2**

Before moving to M3, all of the following must be true:

- CLI beta has been in private testers' hands for at least two weeks
- No critical bugs outstanding
- API handles 100 concurrent submissions without degradation (load tested)
- At least 100 incidents collected total (team + beta testers)
- Incident schema is stable and documented
- API documentation draft is complete

If any of these fail, we extend M2. Public launch does not happen on a broken product.

---

## Phase 2: Go Public (M3)

### Month 3: Public Registry Launch

This is the moment everything changes. The registry becomes public, the API goes live, and MIR becomes a real thing people can find and use.

**Infrastructure requirements before launch:**

Production environment on AWS. PostgreSQL RDS Multi-AZ for the incident database. pgvector extension installed (we won't use it until M6, but we provision it now to avoid a painful migration later). CloudFront in front of the API for caching read endpoints. Rate limiting via Redis (ElastiCache). API keys stored hashed in PostgreSQL. No plaintext secrets anywhere.

Self-hosting docs must be complete by launch day. MIR is open source. If you can't run it yourself, we've broken our promise.

**Key deliverables:**
- Production API live at `api.mir-registry.org`
- Public incident registry at `mir-registry.org` (basic, read-only web view is fine for launch)
- CLI `1.0.0` released to npm
- Launch announcement (blog post, HN post, social)
- Documentation site: getting started, CLI reference, API reference, self-hosting guide
- Community Discord server
- GitHub repo public with contributing guide
- OpenAPI spec published (drives interactive API docs)

**The web view at launch doesn't have to be beautiful.** It needs to be functional: list incidents, filter by model and severity, view incident detail. We're not competing with design-heavy products. We're establishing ourselves as the authoritative source of incident data. That means the data matters more than the polish at this stage.

**Launch announcement strategy:**

The HN post and blog post focus on the problem, not the product. "We've been building on AI coding agents for two years and there's no shared record of when they hallucinate, regress, or cause damage. We built one." That's the story. The product is the proof.

We reach out to AI safety researchers and developers who've publicly complained about model regressions before launch. Getting 10 credible people to say "this is a real problem" carries more weight than a polished launch page.

**Success metrics:**
- 1,000 CLI installs in the first month post-launch
- 500 incidents submitted in M3 (not counting internal/beta)
- 100 registered accounts
- API docs get positive feedback (track GitHub issues, Discord questions)
- At least one blog post or tweet from a respected developer that isn't us

**Dependencies:**
- Legal review of data collection and privacy policy complete (required before public launch)
- Security audit of API endpoints (at minimum, internal review of auth and submission flow)
- DMCA/abuse policy documented

**Risks:**
- Low initial adoption. Mitigation: the private beta testers become launch advocates. We ask them directly to share their experience.
- Spam submissions. Mitigation: anonymous submissions are rate-limited heavily (10/day per IP). API key accounts get higher limits. We build a spam flag in the admin panel in M2.
- Press ignores us. Acceptable. We're building for developers, not media coverage.

---

## Phase 3: Dashboard and Community (M4-M5)

### Month 4: Dashboard v1.0 and Cursor Hook

The basic web view from M3 gets replaced with a real dashboard. At the same time, we add the second agent hook: Cursor.

**Dashboard v1.0 scope:**

Built in Next.js, deployed to Vercel (or self-hosted via Docker, same codebase). The dashboard is a read-heavy app. Most users are browsing incident data, not submitting or managing accounts.

Key views:
- **Model index:** List of all tracked models with aggregate incident counts and severity distribution
- **Incident list:** Filterable by model, severity, incident type, date range, agent platform
- **Incident detail:** Full incident data, reproduction steps if provided, related incidents (manual for now, automatic in M6), confirm/reproduce button for registered users
- **Search:** Full-text search over incident descriptions using PostgreSQL full-text search (not vector search yet, that's M6)

Authenticated features (require login):
- Submit incidents via web form (not just CLI)
- Confirm/reproduce existing incidents (adds your session data to the record)
- View your submission history
- Manage API keys

**Cursor hook:**

Cursor exposes an extension API. The MIR Cursor extension hooks into the AI completion flow and surfaces the incident reporter as a sidebar panel. Implementation follows the same pattern as the Claude Code hook: intercept completions, don't modify them, surface reporting as an opt-in action.

The extension ships to the Cursor marketplace. It talks to the same MIR API. Session data is hashed before transmission.

**Community features:**

The "confirm/reproduce" mechanic is central to MIR's credibility. A single report is just a complaint. Ten people independently confirming the same issue is a data point. We build the confirmation flow in M4.

When a user confirms an incident, they attach their own session context (optional), their model version, and a severity vote. The incident's confirmation count and consensus severity update in real time.

**Key deliverables:**
- Next.js dashboard deployed (see `02_Technical_Architecture_Overview.md` for tech stack details)
- Cursor extension published to Cursor marketplace
- Confirmation/reproduce flow for registered users
- Web-based incident submission form
- Email notifications when someone confirms your incident
- Model comparison view (side-by-side incident counts across models)

**Success metrics:**
- 50%+ of incident views from the dashboard (vs. direct API)
- 200+ incident confirmations in M4-M5
- Cursor extension: 500 installs by end of M5
- Dashboard performance: P95 page load under 2 seconds

**Month 5: Dashboard iteration and Aider prep**

Month 5 is dashboard polish and prep for M6's deduplication work. We also begin scoping the Aider hook (ships in M7-M8 alongside health scores).

Key M5 deliverables:
- Dashboard dark mode
- Incident permalink pages with proper OG tags (so incidents can be shared on social)
- RSS feed for new incidents per model (useful for developers who want to subscribe to a model's incident stream)
- Saved searches and notification preferences
- Basic analytics for MIR team: submission volume, confirmation rate, active contributors

---

## Phase 4: Deduplication (M6)

### Month 6: Embedding-Based Deduplication

This is the first major infrastructure work. Without deduplication, the registry fills up with 50 slightly different reports of the same bug. The signal drowns in the noise.

**Technical approach:**

We use pgvector with text embeddings to detect near-duplicate submissions. The embedding model runs server-side (not in the CLI, to keep the CLI lightweight). We generate embeddings from the incident description + incident type + model ID. On each submission, we query pgvector for the top 5 nearest neighbors above a similarity threshold. If a match is found, the new submission is flagged as a potential duplicate and linked to the existing incident.

The threshold is configurable and requires tuning. We'll set it conservatively at launch (high similarity required to flag as duplicate) and loosen it based on false positive/negative rates from the first few weeks.

We don't automatically merge duplicates. A human reviewer (or the community) confirms the merge. We don't have enough signal in month 6 to trust automatic merging.

**Cluster detection:**

Beyond pairwise deduplication, we run a nightly clustering job (DBSCAN over the embedding space) to surface incident clusters that might represent the same underlying model behavior. These clusters become "incident threads": a canonical parent incident with linked duplicates. The dashboard shows the thread view.

**Key deliverables:**
- pgvector integration and embedding generation pipeline
- Duplicate detection on submission (real-time, under 500ms added latency)
- Nightly clustering job
- Incident thread view in the dashboard
- Contributor workflow: "this looks like a duplicate of X, confirm?"
- Admin workflow: merge confirmed duplicates, split false positives
- CLI update: `mir report --check-duplicates` shows you similar incidents before submitting

**Success metrics:**
- Duplicate detection precision above 90% (measured against manually labeled test set)
- Clustering job completes in under 5 minutes on 10,000 incidents
- Submission latency increase under 500ms for duplicate check

**Dependencies:**
- pgvector already provisioned (done in M3)
- Embedding model selected (candidates: OpenAI text-embedding-3-small, or self-hosted sentence-transformers)
- Test dataset: need manually labeled duplicate pairs for evaluation

**Risks:**
- Embedding costs. If we use OpenAI embeddings, cost scales with incident volume. Mitigation: evaluate self-hosted models first. Fall back to OpenAI only if quality is clearly better.
- False positive duplicate detection erodes trust. Conservative threshold at launch, monitored weekly.

---

## Phase 5: Health Scores (M7-M8)

### Month 7: Health Score Algorithm

Model health scores are MIR's most visible public output. They need to be credible, explainable, and hard to game.

**Scoring methodology:**

The health score for a model at any point in time is a weighted function of:

- Incident count over a trailing 30-day window (normalized by model usage proxy)
- Severity distribution of those incidents (critical incidents weighted 5x vs. low)
- Confirmation rate (unconfirmed incidents weighted lower)
- Age of open incidents (incidents that persist unresolved for 60+ days carry extra weight)
- Resolution rate (if a model provider acknowledges and fixes a reported issue, that's positive signal)

Scores are computed daily and stored as time series. The score range is 0 to 100. Higher is better. We publish the scoring formula openly.

We won't pretend the first version of this formula is perfect. It's v1. We document its limitations, accept community feedback, and publish the scoring formula so anyone can audit it.

**Health score badges:**

Like GitHub build badges, model health score badges are embeddable SVG images. Developers can add them to their READMEs, docs, and tooling pages. Example:

```
[![Claude Sonnet Health](https://api.mir-registry.org/v1/models/claude-sonnet-4-6/badge.svg)](https://mir-registry.org/models/claude-sonnet-4-6)
```

This is a distribution mechanism. Every badge is a link back to MIR.

**Key deliverables:**
- Health score computation pipeline (daily batch job)
- Health score API endpoint: `GET /v1/models/:id/health`
- Embeddable badge generation endpoint
- Health score history chart on model pages (30-day trend)
- Public documentation of scoring formula and weights
- Aider hook shipped (follows same pattern as Claude Code and Cursor hooks)

**Success metrics:**
- Health scores computed for all tracked models within 24 hours of data
- Badge endpoint responds in under 200ms (heavily cached)
- 100+ badge embeds in the wild within 30 days of shipping

### Month 8: Health Score Refinement and Historical Trends

Month 8 is iteration on the health score system based on real-world feedback.

- **Calibration:** Compare health scores against known model quality events (documented regressions, known good periods). Adjust weights if scores don't match developer experience.
- **Per-incident-type subscores:** Show not just the overall health score but breakdowns by incident type (hallucination rate, tool call failures, context handling issues). This gives developers more specific signal.
- **Historical trend charts:** Full time-series data for each model, going back to MIR's first incident for that model. Annotate chart with model version update timestamps (pulled from provider release notes where available).
- **Comparative views:** "How does Claude Sonnet 4.6 compare to GPT-4o on hallucination incidents over the last 90 days?" This is a dashboard feature and an API query.

---

## Phase 6: Anomaly Detection (M9-M10)

### Month 9: Statistical Regression Alerts

The health score tells you where a model stands. Anomaly detection tells you when something just changed.

**Detection methodology:**

We track the rolling submission rate for each model and incident type. A regression alert fires when the submission rate for a model/incident-type combination exceeds 2 standard deviations above the 30-day baseline. This is straightforward control-chart logic, not ML.

The alert pipeline runs on a 1-hour schedule. When an alert fires, it creates an alert record in the database and triggers configured notifications.

We also correlate alerts with model version update timestamps. If a provider updates a model and we see a spike in a specific incident type within 72 hours, that correlation gets surfaced in the alert and on the model's health page.

**Notification system:**

Users subscribe to alerts per model or per incident type. Delivery channels at launch: email and webhooks. Discord notifications come in M10. Alert digest options: immediate, daily summary, weekly summary.

**Key deliverables:**
- Anomaly detection pipeline (1-hour schedule, statistical detection)
- Model update correlation (data sourced from provider changelogs, manually maintained initially)
- Alert record schema and API endpoint: `GET /v1/alerts`
- Email notification delivery via SES
- Webhook delivery with HMAC-SHA256 signature verification
- Alert subscription management in dashboard and API
- Public alert feed per model (RSS + API)

**Success metrics:**
- Alert precision above 80% (measured by user dismissal rate vs. acknowledgment rate)
- Alert latency: fires within 2 hours of a genuine spike
- 30%+ of registered users subscribed to at least one model alert

### Month 10: Provider Update Correlation and Webhook Hardening

- Automated provider update ingestion where possible (GitHub releases, API version headers, changelog RSS)
- Webhook retry queue with exponential backoff and dead-letter queue
- Alert suppression rules (avoid alert fatigue for known noisy models)
- Public "regression timeline" view: a visual history of regressions and resolutions per model

---

## Phase 7: Enterprise (M11-M12)

### Month 11: Enterprise API Design and Private Registries

Enterprise is the revenue model. It can't be bolted on at the end. It needs to be designed correctly.

**What enterprises need that free users don't:**

- Private incident registries. A company can run MIR internally, submit incidents to their private registry that aren't visible to the public, and use MIR's analysis tools on their proprietary data.
- Team accounts with role-based access (viewer, contributor, admin).
- SSO. SAML 2.0 and OIDC. Non-negotiable for any company with a real IT department.
- Usage analytics. Which AI models is my team using? What's our incident submission volume? What are our most common incident types?
- SLA guarantees. The public MIR API has no SLA. Enterprise contracts have 99.9% uptime SLA and defined response times.
- Priority support.

**Private registry architecture:**

Private registries are logically isolated namespaces in the database, not separate deployments. Enterprise customers get a `registry_id` that scopes all their data. The API accepts `?registry=<id>` or a registry-scoped API key. Private incidents don't appear in public feeds, search, or health score calculations.

Companies that want full data isolation can self-host. The self-hosted documentation becomes a first-class enterprise selling tool.

**Key deliverables:**
- Private registry API (`POST /v1/private-registries`, full CRUD)
- SSO integration (SAML, OIDC)
- Team management: invite members, assign roles, remove access
- Enterprise API key management (longer expiry, higher rate limits, scoped permissions)
- Usage analytics dashboard for enterprise accounts
- Enterprise billing integration (Stripe, annual invoicing option)
- Enterprise pricing page and self-service signup flow

**Success metrics:**
- 5 enterprise customers in design partnership by end of M11
- Private registry feature complete and tested
- SSO working with at least Okta, Azure AD, and Google Workspace

### Month 12: Enterprise GA and Year-One Assessment

Month 12 is closing the enterprise loop and stepping back to assess year one.

- Enterprise SLA monitoring and incident response process documented
- Enterprise customer onboarding playbook
- Security questionnaire pre-fill (most enterprise sales require this)
- SOC 2 Type I audit started (required for larger enterprise customers; completion takes 6+ months, start now)
- Year-one retrospective: what did we get right, what did we miss, what's year two look like
- Roadmap v2 drafted based on data from year one

**Year-one success definition:**

- CLI: 10,000+ active installs
- Registry: 5,000+ public incidents
- API: 50+ integrations (CI pipelines, IDE extensions, dashboards)
- Enterprise: 10+ paying customers
- Community: 500+ contributors who've submitted at least one incident

---

## Go/No-Go Gates

These are the formal checkpoints where we assess whether to proceed, pause, or pivot.

| Gate | Timing | Criteria |
|------|--------|----------|
| **CLI Public** | End of M2 | Beta stable, 100+ incidents collected, API load tested, docs complete |
| **Registry Launch** | End of M3 | 1,000 CLI installs, no critical API bugs, legal review complete |
| **Dashboard GA** | End of M5 | 500+ confirmations, Cursor extension live, P95 load under 2s |
| **Dedup Launch** | End of M6 | Precision above 90%, latency impact under 500ms |
| **Health Scores GA** | End of M8 | Scores calibrated, 100+ badge embeds, Aider hook live |
| **Alerts GA** | End of M10 | Precision above 80%, 30%+ alert subscription rate |
| **Enterprise Beta** | End of M11 | 5 design partners, private registry functional, SSO working |
| **Enterprise GA** | End of M12 | 10+ paying customers, SOC 2 started |

Any gate that fails triggers a pause-and-fix cycle, not a push-through. We don't carry broken features forward.

---

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Claude Code hook breaks on Claude Code update | High | Medium | Version-locked hook with graceful fallback, CI monitoring |
| Low adoption post-launch | Medium | High | Private beta as launch advocates, problem-first messaging |
| Spam/low-quality submissions pollute registry | High | High | Rate limiting, API key requirements for volume, community flagging |
| Embedding costs exceed budget | Medium | Low | Self-hosted model evaluation before committing to OpenAI |
| Enterprise sales cycle longer than expected | Medium | Medium | Design partnerships start M9, not M11 |
| Competitor launches similar product | Medium | Medium | First-mover + open-source moat is the defense |
| Provider hostility (model providers object to public registry) | Low | High | Data is from users, not scraped from providers. Legal review in M3. |

---

*Cross-references: `01_Product_Requirements_Document.md`, `02_Technical_Architecture_Overview.md`, `03_MVP_Definition_and_Scope.md`, `05_Sprint_and_Release_Planning.md`, `06_API_Strategy.md`*
