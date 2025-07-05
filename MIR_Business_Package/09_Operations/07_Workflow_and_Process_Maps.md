# MIR Workflow and Process Maps

**Organization:** Model Incident Registry (MIR)
**Document:** 09-07 Workflow and Process Maps
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager

---

## Table of Contents

1. [Overview](#1-overview)
2. [Core Registry Workflow](#2-core-registry-workflow)
3. [Enterprise API Customer Journey](#3-enterprise-api-customer-journey)
4. [Provider Licensing Workflow](#4-provider-licensing-workflow)
5. [Grant Application Workflow](#5-grant-application-workflow)
6. [Incident Challenge Workflow](#6-incident-challenge-workflow)
7. [CLI Tool Release Workflow](#7-cli-tool-release-workflow)
8. [Staff Onboarding Workflow](#8-staff-onboarding-workflow)
9. [Cross-References](#9-cross-references)

---

## 1. Overview

This document maps the key workflows at MIR. Each workflow shows who does what, in what order, and where decisions are made. Use these maps when:
- Onboarding new staff
- Auditing whether a process is working correctly
- Identifying bottlenecks or inefficiencies
- Training someone on a new responsibility

Text-based flowcharts are used throughout (no proprietary diagramming tool required). Symbols: `[Action]` = human task, `(Decision)` = decision point with Y/N branches, `→` = next step, `↓` = continuation.

---

## 2. Core Registry Workflow

This is the end-to-end lifecycle of a single incident, from submission to publication.

```
SUBMITTER (CLI User or API User)
    │
    [Submit incident via CLI: `mir submit`]
    │
    ↓
INTAKE PIPELINE (Automated)
    │
    [Schema validation]
    │
    (Valid schema?)
    ├─ No → [Return error to submitter with specific field failures] → END
    └─ Yes ↓
    │
    [PII scan]
    │
    (PII detected?)
    ├─ Yes → [Reject with privacy error, do not store content] → END
    └─ No ↓
    │
    [Code content check (>200 tokens)]
    │
    (Excessive code content?)
    ├─ Yes → [Reject with content guidance] → END
    └─ No ↓
    │
    [Duplicate detection (hash match against last 90 days)]
    │
    (Likely duplicate?)
    ├─ Yes → [Flag as possible duplicate, add to queue with flag] → ↓
    └─ No → ↓
    │
    [Automated quality scoring (0-100)]
    [ML-assisted pre-classification]
    │
    [Write to PostgreSQL with status: pending_review]
    [Send confirmation email to submitter]
    │
    ↓
OPERATIONS MANAGER (Human Review)
    │
    [Review incident in classification queue]
    │
    (Quality score < 30 or obvious quality issue?)
    ├─ Yes → [Reject with explanation] → [Notify submitter] → END
    └─ No ↓
    │
    [Assign taxonomy classification (primary + subcategory)]
    [Verify or adjust severity score]
    [Confirm model version attribution]
    │
    (Requires second review? — SEV 4-5, Tier 1 provider, novel type)
    ├─ Yes → [Route to second reviewer]
    │           [Second reviewer confirms or suggests changes]
    │           (Agreement?)
    │           ├─ Yes → ↓
    │           └─ No → [Discuss, escalate to Operations Manager for final call] → ↓
    └─ No → ↓
    │
    [Final pre-publication checklist]
    │
    (All checks pass?)
    ├─ No → [Return to reviewer with specific issues] → loop
    └─ Yes ↓
    │
PUBLICATION (Automated, twice daily batch or immediate for SEV 5)
    │
    [Assign permanent Incident ID]
    [Write to published incidents table]
    [Trigger search index update]
    [Invalidate API cache]
    [Notify submitter of publication with link]
    │
    (Provider is a licensed partner?)
    ├─ Yes → [Trigger vendor response portal notification]
    └─ No → END
    │
PROVIDER (If Licensed)
    │
    [Review incident in vendor portal]
    │
    (Provider wants to respond?)
    ├─ No → END
    └─ Yes → [Submit vendor response through portal]
    │
OPERATIONS MANAGER
    │
    [Review vendor response for compliance with guidelines]
    │
    (Response acceptable?)
    ├─ No → [Return to provider with specific reason] → loop
    └─ Yes → [Publish vendor response alongside incident]
    │
    [Notify original submitter of vendor response addition]
    │
    END (Incident is published with vendor response)
```

**Key metrics from this workflow:**
- Automated intake → queue: < 1 minute
- Queue to human review: target < 48 hours
- Human review to publication: typically same batch run (< 12 hours after review)
- Vendor response processing: < 24 hours after submission

---

## 3. Enterprise API Customer Journey

```
PROSPECT
    │
    [Discovers MIR] (web search, HN post, conference, word of mouth)
    │
    ↓
AWARENESS
    │
    [Visits mir-registry.org, reads public docs, makes public API queries]
    │
    (Signs up for trial?)
    ├─ No → [Returns later, or doesn't return] → END
    └─ Yes ↓
    │
TRIAL
    │
    [Creates account, receives trial API key]
    [Day 1: Welcome email with quickstart guide]
    │
    (Makes first API call within 7 days?)
    ├─ No → [Day 7: Getting-started email with 3 suggested queries]
    │           (Re-engages?)
    │           ├─ No → [Day 21: Last check-in, trial ends without conversion] → END
    │           └─ Yes → ↓
    └─ Yes ↓
    │
ACTIVE TRIAL
    │
    [Subscriber queries regularly, hits useful data]
    [Day 14: Usage-positive email with upgrade information]
    │
    (Trial limit approached or requesting a demo?)
    ├─ Yes → [Schedule BD call or direct to self-serve upgrade]
    └─ No → [Day 28: Trial end notification]
    │
CONVERSION DECISION
    │
    (Converts to paid?)
    ├─ No → [Closed lost: log reason in CRM] → END
    └─ Yes ↓
    │
PAID SUBSCRIBER
    │
    [Selects tier: Starter / Professional / Enterprise]
    [Payment via Stripe]
    │
    (Enterprise tier?)
    ├─ Yes → [Assisted onboarding call with Operations Manager]
    │           [Dedicated CSM assigned]
    └─ No → [Self-serve onboarding: docs, quickstart guide]
    │
ACTIVE CUSTOMER
    │
    [Regular API usage]
    [Monthly usage report (automated email)]
    │
    (Approaching query limit? — Starter tier)
    ├─ Yes → [Upgrade prompt email] → (Upgrades?) → Yes: tier change | No: continue
    └─ No → ↓
    │
    [Quarterly check-in: Professional and Enterprise]
    │
    (Renewal approaching — 60 days out)
    ├─ [Renewal reminder email]
    └─ (Renews?)
        ├─ Yes → [Thank you / confirm renewal] → continue
        └─ No → [Exit survey: why did you cancel?] → END
```

---

## 4. Provider Licensing Workflow

```
BD DIRECTOR
    │
    [Identify target provider (Tier 1/2/3 per account strategy)]
    [Research: contacts, model portfolio, regulatory situation]
    │
    [Send initial outreach email]
    │
    (Response within 2 weeks?)
    ├─ No → [Follow-up at Week 2]
    │           (Response?)
    │           ├─ No → [Final follow-up at Week 4] → No response → Awareness stage, try again in 6 months
    │           └─ Yes → ↓
    └─ Yes ↓
    │
DISCOVERY CALL
    │
    [BD Director + ED (for Tier 1) hold 30-minute discovery call]
    [Understand: their current approach, pain points, regulatory situation]
    │
    (Interest confirmed?)
    ├─ No → [Polite close, set follow-up in 6 months] → END
    └─ Yes ↓
    │
TECHNICAL DEMO
    │
    [BD Director + Technical Lead hold 45-minute demo]
    [Show provider-specific incident data, vendor response portal]
    │
    [Follow up with: one-pager, data sample, licensing tiers]
    │
    (Wants to see their data in more detail?)
    ├─ No → [Stalled: follow up monthly for 3 months, then reassess]
    └─ Yes ↓
    │
DATA REVIEW
    │
    [Provide 30-day read-only API access to their model data]
    [1-hour data walkthrough call with Technical Lead]
    │
    (Data quality acceptable? No blocking concerns?)
    ├─ No → [Address concerns, offer corrections, escalate to Operations Manager if taxonomy issue]
    └─ Yes ↓
    │
LEGAL / PROCUREMENT
    │
    [BD Director sends Data Licensing Agreement template]
    [Provider legal team reviews — expect 4-12 weeks]
    │
    [Weekly champion check-ins to maintain momentum]
    │
    (Contract concerns resolved?)
    ├─ No after 8 weeks with no movement → [Escalate to ED, assess whether to continue]
    └─ Yes ↓
    │
CONTRACT EXECUTION
    │
    [Both parties sign]
    [First payment processed or pilot terms confirmed]
    │
ONBOARDING
    │
    [Technical Lead provisions: vendor portal access, API keys, sandbox]
    [90-minute technical onboarding call]
    [Month 1-3: weekly check-ins]
    │
ACTIVE PARTNER
    │
    [Quarterly business reviews]
    [Annual contract renewal — begin conversation 60 days before end]
```

---

## 5. Grant Application Workflow

```
OPERATIONS MANAGER / BD DIRECTOR
    │
    [Identify grant opportunity]
    [Verify eligibility, check alignment with MIR mission]
    [Estimate time to apply vs expected award — is it worth it?]
    │
    (Apply?)
    ├─ No → [Log in HubSpot as Closed Lost - Not a Fit] → END
    └─ Yes ↓
    │
    [Assign lead writer (ED or BD Director)]
    [Set internal deadline: proposal deadline minus 2 weeks]
    │
    (LOI required?)
    ├─ Yes → [Write 2-3 page LOI: problem, approach, budget range, outcomes]
    │           [ED review and sign-off]
    │           [Submit LOI]
    │           (Invited to full proposal?)
    │           ├─ No → [Log as Closed Lost - LOI Declined, note reason] → END
    │           └─ Yes → ↓
    └─ No → ↓
    │
FULL PROPOSAL
    │
    [Write proposal: use standard narrative modules, customize to funder]
    [Include: need statement, methodology, team, budget, evaluation plan]
    │
    (External reviewer available?)
    ├─ Yes → [Share with research partner for review]
    └─ No → ↓
    │
    [ED final review — at least 3 days before deadline]
    (ED approval?)
    ├─ No → [Address concerns, revise] → loop
    └─ Yes ↓
    │
    [Submit via funder portal]
    [Log submission in HubSpot with expected decision date]
    │
REVIEW PERIOD
    │
    [Follow up with program officer at 60-day mark]
    │
    (Decision received?)
    ├─ Not yet → [Wait, follow up again at 90 days if necessary]
    └─ Yes ↓
    │
    (Awarded?)
    ├─ No → [Request feedback from program officer]
    │           [Log as Closed Lost, note reason for future applications]
    │           (Addressable issues? Reapply next cycle?)
    │           ├─ Yes → [Note in HubSpot for next application cycle] → END
    │           └─ No → [Mark funder as low-priority] → END
    └─ Yes ↓
    │
GRANT MANAGEMENT
    │
    [Sign grant agreement]
    [Set up project tracking: deliverables, reporting dates]
    [Assign project lead]
    [Set calendar reminders for all reporting deadlines]
    │
    [Execute grant-funded activities]
    │
    [Produce reports on schedule per SOP-08]
    │
    [At grant end: close-out report, final financial reconciliation]
```

---

## 6. Incident Challenge Workflow

```
CHALLENGER (Provider, Submitter, or Third Party)
    │
    [Submits formal challenge via provider portal or written request]
    │
    ↓
OPERATIONS MANAGER
    │
    [Receives challenge]
    [Logs in incident management system: status: under_challenge]
    [Sends acknowledgement within 2 business days]
    │
    [Assigns reviewer (different from original classifier)]
    │
    ↓
REVIEWER
    │
    [Reviews: original submission, published record, challenger's evidence]
    [Consults corroborating incident reports if any]
    │
    (Evidence supports challenge?)
    ├─ Clearly yes → [Recommend upholding challenge: correct the incident]
    ├─ Ambiguous → [Recommend Disputed flag without changing classification]
    └─ No → [Recommend denying challenge]
    │
    ↓
OPERATIONS MANAGER
    │
    [Reviews recommendation]
    (Agree with recommendation?)
    ├─ Yes → [Issue determination]
    └─ No → [Escalate to ED for final call]
    │
    ↓
DETERMINATION (within 30 days of original challenge)
    │
    (Decision: Uphold?)
    ├─ Yes → [Correct classification in database]
    │           [Add correction notice to public record: "Updated [date] following review"]
    │           [Notify challenger and original submitter]
    └─ No ↓
    │
    (Decision: Deny?)
    ├─ Yes → [Maintain original classification]
    │           [Send written explanation with specific reasoning to challenger]
    └─ No (Disputed?) ↓
    │
    [Add Disputed flag to incident]
    [Add summary of dispute to public record]
    [Notify both parties]
    │
    (Challenger accepts determination?)
    ├─ Yes → END
    └─ No (provides new evidence) → [ED reviews as final appeal]
        │
        [ED determination is final]
        │
        END
```

**Note:** MIR does not remove incidents from the public record. Corrections are published as corrections, with the change visible.

---

## 7. CLI Tool Release Workflow

```
TECHNICAL LEAD / DEVELOPER
    │
    [Code changes merged to main branch]
    [Update CHANGELOG.md with new features/fixes]
    [Bump semantic version in package.json / setup.cfg]
    │
    ↓
CI PIPELINE (GitHub Actions — automated)
    │
    [Run all unit tests]
    (Tests pass?)
    ├─ No → [Block release, notify developer via GitHub PR status] → loop (fix tests)
    └─ Yes ↓
    │
    [Run integration tests against staging environment]
    (Pass?)
    ├─ No → [Block release] → loop
    └─ Yes ↓
    │
    [Run npm audit / pip-audit]
    (Critical or High vulnerabilities?)
    ├─ Yes → [Block release until resolved] → loop
    └─ No ↓
    │
    [Run license check]
    (All licenses approved?)
    ├─ No → [Block, investigate new dependency] → loop
    └─ Yes ↓
    │
MANUAL SMOKE TEST (Technical Lead)
    │
    [Install release candidate on local machine (clean install)]
    [Run: mir submit --dry-run]
    [Run: mir query --model gpt-4-turbo]
    [Verify output looks correct]
    │
    (Passes smoke test?)
    ├─ No → [Fix issue, restart release workflow] → loop
    └─ Yes ↓
    │
    [Tag release: git tag v[version]]
    │
    ↓
PUBLISH (Automated on tag push)
    │
    [GitHub Actions publishes to npm registry]
    [GitHub Actions publishes to PyPI]
    [GitHub Release created with changelog excerpt]
    │
    [Post release announcement in Discord and GitHub Discussions]
    │
    END
```

---

## 8. Staff Onboarding Workflow

```
EXECUTIVE DIRECTOR (before start date)
    │
    [Send offer letter, confirm start date and equipment needs]
    [Add to Google Workspace (create email account)]
    [Add to Slack (invite link)]
    [Set up 1Password team membership]
    │
    ↓
OPERATIONS MANAGER (before start date)
    │
    [Set up GitHub organization membership at appropriate level]
    [Add to relevant HubSpot access (if BD/Ops role)]
    [Provision any role-specific tool access per access matrix]
    [Order any hardware if needed (home office stipend guidance sent)]
    │
    ↓
DAY 1
    │
    [All-hands welcome call: 30 minutes, introductions]
    [New hire meets each team member 1:1 (30 min each, scheduled over Week 1)]
    [New hire reads: this Operations Manual, key SOPs, architecture overview]
    [New hire submits a test incident to the staging registry]
    [New hire queries the staging API]
    │
    ↓
WEEK 1
    │
    [Shadow the team member in the adjacent role]
    [Review last 3 months of weekly metrics reports]
    [Review last board report]
    [Complete access checklist from Operations Manual]
    │
    ↓
WEEK 2-4
    │
    [Start contributing on low-stakes tasks]
    [Take ownership of one ongoing responsibility]
    │
    ↓
30-DAY CHECK-IN (Executive Director)
    │
    [Assess: does the new hire have the context they need?]
    [Assess: any access or tooling gaps?]
    [New hire shares: one thing they'd change about how MIR operates]
    │
    ↓
90-DAY REVIEW (Executive Director)
    │
    [Written summary of accomplishments vs goals]
    [Mutual feedback: how is the working relationship?]
    [Confirm Year 1 goals and metrics]
    │
    END (new hire is onboarded, transitions to normal performance review cadence)
```

---

## 9. Cross-References

- **Detailed step-by-step procedures for each workflow:** `02_Standard_Operating_Procedures.md`
- **Decision authority for escalation points:** `01_Operations_Manual.md`
- **Quality standards for the registry workflow:** `04_Quality_Control_Framework.md`
- **Technology systems underlying these workflows:** `05_Technology_Stack_and_Infrastructure.md`
- **Data pipeline management:** `09_Inventory_Management_System.md`
