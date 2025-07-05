# MIR Operations Manual

**Organization:** Model Incident Registry (MIR)
**Document:** 09-01 Operations Manual
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager / Executive Director

---

## Table of Contents

1. [Organization Overview](#1-organization-overview)
2. [Operational Principles](#2-operational-principles)
3. [Team Structure and Responsibilities](#3-team-structure-and-responsibilities)
4. [Daily Operations](#4-daily-operations)
5. [Weekly Cadence](#5-weekly-cadence)
6. [Monthly Operations](#6-monthly-operations)
7. [Decision-Making Authority](#7-decision-making-authority)
8. [Communication Standards](#8-communication-standards)
9. [Incident Response (Operational)](#9-incident-response-operational)
10. [Onboarding New Staff](#10-onboarding-new-staff)
11. [Cross-References](#11-cross-references)

---

## 1. Organization Overview

MIR (Model Incident Registry) is a 501(c)(3) non-profit operating a public registry for AI model behavioral incidents. The organization is fully remote. Infrastructure runs on AWS and GCP. The team is small by design in Years 1-2 — we're building public infrastructure, not a software company.

**Core operational functions:**
- Registry infrastructure: ingestion pipeline, classification, publication
- API platform: REST/GraphQL endpoint, authentication, rate limiting, billing
- Community: CLI tool maintenance, contributor support, taxonomy development
- Business development: provider licensing, enterprise API, research, grants
- Finance and legal: 501(c)(3) compliance, contracts, payroll, grant reporting

**Not in scope (intentionally):**
- Custom development for providers (we're a registry, not a consulting firm)
- Incident investigation or remediation (we classify and publish, we don't fix)
- AI model training or development (we're not an AI lab)

---

## 2. Operational Principles

**Public good first.** Every operational decision is filtered through "does this serve the registry's mission as public infrastructure?" Revenue decisions are secondary to this.

**Small team, high leverage.** We automate everything we can and run lean. A team of 4-6 people can operate a registry serving thousands of organizations if the infrastructure is right.

**Privacy by default.** We don't collect what we don't need. We anonymize before we store. We err on the side of less data rather than more.

**Transparent about methodology.** How we classify incidents, how we verify submissions, how we handle vendor responses — all of this is published. Users should be able to audit our process.

**Resilient infrastructure.** The registry is public infrastructure. It needs 99.5%+ uptime and a solid disaster recovery plan. See `10_Business_Continuity_Plan.md`.

---

## 3. Team Structure and Responsibilities

### Year 1 Team

**Executive Director**
- External representation, Board relations, major donor and partner relationships
- Final approval on contracts over $25K, legal agreements, and hires
- Strategy and annual planning
- Grant application co-author and signatory
- Escalation point for operational decisions the team can't resolve

**Technical Lead**
- Architecture and maintenance of the incident ingestion pipeline
- API platform development and reliability
- CLI tool releases and maintenance
- Security and infrastructure monitoring
- Technical due diligence for provider data reviews

**Business Development Director**
- Provider licensing conversations and pipeline
- Enterprise API sales and trial conversion
- Research partnerships
- Grant applications (in collaboration with ED)
- CRM management and pipeline reporting

**Operations / Community Manager** (part-time or contractor in Year 1)
- Incident intake review and classification support
- Contributor community management (GitHub, Discord, forum)
- Grant reporting and compliance documentation
- Vendor and tool management
- HR administration support

### Hiring Order (Year 2-3)

1. Software Engineer — when technical backlog is consistently unaddressed (estimated Year 1.5)
2. BD Associate — when BD Director's pipeline exceeds 30 active deals (estimated Year 2)
3. Data Engineer — when processing pipeline requires ML-assisted classification (estimated Year 2-3)
4. Community Lead — when contributor community exceeds 500 active members (estimated Year 2-3)

---

## 4. Daily Operations

### What runs automatically (no human required)

- Incident ingestion pipeline: new submissions flow in, pass automated validation checks, enter the review queue
- API uptime monitoring: CloudWatch alerts fire if any endpoint is down
- Security scanning: daily automated vulnerability scans on all services
- Backup: daily incremental backups of PostgreSQL database and vector store
- CLI release pipeline: automated tests on every commit, release pipeline triggers on tag

### What requires daily human attention

**Technical Lead (30 min/day):**
- Review monitoring dashboard: any alerts, errors, or unusual traffic patterns
- Check intake queue: how many new submissions are waiting for review?
- Respond to any API outage alerts

**Operations/Community Manager (1 hour/day):**
- Review new incident submissions in the classification queue
- Respond to community questions in Discord/GitHub Issues
- Process any vendor response submissions from licensed providers

**BD Director (30 min/day):**
- Review CRM notifications (meeting reminders, follow-up tasks)
- Respond to enterprise trial emails and questions
- Log any touchpoints from the previous day

---

## 5. Weekly Cadence

### Monday: Planning and Pipeline

- All-hands async standup (written, in Slack): each person shares what they're working on this week, any blockers
- BD Director reviews pipeline and updates CRM stages
- Technical Lead reviews the engineering backlog and sets sprint priorities

### Wednesday: Team Sync (60 minutes)

- Quick status from each team member (5 min each)
- Focus time on any cross-functional issues
- Review of any operational incidents from the past week
- Preview of anything coming this week (partner demos, grant deadlines, etc.)

### Friday: Wrap-Up

- Each team member sends a brief end-of-week update to the team Slack channel
- Technical Lead reviews any new pull requests and merges or flags for next week
- Operations Manager sends weekly metrics report (incident count, API queries, trial signups)

### Weekly Metrics to Track

| Metric | Owner | Reviewed |
|--------|-------|---------|
| New incidents submitted | Ops Manager | Friday report |
| Incidents published (cleared review) | Ops Manager | Friday report |
| API queries (total, by endpoint) | Tech Lead | Monday dashboard |
| Enterprise trial signups | BD Director | Monday CRM review |
| Enterprise paid subscribers | BD Director | Monday CRM review |
| System uptime | Tech Lead | Monday dashboard |
| Pipeline value by stage | BD Director | Monday CRM review |

---

## 6. Monthly Operations

### First Monday: Financial Review

ED + Operations Manager review:
- Revenue received vs forecast
- Expenses vs budget
- Cash position and runway
- Any invoices outstanding or overdue
- Grant reporting deadlines in the next 60 days

### Mid-Month: Infrastructure Review

Technical Lead produces a monthly infrastructure report:
- Uptime statistics
- Performance metrics (API latency, ingestion pipeline throughput)
- Security scan results
- Cost breakdown (AWS/GCP spending by service)
- Any upcoming maintenance or upgrades

### Last Week: Incident Registry Quality Review

Operations Manager + Technical Lead review:
- Incident classification backlog: how many are waiting? Average time in queue?
- Vendor response queue: any provider responses pending review?
- Taxonomy: any new incident types that don't fit existing categories? (Flag for taxonomy working group)
- Data quality: spot-check 20-30 recently published incidents for classification accuracy

---

## 7. Decision-Making Authority

Clear authority prevents bottlenecks and confusion.

| Decision Type | Who Decides | Who Is Consulted |
|--------------|-------------|-----------------|
| Hire / fire | ED (Board approval for senior roles) | Relevant team lead |
| Contracts over $25K | ED | BD Director + Legal |
| Contracts under $25K | BD Director | Operations Manager |
| Provider data licensing terms (changes from template) | ED + Legal | BD Director |
| Publishing a high-severity incident | ED | Tech Lead + Ops Manager |
| Incident classification dispute | Ops Manager (routine) / ED (escalated) | Relevant technical expert |
| Infrastructure architecture decisions | Tech Lead | ED |
| New tool or vendor (over $500/month) | Operations Manager | Tech Lead + ED |
| New tool or vendor (under $500/month) | Operations Manager | N/A |
| Grant application submission | ED | BD Director |
| Public statements, press responses | ED | BD Director |
| Taxonomy changes | Taxonomy working group (community) | ED |

**Emergency authority:** If ED is unavailable and an urgent decision is needed, the Technical Lead has authority over infrastructure decisions and the BD Director has authority over BD decisions. Any emergency decision over $5K must be ratified by the ED within 48 hours.

---

## 8. Communication Standards

### Internal Communication

**Slack:** Primary async communication. Response expected within 4 hours during work hours. We don't expect people to be always-on outside their work hours.

Channels:
- `#general` — announcements, news, team updates
- `#engineering` — technical discussion, PRs, deployments
- `#bd-pipeline` — deal updates, partner news, CRM changes
- `#ops` — operational issues, vendor updates, compliance
- `#registry-quality` — incident classification discussions, taxonomy questions
- `#alerts` — automated monitoring alerts (do not use for conversation)

**Email:** For external communication, formal documentation, and anything that needs to be archived. Response expected within 24 hours.

**Video calls:** Use for anything that needs real-time discussion. Don't schedule calls for things that can be resolved async.

### External Communication

**Press and media:** All press inquiries go to the ED. No staff member should speak to media on MIR's behalf without ED authorization.

**Provider communications:** BD Director handles, cc's ED on anything significant.

**Community communications (Twitter/X, GitHub, Discord):** Operations/Community Manager handles routine, ED handles anything with significant reach or controversy.

**Legal and regulatory communications:** ED + outside counsel. No other staff speaks to regulators or legal counterparties.

---

## 9. Incident Response (Operational)

This covers operational incidents (system outages, data issues) not registry incidents (model behavioral events).

### Severity Definitions

**SEV 1 (Critical):** Registry is inaccessible to all users, or data integrity issue has been discovered (incorrect incidents published, API returning wrong data)

**SEV 2 (High):** Significant degradation of API performance (latency > 5x normal), ingestion pipeline is down, or authentication system is failing

**SEV 3 (Medium):** Minor performance issues, non-critical API endpoints down, classification review system degraded

**SEV 4 (Low):** Cosmetic issues, documentation errors, non-urgent maintenance

### Response Protocol

**SEV 1:**
- Technical Lead is paged immediately (PagerDuty or equivalent)
- ED notified within 15 minutes
- Incident channel opened in Slack
- Status page updated within 30 minutes of detection
- Customer communications (Enterprise tier) within 1 hour
- Postmortem required within 48 hours

**SEV 2:**
- Technical Lead responds within 30 minutes during business hours, 2 hours off-hours
- Status page updated
- Customer communications for Enterprise tier if > 1 hour impact

**SEV 3-4:**
- Logged as a GitHub issue
- Addressed in next sprint or as available

---

## 10. Onboarding New Staff

### Week 1: Context

- Meet the team (individual 30-minute calls with each person)
- Read the key documents: CLAUDE.md (this manual), FEATURE_MAP equivalent for MIR, architecture overview, data privacy policy
- Get access to all tools: Slack, GitHub, HubSpot, AWS console (if technical role), Stripe dashboard (if BD/ops role)
- Review the registry live: submit a test incident, query the API, read 20 published incidents

### Week 2: Shadow

- Shadow the team member in the adjacent role for their main weekly activities
- Review the last 3 months of weekly metrics reports
- Read the last board report
- Start contributing on low-stakes tasks

### Week 3-4: Contribute

- Take ownership of one ongoing responsibility
- Complete 30-day check-in with ED
- Identify one thing they'd change about how MIR operates (fresh eyes are valuable)

### Access Checklist

- [ ] Slack (add to relevant channels)
- [ ] GitHub (add to MIR org, appropriate repos)
- [ ] HubSpot (role-appropriate access level)
- [ ] AWS Console (read-only for non-technical roles, full for Technical Lead)
- [ ] GCP Console (same as AWS)
- [ ] Stripe (read-only for most, admin for Operations Manager)
- [ ] 1Password (shared vault for team credentials)
- [ ] Google Workspace (email, calendar, Drive)
- [ ] Linear or equivalent (project tracking)
- [ ] PagerDuty (Technical Lead and ED only)

---

## 11. Cross-References

- **Detailed procedures for each operational function:** `02_Standard_Operating_Procedures.md`
- **Technology stack and infrastructure details:** `05_Technology_Stack_and_Infrastructure.md`
- **Business continuity and disaster recovery:** `10_Business_Continuity_Plan.md`
- **Data pipeline management:** `09_Inventory_Management_System.md`
- **Quality control for incident classification:** `04_Quality_Control_Framework.md`
- **Legal and compliance requirements affecting operations:** `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`
