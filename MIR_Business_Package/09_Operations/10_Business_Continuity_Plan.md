# MIR Business Continuity Plan

**Organization:** Model Incident Registry (MIR)
**Document:** 09-10 Business Continuity Plan
**Version:** 1.0
**Date:** March 2026
**Owner:** Technical Lead / Executive Director

---

## Table of Contents

1. [Purpose and Scope](#1-purpose-and-scope)
2. [Risk Assessment Summary](#2-risk-assessment-summary)
3. [Recovery Objectives](#3-recovery-objectives)
4. [Infrastructure Continuity](#4-infrastructure-continuity)
5. [Data Backup and Recovery](#5-data-backup-and-recovery)
6. [Team Continuity (Key Person Risk)](#6-team-continuity-key-person-risk)
7. [Financial Continuity](#7-financial-continuity)
8. [Communication During an Incident](#8-communication-during-an-incident)
9. [Plan Activation and Escalation](#9-plan-activation-and-escalation)
10. [Testing and Review](#10-testing-and-review)
11. [Cross-References](#11-cross-references)

---

## 1. Purpose and Scope

This Business Continuity Plan (BCP) describes how MIR maintains critical operations during and after disruptive events. It covers:
- Infrastructure failures (cloud outages, security incidents)
- Team disruptions (key person unavailability, unexpected departures)
- Financial disruptions (loss of major revenue, grant suspension)
- External events (provider disputes, legal challenges to the registry)

The registry is public infrastructure that AI safety researchers, enterprise teams, and regulators rely on. A prolonged outage doesn't just hurt MIR commercially. It harms the people depending on the data. This plan is taken seriously.

**What this plan does not cover:** Day-to-day operational issues handled by the SOPs (individual server errors, classification backlog). Those have their own response procedures.

---

## 2. Risk Assessment Summary

| Risk | Likelihood | Impact | Priority |
|------|-----------|--------|---------|
| AWS regional outage | Low (< 1/year) | Critical | High |
| Database corruption or data loss | Very Low | Critical | High |
| Security breach (API, database) | Low-Medium | Critical | High |
| Technical Lead unavailability (illness, departure) | Medium | High | High |
| Executive Director departure | Low | High | High |
| Loss of primary revenue source (major provider cancels) | Medium | High | High |
| Grant funding gap | Medium | High | High |
| Major legal challenge to registry (provider sues) | Low | High | Medium |
| DDoS attack | Medium | Medium | Medium |
| Key SaaS tool (Stripe, HubSpot) outage | Medium | Low-Medium | Low |
| Reputational damage from misclassified incident | Medium | Medium | Medium |

---

## 3. Recovery Objectives

### Recovery Time Objectives (RTO)

How quickly each system must be restored:

| System | RTO |
|--------|-----|
| Public API (read access to registry) | 2 hours |
| Incident ingestion pipeline | 4 hours |
| Enterprise API (authenticated access) | 4 hours |
| Provider portal | 8 hours |
| Website and public dashboard | 2 hours |
| Payment processing | 24 hours |
| Internal team tools (Slack, email) | 24 hours |

### Recovery Point Objectives (RPO)

Maximum acceptable data loss:

| Data Type | RPO |
|-----------|-----|
| Published incidents | 0 (no data loss acceptable) |
| In-flight submissions (not yet published) | 1 hour |
| Enterprise API usage logs | 24 hours |
| Financial records | 24 hours |

---

## 4. Infrastructure Continuity

### Scenario: AWS us-east-1 Regional Outage

This is the most likely critical infrastructure failure given MIR's primary region.

**Failover plan:**

1. PagerDuty alert fires within 5 minutes of detection
2. Technical Lead assesses: is this a full regional outage or isolated service?
3. If full regional outage:
   a. Switch DNS (Route 53 or Cloudflare) to point API domain at GCP Cloud Run failover instance
   b. GCP Cloud Run has a pre-configured API instance (warm standby, updated weekly from main branch)
   c. GCP instance connects to a PostgreSQL read replica (pre-provisioned in GCP using Cloud SQL)
   d. Pinecone remains functional (it's independent of AWS)
   e. Status page updated immediately

**Failover read replica:**
- GCP Cloud SQL PostgreSQL instance maintained with continuous replication from AWS RDS
- Lag target: < 5 minutes
- In a failover, the GCP instance is promoted to primary and AWS becomes the replica (if AWS is recoverable)
- Total failover time (DNS propagation + instance warm-up): 15-45 minutes

**What's degraded during failover:**
- Write operations (new incident submissions) may be delayed by up to 30 minutes while failover completes
- Ingestion pipeline pauses during the failover window (SQS is regional — switch to GCP Pub/Sub in prolonged outage)
- Any in-flight submissions in the SQS queue at time of outage may need manual recovery

**What continues normally:**
- Public read access to published incidents
- Enterprise API read queries
- Provider portal read access

**Communication:**
- Status page updated within 15 minutes of confirmed regional outage
- Enterprise subscribers notified via webhook or email (automated)
- Providers notified via phone/email by BD Director or Operations Manager

---

### Scenario: Database Corruption or Accidental Deletion

This is a lower-probability but higher-impact event.

**Backup configuration:**
- AWS RDS automated backups: every 5 minutes (transaction log shipping), 30-day retention
- Daily snapshot to S3 in a different AWS region (us-west-2)
- Weekly export to GCP Cloud Storage (Parquet format, cold storage)

**Recovery steps:**
1. Technical Lead identifies the corruption or deletion event and its timestamp
2. Assess: is this a soft delete or hard corruption?
   - Soft delete (rows deleted): restore from point-in-time recovery to the minute before the event
   - Hard corruption: restore from the most recent clean daily snapshot, then replay transaction logs
3. Restore to a recovery instance first — do not restore directly to production
4. Validate the recovered data: spot-check 100 published incidents for accuracy
5. Switch production to the recovered instance during a low-traffic window
6. Audit: what caused the corruption? Fix before resuming normal operations.

**RPO in this scenario:** 5 minutes (transaction log shipping interval)

---

### Scenario: Security Breach

See `../10_Legal_and_Compliance/12_Risk_and_Liability_Assessment.md` for full breach response plan.

**Quick reference:**
1. Isolate: take affected systems offline or into read-only mode
2. Assess: what was accessed? What was modified?
3. Contain: rotate all credentials immediately
4. Notify: ED, legal counsel, and (if personal data affected) affected users per breach notification requirements
5. Preserve evidence: do not wipe affected systems before forensic review
6. Postmortem: mandatory after any breach

---

### Scenario: DDoS Attack

**Mitigation tooling in place:**
- AWS Shield Standard (basic DDoS protection, included free)
- AWS WAF with rate limiting rules
- Cloudflare (can be used as an additional layer)

**If attack overwhelms current defenses:**
1. Enable AWS Shield Advanced ($3,000/month — activate immediately, worry about cost later)
2. Implement IP-based blocking at Cloudflare
3. Temporarily rate-limit public (no-key) API access more aggressively
4. Contact AWS Support (activate if on Shield Advanced)
5. Status page update: "We are experiencing elevated traffic. API access may be slower than usual."

---

## 5. Data Backup and Recovery

### Backup Schedule

| Data | Backup Type | Frequency | Retention | Storage |
|------|------------|-----------|-----------|---------|
| PostgreSQL (primary) | Automated snapshot | Every 5 min (transaction logs) | 30 days | AWS RDS |
| PostgreSQL (daily snapshot) | Automated snapshot | Daily | 90 days | S3 (same region) |
| PostgreSQL (weekly archive) | Manual export (Parquet) | Weekly | Indefinitely | S3 Glacier + GCP Cloud Storage |
| Pinecone index | N/A — can be rebuilt from PostgreSQL | — | — | — |
| S3 assets (exports, reports) | S3 versioning | Continuous | 90 days | S3 |
| Source code | GitHub | Continuous | Indefinitely | GitHub |
| Terraform state | S3 with versioning | On every apply | Indefinitely | S3 (separate account) |

### Backup Testing

Technical Lead verifies backup integrity quarterly:

1. Restore the most recent daily snapshot to a test RDS instance
2. Run validation queries: count incidents, check a sample of recent records
3. Confirm the restored instance is consistent and queryable
4. Delete the test instance

Any backup test failure triggers an immediate investigation. Don't wait for the next scheduled test.

---

## 6. Team Continuity (Key Person Risk)

### Technical Lead Unavailability

The Technical Lead holds the most critical single-person knowledge. If they're unavailable for > 1 week:

**Immediate mitigation (already in place):**
- Infrastructure is fully documented (Terraform, this BCP, architecture docs)
- All credentials are in 1Password, accessible by the ED
- GitHub Actions CI/CD is fully automated — deployments don't require manual steps
- Runbooks for common operational tasks stored in Notion

**Short-term (1-4 weeks unavailable):**
- ED can handle monitoring and alerting with the provided runbooks
- For new deployments: pause non-urgent feature work
- For infrastructure emergencies: engage a contracted AWS/Node.js consultant (maintain a shortlist of 2-3 vetted contractors)

**Long-term (> 4 weeks or departure):**
- Begin hiring process immediately
- Engage a contracted consulting firm for interim technical leadership
- All job postings emphasize existing documentation and infrastructure-as-code

**Knowledge transfer requirement:** Technical Lead must maintain runbooks for the 10 most common technical procedures. If the Technical Lead's availability changes unexpectedly, ED must be able to handle SEV 1 and SEV 2 incidents using only the runbooks.

---

### Executive Director Unavailability

**Short-term (1-4 weeks):**
- BD Director handles partner communications
- Operations Manager handles day-to-day financial approvals up to $5K
- Board Chair is notified and available for decisions requiring ED authority

**Long-term (> 4 weeks or departure):**
- Board Chair steps in as interim executive
- Board initiates search process
- All major relationships (Tier 1 providers, major funders) are known to the Board (ED regularly briefs them)

---

### BD Director Unavailability

**Short-term (1-4 weeks):**
- ED handles Tier 1 provider relationships directly
- Enterprise API is largely self-serve; Operations Manager handles support tickets
- Grant deadlines: identify any upcoming deadlines, assess if ED can cover

**Long-term:**
- Begin hiring process
- ED manages partner relationships on reduced bandwidth until replacement is hired

---

## 7. Financial Continuity

### Operating Reserve Target

MIR targets a 6-month operating reserve by end of Year 3. This means approximately $750K-900K in a reserve fund separate from operating accounts.

**Building the reserve:**
- Year 1: No reserve — all revenue goes to operations
- Year 2: Begin allocating 10-15% of annual surplus to reserve
- Year 3: Reach 3-month reserve minimum; continue building toward 6 months

### Revenue Disruption Scenarios

**Scenario: Major enterprise subscriber churns (top 5 accounts)**

Annual revenue impact: up to $50K-100K (at Year 2 scale)

**Response:**
- Immediately identify churn reason (exit survey, direct conversation)
- Assess: is this a systemic problem or one-off?
- Accelerate enterprise sales pipeline; push trial-to-paid conversions
- If revenue impact threatens operating budget: reduce discretionary spend (conference travel, contractor work) before reducing staff

---

**Scenario: Provider license not renewed**

Annual revenue impact: $50K-300K depending on which provider

**Response:**
- Begin re-engagement immediately (before the formal end date if possible)
- If renewal fails: assess impact on runway
- Accelerate grant applications to offset
- If loss is significant: brief the Board within 30 days

---

**Scenario: Major grant suspension or clawback**

This is rare but can happen if a funder has compliance concerns or the grant is mismanaged.

**Response:**
- Immediate notification to ED and legal counsel
- Assess the grant terms: what exactly triggered the suspension?
- If it's a process/reporting issue: remediate quickly and request reinstatement
- If it's fundamental disagreement: assess whether the grant terms can be renegotiated
- Adjust budget immediately to account for lost funding

**Prevention:**
- Never over-rely on a single grant for more than 25% of operating budget
- Maintain 3-month operating reserve as the minimum financial buffer

---

## 8. Communication During an Incident

### Internal Communication

For any BCP-activating event:
1. Technical Lead and ED connect via phone (fastest) within 15 minutes of activation
2. Open an `#incident-YYYY-MM-DD` channel in Slack for all incident communication
3. Designate an incident lead (Technical Lead for infrastructure; ED for financial or organizational)
4. Update hourly until resolved, then post-mortem within 48 hours

### External Communication

**Registry users (public):**
- Status page update within 30 minutes of confirmed impact
- Status page resolution notice when issue is resolved
- Post-incident report for SEV 1 events (published on the status page and the blog)

**Enterprise subscribers:**
- Email notification within 1 hour for outages affecting the Enterprise API SLA
- Personal call from Operations Manager for Enterprise tier subscribers during prolonged outages

**Providers (licensed):**
- BD Director or ED personal phone call for any outage affecting provider portal access
- Email follow-up with details and timeline

**Media:** Only the ED speaks to media about incidents. No comments from other staff.

---

## 9. Plan Activation and Escalation

### Activation Criteria

This BCP is activated when:
- Any SEV 1 infrastructure incident per the classification in `02_Standard_Operating_Procedures.md`
- A key team member is unexpectedly unavailable for > 5 business days
- Financial runway drops below 3 months
- A legal or regulatory threat that could affect registry operations

### Escalation Levels

| Level | What | Who Decides | Who Is Notified |
|-------|------|------------|----------------|
| 1 | Infrastructure issue, Technical Lead resolving | Technical Lead | ED via Slack |
| 2 | Infrastructure issue requiring ED judgment | ED | Technical Lead + Board Chair (if > 4 hours) |
| 3 | Organizational/financial crisis | ED + Board Chair | Full Board |

---

## 10. Testing and Review

### Annual BCP Test (Technical)

Once per year, the Technical Lead conducts a failover drill:
1. Switch API traffic to GCP failover instance (during a low-traffic weekend)
2. Verify GCP instance serves correct data
3. Run API integration tests against GCP instance
4. Switch traffic back to AWS
5. Document any gaps found and address in the following sprint

### Annual BCP Review

Operations Manager reviews this document annually and updates:
- Recovery time objectives (do they still reflect our SLAs?)
- Backup configuration (have any services or backup schedules changed?)
- Key person contingency plans (have team roles changed?)
- Financial continuity (does the reserve target still make sense?)
- Contact information (who are the AWS support escalation contacts, etc.)

### Post-Incident Review

After any BCP-activating event, a post-mortem is required within 48 hours (for technical incidents) or within 1 week (for organizational or financial incidents). The post-mortem updates this document if any gaps were found.

---

## 11. Cross-References

- **Day-to-day operational procedures:** `02_Standard_Operating_Procedures.md`
- **Infrastructure architecture and failover details:** `05_Technology_Stack_and_Infrastructure.md`
- **Tools and access management for continuity:** `06_Tools_and_Software_Inventory.md`
- **Security incident response:** `../10_Legal_and_Compliance/12_Risk_and_Liability_Assessment.md`
- **Data breach notification requirements:** `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`
- **Financial reserves and burn rate:** `../07_Financial_Plan/` (if generated)
- **Board escalation contacts:** Stored in 1Password, not in this document
