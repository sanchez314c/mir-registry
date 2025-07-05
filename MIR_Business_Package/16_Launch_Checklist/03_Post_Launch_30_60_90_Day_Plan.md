# MIR | Model Incident Registry
## Post-Launch 30/60/90 Day Plan

**Document**: 03 — Post-Launch 30/60/90 Day Plan
**Version**: 1.0
**Classification**: Internal Strategy
**Last Updated**: 2026-03-14
**Owner**: Executive Director

> The launch is a moment. What we do in the 90 days after determines whether MIR becomes a permanent institution or a one-week news story. This plan defines specific milestones, deliverables, and metrics for each 30-day window.

---

### Table of Contents

1. [Days 1-30: Establish Credibility](#1-days-1-30-establish-credibility)
2. [Days 31-60: Build Momentum](#2-days-31-60-build-momentum)
3. [Days 61-90: Prove Value](#3-days-61-90-prove-value)
4. [Tracking and Accountability](#4-tracking-and-accountability)

---

## 1. Days 1-30: Establish Credibility

The first 30 days are about proving MIR works, the data is real, and the community finds it useful. We're building trust with developers, researchers, and the press. Every action in this window should answer the question: "Is MIR legitimate?"

### Submission Milestone: 1,000 Validated Incidents

This is the number that matters most. Not registrations, not page views. Validated incidents. One thousand real, verified reports of AI model behavior from developers using these tools in their actual work. If we hit this number, we have a dataset worth talking about. If we don't, we need to understand why and fix it fast.

**How we get there**: The CLI needs to be easy enough that submitting an incident takes under 60 seconds. The validation pipeline needs to be fast enough that incidents appear publicly within 2 hours of submission. The dashboard needs to be interesting enough that people share it and others think "I've seen that happen too, let me report mine."

**If we're behind pace**: By day 15, we should have 400+ validated submissions. If we're under 250, we have a problem. Either the CLI is too hard to use, the hook integrations aren't triggering properly, or developers don't see enough value. At that point, conduct 10 user interviews (video calls, 20 minutes each) with registered users who haven't submitted. Ask why. Fix what they tell you.

### CLI v1.1 Release

Within 30 days of launch, ship v1.1. This release should address the top 5 bugs and the top 3 feature requests from the first wave of users. Don't plan v1.1 before launch. Wait for real feedback. The roadmap for v1.1 gets locked on day 14 based on actual user data.

Expected areas for improvement based on beta testing patterns:

**Agent integration stability.** The hooks into Claude Code, Cursor, Aider, and Copilot will have edge cases we didn't catch. Some agent versions will update and break our hooks. This is the highest priority fix category.

**Submission UX.** The CLI's incident capture flow will have friction points we didn't anticipate. Maybe the severity scale is confusing, maybe the model identifier isn't auto-detected correctly, maybe the free-text prompt needs better guidance. Small UX improvements here directly impact submission volume.

**Offline mode reliability.** If users on spotty connections (trains, planes, cafes) are losing submissions because the offline queue isn't flushing properly, that's a trust-destroying bug.

- [ ] v1.1 scope locked by day 14
- [ ] v1.1 shipped by day 28
- [ ] Release notes published as blog post

### First Blog Post: "What 1,000 Incidents Tell Us"

This is MIR's first piece of original analysis. It's not a press release. It's not a product update. It's a data-driven look at what developers are actually experiencing with AI coding agents. This post establishes MIR as a source of insight, not just a database.

The post should cover: which models have the most reports (raw numbers and per-usage-normalized if possible), what types of incidents are most common (hallucination vs. incorrect code vs. security issues), any surprising patterns in the data, and what questions the data raises that we can't answer yet.

Tone: factual, curious, honest about limitations. Not triumphant. Not "we told you so." Just "here's what the data shows." Let readers draw their own conclusions.

- [ ] Blog post drafted by day 25
- [ ] Reviewed by at least one external researcher for accuracy
- [ ] Published by day 30

### Operations

**Support response times.** Track every support interaction. Average response time must stay under 24 hours for critical issues, 48 hours for everything else. If the team is overwhelmed, bring on a volunteer moderator from the early community.

**Uptime target.** 99.5% for the API, 99% for the dashboard. Track downtime in minutes, not percentages. Every minute of downtime during the first 30 days costs trust.

**Moderation pipeline.** By day 30, the moderation queue should be processing submissions within 2 hours on average. If it's consistently over 4 hours, hire a part-time moderator or recruit trusted community members.

- [ ] Weekly ops report published internally (uptime, response times, queue depth)
- [ ] On-call rotation stable and sustainable (no single person covering more than 3 nights/week)
- [ ] Monitoring alerts tuned (no alert fatigue, no missed real issues)

---

## 2. Days 31-60: Build Momentum

The novelty of launch has worn off. Press coverage has stopped. The people using MIR now are using it because it's actually useful, not because it's new. This is when we build the flywheel: more data attracts more users attracts more data.

### Submission Milestone: 5,000 Validated Incidents

This is the number where the dataset starts becoming genuinely useful for research. At 5,000 incidents, you can do meaningful statistical analysis. You can compare models with some confidence. You can spot trends over time. The dataset becomes a resource, not just a collection.

**Growth drivers**: CLI v1.1 improvements should reduce friction. The first blog post should bring in researchers who hadn't heard of MIR. Word of mouth from early adopters. Possibly a Hacker News or Reddit front-page moment (don't plan on it, but be ready for the traffic spike if it happens).

**If we're behind pace**: 5,000 by day 60 means roughly 65 validated submissions per day. If we're averaging under 40/day by day 45, we need to accelerate. Options: partner with a developer community (DevRel outreach), ship CLI integrations for more agents (Windsurf, Continue, etc.), or lower the friction of submission even further (one-click submit, auto-detection of common incident patterns).

### First Partnership Announcement

By day 60, MIR should have at least one formal partnership. This could be with a university research lab (using MIR data for AI safety research), a developer tool company (integrating MIR reporting into their workflow), or an AI safety organization (cross-promoting, sharing data, co-authoring research).

The partnership doesn't need to be huge. It needs to be legitimate. One respected institution saying "we use MIR data" is worth more than ten startups adding our logo to their integrations page.

**Target partners to approach by day 35:**

University labs doing AI safety or ML reliability research. These groups need real-world failure data and currently don't have a good source. MIR fills a gap for them. Approach with: "We have N thousand incident reports. Would your lab find this dataset useful for research? We can provide API access and collaborate on analysis."

Developer tool companies with adjacent products. Companies building code review tools, CI/CD platforms, or developer productivity tools. The pitch: "Your users are already experiencing AI model failures. Let them report to MIR directly from your tool."

AI safety organizations (MIRI, ARC, CAIS, Partnership on AI). These groups care about the mission. The pitch: "We're building the public record. Here's our data. How can we work together?"

- [ ] Partnership outreach list created by day 35
- [ ] At least 5 conversations initiated by day 45
- [ ] At least 1 partnership signed by day 60
- [ ] Partnership announcement published

### First Enterprise Conversation

MIR is a nonprofit, but enterprises will want to use the data. By day 60, at least one enterprise company should have expressed interest in MIR data for their own model evaluation, vendor selection, or risk assessment processes.

We're not selling anything yet. We're listening. What do enterprises want from MIR? Bulk data access? Custom reports? Private submission channels for their internal incidents? This information shapes the sustainability model.

- [ ] Enterprise interest tracking spreadsheet created
- [ ] At least 3 inbound enterprise inquiries documented
- [ ] At least 1 enterprise discovery call completed
- [ ] Findings shared with board for sustainability model discussion

### Product Development

**CLI v1.2 scope.** Based on 60 days of real usage data, v1.2 should address: additional agent integrations (expand beyond the initial four), improved incident categorization (the taxonomy will need refinement based on actual submissions), and any performance issues surfaced at scale.

**Dashboard v2 planning.** The launch dashboard is functional. Dashboard v2 should be useful for researchers: better filtering, comparison views, data export, API access for programmatic queries. Scope this based on what researchers actually ask for during partnership conversations.

**Data quality improvements.** By day 60, review the moderation data. What percentage of submissions are rejected? Why? Are there patterns in low-quality submissions that could be caught by better CLI-side validation? Are there false positives in the automated quality checks?

- [ ] CLI v1.2 scope defined by day 50
- [ ] Dashboard v2 requirements gathered from researcher feedback
- [ ] Data quality analysis completed and shared with team

---

## 3. Days 61-90: Prove Value

This is the window where MIR either becomes essential infrastructure or starts fading. The goal: produce something with MIR data that couldn't exist without MIR. An insight, a report, a finding that changes how people think about AI model quality. Prove that this data matters.

### Submission Milestone: 10,000 Validated Incidents

The headline number. 10,000 real, validated reports. At this scale, MIR's dataset is arguably the largest public collection of real-world AI model failure data. That's the kind of claim that gets cited in papers, referenced by journalists, and used by policymakers.

**Growth trajectory.** Getting from 5,000 to 10,000 in 30 days means roughly 165 submissions per day. This requires a growing, active community. The flywheel needs to be spinning: data attracts researchers, research attracts press, press attracts developers, developers submit data.

**If we're behind pace**: If we're at 7,000 by day 80, we can still hit 10,000 with a push. Run a "data sprint" event: partner with developer communities, host a virtual event, make it easy for people to submit their backlog of incidents. If we're under 6,000, we need to have an honest conversation about growth strategy and potentially extend the timeline.

### First Intelligence Report

This is MIR's flagship deliverable. Not a blog post. A proper report. 15-25 pages. Data-driven. Peer-reviewed by at least two external researchers before publication.

**Report Structure**

The report should open with an executive summary that any tech journalist or policy analyst can understand in 2 minutes. Then dive into the data: total incidents, breakdown by model, breakdown by incident type, trends over 90 days, comparison across providers.

The interesting section is the analysis. What patterns emerge? Are certain models consistently failing in specific ways? Are some incident types getting more or less common over time? Is there a correlation between model size and certain failure modes? Does provider matter more than model for certain categories?

The report should end with clear, specific recommendations. Not vague "AI companies should do better." Concrete: "Model X shows a statistically significant higher rate of security-relevant code generation failures compared to Model Y. We recommend developers using Model X enable additional security review for generated code."

**Publication strategy.** Release the report as a PDF on mir.dev. Publish a blog post summary. Send to all press contacts. Share the dataset (anonymized, CC-BY-4.0) alongside the report so anyone can verify the analysis.

- [ ] Report outline completed by day 65
- [ ] Data analysis completed by day 75
- [ ] External review completed by day 85
- [ ] Report published by day 90

### Grant Applications Submitted

MIR's sustainability depends on funding that doesn't compromise independence. By day 90, at least three grant applications should be submitted to foundations that fund AI safety, public interest technology, or open-source infrastructure.

**Target Funders**

Open Philanthropy: Funds AI safety research and infrastructure. MIR fits squarely in their scope. The ask: operational funding for year one plus research staff.

Mozilla Foundation: Funds trustworthy AI initiatives. MIR's open-source CLI and public data registry align with their mission.

Patrick J. McGovern Foundation: Funds responsible AI projects. Strong fit for MIR's public accountability angle.

NSF (National Science Foundation): Research grants for AI reliability and safety. The intelligence reports position MIR as a research output, not just a tool.

Ford Foundation: Funds public interest technology. MIR as civic infrastructure for AI accountability.

Each application takes 2-4 weeks to prepare properly. Start drafting at day 60. The first intelligence report serves as evidence of MIR's value in every application.

- [ ] Grant prospect research completed by day 65
- [ ] Three applications drafted by day 80
- [ ] At least three applications submitted by day 90
- [ ] Board notified of all submissions and expected timelines

### Organizational Development

**Hiring plan.** By day 90, MIR should have a clear picture of what roles are needed next. At minimum: a full-time community manager (if not already hired), a data analyst/researcher (to produce the intelligence reports), and potentially a part-time DevRel person. The hiring plan gets presented to the board alongside grant applications.

**Advisory board.** By day 90, assemble an advisory board of 5-7 people with credibility in AI safety, open-source infrastructure, or developer tools. These aren't governance roles. They're names that lend credibility and people who can open doors. Approach them during the 60-day partnership outreach.

**Sustainability model draft.** Based on enterprise conversations, researcher needs, and funding landscape, draft a sustainability model for year 2 and beyond. This isn't a business plan. It's a realistic assessment of how MIR funds itself while maintaining independence. Options to evaluate: foundation grants (primary), enterprise data subscriptions (if demand exists), sponsored research (with conflict-of-interest safeguards), government contracts (AI safety agency interest).

- [ ] Hiring plan presented to board by day 85
- [ ] Advisory board: 5+ confirmed members by day 90
- [ ] Sustainability model draft shared with board by day 90

---

## 4. Tracking and Accountability

### Weekly Scorecard

Every Monday morning, the Launch Lead publishes a scorecard to the team:

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Total validated incidents | [phase target] | | |
| New registrations (week) | | | |
| CLI installs (week) | | | |
| Average submission-to-validation time | < 2 hours | | |
| API uptime | 99.5% | | |
| Support response time (avg) | < 24 hours | | |
| Open GitHub issues | | | |
| Press mentions (week) | | | |

### Monthly Board Report

At day 30, 60, and 90, the Executive Director presents to the board:

1. Metrics against targets (with honest assessment of misses)
2. Key decisions made and rationale
3. Risks and mitigation status
4. Budget burn rate vs. plan
5. Next 30-day priorities
6. Go/no-go recommendation for next phase (see [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md))

### Course Correction Protocol

If any major milestone is missed (submission targets, partnership, report), the response is:

1. Identify why within 48 hours (data, not speculation)
2. Draft revised plan within 1 week
3. Present to board with options and recommendation
4. Execute revised plan immediately upon approval

Do not wait for the monthly report to surface problems. If something is off track, flag it the day you see it. Optimism is not a strategy.

---

*Cross-references: [01_Pre_Launch_Checklist.md](01_Pre_Launch_Checklist.md) | [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md)*

---

**MIR | Model Incident Registry**
*The CVE for AI Model Behavior*
