# MIR — Model Incident Registry
## Weekly Reporting Template

**Document:** 03_Weekly_Reporting_Template.md
**Version:** 1.0
**Date:** March 2026
**Classification:** INTERNAL — MIR Foundation

---

## Table of Contents

1. [Purpose and Audience](#1-purpose-and-audience)
2. [Meeting Format](#2-meeting-format)
3. [The Template](#3-the-template)
4. [Section Guide: Who Fills What](#4-section-guide-who-fills-what)
5. [Distribution and Storage](#5-distribution-and-storage)
6. [Escalation Rules](#6-escalation-rules)

---

## 1. Purpose and Audience

This is the weekly pulse check for MIR's operating team. It's not a status meeting. It's a 25-minute review of what matters right now: are submissions growing, is the system healthy, is the money lasting, and is anything blocking progress.

The audience is the full team (all 5 members in Year 1). No external stakeholders. No board members. This is the internal operating rhythm where problems get surfaced early and wins get acknowledged quickly.

The weekly report feeds into the monthly board report (see 04_Monthly_Board_Report_Template.md). Anything flagged as a blocker or risk here should appear in the board report if it persists for two or more weeks.

---

## 2. Meeting Format

**When**: Every Monday, 10:00 AM ET. If Monday is a holiday, Tuesday same time.

**Duration**: 25 minutes, hard stop. If a topic needs more time, it gets a separate follow-up meeting.

**Format**: The report is pre-filled by section owners before the meeting. During the meeting, each section gets a 3-minute verbal summary. The remaining time is for blockers and action items. No deep dives during standup.

**Facilitator**: Rotates weekly among team members. The facilitator keeps time, calls on section owners, and captures action items.

**Pre-read**: Section owners update their sections by 9:00 AM ET Monday. Everyone reads the report before the meeting. The meeting is for discussion, not first-time reading.

---

## 3. The Template

Below is the complete weekly report template. Copy this for each week and fill in the sections.

---

### MIR Weekly Report: Week of [DATE]

**Prepared by**: [Facilitator name]
**Date**: [Monday date]
**Team present**: [Names]

---

#### A. North Star Check

**Validated incidents (all-time)**: [number]
**Validated incidents (this week)**: [number]
**Validated incidents (last week)**: [number]
**Week-over-week change**: [+/- number] ([+/- %])

**Commentary**: [1-2 sentences on the trend. What drove the change? Is this expected?]

*Owner: Executive Director*

---

#### B. Product and Registry Metrics

**Submissions received (raw, this week)**: [number]
**Validation pass rate**: [%]
**Manual review queue depth**: [number of items pending]
**Average time in manual review**: [hours]
**Rejection rate**: [%]
**Top failure type this week**: [taxonomy category]
**Top reported model this week**: [model name]

**Quality score (30-day rolling)**: [score]
**Quality trend**: [improving / stable / declining]

**Notable incidents**: [Brief description of any P1 or unusual incidents that need team awareness]

*Owner: Engineering Lead*

---

#### C. Community Pulse

**Monthly active contributors (current)**: [number]
**New contributors this week**: [number]
**CLI installations this week**: [number]
**Active CLI installations (7-day)**: [number]

**Community signals**: [Summary of GitHub Issues activity, Discord/forum conversations, social mentions. 2-3 sentences max. Flag any recurring complaints or feature requests.]

**Integration status**: [Any updates on Claude Code, Cursor, Aider, Copilot integrations. New partnerships or integration requests.]

*Owner: Community/Growth Lead (Founder in Year 1)*

---

#### D. Infrastructure Status

**API uptime (7-day)**: [%]
**API latency p95**: [ms]
**API error rate**: [%]
**Database size**: [GB]
**API calls this week**: [number]

**Incidents/outages**: [Any downtime, degraded performance, or close calls. "None" is a valid answer.]

**Engineering focus this week**: [What the engineering team is working on. Current sprint priorities. 2-3 items max.]

*Owner: Engineering Lead*

---

#### E. Financial Snapshot

**Cash on hand**: $[amount]
**Monthly burn rate**: $[amount]
**Runway remaining**: [months]
**Runway status**: [Green (6+) / Yellow (3-6) / Red (<3)]

**Revenue this month (to date)**: $[amount]
**Budget variance (MTD)**: [+/- %]

**Grant pipeline update**: [Any new grants submitted, decisions received, or opportunities identified. 1-2 sentences.]

**Fundraising actions this week**: [Outreach calls, proposal drafts, funder meetings. Brief list.]

*Owner: Executive Director*

---

#### F. Blockers and Risks

List anything that is currently blocking progress or could become a problem in the next 2 weeks.

| Blocker/Risk | Owner | Severity | Action Needed | Target Resolution |
|-------------|-------|----------|---------------|-------------------|
| [Description] | [Name] | [High/Med/Low] | [What needs to happen] | [Date] |

If no blockers: write "No active blockers." Don't leave this section blank.

*Owner: Facilitator (collects from all)*

---

#### G. Wins

What went well this week? Ship a feature, close a grant, hit a milestone, get a media mention, fix a hard bug. Keep it short. One to three items.

*Owner: Anyone*

---

#### H. Action Items from This Week

Captured during the meeting. Each item has an owner and a due date.

| Action | Owner | Due |
|--------|-------|-----|
| [Description] | [Name] | [Date] |

*Owner: Facilitator*

---

#### I. Carry-Forward from Last Week

Action items from the previous week that are still open.

| Action | Owner | Original Due | Status |
|--------|-------|-------------|--------|
| [Description] | [Name] | [Date] | [Done / In Progress / Blocked] |

*Owner: Facilitator*

---

### End of Weekly Report

---

## 4. Section Guide: Who Fills What

In Year 1 with a 5-person team, section ownership maps to roles. As the team grows, ownership shifts to functional leads.

| Section | Year 1 Owner | Year 2+ Owner |
|---------|-------------|---------------|
| A. North Star Check | Executive Director | Executive Director |
| B. Product/Registry Metrics | CTO / Engineering Lead | Product Lead |
| C. Community Pulse | Executive Director | Community Manager |
| D. Infrastructure Status | CTO / Engineering Lead | Engineering Manager |
| E. Financial Snapshot | Executive Director | Finance/Operations |
| F. Blockers and Risks | Facilitator (rotates) | Facilitator (rotates) |
| G. Wins | Anyone | Anyone |
| H. Action Items | Facilitator (rotates) | Facilitator (rotates) |
| I. Carry-Forward | Facilitator (rotates) | Facilitator (rotates) |

Each section should take no more than 5 minutes to fill in. If it's taking longer, the section owner is over-thinking it. Write what you know, flag what you don't. The meeting is for questions.

---

## 5. Distribution and Storage

**Pre-meeting**: Section owners update the shared document (Google Doc or Notion page) by 9:00 AM ET Monday.

**Post-meeting**: Facilitator adds action items within 1 hour of the meeting ending. The final report is saved as a dated snapshot.

**Storage**: Weekly reports are stored in `docs/reports/weekly/YYYY-MM-DD.md` in the MIR operations repository. They're accessible to all team members, not to external stakeholders.

**Retention**: Weekly reports are kept indefinitely. They're valuable for trend analysis, board report preparation, and organizational memory.

**Board visibility**: The board does not receive weekly reports directly. The executive director synthesizes weekly reports into the monthly board report. If a board member requests access to weekly reports, the executive director decides on a case-by-case basis.

---

## 6. Escalation Rules

Some situations should not wait for the weekly standup. These get escalated immediately via the team's primary communication channel (Slack or equivalent).

**Immediate escalation (within 1 hour)**:
- API outage or data loss
- Security incident (unauthorized access, data breach)
- Runway drops below 3 months
- Legal or regulatory action received
- P1 incident in the MIR system itself (not a reported model incident, but MIR's own infrastructure)

**Same-day escalation (within business hours)**:
- Grant rejection for a major application ($50K+)
- Contributor community incident (CoC violation, public controversy)
- Major provider relationship issue
- Media inquiry requiring organizational response

**Next standup is fine**:
- Everything else. The weekly cadence exists so that routine updates don't interrupt focused work. Trust the process.

---

*Related documents: 01_KPI_Dashboard_Design.md | 02_North_Star_Metric_Definition.md | 04_Monthly_Board_Report_Template.md | 06_Financial_Reporting_Cadence.md*
