# MIR | Model Incident Registry
## DevOps and Infrastructure Plan

**Document:** 09 of Series 17 (Product Development)
**Status:** Internal Reference
**Related:** [08_Security_and_Compliance_Framework.md](08_Security_and_Compliance_Framework.md), [07_Data_Strategy_and_Architecture.md](07_Data_Strategy_and_Architecture.md), [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md)

---

## Table of Contents

1. [Cloud Provider Decision](#1-cloud-provider-decision)
2. [Infrastructure as Code](#2-infrastructure-as-code)
3. [Container Orchestration: ECS vs EKS](#3-container-orchestration-ecs-vs-eks)
4. [CI/CD Pipeline](#4-cicd-pipeline)
5. [Environments](#5-environments)
6. [Monitoring Stack](#6-monitoring-stack)
7. [Logging](#7-logging)
8. [Alerting and On-Call](#8-alerting-and-on-call)
9. [Backup and Disaster Recovery](#9-backup-and-disaster-recovery)
10. [Self-Hosted Deployment](#10-self-hosted-deployment)
11. [Database Operations](#11-database-operations)
12. [Cost Management](#12-cost-management)

---

## 1. Cloud Provider Decision

We chose AWS as the primary cloud. The decision wasn't complicated, but we should document why, because these choices have long tails.

AWS's managed PostgreSQL (RDS) is more mature than Cloud SQL on GCP. The pgvector extension is supported in RDS Aurora PostgreSQL and standard RDS PostgreSQL 15+. On GCP, pgvector support in Cloud SQL arrived later and is slightly less flexible for extension management. Since our database is the most operationally sensitive component we run, we wanted the more battle-tested managed option.

AWS also has deeper integration with third-party tooling: Vanta for SOC 2 compliance monitoring, Snyk for container scanning, Datadog or Grafana Cloud for observability. GCP integrations for these tools are functional but typically lag AWS.

Team familiarity matters. Our founding engineers have shipped production AWS infrastructure before. Starting on a platform you don't know costs time and introduces risk. We're not in a position to pay that tax in year one.

The trade-offs we're accepting: GCP has better Kubernetes pricing (GKE Autopilot is significantly cheaper than EKS for small clusters) and BigQuery for analytics is excellent and cost-effective compared to anything in the AWS analytics stack. If we ever need petabyte-scale analytics on incident data, that conversation changes. For now, materialized views in PostgreSQL are enough.

We're not abstracting away from AWS to maintain portability between clouds. Over-abstraction (avoiding all cloud-native features to stay portable) creates real engineering overhead and usually produces worse systems than leaning into the platform. If we need to migrate, we migrate. That's a real problem to solve when it's real.

---

## 2. Infrastructure as Code

All AWS infrastructure is defined in Terraform. No manual console changes in production. If it's not in Terraform, it doesn't exist in a form we trust.

**Repository structure:**

```
infra/
  terraform/
    modules/
      vpc/          # VPC, subnets, NAT gateways, route tables
      rds/          # PostgreSQL 16 instance, parameter group, subnet group
      ecs/          # ECS cluster, task definitions, services, IAM roles
      cloudfront/   # CDN distribution for dashboard
      s3/           # Backup buckets, static asset buckets
      route53/      # DNS zones and records
      kms/          # KMS keys and aliases
      ecr/          # Container registries
      alb/          # Application load balancers and target groups
    environments/
      staging/      # Staging environment root module
      production/   # Production environment root module
    backend.tf      # S3 + DynamoDB backend config
    versions.tf     # Provider versions pinned
```

**State management:**

Terraform state is stored in S3 with versioning enabled. DynamoDB is used for state locking to prevent concurrent applies. Each environment has its own state file. The S3 bucket for state has no public access and uses KMS encryption.

We pin Terraform provider versions. Provider updates go through a deliberate upgrade process: read the changelog, test in staging, apply in production in the next planned maintenance window. Unpinned providers are how you get surprise breaking changes in CI.

**Module design principles:**

Modules are relatively small and single-purpose. The `rds` module creates one RDS instance and its dependencies. It doesn't also create the VPC. Composing small modules in the environment root gives us flexibility without complexity. Each module has documented input variables and output values. Modules don't have defaults that would silently provision undersized (or oversized) resources.

**Key resources provisioned:**

VPC with public and private subnets across three AZs (us-east-1a, 1b, 1c). Private subnets host the application and database tiers. Public subnets hold only the load balancers and NAT gateways.

RDS: PostgreSQL 16, `db.t4g.medium` for staging, `db.r7g.large` for production. Multi-AZ enabled in production from day one. pgvector extension enabled via custom parameter group (`shared_preload_libraries = 'vector'`). Automated backups on, retention 30 days, maintenance window Saturday 04:00-05:00 UTC.

ECS Fargate: see Section 3. Task definitions for API server, incident processing worker, embedding generation worker.

CloudFront: distribution for the Next.js dashboard, origin pointing to S3 for static assets and the ALB for server-side rendering. HTTPS required, HTTP redirected. Origin access control (OAC) for S3 origins.

Route53: public hosted zone for `mir.dev`. Private hosted zone for internal service discovery.

---

## 3. Container Orchestration: ECS vs EKS

We're starting with ECS Fargate. The decision is based on operational complexity, not technical capability.

EKS (managed Kubernetes) is powerful and we'll likely move there at scale. But Kubernetes adds real operational overhead: cluster version management, node group scaling, pod security policies, network policy enforcement, etcd backups, and cluster add-on management. For a team of 2-3 engineers in year one, that overhead isn't free.

ECS Fargate is simpler. You define a task (here's my container, here's CPU/memory, here are the environment variables and secrets, here's the IAM role), and AWS runs it. There's no node management, no cluster certificate rotation, no kubelet config to debug when things go wrong at 2am.

Our workloads are a good fit for ECS:

The API server is stateless. It connects to RDS and Redis (if we add caching). It can scale horizontally by adding more Fargate tasks behind the ALB. No persistent storage needed in the container.

The incident processing worker is event-driven. It pulls from SQS, processes incidents (enrichment, embedding generation), and acks. This is a natural fit for Fargate tasks that scale based on queue depth.

The embedding worker is batch-oriented. It processes new incidents in small batches. Fargate handles the scheduling.

**Service definitions:**

```hcl
# API Server service (simplified)
resource "aws_ecs_service" "api" {
  name            = "mir-api-${var.environment}"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = var.environment == "production" ? 2 : 1
  launch_type     = "FARGATE"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [aws_security_group.api.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 8080
  }

  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
}
```

The `deployment_circuit_breaker` is important. If a new deployment has tasks that fail to start (bad config, missing secret), ECS automatically rolls back to the last working task definition. This prevents a bad deployment from taking down the service while someone manually intervenes.

**When we'll move to EKS:**

If we reach a point where we have more than 6 distinct services, need advanced traffic management (canary deployments, traffic splitting), or our embedding workloads benefit from GPU nodes, we'll evaluate EKS. The migration path is manageable because our services are already containerized and stateless.

---

## 4. CI/CD Pipeline

GitHub Actions is the CI/CD platform. We use it for everything: linting, testing, building, publishing, and deploying.

**Workflow files:**

```
.github/workflows/
  ci.yml          # PR checks: lint, type check, unit tests, integration tests
  build.yml       # Build and push Docker images (on merge to main)
  deploy-api.yml  # Deploy API server to ECS (staging on merge, production on approval)
  deploy-cli.yml  # Publish CLI to npm (on version tag)
  security.yml    # Dependency scanning, container scanning (daily + on PR)
```

**PR check workflow (ci.yml):**

Every PR triggers this workflow. It must pass before merge is allowed.

```yaml
jobs:
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck

  unit-tests:
    runs-on: ubuntu-latest
    needs: lint-and-typecheck
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run test:unit -- --coverage
      - uses: codecov/codecov-action@v4

  integration-tests:
    runs-on: ubuntu-latest
    needs: lint-and-typecheck
    services:
      postgres:
        image: pgvector/pgvector:pg16
        env:
          POSTGRES_USER: mir_test
          POSTGRES_PASSWORD: test_password
          POSTGRES_DB: mir_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run db:migrate:test
      - run: npm run test:integration
        env:
          DATABASE_URL: postgresql://mir_test:test_password@localhost:5432/mir_test
```

The integration test job spins up a real PostgreSQL 16 container with pgvector. This matches the production setup closely enough to catch real issues. Tests that depend on a real database don't run against mocks.

**Build and deploy workflow:**

On merge to `main`:

Build Docker images for API server and workers, tag with the git SHA, push to ECR.

Deploy to staging automatically. The deploy job updates the ECS task definition with the new image tag and forces a new deployment.

Run E2E tests against staging. We use Playwright for the dashboard E2E tests and a separate test suite for API contract tests.

Manual approval gate before production deploy. A GitHub Actions environment with protection rules requires explicit approval from a designated reviewer. This prevents accidental production deploys.

On approval, deploy to production. Same ECS update mechanism. Post-deploy, run a health check that hits the `/health` endpoint and verifies the database connection. If the health check fails, the deployment is marked failed and PagerDuty is notified.

**CLI publish workflow:**

The CLI is a separate npm package. When a git tag matching `cli/v*.*.*` is pushed, the workflow:

Runs all CLI tests.
Builds the TypeScript to distributable JavaScript.
Publishes to npm with the `latest` tag.
Creates a GitHub release with release notes auto-generated from conventional commits since the last CLI release.

**Secrets in CI:**

GitHub Actions secrets store AWS credentials (role ARN for OIDC, not long-lived access keys), npm publish token, and ECR registry URL. We use OIDC federation with AWS so CI never stores an AWS secret key. GitHub Actions assumes an IAM role via OIDC on each run. The role has permissions scoped to exactly what CI needs: push to ECR, update ECS service, read deployment status.

---

## 5. Environments

We run three environments: local development, staging, and production. No "QA" environment separate from staging. That distinction creates unnecessary overhead at our scale.

**Local development:**

Docker Compose brings up everything a developer needs: PostgreSQL 16 with pgvector, a Redis instance (for session caching), and optionally the API server and dashboard in watch mode. The `docker-compose.yml` is in the repository root and kept current.

```yaml
services:
  postgres:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_USER: mir_dev
      POSTGRES_PASSWORD: dev_password
      POSTGRES_DB: mir_development
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  api:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "8080:8080"
    environment:
      DATABASE_URL: postgresql://mir_dev:dev_password@postgres:5432/mir_development
      REDIS_URL: redis://redis:6379
    volumes:
      - ./src:/app/src   # live reload via tsx watch
    depends_on:
      - postgres
      - redis
```

Developers run `docker compose up` and have a working environment within 2 minutes. There's a `Makefile` with common tasks: `make migrate` runs pending database migrations, `make seed` seeds development data, `make test` runs the full test suite.

**Staging:**

Staging mirrors production in architecture. It runs on smaller instance sizes (ECS tasks with half the CPU/memory, RDS `db.t4g.medium` vs production's `db.r7g.large`). Every merge to `main` automatically deploys to staging.

Staging has synthetic data only. No production data, ever. The seed script generates realistic but fake incidents for UI and performance testing.

Feature flags in staging are configured via environment variables. We don't use a feature flag service in the MVP. A flag is an env var that defaults to false in production and can be enabled in staging.

**Production:**

Multi-AZ RDS, at least 2 running ECS tasks for the API service (so one can terminate during deployment without downtime), CloudFront in front of static assets, RDS read replica for read-heavy API endpoints. Production deploys require manual approval.

---

## 6. Monitoring Stack

We run Grafana + Prometheus + Loki. This is an open-source stack, it aligns with MIR's values, and it's self-hostable (important for credibility when we tell community users they can run their own instance).

We evaluated Datadog. It's genuinely excellent software. It's also $1,000/month+ at even modest scale, which isn't justifiable for a non-profit registry in year one. Grafana Cloud's free tier covers our needs initially, and the self-hosted option is a natural migration if we outgrow it.

**Prometheus metrics:**

The API server exports metrics via a `/metrics` endpoint (Prometheus exposition format). We use the `prom-client` library for Node.js. Metrics exported:

```
# HTTP metrics (via express-prom-bundle)
http_requests_total{method, path, status_code}
http_request_duration_seconds{method, path, status_code} - histogram with p50, p95, p99

# Business metrics (custom)
mir_incidents_submitted_total{agent, category, severity}
mir_incidents_confirmed_total
mir_duplicate_candidates_flagged_total
mir_embedding_generation_duration_seconds - histogram
mir_dedup_query_duration_seconds - histogram

# Database metrics (via pg_prometheus or custom)
mir_db_pool_size
mir_db_pool_idle
mir_db_pool_waiting
mir_db_query_duration_seconds{query_type} - histogram

# Processing pipeline metrics
mir_pipeline_lag_seconds          # age of oldest unprocessed submission
mir_pipeline_processed_total
mir_pipeline_failed_total
```

**Grafana dashboards:**

System Health dashboard: API request rate, error rate, latency percentiles, ECS task health, database CPU and connections. This is the on-call dashboard.

Business Metrics dashboard: new incident submissions per hour/day, unique submitters per day, confirmations per day, top categories by volume, top models by incident count. This is the product dashboard.

Model Health dashboard: health scores for the top 20 models by incident count, trend charts per model, severity distribution per model. This feeds into the public dashboard.

API Usage dashboard: breakdown by endpoint, by consumer (API key), by status code. Useful for spotting API abuse and understanding which features are actually used.

---

## 7. Logging

Structured JSON logs everywhere. Log entries are machine-parseable first, human-readable second.

**Log format:**

```json
{
  "timestamp": "2025-01-15T14:23:01.456Z",
  "level": "info",
  "service": "mir-api",
  "version": "1.2.3",
  "request_id": "req_a3f9b2c1",
  "message": "Incident submission accepted",
  "mir_id": "MIR-2025-00247",
  "duration_ms": 142,
  "model_identifier": "anthropic/claude-sonnet-4-20250514",
  "category": "hallucination"
}
```

The `request_id` is set at the load balancer and propagated through the entire request lifecycle. When a request spans multiple services (API -> processing worker -> embedding service), all log entries share the same `request_id`. This makes tracing a single request through the system trivial.

**Log levels and their meaning:**

`error`: something failed that requires attention. Examples: database connection failure, external API call failed after retries, unhandled exception in request handler. Every error log creates a signal in our alerting system.

`warn`: something unexpected happened but the system handled it. Examples: rate limit hit by a user, duplicate incident flagged, external enrichment API returned unexpected data. Warns are investigated during business hours, not paged immediately.

`info`: normal operations. Request accepted, incident published, health score updated, deployment started. This is the normal operational chatter.

`debug`: detailed diagnostic information. Database query parameters, full request/response for failed external calls, cache hit/miss events. Debug logs are disabled in production by default. They can be enabled per-service for up to 30 minutes via a feature flag, then auto-disable. Leaving debug on permanently would generate substantial noise and cost.

**Log shipping:**

Application logs from ECS tasks go to CloudWatch Logs (via the awslogs log driver). From CloudWatch, they're shipped to Loki via a CloudWatch subscription filter -> Lambda -> Loki push API pipeline. This adds some latency (logs appear in Loki within about 30 seconds of generation) but avoids the cost of running a dedicated log agent in each Fargate task.

Loki stores logs with labels: `service`, `environment`, `level`. The Grafana Explore view supports LogQL queries for ad-hoc investigation. Common patterns are saved as Grafana dashboards.

---

## 8. Alerting and On-Call

PagerDuty is our alerting and on-call management system. Prometheus Alertmanager routes firing alerts to PagerDuty with appropriate severity.

**Alert tiers:**

P1 (immediate page, any time of day or night):

- API error rate > 5% over 5 minutes
- API p99 latency > 10 seconds sustained for 3 minutes
- RDS instance unavailable or failover in progress
- Processing pipeline lag > 30 minutes (submissions not being enriched)
- Security incident detection (unusual data access patterns, auth failure spikes)
- ECS service health check failures across all tasks (total service down)

P2 (page during business hours, create ticket off-hours):

- API error rate 2-5% sustained over 10 minutes
- p95 latency 3-10 seconds
- Database connection pool > 80% utilized
- Embedding API (OpenAI) error rate > 10%
- ECS task restart loop (one task cycling, but service still up)

P3 (creates a Jira ticket, no page):

- Disk space on backup S3 bucket approaching budget limit
- Certificate expiring within 30 days
- Non-critical dependency vulnerability found by Snyk scan

**On-call rotation:**

Initially, the lead engineer is always on-call. This is the reality of a small team in the early stages. We document this honestly so early hires know what they're signing up for.

At 3+ engineers, we move to a weekly rotation. Rotations start Monday 09:00 and end the following Monday 09:00. The outgoing on-call engineer does a brief handoff: any open P2s, any patterns worth watching, anything deployed in the last week that might need attention.

**On-call runbooks:**

Runbooks live in Notion (or the team wiki, TBD). Each runbook covers a specific alert or class of failure. Runbook structure: what triggered this alert, what to check first, common causes and their fixes, escalation path if the common fixes don't work, how to declare this resolved.

Runbooks are updated after every incident. If an on-call engineer had to improvise to resolve something, the improvised solution goes into the runbook before the post-mortem is closed.

---

## 9. Backup and Disaster Recovery

**RDS automated backups:**

RDS automated backups run daily (maintenance window: 05:00-06:00 UTC). Retention is 30 days. Point-in-time recovery (PITR) is enabled, which means we can restore to any second within the retention window. For a system where incident data is the product, losing even a few hours of reports would be a significant trust violation.

Cross-region backup replication copies daily snapshots to us-west-2. In the event of a regional AWS incident affecting us-east-1, we can restore in us-west-2 with at most 24 hours of data loss.

**Recovery time objectives:**

RTO (Recovery Time Objective): 4 hours. This is the time to restore service after a disaster. For a registry that people check asynchronously rather than depend on in real-time workflows, 4 hours is acceptable.

RPO (Recovery Point Objective): 1 hour. We're willing to lose at most 1 hour of incident submissions in a worst case. PITR makes this achievable for most failure modes. The cross-region backup scenario is the only case where RPO approaches 24 hours, and that requires a regional AWS outage.

**Monthly backup restoration test:**

On the first Saturday of each month, the on-call engineer restores the most recent automated backup to a test RDS instance in a separate VPC, runs the application against it for 15 minutes to verify basic functionality, then tears it down. The test is documented (time to restore, any issues encountered) and the documentation is reviewed quarterly. Untested backups are not backups.

**Application state:**

ECS tasks are stateless. There's nothing to back up in the application tier. If all tasks die, ECS will start new ones from the current task definition and ECR image. Recovery of the application tier is automatic.

Container images in ECR are retained for 90 days. If a rollback to a specific version is needed, the image is available.

---

## 10. Self-Hosted Deployment

MIR is open source at the core. Researchers, enterprises with strict data policies, and organizations that want to run a private incident registry can self-host.

**What's provided:**

Docker Compose for single-machine deployments (small teams, development, evaluation). A Helm chart for Kubernetes deployments (organizations with existing Kubernetes infrastructure). Documentation for a reference AWS deployment using Terraform modules (the same modules we use for the production registry, with smaller instance sizes).

**Docker Compose (single machine):**

The self-hosted Docker Compose is different from the development Docker Compose. It includes:

- The API server
- The Next.js dashboard
- PostgreSQL 16 with pgvector
- The processing worker
- Prometheus and Grafana for monitoring
- A Caddy reverse proxy with automatic HTTPS (Let's Encrypt)

Users bring their own API key for the embedding service (OpenAI or a compatible alternative). The Compose file uses an `.env` file for configuration. Required variables are documented and fail-fast at startup if missing.

**Helm chart:**

The Helm chart covers the same components, minus PostgreSQL (self-hosters are expected to bring their own managed database for production use). The chart has sensible defaults and documented values for customization.

```
charts/mir/
  Chart.yaml
  values.yaml       # default values, heavily documented
  templates/
    deployment-api.yaml
    deployment-worker.yaml
    deployment-dashboard.yaml
    service-api.yaml
    ingress.yaml
    configmap.yaml
    secret.yaml      # references existing K8s secrets, doesn't create them
    hpa.yaml         # HorizontalPodAutoscaler for API and worker
```

The Helm chart does not manage database migrations. Migrations run as a Kubernetes Job before the main deployment. This is standard practice and avoids the complexity of in-process migration on startup.

**What's not provided:**

We don't offer support for self-hosted deployments as part of the open-source offering. Enterprise support contracts include support for the managed cloud version. Self-hosters use GitHub Issues for community support.

Security patches are released for the open-source version on the same schedule as the cloud version. Self-hosters are responsible for pulling updates.

---

## 11. Database Operations

**Migrations:**

Database migrations use a migration tool (we're evaluating Flyway vs Liquibase vs a TypeScript-native tool like `node-pg-migrate`). Migrations are SQL files, not ORM-specific code. They're applied in order by filename. Migrations are forward-only in normal operations. Rollback migrations are written for all schema changes but only applied manually after deliberate decision, not automatically.

Migrations run as part of the CI/CD deployment process. The migration job runs before the new application version starts. This requires that new application versions are backwards-compatible with the previous schema version (to avoid downtime during the migration/deployment gap).

Zero-downtime migration constraints:

Never remove a column that the running application reads (add a new column, migrate data, update code to read new column, then remove old column in a subsequent migration).

Never rename a column directly (add new, copy data, update code, drop old).

Index creation in production uses `CREATE INDEX CONCURRENTLY` to avoid table locks.

**Routine database tasks:**

VACUUM and ANALYZE: PostgreSQL's autovacuum handles this in normal operation. We set `autovacuum_vacuum_scale_factor = 0.01` and `autovacuum_analyze_scale_factor = 0.005` for the incidents table, which autovacuums more aggressively than the default. This keeps table bloat and planner statistics current.

The `incident_embeddings` table gets `VACUUM ANALYZE` explicitly after large batch embedding operations (initial load, model migration).

HNSW index maintenance: HNSW indexes are built once and updated incrementally with each insert. There's no rebuild needed in normal operation. After a bulk load of embeddings, we run `VACUUM ANALYZE incident_embeddings` to let the planner update statistics.

Connection pooling: PgBouncer runs in transaction mode between the application and RDS. This allows many ECS tasks to share a smaller pool of actual database connections. Without pooling, each Fargate task holds 5-10 connections, which doesn't scale. With PgBouncer, 20 Fargate tasks can share a pool of 30 database connections with no performance degradation for typical workloads.

---

## 12. Cost Management

Cloud costs need to be tracked. Non-profit doesn't mean cavalier with money, and sustainability requires that we not surprise ourselves with a large AWS bill.

**MVP estimated monthly AWS costs:**

RDS `db.r7g.large` (Multi-AZ, production): ~$350/month
ECS Fargate (2 API tasks, 1 worker, 0.25 vCPU / 0.5GB each): ~$40/month
ALB: ~$20/month
CloudFront: ~$5/month (low traffic initially)
S3 (backups, static): ~$10/month
NAT Gateway: ~$35/month (often higher than expected)
Route53: ~$5/month
ECR: ~$5/month
CloudWatch / Logs: ~$20/month
**Total estimated: ~$490/month**

The staging environment runs on smaller instances and can be shut down nights/weekends (ECS tasks scale to 0 when idle, RDS can be stopped overnight). Staging cost is approximately $100/month running 8 hours/day on weekdays.

**Cost alerts:**

AWS Budgets sends email alerts at 80% and 100% of the monthly expected amount. An anomaly detection alert fires if daily spend exceeds 150% of the prior 7-day average. These are email alerts, not PagerDuty pages (cost spikes are not usually production emergencies).

**Optimization targets when needed:**

Savings Plans for compute (ECS Fargate Compute Savings Plans give ~20% savings vs on-demand with 1-year commitment).

RDS Reserved Instances (1-year, no upfront) give ~40% savings vs on-demand for the database.

NAT Gateway costs can be reduced by routing traffic through VPC endpoints for AWS services (S3, ECR, Secrets Manager, CloudWatch). This avoids NAT Gateway charges for those services.

These are optimizations for month 6+, after we've established baseline traffic patterns. Premature cost optimization before we know what we're actually running is counterproductive.

---

*See also: [08_Security_and_Compliance_Framework.md](08_Security_and_Compliance_Framework.md) for security controls embedded in this infrastructure, [07_Data_Strategy_and_Architecture.md](07_Data_Strategy_and_Architecture.md) for database schema and data flow, [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md) for the overall system architecture.*
