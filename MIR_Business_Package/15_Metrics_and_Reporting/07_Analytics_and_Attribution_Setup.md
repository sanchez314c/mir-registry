# MIR — Model Incident Registry
## Analytics and Attribution Setup

**Document:** 07_Analytics_and_Attribution_Setup.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Analytics Philosophy: Privacy-First, Open-Source Trust](#1-analytics-philosophy-privacy-first-open-source-trust)
2. [What Data Gets Collected](#2-what-data-gets-collected)
3. [What Data Does NOT Get Collected](#3-what-data-does-not-get-collected)
4. [Tech Stack](#4-tech-stack)
5. [Submission Attribution Model](#5-submission-attribution-model)
6. [Funnel Analysis](#6-funnel-analysis)
7. [Cohort Tracking](#7-cohort-tracking)
8. [Grant Impact Attribution](#8-grant-impact-attribution)
9. [Data Retention and Governance](#9-data-retention-and-governance)
10. [Implementation Roadmap](#10-implementation-roadmap)

---

## 1. Analytics Philosophy: Privacy-First, Open-Source Trust

MIR's analytics setup starts from a constraint that most companies don't have: the community has to trust us completely, or they won't contribute data. If developers believe MIR is tracking their coding sessions, harvesting their source code, or building behavioral profiles, the registry is dead on arrival. No amount of good intentions survives a privacy scandal in the open-source community.

This means MIR's analytics approach is the opposite of the surveillance marketing stack. No Google Analytics. No pixel tracking across third-party sites. No device fingerprinting. No selling or sharing analytics data with third parties. No "anonymous" data collection that can be de-anonymized through correlation.

Instead, MIR uses self-hosted, open-source analytics tools that the community can audit. The analytics code is in the same public repository as the CLI and registry. Anyone can read exactly what data MIR collects, how it's processed, and how long it's retained.

This isn't just ethics. It's strategy. MIR's competitive advantage over any commercial alternative is trust. The analytics setup either reinforces that trust or destroys it. There's no middle ground.

---

## 2. What Data Gets Collected

MIR collects data across three surfaces: the CLI tool, the public registry website, and the API. Here's exactly what gets collected at each surface.

### CLI Tool Analytics

When a developer uses the MIR CLI, the following data is collected and transmitted:

**On submission**: The incident report itself (model, provider, failure type, severity, descriptions, context). A randomly-generated contributor ID that persists across submissions but is not tied to any personal identity. The CLI version number. The source integration (Claude Code, Cursor, Aider, standalone, etc.). Timestamp of submission.

**On installation**: CLI version, operating system (Linux/macOS/Windows), installation method (npm, homebrew, manual), and source integration if installed as part of an agent hook. No hardware identifiers. No IP address logging.

**On query**: The search query itself (what the user looked up in the registry), the contributor ID, and the timestamp. Query data helps MIR understand what developers are looking for, which informs taxonomy and search improvements.

### Public Website Analytics

The MIR public website uses self-hosted Plausible Analytics (or Umami as a backup). Both are open-source, cookie-free, and GDPR-compliant by design. They collect:

Page URL visited. Referrer source (where the visitor came from). Country (derived from IP, but IP itself is not stored). Device type (desktop/mobile/tablet). Browser family (Chrome, Firefox, Safari, etc.). Visit duration.

That's it. No session recordings. No heatmaps. No form field tracking. No cross-site tracking.

### API Analytics

API usage is logged for operational and billing purposes. Each API call records: the API key used (identifies the tier and organization), the endpoint called, the response status code, response time, and timestamp. Request payloads are not logged except for error debugging (and then only for 48 hours before automatic deletion).

---

## 3. What Data Does NOT Get Collected

This section exists because "what we don't collect" is as important as "what we do" for building trust with the developer community.

**Source code**: The CLI never reads, transmits, or stores the user's source code. Incident reports may include code snippets that the contributor voluntarily provides, but the CLI does not automatically capture code from the user's workspace.

**File system data**: The CLI does not scan the user's file system, read configuration files, or access anything outside the incident report flow.

**Session recordings or keystrokes**: No recording of the user's coding session, terminal history, or interaction patterns with their AI coding agent.

**Personal identity**: No real names, email addresses, GitHub usernames, or other PII is required for CLI usage. The contributor ID is randomly generated. Contributors who want attribution can optionally link their MIR contributor ID to a public identity, but this is opt-in and reversible.

**Behavioral profiles**: MIR does not build behavioral profiles of individual contributors. Aggregate patterns (e.g., "Claude Code users submit 40% more P1 incidents than Cursor users") are analyzed, but individual-level behavioral tracking is not performed.

**Telemetry beyond what's listed**: The CLI does not phone home, check for updates silently, or transmit any data beyond what's described in Section 2. The complete list of network calls the CLI makes is documented in the CLI's README and can be verified by reading the source.

---

## 4. Tech Stack

### Analytics Platform

**Primary: Plausible Analytics (self-hosted)**

Plausible is an open-source, privacy-focused web analytics tool. MIR self-hosts it on the same infrastructure that runs the registry. It's lightweight (the tracking script is under 1KB), cookie-free, and fully GDPR/CCPA compliant without requiring consent banners.

Why Plausible over Google Analytics: GA requires cookies, consent banners, and sends data to Google's servers. Even GA4's "cookieless" mode still collects device-level identifiers. For a project that asks developers to trust it with their AI failure data, running Google Analytics would be a credibility problem.

Why self-hosted over Plausible Cloud: Self-hosted means MIR controls the data completely. No third-party data processor. The community can verify that MIR's Plausible instance is configured exactly as documented.

**Backup: Umami**

If Plausible proves insufficient (unlikely for MIR's needs), Umami is the fallback. Also open-source, self-hosted, and privacy-focused. Similar feature set.

### Event Tracking (CLI and API)

**Primary: PostHog (self-hosted, open-source edition)**

PostHog handles product analytics for the CLI and API surfaces. It tracks events (submission created, query executed, CLI installed) without tracking individual users. MIR uses PostHog in "anonymous mode" where events are associated with randomly-generated IDs, not user profiles.

PostHog provides: event funnels, cohort analysis, feature flag tracking, and custom dashboards. It replaces the need for Mixpanel, Amplitude, or Segment, all of which are closed-source and cloud-hosted.

Self-hosting PostHog means MIR controls the event data, can audit the processing pipeline, and can honestly tell the community that no analytics data leaves MIR's infrastructure.

### Data Warehouse

**Primary: PostgreSQL**

All analytics data lands in the same PostgreSQL cluster that powers the registry. Separate schemas keep analytics data isolated from incident data. This avoids the complexity of a dedicated data warehouse in Year 1.

In Year 2, if query patterns demand it, MIR may add a read replica or a lightweight OLAP layer (DuckDB or ClickHouse) for heavy analytical queries. But premature optimization of the analytics stack would waste engineering time that's better spent on the registry itself.

### Dashboards

**Primary: Grafana (open-source)**

Grafana connects to PostgreSQL and PostHog to power the KPI dashboard described in 01_KPI_Dashboard_Design.md. All dashboard definitions are version-controlled in the MIR infrastructure repository.

---

## 5. Submission Attribution Model

Attribution answers the question: "Where did this submission come from?" Understanding attribution helps MIR invest in the right growth channels and demonstrate impact to funders.

### Attribution Dimensions

Each validated submission is attributed along three dimensions:

**Source integration**: Which AI coding agent or tool generated the submission? Options: Claude Code, Cursor, Aider, Copilot, standalone CLI, API direct, web form. This is captured automatically from the CLI's installation context and the submission metadata.

**Acquisition channel**: How did the contributor first discover MIR? Options: organic search, social media (with platform), referral (with source domain), conference/event, blog post, integration marketplace, direct. This is captured on first CLI installation via a one-time optional survey ("How did you hear about MIR?") with 5 predefined options plus "other." Not mandatory.

**Campaign**: If the contributor arrived through a specific outreach campaign (blog post, conference talk, partnership announcement), the campaign tag is captured via UTM parameters on the CLI installation URL or website referral.

### Attribution Logic

MIR uses first-touch attribution for contributor acquisition (the channel that brought them to MIR originally) and last-touch attribution for individual submissions (the integration that generated the specific report). This dual model answers two different questions: "What brings people in?" (first-touch) and "What keeps them contributing?" (last-touch).

### Attribution Data Usage

Attribution data is aggregated for three purposes:

**Growth strategy**: If 60% of new contributors come from Claude Code integration and 5% from Cursor, that tells MIR where to invest engineering effort. It also tells the growth team which communities to engage.

**Funder reporting**: Grants often require demonstration of community reach and growth. Attribution data shows funders exactly how MIR's community grows and through which channels.

**Integration partnerships**: When approaching AI tool vendors about deeper integration, MIR can show them how many submissions originate from their platform. "Your users filed 3,000 incidents through the Claude Code integration last quarter" is a compelling partnership conversation opener.

Attribution data is never used to target individual contributors or sell access to contributor profiles.

---

## 6. Funnel Analysis

MIR tracks three funnels that map to the contributor lifecycle.

### Funnel 1: Awareness to Installation

```
Visits MIR website → Views CLI documentation → Downloads/installs CLI
```

This funnel measures how effectively MIR converts interest into tool adoption. Tracked via Plausible (website visits) and PostHog (installation events). Conversion benchmarks are set quarterly after enough data accumulates.

Key diagnostic: If website traffic is high but installations are low, the documentation or value proposition isn't landing. If traffic is low but conversion is high, MIR has a distribution problem, not a product problem.

### Funnel 2: Installation to First Submission

```
Installs CLI → Encounters a model failure → Opens submission form → Completes submission → Submission validated
```

This is the most important funnel. It measures whether the tool is actually useful in a developer's workflow. The critical drop-off point is between "encounters a model failure" and "opens submission form." If developers experience failures but don't report them, either the reporting friction is too high or the perceived value of reporting is too low.

Tracked via PostHog events: cli_installed, submission_started, submission_completed, submission_validated.

Target: 30% of CLI installers submit at least one report within 30 days. If the rate is below 15%, the onboarding experience needs work.

### Funnel 3: First Submission to Regular Contributor

```
First submission → Second submission (within 30 days) → Third+ submission → Monthly active contributor
```

This funnel measures retention and engagement. The drop-off between first and second submission is the biggest cliff. Making the second submission happen is largely about showing the contributor that their first report had impact (was validated, was useful, was part of a pattern).

Tracked via PostHog cohort analysis on the contributor ID.

Target: 25% of first-time submitters become repeat contributors (2+ submissions within 60 days).

---

## 7. Cohort Tracking

Cohort analysis groups contributors by the month they first submitted and tracks their behavior over subsequent months. This reveals whether MIR is getting better or worse at retaining contributors over time.

### Monthly Cohort Retention Table

The cohort table shows the percentage of each month's new contributors who remain active (at least one submission) in subsequent months.

```
Cohort    | Month 0 | Month 1 | Month 2 | Month 3 | Month 6 | Month 12
----------|---------|---------|---------|---------|---------|----------
May 2026  |  100%   |   ??%   |   ??%   |   ??%   |   ??%   |   ??%
Jun 2026  |  100%   |   ??%   |   ??%   |   ??%   |   ??%   |
Jul 2026  |  100%   |   ??%   |   ??%   |   ??%   |         |
```

Target retention curve: 35% at Month 1, 25% at Month 3, 15% at Month 6, 10% at Month 12. These targets are based on comparable open-source contribution patterns and will be revised after 6 months of actual data.

### Cohort Quality Analysis

Beyond retention, MIR tracks submission quality by cohort. Are newer cohorts submitting higher-quality reports (better auto-validation rates, higher completeness scores) than earlier cohorts? If yes, the onboarding and submission UX are improving. If not, MIR may be attracting a different (lower-quality) contributor profile as it scales.

### Segmented Cohorts

In addition to monthly time-based cohorts, MIR tracks cohorts by:

**Source integration**: Claude Code contributors vs. Cursor contributors vs. standalone CLI users. Do contributors from different integrations have different retention and quality patterns?

**Acquisition channel**: Organic search contributors vs. social media contributors vs. conference/event contributors. Some channels may drive high initial submissions but poor retention, while others produce fewer but more committed contributors.

---

## 8. Grant Impact Attribution

This section addresses a specific non-profit analytics challenge: proving to funders that their money had measurable impact.

### The Problem

A funder gives MIR $100K for "expanding the incident registry and growing the contributor community." Six months later, they want to know what that $100K accomplished. MIR can't point to a specific submission and say "this one was funded by your grant." Grants fund operations, and operations produce outcomes collectively.

### The Approach

MIR uses a proportional attribution model for grant impact reporting. If a grant covers 40% of MIR's operating budget for a period, it receives proportional credit for 40% of the outcomes during that period.

For each grant, MIR tracks:

**Direct outputs**: Things the grant directly funded. "Grant funded 2 engineers for 6 months who built the Cursor integration and improved the validation pipeline." These are specific, traceable, and defensible.

**Proportional outcomes**: Registry growth, contributor growth, and other mission metrics during the grant period, attributed proportionally. "During the grant period, the registry grew from 5,000 to 25,000 validated incidents. Your grant funded 40% of operating costs during this period, supporting approximately 8,000 of those new incidents."

**Milestone achievements**: Significant milestones reached during the grant period, attributed to the grant as a contributor (not sole cause). "During the grant period, MIR published its first Model Scorecard, which was cited by 3 publications and referenced in one EU AI Act preparatory document."

### Impact Dashboard for Funders

Each active grant gets a simple dashboard (Grafana page) showing key metrics during the grant period with proportional attribution. This dashboard is shared with the funder's program officer during check-in calls and included in grant reports. It shows the same data as the internal KPI dashboard but scoped to the grant's timeframe and attribution share.

This approach is honest, defensible, and gives funders the quantitative impact story they need for their own reporting to their boards or government sponsors.

---

## 9. Data Retention and Governance

### Retention Periods

| Data Type | Retention Period | Justification |
|-----------|-----------------|---------------|
| Incident reports (validated) | Permanent | Core registry data, the entire point of MIR |
| Incident reports (rejected) | 90 days | Needed for appeals and quality analysis |
| CLI installation events | 24 months rolling | Growth analysis, cohort tracking |
| Website analytics | 24 months rolling | Trend analysis, no PII involved |
| API access logs | 12 months rolling | Security, billing disputes |
| API request payloads (error debug) | 48 hours | Debugging only, auto-deleted |
| Contributor IDs | Permanent (but anonymized on request) | Links submissions to contributor for quality tracking |

### Contributor Data Rights

Contributors can request:

**Export**: All submissions associated with their contributor ID, in JSON format. Delivered within 7 days.

**Anonymization**: Contributor ID is replaced with a generic placeholder across all their submissions. The submissions remain in the registry, but the link to the contributor is permanently severed. Irreversible.

**Deletion**: Complete removal of all submissions and associated analytics events. This is the nuclear option and permanently reduces the registry's dataset. MIR will honor deletion requests but will note the impact on data integrity.

These rights are documented in MIR's privacy policy and enforced through automated tooling in the contributor management system.

### Data Access Controls

| Data Category | Who Can Access | How |
|--------------|----------------|-----|
| Validated incident data | Public | Registry website, API |
| Aggregate analytics | Internal team, board | KPI dashboard |
| Contributor-level analytics | Executive director, CTO only | Restricted Grafana dashboard |
| Financial data | Executive director, bookkeeper, board | QuickBooks, board reports |
| Raw event logs | CTO, on-call engineer | Direct database access, logged |

All data access is logged. Quarterly access audits review who accessed what, flagging any anomalous patterns.

---

## 10. Implementation Roadmap

Analytics is infrastructure, not a product feature. It gets built incrementally alongside the registry itself.

### Month 1-2: Foundation

Deploy self-hosted Plausible for the public website. Set up PostHog (self-hosted) for CLI event tracking. Instrument the CLI with installation and submission events. Define the contributor ID generation scheme. Create the first Grafana dashboard with submission volume and CLI installations. No cohort analysis yet, not enough data.

### Month 3-4: Attribution

Add source integration tracking to CLI submissions. Implement the optional "how did you hear about MIR" survey on first install. Set up UTM parameter capture for website and CLI installation URLs. Build the first funnel visualizations in PostHog. Start the monthly cohort retention table.

### Month 5-6: Grant Reporting

Build the proportional grant impact attribution model. Create per-grant dashboards in Grafana. Produce the first grant impact report for early funders. Refine cohort definitions based on 3-4 months of real data. Publish MIR's analytics methodology on the website (transparency commitment).

### Month 7-12: Optimization

Analyze funnel drop-offs and run experiments to improve conversion (website to install, install to first submission). Segment cohort analysis by source integration and acquisition channel. Build automated grant report generation (pull data from dashboards into report templates). Review and publish MIR's first annual analytics transparency report.

### Year 2: Scale

Evaluate whether PostgreSQL can handle the analytical query load at 100K+ incidents. If not, add a read replica or lightweight OLAP layer. Expand cohort analysis to include quality segmentation. Build predictive models for contributor churn (which contributors are likely to stop submitting, and what can MIR do about it). Integrate analytics with the OKR tracking system for automated progress reporting.

---

*Related documents: 01_KPI_Dashboard_Design.md | 02_North_Star_Metric_Definition.md | 05_OKR_Framework.md | 06_Financial_Reporting_Cadence.md | 01_Foundation/01_Business_Concept_Overview.md*
