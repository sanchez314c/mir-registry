# MIR Technology Stack and Infrastructure

**Organization:** Model Incident Registry (MIR)
**Document:** 09-05 Technology Stack and Infrastructure
**Version:** 1.0
**Date:** March 2026
**Owner:** Technical Lead

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Frontend and Public Web](#2-frontend-and-public-web)
3. [API Server](#3-api-server)
4. [Incident Ingestion Pipeline](#4-incident-ingestion-pipeline)
5. [Database Layer](#5-database-layer)
6. [Authentication and Authorization](#6-authentication-and-authorization)
7. [Infrastructure and Deployment](#7-infrastructure-and-deployment)
8. [Security Architecture](#8-security-architecture)
9. [Monitoring and Observability](#9-monitoring-and-observability)
10. [Development Environment](#10-development-environment)
11. [Scaling Plan](#11-scaling-plan)
12. [Cross-References](#12-cross-references)

---

## 1. Architecture Overview

MIR is composed of five main systems that communicate via API and event queues:

```
CLI Tool (npm/pip/cargo packages)
    ↓ HTTPS POST /incidents
    ↓
API Gateway (AWS API Gateway or ALB)
    ↓
API Server (Node.js + Express, containerized)
    ↓               ↓
PostgreSQL DB    Ingestion Queue (SQS)
    ↑               ↓
Vector Store    Processing Pipeline (GCP Cloud Run)
(Pinecone)          ↓ classifies, validates, flags
                    ↓
              PostgreSQL DB (published incidents)
                    ↓
              Search Index Refresh (Pinecone)

Public Dashboard (Next.js, static + SSR, Vercel or CloudFront)
    ↓ reads from
    API Server (same as above)

Enterprise API (same API Server, different auth scope)
Provider Portal (Next.js, auth-gated)
```

Everything runs on AWS primary, GCP secondary. No single-tenant infrastructure — all customers share the same API and database, differentiated by authentication scope.

---

## 2. Frontend and Public Web

### Public Registry Dashboard

**Framework:** Next.js 14+ (App Router)
**Deployment:** Vercel (simplest option) or CloudFront + S3 (if we want to avoid Vercel vendor dependency)
**Rendering strategy:** ISR (Incremental Static Regeneration) for incident list pages, SSR for search, static for marketing pages

**Pages:**
- `/` — Homepage with registry stats and recent incidents
- `/incidents` — Searchable incident list with filters
- `/incidents/[id]` — Individual incident detail page
- `/api-docs` — OpenAPI documentation (Redoc)
- `/taxonomy` — Public taxonomy reference
- `/submit` — Web-based incident submission form (fallback to CLI)

**Performance targets:**
- Lighthouse score > 90 on all pages
- First Contentful Paint < 1.5s (cold load)
- Incident list page: cached at CDN, refresh every 15 minutes

### Provider Portal

Separate Next.js application behind authentication (provider API key + MFA). Accessible at `providers.mir-registry.org`.

**Features:**
- View incidents attributed to their models
- Submit vendor responses
- Download incident data exports
- View quarterly trend reports (PDF)

### Enterprise API Portal

Self-serve dashboard at `api.mir-registry.org`.

**Features:**
- API key management (generate, rotate, revoke)
- Usage dashboards (queries by day, endpoint breakdown)
- Billing and subscription management (Stripe Customer Portal embed)
- Webhook configuration
- Documentation and quickstart guides

---

## 3. API Server

**Language:** TypeScript (Node.js)
**Framework:** Express with Zod for request validation
**Deployment:** Docker container on AWS ECS Fargate (serverless containers, no instance management)
**Container registry:** Amazon ECR

### API Design

REST + GraphQL. REST for most endpoints (simpler for command-line and simple integrations), GraphQL for complex queries where consumers want to specify exactly what fields they need.

**REST endpoints (key examples):**

```
GET  /health                         # Health check
GET  /incidents                      # List/search incidents (query params for filters)
GET  /incidents/:id                  # Get specific incident
POST /incidents                      # Submit new incident (authenticated)
GET  /incidents/:id/vendor-response  # Get vendor response if present
POST /incidents/:id/vendor-response  # Submit vendor response (provider auth)
GET  /models                         # List models in registry
GET  /models/:id/scores              # Quality score for a model/version
GET  /taxonomy                       # Get current taxonomy
GET  /stats                          # Registry-wide statistics
POST /webhooks                       # Register a webhook endpoint
```

**Authentication scopes:**
- `public`: Read-only access to published incidents and stats (no key required, rate limited by IP)
- `contributor`: Can submit incidents (requires API key, free registration)
- `enterprise:read`: Read access with higher rate limits (paid tier)
- `enterprise:webhook`: Can configure webhooks (Professional+ tier)
- `provider`: Can access provider-filtered data and submit vendor responses (licensed providers only)
- `admin`: Internal admin access (MIR staff only)

### Rate Limiting

| Scope | Rate Limit |
|-------|-----------|
| Public (no key) | 60 req/hour per IP |
| Contributor | 1,000 req/hour |
| Starter | 10,000 req/month (enforced at month level) |
| Professional | Unlimited |
| Enterprise | Unlimited + priority queue |

Rate limits enforced via Redis-backed token bucket. Redis runs on AWS ElastiCache (single-node in Year 1, cluster in Year 2-3).

---

## 4. Incident Ingestion Pipeline

The pipeline is separate from the API server to allow independent scaling and resilience.

### Flow

1. API server receives POST /incidents
2. Basic validation (schema, authentication) in API server
3. Submission pushed to AWS SQS queue (`mir-incident-intake`)
4. GCP Cloud Run processing service picks up the message
5. Processing service runs:
   a. Deep validation (PII scan, code content check, duplicate detection)
   b. Automated quality scoring
   c. ML-assisted category pre-classification (Vertex AI inference)
   d. Submitter feedback: immediate response with intake status
6. Passing submissions written to PostgreSQL with `status: pending_review`
7. Review queue dashboard updated for Operations Manager

### Privacy-Preserving Design

The pipeline is designed so that raw submission content never touches long-term storage before validation. The sequence is:

1. Content arrives in memory at the API server
2. Hash (SHA-256) of content computed for duplicate detection
3. PII scan runs in memory
4. Prompt/code content detected and stripped before database write
5. Only structured metadata + approved description text is persisted

If a submission fails PII or code content checks: the raw content is discarded, not stored. The rejection reason is logged with only the submission hash (not content) for audit purposes.

### ML Classification Model

Used for pre-classification only (suggestions, not final decisions). Human reviewer always confirms or overrides.

**Model:** Fine-tuned text classification model on taxonomy categories. Trained on the initial incident dataset from the founding team's research. Hosted on GCP Vertex AI (online prediction endpoint).

**Retraining cadence:** Every 3 months as the labeled incident dataset grows.

---

## 5. Database Layer

### Primary Database: PostgreSQL

**Managed service:** AWS RDS PostgreSQL 15+

**Configuration:**
- Multi-AZ deployment for high availability
- Automated daily backups with 30-day retention
- Point-in-time recovery enabled
- Encryption at rest (AES-256)

**Key tables:**
- `incidents` — Published incident records
- `incident_submissions` — Raw submissions pre-publication (audit log)
- `models` — Known model versions and metadata
- `vendors` — Provider organizations
- `vendor_responses` — Official provider responses
- `users` — API key holders (contributor accounts)
- `subscriptions` — Enterprise API subscriptions (references Stripe)
- `webhooks` — Registered webhook endpoints and configurations
- `taxonomy` — Taxonomy categories and their metadata
- `audit_log` — All data-modifying operations

**Schema versioning:** Prisma migrations. All migrations are reviewed by Technical Lead before running in production.

### Vector Store: Pinecone

**Index:** One production index for incident description embeddings

**Embedding model:** OpenAI text-embedding-3-small (1536 dimensions) or equivalent open-source model if we want to reduce dependency on OpenAI

**Update schedule:** Real-time on new incident publication, batch refresh on classification changes

**Fallback:** pgvector extension on PostgreSQL with HNSW index. Not as fast as Pinecone at scale, but functional for < 50,000 vectors (which covers us through Year 2).

### Caching: Redis (AWS ElastiCache)

Used for:
- Rate limiting token buckets
- API response caching (incident list pages, stats endpoints)
- Session storage for authenticated portal users

Cache TTL:
- Incident list (public): 5 minutes
- Stats endpoint: 15 minutes
- Individual incident: 60 minutes (longer because incidents rarely change post-publication)
- Provider portal data: 5 minutes

---

## 6. Authentication and Authorization

### Contributor Accounts (API key-based)

Contributors register via the web portal. Free account with contributor scope. API keys are 32-character hex strings, prefixed `mir_contrib_`.

API keys are hashed (bcrypt) before storage. We never store the plaintext key after initial display to the user.

### Enterprise API Authentication

Same API key model. Enterprise keys have additional scope metadata stored alongside the key hash. Stripe subscription ID is linked to the enterprise account record.

### Provider Authentication

Providers have an organization-level API key with `provider` scope. MFA is required (TOTP). Provider keys are rotated annually or on request.

### Admin Authentication

MIR staff admin accounts use email + TOTP (no API keys for admin access). Admin API calls go through a separate internal endpoint not exposed publicly.

### JWT for Portal Sessions

Web portals (provider and enterprise) use short-lived JWTs (1-hour expiry) with refresh tokens. Refresh tokens stored server-side and invalidated on logout.

---

## 7. Infrastructure and Deployment

### Infrastructure as Code

All infrastructure defined in Terraform. State stored in S3 with DynamoDB locking.

Repository: `mir-infra` (private GitHub repo)

Changes to infrastructure require:
- Pull request reviewed by Technical Lead
- Terraform plan reviewed before apply
- Changes to production require manual approval step in CI pipeline

### Deployment Pipeline

**CI/CD:** GitHub Actions

**Deployment stages:**
1. `develop` branch → Development environment (automatic on push)
2. `staging` branch → Staging environment (automatic on merge from develop)
3. `main` branch → Production (requires manual approval + passing staging smoke tests)

**Deployment process for API server:**
1. GitHub Actions builds Docker image
2. Image pushed to ECR with commit SHA tag
3. ECS service updated to new task definition
4. Health check must pass before old tasks are terminated (rolling deployment)
5. Rollback is a one-click task definition revert in ECS console

### Environments

| Environment | Purpose | Refresh Cadence |
|-------------|---------|----------------|
| Development | Active development, frequent changes | Developer-managed |
| Staging | Pre-production validation | Auto-sync from staging branch |
| Production | Live registry | Manual deploy after staging validation |

Staging uses production database schema but a separate database with synthetic data. No real user data in staging.

---

## 8. Security Architecture

### Network Security

- All external traffic over HTTPS/TLS 1.2+ (TLS 1.3 preferred)
- API server in private subnet, only accessible via ALB
- Database in private subnet, accessible only from API server security group
- No inbound SSH from the internet (AWS Systems Manager for shell access)
- DDoS protection via AWS Shield Standard (upgrade to Shield Advanced if under sustained attack)

### Secrets Management

All secrets in AWS Secrets Manager:
- Database credentials (rotated automatically every 90 days)
- Third-party API keys (Stripe, Pinecone, etc.)
- JWT signing keys (rotated manually every 6 months or on suspected compromise)

Application code accesses secrets via the AWS SDK at startup. No secrets in environment variables or code.

### Principle of Least Privilege

- Each ECS task has its own IAM role with only the permissions it needs
- CI/CD pipeline has separate IAM role with deploy-only permissions
- No wildcard permissions (`*`) in any IAM policy except S3 bucket-specific policies where needed
- All IAM policy changes require Technical Lead review

### Annual Security Audit

Third-party penetration test of API and web properties once per year. CLI tool code review included in scope. Audit findings tracked in Linear with SLA for remediation based on severity.

---

## 9. Monitoring and Observability

### Application Monitoring

**Error tracking:** Sentry (all exceptions in API server and pipeline)

**APM:** AWS CloudWatch Container Insights (ECS metrics) + custom metrics published to CloudWatch

**Custom metrics to track:**
- `incidents.submitted.count` (per minute)
- `incidents.published.count` (per minute)
- `api.query.latency` (p50, p95, p99 by endpoint)
- `pipeline.processing.time` (per incident)
- `rate_limits.hit.count` (per scope)

### Alerting

**PagerDuty** for on-call alerts. Technical Lead is primary on-call. ED is secondary.

Alert rules (examples):
- API error rate > 1% for 5 minutes → SEV 2 alert
- Database connection errors → SEV 1 alert
- Ingestion queue depth > 500 items for 30 minutes → SEV 2 alert
- Any 5xx spike > 5% → SEV 1 alert

### Status Page

**Tool:** Statuspage.io or equivalent (hosted separately from MIR infrastructure)

Public status page at `status.mir-registry.org`. Shows uptime for:
- Registry API
- Incident submission pipeline
- Provider portal
- Enterprise API

Update the status page during any incident that affects users. Don't wait for resolution — update as it's happening.

---

## 10. Development Environment

### Local Development Setup

Requirements: Node.js 20+, Docker Desktop, PostgreSQL client

```bash
git clone github.com/mir-registry/mir-api
cd mir-api
cp .env.example .env.local  # fill in local values
docker compose up -d        # starts local postgres, redis
npm install
npm run db:migrate          # runs prisma migrations
npm run dev                 # starts api in watch mode
```

Documentation for full local setup is in the repo's README.

### Code Standards

- TypeScript strict mode enabled
- ESLint + Prettier enforced in CI
- All functions and types exported from modules must have JSDoc comments
- No `any` types in new code (existing `any` types are tracked in an issue)
- Test coverage enforced: new code must not decrease overall coverage below 85%

---

## 11. Scaling Plan

### Year 1 (< 5,000 incidents, < 100 enterprise subscribers)

- Single-region (us-east-1)
- ECS Fargate: 2 API tasks, auto-scale to 4
- RDS: db.t4g.medium (2 vCPU, 8 GB RAM)
- Pinecone: Starter plan
- Estimated AWS cost: $2,000-3,000/month

### Year 2 (< 30,000 incidents, < 300 enterprise subscribers)

- Still single-region, multi-AZ
- ECS: scale API to 4-8 tasks
- RDS: db.r7g.large (2 vCPU, 16 GB RAM), read replica added
- Pinecone: Standard plan
- Redis: r7g.medium with cluster mode
- Estimated AWS cost: $4,000-7,000/month

### Year 3 (< 100,000 incidents, < 1,000 enterprise subscribers, EU expansion)

- Multi-region: us-east-1 (primary) + eu-west-1 (EU expansion, GDPR data residency)
- RDS: db.r7g.2xlarge with 2 read replicas
- API Gateway: Regional endpoints per region
- Estimated AWS cost: $8,000-15,000/month

### When to Revisit Architecture

- If API P99 latency consistently exceeds 1,500ms at current load
- If database CPU exceeds 70% on average
- If vector search latency exceeds 500ms consistently
- If we need to offer data residency guarantees for EU enterprise customers (requires EU region before Year 3)

---

## 12. Cross-References

- **Vendor management for cloud services:** `03_Supply_Chain_and_Vendor_Management.md`
- **Tools and software inventory:** `06_Tools_and_Software_Inventory.md`
- **Business continuity and disaster recovery:** `10_Business_Continuity_Plan.md`
- **Security requirements and audit:** `../10_Legal_and_Compliance/12_Risk_and_Liability_Assessment.md`
- **Data privacy and GDPR compliance:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
- **Quality control targets for API performance:** `04_Quality_Control_Framework.md`
