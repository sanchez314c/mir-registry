# MIR — Model Incident Registry
## KPI Dashboard Design

**Document:** 01_KPI_Dashboard_Design.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Dashboard Philosophy](#1-dashboard-philosophy)
2. [Primary Dashboard: Registry Operations](#2-primary-dashboard-registry-operations)
3. [Financial Health Panel](#3-financial-health-panel)
4. [Community and Growth Panel](#4-community-and-growth-panel)
5. [Infrastructure and API Panel](#5-infrastructure-and-api-panel)
6. [Grant Pipeline Panel](#6-grant-pipeline-panel)
7. [Access Tiers: Who Sees What](#7-access-tiers-who-sees-what)
8. [Technical Implementation](#8-technical-implementation)
9. [Dashboard Review Cadence](#9-dashboard-review-cadence)

---

## 1. Dashboard Philosophy

MIR's dashboard exists to answer one question quickly: are we fulfilling our mission? Every panel traces back to validated incident submissions, the registry's north star metric. If a number doesn't connect to submission volume, submission quality, or the financial runway that keeps submissions flowing, it doesn't belong on the main dashboard.

The design follows three rules. First, real-time where it matters (submission volume, API health), daily where it doesn't (contributor counts, financial projections). Second, no vanity metrics. Page views, social followers, and raw download numbers stay off the main board. They're accessible in the analytics layer but they don't drive decisions. Third, every metric has an owner. If nobody's accountable for a number moving, we don't track it at the top level.

*See: 02_North_Star_Metric_Definition.md for the full north star breakdown.*

---

## 2. Primary Dashboard: Registry Operations

This is the top panel, visible to everyone on the team. It shows the health of the core mission in real time.

### Submission Volume

The headline number is total validated incidents, all time. It sits in the upper left, big and impossible to miss. Next to it: validated incidents this month, with a sparkline showing daily submissions over the last 90 days. Below that, a rolling 7-day average to smooth out weekend dips and event-driven spikes.

Phase targets are displayed as progress bars:

| Phase | Target | Timeline |
|-------|--------|----------|
| Phase 1 | 10,000 validated submissions | Month 6 (August 2026) |
| Phase 2 | 100,000 validated submissions | Month 18 (August 2027) |
| Phase 3 | 1,000,000 validated submissions | Month 36 (February 2029) |
| Phase 4 | 10,000,000 validated submissions | Year 5 (February 2031) |

### Quality Scores

Submission quality score is a weighted composite based on four factors: completeness of required fields (25%), reproduction step quality (25%), taxonomy classification accuracy (25%), and deduplication pass rate (25%). The dashboard shows the current 30-day rolling average, trended against the previous 30 days.

A quality breakdown chart shows the distribution of submissions by completeness tier: Gold (all fields, reproduction steps, code samples), Silver (required fields plus partial context), Bronze (minimum required fields only). The target is 40% Gold, 40% Silver, 20% Bronze by Month 6.

### Validation Pipeline

A funnel visualization showing submissions moving through the pipeline: Submitted, Auto-validated, Manual Review Queue, Validated, Published. Each stage shows current count and average time-in-stage. The key health indicator here is the manual review queue depth. If it exceeds 48 hours average processing time, that's a staffing signal.

---

## 3. Financial Health Panel

This panel is visible to the executive team and board members. It doesn't show on the general team dashboard, but the executive director reviews it daily.

### Runway Indicator

The single most important financial number: months of runway remaining at current burn rate, calculated against cash on hand plus committed (signed) funding. This number is color-coded. Green: 6+ months. Yellow: 3-6 months. Red: under 3 months. The red threshold triggers the financial contingency protocol outlined in the board governance documents.

### Revenue vs. Budget

A simple bar chart showing actual revenue against budget, by month. Revenue is broken out by stream: grants, provider data licensing, enterprise API, community funding. Budget variance is shown as a percentage. Anything over 15% negative variance flags for review at the weekly standup.

### Expense Tracking

Monthly expenses plotted against the budget from 04_Financial_Package/01_Startup_Cost_Breakdown.md. Categories match the startup cost breakdown: Personnel, Infrastructure, Operations. A burn rate trend line shows whether monthly spend is increasing, stable, or decreasing.

### Grant Pipeline

A kanban-style view showing grant applications in progress:

| Stage | Description |
|-------|-------------|
| Researching | Grant opportunity identified, not yet started |
| Drafting | Application in progress |
| Submitted | Application filed, awaiting response |
| Under Review | Funder has acknowledged, review in progress |
| Awarded | Grant confirmed, funds committed |
| Declined | Application rejected (with notes for reapplication) |

Each card shows the funder name, amount requested, expected decision date, and the team member responsible.

*See: 06_Financial_Reporting_Cadence.md for reporting schedules.*

---

## 4. Community and Growth Panel

This panel tracks the health of the contributor community, which is the engine that drives submissions.

### Monthly Active Contributors

Defined as unique users who submitted at least one incident report in the past 30 days. This is the second most important metric after validated submissions. The dashboard shows the current count, the prior month count, and a month-over-month growth rate. Target growth rate: 15-20% MoM in Year 1.

### Contributor Retention

A cohort retention chart showing what percentage of contributors who submitted in Month N also submitted in Month N+1, N+2, and N+3. This tells us whether contributors stick around or drop off. A healthy retention curve flattens at 20-30% by Month 3, meaning roughly one in four new contributors becomes a regular reporter.

### CLI Installation Metrics

Total CLI installations (cumulative), new installations this month, and active installations (defined as installations that have submitted at least one report or run a query in the past 30 days). We track active installations separately from total installations because download counts alone are vanity. What matters is usage.

### Integration Adoption

A breakdown of submissions by source integration: Claude Code, Cursor, Aider, Copilot, manual CLI, API direct. This tells us where our contributors work and which integrations need investment. If 80% of submissions come from Claude Code but only 5% from Cursor, we know where to focus integration engineering.

---

## 5. Infrastructure and API Panel

This is the engineering team's real-time operational view. It monitors the systems that keep the registry running.

### API Health

Uptime percentage (99.9% target), current request rate (requests/second), average response latency (p50, p95, p99), and error rate. These are standard SRE metrics. The dashboard pulls from the monitoring stack (Datadog or equivalent) and highlights any metric that breaches its SLO.

### API Usage by Tier

Monthly API calls broken out by access tier: public (free), enterprise, provider, research, regulatory. Each tier has a usage quota, and the dashboard shows current consumption against quota. This feeds directly into revenue forecasting, since enterprise and provider tiers are paid.

| Tier | Monthly Quota | Price |
|------|--------------|-------|
| Public | 1,000 calls/month | Free |
| Enterprise | 100,000 calls/month | $2,500/mo |
| Provider | 500,000 calls/month | $50K-$250K/yr |
| Research | 50,000 calls/month | $0-$500/yr |
| Regulatory | Unlimited | Free (gov access) |

### Database Health

Registry size (total incidents stored), storage consumption, query performance (average query time for common search patterns), and replication lag. As the registry scales toward 1M+ incidents, query performance becomes a key engineering concern.

---

## 6. Grant Pipeline Panel

Non-profit specific. This panel tracks the grant funding lifecycle, which is critical for Year 1-2 financial sustainability.

### Pipeline Value

Total dollar value of grants in each pipeline stage, weighted by probability of award. Researching grants are weighted at 10%, Drafting at 20%, Submitted at 40%, Under Review at 60%. This gives a realistic picture of expected grant revenue over the next 6-12 months.

### Grant Calendar

A timeline view showing submission deadlines, expected decision dates, and reporting due dates for active grants. Grant reporting requirements are a significant operational burden. Missing a report deadline can jeopardize future funding. This calendar syncs with the financial reporting cadence in 06_Financial_Reporting_Cadence.md.

### Funder Relationship Tracker

Active relationships with foundation program officers, government agency contacts, and corporate giving representatives. Each entry shows: last contact date, next scheduled touchpoint, relationship temperature (warm/active/cold), and total funding received from that funder to date.

---

## 7. Access Tiers: Who Sees What

Not every stakeholder needs every panel. The dashboard is segmented by role.

### Board of Directors

Board members see the Financial Health Panel and a summary version of Registry Operations. They get monthly snapshots, not real-time feeds. Their view emphasizes runway, mission metrics (validated submissions, contributor growth), and risk indicators. They don't need API latency stats or CLI installation breakdowns.

Delivered as: Monthly PDF export attached to the board report (see 04_Monthly_Board_Report_Template.md).

### Executive Team

The executive director and operations lead see everything. All panels, real-time. This is the full operational picture. They're accountable for connecting the dots between community health, financial sustainability, and mission impact.

### Engineering Team

Engineers see the Infrastructure and API Panel in full, plus the submission volume and quality scores from Registry Operations. They don't see financial details or grant pipeline information. Their job is keeping the systems healthy and the quality bar high.

### Public Dashboard

A stripped-down, read-only view available on MIR's public website. It shows: total validated incidents (the big number), submissions this month, top 5 models by incident volume, and a severity distribution chart. This serves two purposes: transparency (we practice what we preach) and credibility (funders and regulators can see the registry is real and growing).

No financial data, contributor identity information, or internal metrics are exposed on the public dashboard.

---

## 8. Technical Implementation

### Stack

The dashboard is built on Grafana (open source) with PostgreSQL as the data store. This is intentional. MIR is an open-source project, and the monitoring stack should reflect that. Grafana provides the visualization layer, alerting, and role-based access control needed for the tiered access model.

Financial data lives in a separate data source (QuickBooks API integration) with restricted access. Grant pipeline data lives in Airtable or equivalent, synced to Grafana via API.

### Data Refresh Rates

| Panel | Refresh Rate |
|-------|-------------|
| Submission volume | Real-time (WebSocket) |
| Quality scores | Hourly |
| API health | Real-time (15s intervals) |
| Financial metrics | Daily (overnight sync) |
| Community metrics | Daily |
| Grant pipeline | On update (event-driven) |

### Alerting

Critical alerts (runway under 3 months, API error rate over 1%, manual review queue over 72 hours) go to Slack and PagerDuty. Warning alerts (quality score drop over 10%, contributor churn spike, budget variance over 15%) go to Slack only.

---

## 9. Dashboard Review Cadence

The dashboard isn't useful if nobody looks at it. MIR enforces a structured review cadence:

| Cadence | Who | Focus |
|---------|-----|-------|
| Daily (async) | Executive director | Runway, submission volume, any red alerts |
| Weekly (standup) | Full team | All panels, blockers, trends |
| Monthly (board) | Board of directors | Financial health, mission metrics, risks |
| Quarterly (strategy) | Leadership + board | OKR progress, phase target tracking, strategic pivots |

The weekly standup uses the dashboard as the agenda. No separate slide deck needed. Walk through each panel, note anomalies, assign action items. Keep it under 30 minutes.

*See: 03_Weekly_Reporting_Template.md for the standup format.*

---

*Related documents: 02_North_Star_Metric_Definition.md | 03_Weekly_Reporting_Template.md | 04_Monthly_Board_Report_Template.md | 05_OKR_Framework.md | 06_Financial_Reporting_Cadence.md | 07_Analytics_and_Attribution_Setup.md*
