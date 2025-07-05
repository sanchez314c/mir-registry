# MIR Standard Operating Procedures

**Organization:** Model Incident Registry (MIR)
**Document:** 09-02 Standard Operating Procedures
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager

---

## Table of Contents

1. [Purpose and Scope](#1-purpose-and-scope)
2. [SOP-01: Incident Submission and Intake](#2-sop-01-incident-submission-and-intake)
3. [SOP-02: Incident Classification and Review](#3-sop-02-incident-classification-and-review)
4. [SOP-03: Incident Publication](#4-sop-03-incident-publication)
5. [SOP-04: Vendor Response Processing](#5-sop-04-vendor-response-processing)
6. [SOP-05: Incident Challenge and Dispute](#6-sop-05-incident-challenge-and-dispute)
7. [SOP-06: Enterprise API Onboarding](#7-sop-06-enterprise-api-onboarding)
8. [SOP-07: Provider License Onboarding](#8-sop-07-provider-license-onboarding)
9. [SOP-08: Grant Reporting](#9-sop-08-grant-reporting)
10. [SOP-09: Security Vulnerability Handling](#10-sop-09-security-vulnerability-handling)
11. [SOP-10: Monthly Metrics and Reporting](#11-sop-10-monthly-metrics-and-reporting)
12. [Cross-References](#12-cross-references)

---

## 1. Purpose and Scope

This document defines the step-by-step procedures for MIR's core operational processes. These SOPs are living documents — update them when the process changes, and update the version number when you do.

Every SOP includes: the purpose of the process, who owns it, step-by-step instructions, what good looks like, and what to do when something goes wrong.

When in doubt: follow the SOP. If the SOP is wrong, fix the SOP, don't just do something different silently.

---

## 2. SOP-01: Incident Submission and Intake

**Owner:** Technical Lead (pipeline) + Operations Manager (review queue)
**Frequency:** Continuous (automated pipeline), with daily human review of the queue

### Purpose

To receive incident reports from CLI tool submitters and API submitters, validate them automatically, and route valid submissions into the classification review queue.

### Submission Channels

1. **CLI tool** (primary) — structured submission via the MIR CLI, authenticated with a contributor API key
2. **API** (secondary) — programmatic submission via POST /incidents with a valid API key
3. **Web form** (fallback) — manual submission at mir-registry.org/submit

### Automated Intake Steps

The pipeline handles these automatically:

1. **Authentication check:** Verify the submitter has a valid API key or is authenticated via the CLI
2. **Schema validation:** All required fields present and in the correct format (model name, version, incident type, severity estimate, description, reproducibility notes)
3. **PII scan:** Run automated scan to detect and reject submissions containing email addresses, names, or other PII in the description field
4. **Code content check:** Reject submissions that contain raw code longer than 200 tokens (we collect metadata, not user code)
5. **Duplicate check:** Hash the submission against recent incidents (last 30 days) to flag likely duplicates for human review
6. **Automated severity pre-classification:** ML model assigns initial severity estimate (1-5 scale) based on incident type and description

7. If all checks pass: submission enters the **Review Queue** with `status: pending_review`
8. If any check fails: submission is rejected with a structured error response to the submitter; submitter can correct and resubmit

### Human Review Queue

Operations Manager reviews the queue daily. Goal: clear the queue within 48 hours of submission.

For each submission in the queue, the reviewer:
1. Reads the incident description
2. Checks the automated severity pre-classification for obvious errors
3. Verifies the model version attribution is reasonable
4. Checks for obvious quality issues (too vague, not actually an incident, duplicate of a published incident)

**Pass:** Move to `status: pending_classification` (SOP-02)
**Reject:** Move to `status: rejected` with documented reason; send automated notification to submitter

### What Good Looks Like

- Queue cleared within 48 hours of submission
- Rejection rate under 15% (if higher, likely an intake UX problem)
- No PII or raw code passes into the review queue

---

## 3. SOP-02: Incident Classification and Review

**Owner:** Operations Manager (with Technical Lead and external reviewers for complex cases)
**Frequency:** Daily; high-severity incidents same-day

### Purpose

To assign an accurate, consistent taxonomy classification to each incident before publication.

### Classification Fields

Every incident must have all of these before publication:

| Field | Options / Format |
|-------|----------------|
| Incident Type | From taxonomy (primary category + subcategory) |
| Severity | 1 (low) to 5 (critical) |
| Affected Model | Provider name + model family + version |
| Incident Date (estimated) | YYYY-MM format |
| Reproducibility | High / Medium / Low / Single Report |
| Resolution Status | Open / Provider Acknowledged / Resolved / Disputed |
| Tags | Free-form from taxonomy tag list |

### Classification Steps

1. Review the incident description and any supporting evidence the submitter provided
2. Assign primary category from the taxonomy (see taxonomy documentation in the registry)
3. Assign subcategory (more specific classification within the primary)
4. Review the automated severity pre-classification; adjust if it's clearly wrong (document reason)
5. Check reproducibility: if only one submitter, mark Low / Single Report; if 2-4 independent reports, mark Medium; 5+ mark High
6. Assign affected model version (confirm the version matches known model release history)
7. Apply relevant taxonomy tags (5-10 tags per incident typical)
8. Route to second reviewer if: severity is 4 or 5, the classification is unclear, or the incident type is new

**Second review trigger criteria:**
- Severity 4 or 5 incidents: always
- Any incident from a Tier 1 provider (OpenAI, Anthropic, Google): always
- Novel incident type not fitting existing taxonomy: escalate to taxonomy working group

### Second Review Process

1. Send the draft classification to a second Operations staff member or external taxonomy reviewer
2. Reviewer either confirms or suggests changes within 24 hours
3. If disagreement: both reviewers discuss; if unresolved, escalate to Operations Manager for final call
4. Document the reasoning for final classification in the internal notes field

### What Good Looks Like

- Inter-rater reliability above 80% on taxonomy classification (measure quarterly)
- Severity 4-5 incidents always get second review
- Average classification time under 4 hours for standard incidents, 24 hours for complex ones

---

## 4. SOP-03: Incident Publication

**Owner:** Operations Manager
**Frequency:** Batch publication twice daily (10am and 3pm Pacific time)

### Purpose

To publish classified incidents to the public registry in a consistent, quality-controlled way.

### Pre-Publication Checklist

Before any incident is published:
- [ ] All required classification fields are complete
- [ ] Second review completed (if required)
- [ ] No PII in the description field (final check)
- [ ] No raw prompts or user code in the description
- [ ] Severity is consistent with the description (does a "severity 5" actually sound severe?)
- [ ] Model version attribution is specific (not just "GPT-4" but "gpt-4-turbo-2024-04-09" where possible)

### Publication Steps

1. Run automated pre-publication validation (schema check, PII scan)
2. Assign permanent Incident ID (MIR-YYYY-NNNNN format)
3. Publish to PostgreSQL incident table with `status: published`
4. Trigger search index update (vector store refresh)
5. Trigger API cache invalidation for affected model queries
6. If provider is a licensed partner: trigger vendor response notification

### Batch vs. Priority Publication

**Standard incidents:** Published in next batch run (10am or 3pm Pacific)

**Severity 5 incidents:** Published immediately after second review completes, regardless of batch schedule. Also triggers:
- Slack alert to `#alerts` channel
- Email to ED
- If provider is licensed: immediate vendor response portal notification

### After Publication

- Submitter receives automated notification that their incident has been published, with a link to the published record
- Incident appears in API results immediately
- Taxonomy stats are updated (weekly recalculation of category distribution)

---

## 5. SOP-04: Vendor Response Processing

**Owner:** Operations Manager
**Frequency:** As submitted by licensed providers

### Purpose

To accept and publish official vendor responses from licensed providers in a timely, fair manner.

### Who Can Submit Vendor Responses

Only organizations with an active Data Licensing Agreement (Standard or Enterprise tier). The response must be submitted through the provider vendor portal using their authenticated API key.

### Vendor Response Fields

| Field | Notes |
|-------|-------|
| Incident ID | The MIR incident ID being responded to |
| Response Type | Acknowledgement / Correction / Dispute / Resolution |
| Response Text | Provider's official statement (max 2,000 characters) |
| Affected Versions | Confirm or correct the affected version range |
| Resolution Status | If resolved: version that fixed it, date resolved |

### Processing Steps

1. Receive vendor response submission
2. Validate authentication (is this actually the provider named in the incident?)
3. Validate format and length
4. Review for any content that violates provider response guidelines (no personally identifying information about submitters, no defamatory content, no demands for incident removal)
5. If acceptable: publish alongside the incident within 24 hours
6. If not acceptable: return to provider with specific reason; they may revise and resubmit
7. Notify the original submitter that a vendor response has been added

### What MIR Does NOT Do

- MIR does not alter the original incident based on a vendor response. The vendor response is added; the original incident remains as published.
- MIR does not require provider approval before publishing an incident.
- MIR does not charge separately for vendor response processing.

---

## 6. SOP-05: Incident Challenge and Dispute

**Owner:** Operations Manager (routine) / Executive Director (escalated)
**Frequency:** As submitted (expected rare: < 5% of incidents)

### Purpose

To handle situations where a provider, submitter, or third party disputes the accuracy of a published incident.

### Who Can Challenge

- Licensed providers challenging incidents attributed to their models
- Original submitters who believe their incident was misclassified
- Third parties with documented evidence of inaccuracy (rare)

### Challenge Steps

1. Receive challenge via provider portal or written request
2. Log the challenge in the incident management system with `status: under_challenge`
3. Send acknowledgement to challenger within 2 business days
4. Assign a reviewer (different from the original classifier)
5. Review evidence: original submission, published record, provider's challenge evidence, any corroborating incident reports
6. Make a determination within 30 days:
   - **Uphold challenge:** Correct the incident classification, publish correction notice. Note in the record: "Classification updated [date] following review."
   - **Deny challenge:** Maintain original classification. Send written explanation to challenger with specific reasoning.
   - **Acknowledge dispute:** In ambiguous cases, add a "Disputed" flag to the incident with a summary of the dispute, without changing the original classification.
7. Notify all parties of the determination

### Escalation

If the challenger disagrees with the determination and provides new evidence, the ED reviews and makes a final determination. The ED's decision is final. This process should resolve within 60 days of the original challenge.

### What Never Changes

MIR does not remove incidents from the public record, even if a challenge is upheld. Corrections are published as corrections, not replacements.

---

## 7. SOP-06: Enterprise API Onboarding

**Owner:** Operations Manager (self-serve) / BD Director (assisted)
**Frequency:** As new subscribers activate

### Purpose

To get new Enterprise API subscribers up and running quickly with a positive first experience.

### Self-Serve Onboarding (Starter and Professional tiers)

1. Subscriber completes signup at mir-registry.org/api
2. Stripe processes payment
3. Automated system provisions API keys and sends welcome email
4. Welcome email includes: API keys, documentation link, quickstart guide, support email
5. Day 7: automated check-in email ("have you run your first query?")
6. Day 30: automated NPS email

### Assisted Onboarding (Enterprise tier)

1. BD Director introduces subscriber to Operations Manager
2. Schedule 60-minute onboarding call within 5 business days of payment
3. Onboarding call covers: API overview, relevant endpoints for their use case, webhook setup, their model stack review against MIR data
4. Operations Manager sends post-call summary with custom quickstart for their stack
5. 30-day check-in call (30 minutes)
6. Monthly usage report starts automatically

### API Keys and Access Management

- Each subscriber gets one production API key and one sandbox/test key
- Keys are rotatable via the API portal
- Rate limits apply per tier (Starter: 10K queries/month; Professional and Enterprise: unlimited)
- Keys expire if no activity for 90 days (warning sent at 60 days)

---

## 8. SOP-07: Provider License Onboarding

**Owner:** BD Director + Technical Lead
**Frequency:** Per signed provider license agreement

### Purpose

To transition a signed provider from contract to operational partner.

### Steps

1. Contract signed, payment received (or payment terms confirmed for pilots)
2. BD Director sends welcome email: "Your MIR vendor portal is being set up"
3. Technical Lead provisions:
   - Provider-specific API key (read-only access to their model data initially)
   - Vendor response portal credentials
   - Sandbox environment for testing vendor response workflow
4. Schedule provider technical onboarding call (90 minutes) within 10 business days of contract signing
5. Technical onboarding covers: data feed walkthrough, API authentication, vendor response submission process, escalation contacts
6. Month 1: weekly check-in with provider technical contact
7. Month 2-3: bi-weekly check-ins
8. Month 3+: monthly check-ins; quarterly business review with BD Director

### Quarterly Business Review (QBR) Agenda

- Incident data review: what patterns have appeared in their model portfolio?
- Vendor response activity: any incidents they want to discuss or challenge?
- Product roadmap: what new features are coming that might be relevant?
- Relationship: any concerns, feedback, or requests?

---

## 9. SOP-08: Grant Reporting

**Owner:** Operations Manager + Executive Director
**Frequency:** Per grant agreement schedule (typically quarterly or semi-annual)

### Purpose

To fulfill grant reporting obligations accurately and on time, maintaining funder relationships.

### Grant Tracking Setup

When a grant is awarded:
1. Create a grant record in HubSpot with: funder, award amount, start and end dates, reporting schedule, deliverables
2. Set calendar reminders 30 days before each report is due
3. Create a Google Drive folder for the grant with: award letter, agreement, budget tracking sheet, report templates
4. Assign a project lead (usually the ED or Operations Manager)

### Report Preparation

1. 30 days before report due: Operations Manager collects data from each team member on grant-related activities
2. 15 days before: draft report prepared using funder's template or format
3. 7 days before: ED reviews and signs off on financial figures and narrative
4. 2 days before: submit report via funder's portal or email

### Report Content

Standard grant report sections:
- **Progress against milestones:** What did we say we'd do? What did we actually do?
- **Financial report:** Budget vs. actual for the period. Any variances over 10% must be explained.
- **Challenges and adjustments:** What didn't go as planned, and how did we adapt?
- **Upcoming period:** What are we planning for the next period?

### If You're Behind on a Milestone

Notify the program officer proactively, before the report is due. Funders handle delays better when they hear from you first. Never try to hide a missed milestone in a report.

---

## 10. SOP-09: Security Vulnerability Handling

**Owner:** Technical Lead
**Frequency:** As discovered (ongoing)

### Purpose

To handle security vulnerabilities in MIR's infrastructure and the CLI tool quickly and transparently.

### Internal Vulnerabilities (in MIR's systems)

1. Technical Lead assesses severity using CVSS or equivalent
2. SEV 1-2: fix within 24-48 hours, ED notified immediately
3. SEV 3-4: fix within 1-2 weeks, fix in next sprint
4. After fix: postmortem for SEV 1-2, log for SEV 3-4
5. If user data was potentially exposed: follow data breach notification SOP (see `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`)

### CLI Tool Vulnerabilities (reported by community)

MIR accepts responsible disclosure via security@mir-registry.org.

1. Acknowledge receipt within 24 hours
2. Technical Lead assesses and replicates the vulnerability within 5 business days
3. If valid: fix and release patch, notify reporter with 15-day advance notice before public disclosure
4. Credit reporter in release notes (unless they prefer anonymity)
5. Publish security advisory in GitHub and on status page

---

## 11. SOP-10: Monthly Metrics and Reporting

**Owner:** Operations Manager
**Frequency:** Last Friday of each month

### Purpose

To produce a consistent monthly metrics report for the team and board.

### Data Collection

First Tuesday of month: Operations Manager pulls:
- Registry metrics from database: incident count, new this month, category distribution, severity distribution
- API metrics from CloudWatch: queries, unique users, uptime, error rates
- Enterprise API metrics from Stripe: MRR, new subscribers, churned subscribers, upgrades/downgrades
- Community metrics: CLI downloads (npm/pip), GitHub stars, Discord members

### Report Format

**Monthly Metrics Report — [Month Year]**

1. Registry Health
   - Total incidents (cumulative)
   - New incidents this month
   - Incidents by category (top 5)
   - Incidents by severity
   - Publishing SLA: % cleared within 48 hours

2. API Platform
   - Uptime %
   - Total queries
   - Unique organizations querying
   - Average query latency

3. Enterprise API
   - MRR (end of month)
   - MRR growth vs last month
   - New subscribers
   - Churned subscribers
   - Trial signups

4. Community
   - CLI downloads (new this month)
   - GitHub stars
   - Active contributors

5. Business Development
   - Provider pipeline summary (from BD Director)
   - Grant applications active

6. Notable Events
   - Any significant incidents, outages, or noteworthy developments

### Distribution

- Shared to the team Slack `#general` channel on the last Friday of the month
- Added to the Board folder in Google Drive
- Summarized in the quarterly board report (Operations Manager prepares, ED presents)

---

## 12. Cross-References

- **Operations Manual (context and authority):** `01_Operations_Manual.md`
- **Quality control standards:** `04_Quality_Control_Framework.md`
- **Infrastructure underlying these processes:** `05_Technology_Stack_and_Infrastructure.md`
- **Data pipeline management:** `09_Inventory_Management_System.md`
- **Business continuity when SOPs can't run:** `10_Business_Continuity_Plan.md`
- **Legal requirements for data handling:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
