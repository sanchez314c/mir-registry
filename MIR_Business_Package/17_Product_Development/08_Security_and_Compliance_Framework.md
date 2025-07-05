# MIR | Model Incident Registry
## Security and Compliance Framework

**Document:** 08 of Series 17 (Product Development)
**Status:** Internal Reference
**Related:** [07_Data_Strategy_and_Architecture.md](07_Data_Strategy_and_Architecture.md), [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md), [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md)

---

## Table of Contents

1. [Security Philosophy](#1-security-philosophy)
2. [SOC 2 Type II Roadmap](#2-soc-2-type-ii-roadmap)
3. [Data Encryption](#3-data-encryption)
4. [API Security](#4-api-security)
5. [Authentication and Authorization](#5-authentication-and-authorization)
6. [Penetration Testing and Bug Bounty](#6-penetration-testing-and-bug-bounty)
7. [Vulnerability Disclosure Policy](#7-vulnerability-disclosure-policy)
8. [GDPR Compliance](#8-gdpr-compliance)
9. [Infrastructure Security](#9-infrastructure-security)
10. [Incident Response Plan](#10-incident-response-plan)
11. [Security Checklist for Releases](#11-security-checklist-for-releases)

---

## 1. Security Philosophy

The irony would be obvious and damaging: an organization that publishes quality assessments of AI systems, caught with a SQL injection vulnerability in their own registry API. We can't afford it. More importantly, the people submitting incidents to MIR are trusting us with data captured from their development environments. That trust has to be earned and maintained.

MIR operates on three principles.

**Defense in depth.** No single control is enough. We layer: input validation at the API, parameterized queries at the database layer, network isolation at the infrastructure layer, and monitoring at the application layer. If one control fails, the others contain the damage.

**Least privilege, everywhere.** The API server has read-write access to exactly the tables it needs and nothing else. The reporting pipeline runs under a separate database role. The background embedding job runs under yet another. No shared credentials. Service accounts are scoped to their function and nothing more.

**Assume breach mentality.** We design as though the perimeter will eventually be breached. That means encrypting data at rest (so a database dump is useless without the keys), pseudonymizing identities (so even a full data export doesn't expose who filed which report), and keeping sensitive credentials out of the application tier entirely (secrets live in Secrets Manager, not environment variables baked into container images).

These aren't aspirational. They're the baseline we ship with.

---

## 2. SOC 2 Type II Roadmap

Enterprise customers and partners won't integrate with MIR's API or embed our health scores in their tooling unless we can prove our security controls work. SOC 2 Type II is the standard proof.

The difference between Type I and Type II is important. Type I is a point-in-time assessment: "your controls are designed correctly." Type II is a period assessment (usually 6-12 months): "your controls operated effectively throughout the audit period." Type II is what actually matters to enterprise procurement.

**Timeline:**

Months 1-6 are about building with SOC 2 in mind from the start. We won't have the audit evidence yet, but every control decision we make should be audit-ready. This means logging access events, enforcing separation of duties, documenting change management procedures, and maintaining the policies that auditors want to see.

Month 9 is our target for SOC 2 Type I. By then, we'll have engaged an audit firm (we're evaluating Vanta's automated evidence collection platform alongside traditional audit firms). Type I requires a formal description of our system and a point-in-time assessment that controls exist and are appropriately designed. We expect this to be a 6-8 week engagement.

Month 12, we begin the Type II observation period. The auditor observes our controls operating over a minimum of 6 months. We're targeting a full Type II report by month 18.

**SOC 2 scope:**

The audit scope covers: the MIR registry API (production environment), the dashboard application, the incident processing pipeline, the database tier, and the access controls surrounding all of the above. The CLI tool itself is out of scope (it runs on the user's machine, not our infrastructure), but the code signing and distribution process is in scope.

**Trust Service Criteria in scope:**

Security (required), Availability, and Confidentiality. We're not scoping in Processing Integrity for the initial audit. We may add it for audit cycles 2+.

**Controls summary by category:**

Access management: role-based access to production infrastructure (engineers have read-only by default, write access requires approval and is time-limited), MFA on all administrative accounts, access reviews quarterly, off-boarding checklist for departing team members.

Encryption: see Section 3 in full. Auditors will verify key management procedures, rotation schedules, and that no plaintext sensitive data exists in logs or backups.

Monitoring and alerting: see Section 9 and [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md). Auditors want evidence that we detect and respond to anomalies.

Change management: all production changes go through a PR process with at least one reviewer. No direct pushes to main. Deployments are logged with who triggered them and when. Rollback procedures are documented and tested.

Incident response: see Section 10. Auditors will look for a documented plan and evidence it was followed when relevant.

---

## 3. Data Encryption

**At rest:**

All database storage uses AES-256 encryption. In AWS, this means RDS with AWS KMS customer-managed keys (CMKs). We use CMKs (not AWS-managed keys) so we control the key rotation schedule and can audit key usage independently. Keys are rotated annually by default; we can rotate sooner if a security event warrants it.

S3 buckets used for backups and static assets use SSE-S3 (AES-256 with S3-managed keys) as a minimum, SSE-KMS for buckets containing backup data.

The `incident_code_context` table stores the most sensitive data we hold. This table lives in the same encrypted RDS instance, but we additionally apply column-level encryption for `prompt_snippet` and `response_snippet` using a separate KMS key. If the application-tier credentials are compromised, the attacker gets metadata but not code context. This adds a layer of protection that pure disk encryption doesn't provide.

**In transit:**

TLS 1.3 is required everywhere. TLS 1.2 is allowed for older clients during a transition period, but TLS 1.0 and 1.1 are disabled at the load balancer. We use ECDHE cipher suites for forward secrecy.

HSTS headers are sent with `max-age=31536000; includeSubDomains; preload`. We submit the domain to the HSTS preload list once the dashboard is in production.

The CLI performs certificate verification on all API calls. Certificate pinning is evaluated but not implemented in v1 due to the operational overhead of pin rotation. We'll revisit if the threat model warrants it (e.g., if we have enterprise customers in high-threat environments).

Internal service-to-service communication (API to database, API to processing pipeline) uses TLS even within the VPC. We don't assume that VPC traffic is inherently safe.

**Backup encryption:**

RDS automated backups inherit the KMS key of the source instance. Cross-region backup replicas are encrypted with a separate regional KMS key. Before restoring a backup in a DR scenario, the on-call engineer must verify the backup integrity hash stored separately in S3.

---

## 4. API Security

**Input validation:**

Every API endpoint validates its input against a Zod schema. There are no "passthrough" endpoints where unvalidated user data reaches the database. The validation is enforced in middleware before request handlers run, so a validation failure returns 422 before any business logic executes.

String fields are length-bounded. Array fields have maximum length limits. Numeric fields have range checks. The `model_identifier` field is regex-validated against the expected `provider/model` format.

**SQL injection prevention:**

We use parameterized queries throughout. The ORM (we use Drizzle for its type safety) generates parameterized queries by default. We have a lint rule that flags any use of string interpolation in SQL contexts. In code review, any raw SQL must be accompanied by explicit confirmation that it uses parameterized values. The audit log captures the query pattern (not the values) for debugging.

**CORS:**

CORS is restricted to the dashboard domain. The API does not have a wildcard `Access-Control-Allow-Origin`. Preflight requests are cached for 1 hour. The CLI does not use CORS (it's a server-to-server call with API key authentication).

**Security headers:**

All API responses include:

```
Content-Security-Policy: default-src 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: no-referrer
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

**Rate limiting:**

Rate limiting is at two layers. The load balancer applies a coarse limit (500 requests/minute per IP) to stop volumetric attacks before they reach the application. The API applies fine-grained limits per endpoint and per API key. Submission endpoints are more aggressively limited (20 per hour per authenticated user) than read endpoints (100 requests per minute).

Rate limit responses return `429 Too Many Requests` with a `Retry-After` header and a JSON body explaining the limit. We don't want legitimate users getting cryptic errors.

**Request size limits:**

Request body is capped at 1MB at the nginx/load balancer layer. This is enforced before the application processes anything. Individual string field limits (enforced by Zod) are stricter: description max 10,000 characters, code context snippets max 2,000 characters each.

**API key management:**

API keys are generated as 256-bit random values, base58-encoded. They're shown to the user exactly once at creation. The stored value is a bcrypt hash (cost factor 12). If a key is lost, it must be regenerated. We support multiple active keys per account with per-key scope assignment and revocation. Key rotation is supported without downtime: create a new key, update your CLI config, revoke the old one.

---

## 5. Authentication and Authorization

**Password hashing:**

User passwords (for web dashboard accounts) are hashed with bcrypt at cost factor 12. Cost factor 12 takes approximately 250ms on modern hardware, which is expensive enough to slow brute force attacks while being fast enough for normal login. We evaluate cost factor increases with each major infrastructure upgrade, targeting 250-500ms per hash.

**OAuth2:**

We support OAuth2 with PKCE for third-party login (GitHub OAuth is the primary provider, since our users are developers). We do not implement the implicit grant flow. PKCE is required even for server-side flows as defense in depth. The `state` parameter is a CSRF token verified on callback.

JWT tokens use RS256 (RSA Signature with SHA-256). The reasoning: RS256 allows any service to verify a token using the public key, without sharing a secret. HS256 tokens can only be verified by parties that have the shared secret, which means every service that needs to validate tokens must possess a secret that could be leaked. With RS256, the signing private key lives in one place (the auth service) and never leaves it.

JWTs have a 15-minute expiry. Refresh tokens have a 30-day expiry and are single-use (rotation on refresh). Refresh tokens are stored as bcrypt hashes in the database. A stolen refresh token that's been used once generates a reuse-detection alert.

**Row-level security:**

The `incident_code_context` table has PostgreSQL row-level security (RLS) enabled. The application database role can only read code context rows that are explicitly associated with incidents the current user has permission to view. This is enforced at the database layer, not just the application layer, so a misconfigured API endpoint cannot accidentally leak code context.

**Authorization model:**

Three roles: `community` (submit incidents, read published incidents, confirm/dispute), `enterprise` (all community permissions plus bulk API access, private incident queues, webhooks), `maintainer` (all permissions plus incident status changes, taxonomy management, duplicate resolution).

Role checks happen at the route handler level via middleware. We don't rely on the database to enforce role-based access control (except for RLS on sensitive tables). Application-layer checks are explicit and easy to audit.

---

## 6. Penetration Testing and Bug Bounty

**Quarterly penetration tests:**

Starting at month 6 (before the SOC 2 Type I engagement), we conduct quarterly penetration tests with a third-party firm. The scope includes: the public API, the dashboard web application, the CLI's communication patterns, and the authentication flows. Infrastructure-layer pen tests (network, VPC, AWS IAM) happen annually.

The pen test firm's report is reviewed by the lead engineer and any findings are triaged within 72 hours of report delivery. Critical and high findings block the next release until resolved. Medium findings are resolved within the current sprint. Low and informational findings go into the backlog.

We don't publish pen test reports publicly, but we do publish a brief summary of findings and remediation timelines in our transparency report (annual).

**Bug bounty program:**

At launch, we run a responsible disclosure program: report vulnerabilities to `security@mir.dev`, we acknowledge within 24 hours, investigate within 7 days, and provide regular updates. Reporters get credit in our Hall of Fame (with their permission).

At month 8, we move to a paid bounty program via HackerOne. Payout tiers:

Critical (authentication bypass, mass data exposure, RCE): $500-$2,000
High (privilege escalation, significant data leakage): $200-$500
Medium (CSRF, limited data exposure, IDOR): $50-$200
Low (information disclosure, minor issues): $25-$50

These are reasonable for a non-profit at our stage. We'll increase them as revenue allows.

---

## 7. Vulnerability Disclosure Policy

MIR's entire purpose is transparent reporting on AI model behavior. If we handle our own security vulnerabilities opaquely, it undercuts everything we stand for. So our disclosure policy is strict and public.

**Process:**

Security reports go to `security@mir.dev`. This mailbox is monitored daily by the lead engineer. Reports are triaged within 24 hours. We send an acknowledgment with an estimated investigation timeline.

We ask reporters not to publicly disclose the vulnerability during the investigation period. We do not pursue legal action against good-faith reporters who follow this policy. Our policy page explicitly states this.

Investigation and fix: we target 30 days for critical issues, 60 days for high, 90 days for medium and low. If we can't fix within the disclosed timeline, we communicate that to the reporter with a revised estimate.

After the fix is deployed, we publish a security advisory. The advisory includes: a description of the vulnerability (without a full exploit), the affected versions, the fix, and credit to the reporter (with permission). For issues that qualify, we apply for a CVE ID.

**CVE assignment:**

MIR will apply to become a CVE Numbering Authority (CNA) once we have 12+ months of security operations history. Before that, we request CVE IDs through MITRE directly for significant vulnerabilities. It would be strange for a registry modeled on CVE to not properly engage with the CVE system.

**Severity language:**

We use CVSS v3.1 scoring for all published advisories. This gives a standardized severity rating that our users can map to their own risk management frameworks. We include both the base score and the vector string.

---

## 8. GDPR Compliance

MIR has users in the EU. GDPR applies. This isn't a burden, it's consistent with our principles: people should control their data and know how it's used.

**Data Processing Agreements:**

Organizations that use MIR's API in a context where they're submitting incidents on behalf of their employees need a DPA with MIR. We provide a standard DPA template that covers our role as data processor. Enterprise customers can request it during onboarding. The DPA specifies what data we process, the purpose, retention periods, and security measures.

**Lawful basis:**

For community users submitting incidents voluntarily: legitimate interests (maintaining a public interest registry of AI model behavior). For enterprise customers: contractual necessity. For marketing communications: explicit consent.

**Privacy policy:**

The privacy policy is written in plain language, not legalese. It covers: what we collect, why we collect it, how long we keep it, who we share it with (no one, except the public incident record itself), and how to exercise data rights. It's versioned. Existing users are notified of material changes.

**User rights implementation:**

Right to access: `GET /api/v1/me/profile` returns all stored data in a structured format.

Right to erasure: `DELETE /api/v1/me/account` initiates the erasure flow. We immediately set `gdpr_erasure_at` on the user record and confirm to the user. Within 30 days, a background job removes all personal data associations. The public incident records remain (they're public information once published, similar to a public bug report), but the link to the individual is severed.

Right to portability: `GET /api/v1/me/incidents/export` returns a JSON file of all incidents submitted under the account, in a documented schema. We also support CSV export.

Right to rectification: users can update their display name and account settings. The incident content is immutable after submission (changing your report post-hoc would undermine the registry's integrity), but we provide a "reporter comment" mechanism for clarifications.

**Cookies:**

The dashboard uses cookies for session management only. No third-party advertising or tracking cookies. No analytics that ship data off-domain. We use self-hosted Plausible (privacy-preserving analytics) for dashboard usage metrics. The cookie banner is honest: it says "we use one session cookie for login" because that's all we use.

**Data transfers:**

MIR's infrastructure is in AWS us-east-1 (USA). For EU users, data transfer to the US occurs. We rely on the EU-US Data Privacy Framework for lawful transfer. For enterprise customers who require EU data residency, we will offer an EU region deployment (AWS eu-west-1) as part of the enterprise tier.

---

## 9. Infrastructure Security

**Network isolation:**

All application infrastructure runs inside a VPC. The database has no public endpoint. The application tier is in private subnets. Public-facing load balancers are in public subnets and forward only HTTPS traffic to the application.

Security groups follow least-privilege: the database security group accepts traffic only from the application security group, on port 5432 only. The application security group accepts traffic only from the load balancer security group, on ports 8080 and 8443. There are no wildcard ingress rules.

**Administrative access:**

No direct SSH into application instances. We use AWS Systems Manager Session Manager for shell access when needed. Session Manager logs all shell sessions to CloudTrail and S3. This eliminates the need for a bastion host and provides full audit trail of admin access.

For database access (migrations, investigations), engineers use the Session Manager to access an instance with database client installed, then connect from there. Direct database access from engineer laptops doesn't exist.

**Secrets management:**

No secrets in environment variables baked into container images. No secrets in code repositories. All secrets (database credentials, API keys for external services, JWT private keys) are stored in AWS Secrets Manager. Applications retrieve secrets at startup via the AWS SDK. Secrets are rotated automatically: database passwords every 30 days, API keys every 90 days.

We run `git-secrets` as a pre-commit hook in the development environment to prevent accidental secret commits. The CI pipeline runs `truffleHog` on every PR to catch secrets that slip through.

**Automated security scanning:**

Every PR triggers:

Snyk for dependency vulnerability scanning. New high or critical CVEs in dependencies block the merge until resolved or explicitly accepted with documentation.

Trivy for container image scanning. Container images are scanned before push to ECR. Base images are updated weekly.

OWASP Dependency Check (for the TypeScript server).

ESLint security plugin runs in CI with rules that flag dangerous patterns (e.g., `eval`, dynamic SQL construction, unvalidated redirects).

**Audit logging:**

CloudTrail is enabled in all regions (not just the primary region). CloudTrail logs go to a dedicated S3 bucket with S3 Object Lock (WORM mode) so they can't be deleted or modified. This bucket has no delete permissions granted to any role. Log analysis uses CloudWatch Logs Insights for querying.

Application-level audit events go into the `audit_events` table (see [07_Data_Strategy_and_Architecture.md](07_Data_Strategy_and_Architecture.md)). All write operations against incidents, user accounts, and admin functions produce an audit row. These rows are never updated or deleted by application code.

---

## 10. Incident Response Plan

When a security incident affects MIR itself, we follow a structured process. "Incident" here means: confirmed unauthorized access, data breach, service disruption caused by an attack, or a discovered critical vulnerability being actively exploited.

**Detection:**

Anomaly detection runs on access logs (sudden spikes in error rates, unusual geographic access patterns, bulk data access outside normal patterns). CloudWatch alarms notify PagerDuty. The on-call engineer receives a P1 page within 5 minutes of alarm trigger. See [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md) for monitoring details.

**Triage (0-30 minutes):**

On-call engineer assesses: is this a false positive? If yes, document and close. If it's real, immediately notify the incident commander (initially the lead engineer). Pull in a second engineer if available. Open an incident Slack channel. Start a timeline document in the runbook system.

Key questions answered in triage: What systems are affected? Is data being actively exfiltrated? Is service availability impacted? What's the blast radius?

**Containment (30-120 minutes):**

Depending on the nature of the incident:

Network-level attack: update security group rules to block attacking IP ranges. Enable AWS Shield Advanced if DDoS.

Compromised credentials: revoke immediately via IAM and Secrets Manager. Force-rotate all secrets for the affected service.

Compromised API key: revoke via the key management system. Notify the affected user.

Data exposure: if code context data is exposed, treat as maximum severity. Isolate the affected instance. Preserve forensic state before remediation.

**Eradication and recovery:**

After containment, identify and remove the root cause. This might mean patching a vulnerability, rotating all credentials as a precaution, or restoring from a known-good backup. The lead engineer makes the call on what "eradicated" means before recovery begins.

Recovery uses the documented restore procedures. For database incidents, point-in-time recovery from RDS lets us restore to any second within the backup retention window.

**Notification requirements:**

GDPR requires notifying the supervisory authority (in our case, likely the ICO if we're incorporated in the UK, or the relevant national authority) within 72 hours of becoming aware of a breach affecting EU data subjects. The notification must include: nature of the breach, categories of data affected, approximate number of individuals affected, likely consequences, and measures taken.

If the breach affects user data in a way that's likely to result in high risk to individuals, we also notify affected users directly. We don't wait for the full investigation to complete if users need to take action (e.g., change passwords).

We publish a public security advisory for any incident that affects user data, even if the risk is low. Transparency is part of our identity.

**Post-mortem:**

All P1 incidents get a blameless post-mortem within 5 business days. The post-mortem document includes: timeline, root cause analysis, contributing factors, detection gaps, and specific action items with owners and due dates. Post-mortems are stored in the team wiki and reviewed at the next all-hands.

Blameless means: the goal is to understand the system failure, not to assign fault to individuals. Security failures are almost always system failures, not individual failures.

---

## 11. Security Checklist for Releases

Before any production deployment, the deploying engineer verifies:

No secrets in the diff. Confirmed by automated scanning, and visual check for anything that looks like a key.

All new endpoints have Zod validation schemas attached.

New database queries are parameterized.

Dependencies scanned for new CVEs. Any new high/critical findings resolved or documented.

If new data is collected: privacy review completed, retention policy updated, privacy policy updated if needed.

Container image passes Trivy scan with no high/critical findings.

Migrations are backwards-compatible with the running application version (zero-downtime deployments require this).

Rollback procedure documented and tested in staging.

Monitoring alerts updated if new services or endpoints are added.

---

*See also: [07_Data_Strategy_and_Architecture.md](07_Data_Strategy_and_Architecture.md) for privacy-by-design implementation details, [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md) for infrastructure and monitoring configuration, [02_Technical_Architecture_Overview.md](02_Technical_Architecture_Overview.md) for system context.*
