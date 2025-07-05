# Model Incident Registry (MIR) — Retention Strategy

**Document:** 14_Customer_Experience / 05_Retention_Strategy
**Version:** 1.0
**Date:** March 2026
**Status:** Active

---

## Table of Contents

1. [Overview](#1-overview)
2. [The Core Retention Problem](#2-the-core-retention-problem)
3. [Contributor Retention](#3-contributor-retention)
   - 3.1 [Lifecycle Stages](#31-contributor-lifecycle-stages)
   - 3.2 [Recognition System](#32-recognition-system)
   - 3.3 [Badge Program](#33-badge-program)
   - 3.4 [Leaderboards](#34-leaderboards)
   - 3.5 [Research Credit](#35-research-credit)
   - 3.6 [Status Notifications](#36-status-notifications)
   - 3.7 [CLI Engagement Mechanics](#37-cli-engagement-mechanics)
   - 3.8 [Churn Detection and Re-engagement](#38-churn-detection-and-re-engagement)
   - 3.9 [Quality Feedback Loop](#39-quality-feedback-loop)
4. [Enterprise Retention](#4-enterprise-retention)
   - 4.1 [Lifecycle Stages](#41-enterprise-lifecycle-stages)
   - 4.2 [Renewal Cycle Management](#42-renewal-cycle-management)
   - 4.3 [ROI Reporting](#43-roi-reporting)
   - 4.4 [Quarterly Business Reviews](#44-quarterly-business-reviews)
   - 4.5 [Expansion Triggers](#45-expansion-triggers)
   - 4.6 [Churn Risk Signals](#46-churn-risk-signals)
   - 4.7 [Save Plays](#47-save-plays)
5. [Provider Retention](#5-provider-retention)
   - 5.1 [Lifecycle Stages](#51-provider-lifecycle-stages)
   - 5.2 [Trust Maintenance](#52-trust-maintenance)
   - 5.3 [Early Access Program](#53-early-access-program)
   - 5.4 [Relationship Management](#54-relationship-management)
   - 5.5 [Value Demonstration](#55-value-demonstration)
   - 5.6 [When a Provider Threatens to Leave](#56-when-a-provider-threatens-to-leave)
6. [Retention Metrics and Targets](#6-retention-metrics-and-targets)
7. [Cross-References](#7-cross-references)

---

## 1. Overview

Retention is the hardest part of building MIR. Getting someone to install the CLI and submit one report is a solved problem. Getting them to come back, submit accurately, and care about quality over months and years, that's the actual work.

MIR has three distinct user types, and they churn for completely different reasons. Contributors stop reporting because they don't see the impact. Enterprise customers stop renewing because they can't quantify the value. Providers disengage when they feel the process is unfair or unpredictable. Each group needs its own retention playbook.

This document lays out concrete tactics for each group, the lifecycle stages where those tactics apply, and the signals that tell us when someone is about to leave. Every tactic here should connect back to the user experience principles in [01_UX_Principles.md](01_UX_Principles.md) and the onboarding work in [02_Onboarding_Flows.md](02_Onboarding_Flows.md). Retention starts the moment someone first touches MIR, not when they're already halfway out the door.

---

## 2. The Core Retention Problem

Open-source tools have notoriously bad retention. The median contributor to any public project submits once, never returns, and tells nobody. Most maintainers have learned to treat first-time contributors as one-time events unless specific systems are in place to pull them back.

MIR's situation is worse than average in one specific way: the value of the registry depends directly on the consistency and volume of reports. A CVE database with sporadic submissions is nearly useless. We need people to report regularly, not just once. That creates a retention requirement that goes beyond typical open-source dynamics.

At the same time, we have an advantage most open-source tools don't. Reporting a bug in a software project feels thankless. Reporting an AI model incident through MIR produces something visible, citable, and potentially consequential. When a developer's MIR report gets acknowledged by Anthropic or referenced in a research paper, that means something. The retention strategy is built around making that meaning visible and persistent.

For enterprise customers, retention is simpler but the stakes are higher per account. A single enterprise churn can represent $12,000-$50,000 in lost annual revenue. The tactics there are standard B2B customer success, executed consistently.

For providers, retention is almost entirely about trust. Once a provider believes MIR is operating with genuine independence and fair methodology, the relationship tends to be stable. The risk is a single high-profile incident where they feel blindsided. Prevention is the strategy.

---

## 3. Contributor Retention

### 3.1 Contributor Lifecycle Stages

**Stage 1: New Contributor (days 1-7)**

The goal in the first week is a single successful submission. Not ten. One. The onboarding flow in [02_Onboarding_Flows.md](02_Onboarding_Flows.md) covers the mechanics, but retention at this stage is about making the first submission feel rewarding, not bureaucratic.

Tactics:
- Immediate acceptance confirmation with the assigned MIR ID ("Your report is MIR-2025-1203. It's now in review.")
- Welcome email within 1 hour of first submission. Plain text, no marketing. Explains what happens next and links to the contributor profile they now have.
- If the submission is rejected, the rejection message goes out within 24 hours with specific reasons and an invitation to resubmit. Never a form letter.

Target: 60% of first-time submitters make a second submission within 30 days.

**Stage 2: Active Contributor (months 1-6)**

Someone who's submitted 2-10 times and engaged with at least one badge or notification. This is where streak mechanics and recognition start to matter.

Tactics:
- Badge unlocks sent via CLI notification and email. The First Submission badge ships with the welcome email. The 10 Reports badge triggers a small celebration in the CLI output.
- Status notifications fire whenever anything happens to their reports: accepted, rejected, acknowledged by provider, referenced in research. See section 3.6.
- Monthly digest email summarizing the contributor's own stats (submissions, acceptance rate, models covered) and notable activity in the registry that month.

Target: 40% of active contributors maintain monthly submission activity through their sixth month.

**Stage 3: Core Contributor (6+ months, 20+ submissions)**

This is the top tier. People who've built a consistent practice around MIR reporting. They're likely to be developers who've integrated the CLI hooks into their workflow and report automatically through their existing coding sessions.

Tactics:
- Named on the annual "State of AI Incidents" contributor list if they opt in.
- Early access to draft research reports before publication, with opportunity to provide feedback.
- Access to a private contributor Discord channel where the MIR team shares context about methodology decisions and upcoming changes.
- Invitation to participate in methodology review panels (twice a year, small group, async-friendly).

Target: Retain 80% of core contributors year over year.

**Stage 4: Lapsed Contributor**

Someone who was active and went quiet. The re-engagement sequence is in section 3.8.

---

### 3.2 Recognition System

Every contributor gets a public profile at `registry.mir.org/contributors/<username>`. The profile shows:

- Total submissions
- Acceptance rate (shown as a quality score, not a raw percentage, to avoid discouraging newer contributors with lower rates)
- Models covered (which model families they've reported on)
- Specialization tags (automatically assigned based on report categories: hallucination, context handling, tool use, safety, etc.)
- Active badge collection
- Member since date
- Optional: real name or organization affiliation if they choose to display it

Profiles are opt-out, not opt-in. By default every contributor has one. The rationale: making profiles opt-in creates a friction point that most people won't bother with, and an empty recognition system is useless. Contributors who don't want a public profile can disable it with a single CLI command (`mir profile --private`).

The profile serves two purposes. It gives contributors something concrete to point to, a body of work that's verifiable and citable. And it gives the community a way to see who the trusted voices are, which builds the social layer that keeps people engaged.

---

### 3.3 Badge Program

Badges are the lightest-weight recognition mechanic and the easiest to trigger early in the contributor journey. They're not gamification for its own sake. Each badge marks a real milestone.

**Milestone badges:**
- **First Report** — First accepted submission
- **10 Reports** — Tenth accepted submission
- **50 Reports** — Fiftieth accepted submission
- **100 Reports** — Hundredth accepted submission. This one gets a mention in the monthly newsletter.

**Quality badges:**
- **Quality Reporter** — 90%+ acceptance rate over at least 15 submissions
- **Detailed Reporter** — Consistent use of reproduction steps, expected vs. actual behavior, and context fields in at least 20 submissions
- **Verified Reporter** — At least 5 reports independently verified by a second contributor

**Coverage badges:**
- **Multi-Model Reporter** — Submitted reports on 5+ distinct model families
- **Multi-Provider Reporter** — Submitted reports covering 3+ distinct providers
- **Cross-Tier Reporter** — Reports spanning both flagship and smaller/open-weight models

**Impact badges:**
- **First to Report** — First contributor to report an incident that later received multiple independent confirmations
- **Acknowledged Report** — At least one report acknowledged by a model provider
- **Research Referenced** — At least one report cited in a published MIR research document
- **Registry Milestone** — Report submitted during a significant registry milestone (first 1,000 reports, etc.)

**Streak badges:**
- **Monthly Contributor** — At least one accepted submission per month for 3 consecutive months
- **Quarterly Contributor** — At least one accepted submission per month for 12 consecutive months

Badge images are simple, clean SVGs that can be embedded in GitHub READMEs or personal sites. Format: `https://badge.mir.org/<username>/<badge-slug>.svg`. This is a deliberate choice. If contributors can show badges on their GitHub profiles, the badges do external marketing on MIR's behalf.

---

### 3.4 Leaderboards

Leaderboards are opt-in. The CLI registration process asks once whether the contributor wants to appear on leaderboards. Default is no. Contributors can change this at any time with `mir profile --leaderboard on/off`.

Two leaderboards run in parallel:

**Monthly leaderboard** — Resets on the first of each month. Ranked by accepted submissions that month. Top 10 get a callout in the monthly newsletter. This creates fresh opportunities for newer contributors to appear at the top without lifetime contributors permanently occupying all positions.

**All-time leaderboard** — Career totals. Ranked by a composite score that weights quality (acceptance rate) and volume (total accepted submissions) roughly 40/60. Raw volume alone shouldn't win if quality is consistently poor.

Both leaderboards also offer sortable sub-views: by quality score alone, by model coverage breadth, and by most "First to Report" badges. This lets contributors with different reporting styles see themselves at the top in at least one dimension.

One rule that doesn't bend: leaderboards never show data that contributors haven't explicitly opted into sharing. No exceptions for any reason.

---

### 3.5 Research Credit

MIR publishes an annual "State of AI Incidents" report covering trends, notable incidents, model family comparisons, and methodology updates. This is the flagship publication and the primary mechanism for external credibility (see [03_Support_Documentation.md](03_Support_Documentation.md) for how the report feeds into support and [07_Feedback_and_Improvement.md](07_Feedback_and_Improvement.md) for how contributor feedback shapes it).

Contributors whose reports are directly cited in the annual report get credited by name or handle, their choice, in the acknowledgments section. Contributors whose reports appear in smaller research outputs (quarterly incident summaries, model comparison briefs) get credited in those documents as well.

For contributors who've made particularly significant contributions, the team sends a personal note when the report goes public, not a template, an actual message explaining what their specific reports contributed to the analysis. This takes about 20 minutes per person for the team to write and has a measurably higher retention effect than any automated mechanic.

If a contributor's report is cited externally, in a news article, academic paper, or policy document, MIR tracks this and notifies the contributor. "Your report MIR-2025-0391 was cited in a Stanford HAI working paper published this week. Here's the link." That notification costs nothing to send and is extraordinarily effective at keeping contributors engaged.

---

### 3.6 Status Notifications

This is the single highest-impact retention mechanic in the contributor program. The reason people stop reporting is usually that they don't see what happens to their reports. They submit, get an acceptance confirmation, and then nothing. The report disappears into the registry and they have no idea if it mattered.

Status notifications close that loop. Every significant state change on a report generates a notification, delivered via email and optionally via CLI output on next invocation.

The notification states:
- **Submitted** — Immediate. Confirmation with MIR ID.
- **Accepted** — Within 48 hours of submission. Includes which category it was classified under.
- **Rejected** — Within 48 hours. Includes specific rejection reason and guidance. See section 3.9.
- **Duplicate confirmed** — If the report is marked as a confirmed duplicate of an earlier report, the contributor gets notified and shown the earlier report. They also get partial credit for independent confirmation.
- **Independently confirmed** — When a second contributor submits a substantially similar report, both contributors get notified. "Your report MIR-2025-0847 has received independent confirmation."
- **Provider acknowledged** — When a model provider acknowledges the incident described in the report, all contributing reporters are notified. This notification gets highlighted in the CLI output. "Your report MIR-2025-0847 was acknowledged by OpenAI." This is the one that gets screenshotted and shared.
- **Provider resolved** — When the provider marks the underlying issue as fixed or addressed.
- **Research referenced** — When any MIR publication cites the report.
- **External citation** — When MIR detects or is notified of an external citation.

Contributors can configure which notifications they receive. The default is all of them. The only notification that can't be disabled is the initial submission confirmation, which is a receipt, not a notification.

---

### 3.7 CLI Engagement Mechanics

The CLI is where most contributors spend their time with MIR. It's where reports get submitted, where their current stats are visible, and where lightweight engagement mechanics can surface without being intrusive.

**Streak tracking.** The CLI tracks weekly submission activity and displays a streak counter in the output header when invoked. "Week 4 of consistent reporting. You're building reliable data." The messaging stays low-key, not the aggressive streak mechanic that makes apps feel like slot machines. If a contributor breaks a streak, no guilt trip, no dramatic message. Just a neutral reset.

**Progress to next badge.** When a contributor runs `mir status`, the output shows progress toward the next badge they haven't earned yet. "Quality Reporter badge: 87% acceptance rate over 12 submissions. Need 3 more accepted submissions to qualify." Simple progress indicator. No pop-ups, no animations.

**Personal impact summary.** Running `mir stats --me` produces a summary of the contributor's personal data: total submissions, acceptance rate, models covered, badges earned, most recent provider acknowledgment if any, and a count of how many times their reports have been cited. This should feel like a genuine record of work done, not a gamification dashboard.

**Quiet mode.** Any contributor can run `mir config --quiet` to suppress all in-CLI engagement output and receive only bare confirmations. Some developers find the recognition mechanics annoying. That's fine. Quiet mode should be one command and should stay off unless the user sets it back.

---

### 3.8 Churn Detection and Re-engagement

**30-day silence:** Contributor had at least 2 submissions in prior 60 days, now has zero in 30 days. Triggers a single lightweight email. Subject line is something like "Anything new from your AI sessions?" Body is short: three sentences, links to their profile showing their current stats, asks if there's anything we can improve in the submission experience. No pressure. No guilt. One email.

**90-day silence:** Full stop in reporting from someone who was previously active. Email goes out with a summary of what's changed in the registry since their last submission. New features added to the CLI, notable incidents reported by the community, any provider acknowledgments that came in during their absence. The frame is "here's what you missed and what's changed," not "we want you back." Practical, not emotional.

**180-day silence:** Final re-engagement attempt. Short email acknowledging they may have moved on, noting their profile and badges remain active, and leaving the door open. Then stop. No further automated outreach. A contributor who hasn't submitted in six months and hasn't responded to three emails has left, and continuing to message them is just spam.

**Reactivation:** When a lapsed contributor submits again after more than 60 days of silence, the CLI acknowledges the return. "Welcome back. Your profile and badges are right where you left them." No fanfare, just confirmation that their history persisted and they're picking up where they stopped.

---

### 3.9 Quality Feedback Loop

Rejection is the primary churn driver for new contributors. Being rejected without explanation feels arbitrary and discouraging. Being rejected with clear, specific, actionable guidance feels like being taught something.

Every rejected submission gets a rejection message that includes:

**The reason, specifically.** Not "insufficient detail" but "this report doesn't include reproduction steps. Without a way to reproduce the behavior, we can't verify it independently. Here's what a reproduction step looks like in a similar accepted report: [link]."

**What would make it acceptable.** Concrete guidance. "Add the exact prompt you used, the model's exact response, and what you expected instead. Then resubmit using `mir resubmit MIR-2025-XXXX`."

**Whether the underlying incident might still be reportable.** Sometimes a submission is rejected not because the incident wasn't real but because it was reported incompletely. The rejection message should distinguish between "this report is unpublishable as written" and "this incident doesn't qualify for the registry." They're different situations and contributors shouldn't conflate them.

Rejected reports can be resubmitted with a direct reference to the original. The CLI command `mir resubmit <MIR-ID>` opens the original report pre-populated so the contributor can edit and resubmit without starting over. This matters. Starting over from scratch after a rejection is a significant friction point.

Contributors with a pattern of rejected reports (more than 50% rejection rate over 10+ submissions) get a personal outreach from the contributor success team, not a rejection template. The goal is to understand whether they're misunderstanding the submission criteria, targeting an edge case the criteria don't handle well, or struggling with the CLI tool itself. The fix is different in each case.

---

## 4. Enterprise Retention

### 4.1 Enterprise Lifecycle Stages

**Stage 1: Onboarding (months 1-3)**

The risk here is under-utilization. A team that doesn't integrate MIR API access into their actual workflow in the first 90 days probably won't renew. The onboarding checklist in [02_Onboarding_Flows.md](02_Onboarding_Flows.md) addresses the mechanics, but the retention piece is ensuring the customer success manager (CSM) stays close during this period.

Tactics:
- Week 1 check-in call. Technical, not sales. Make sure the API keys are working and the team knows how to pull the data they need.
- Week 4 review. CSM looks at actual API usage data and calls out anything surprising. If usage is low, understand why before month 2.
- Month 3 milestone review. First formal look at ROI data. If the customer can't articulate value received by month 3, renewal is at risk.

Target: 80% of enterprise accounts show active API usage by day 30.

**Stage 2: Established (months 3-12)**

The team is using MIR consistently, the CSM relationship is stable, and the account is generating monthly usage data worth reporting back. This is the steady state.

Tactics:
- Monthly automated ROI report (see section 4.3)
- Quarterly business review in months 3, 6, and 9 (see section 4.4)
- Proactive feature communication when MIR ships something relevant to their use case

Target: Monthly API usage increases or holds steady from month 3 through month 12.

**Stage 3: Renewal (months 9-12)**

Renewal conversation starts at month 9. Not month 11. Waiting until month 11 is a sign that the CSM team is reactive, not strategic.

See section 4.2 for the full renewal cycle.

**Stage 4: Expansion**

Accounts that hit usage limits or demonstrate broadening use cases. See section 4.5.

**Stage 5: At-Risk**

Any account showing churn signals. See sections 4.6 and 4.7.

---

### 4.2 Renewal Cycle Management

Month 9 is when the CSM sends the first renewal-oriented communication. It's framed as a planning conversation, not a sales pitch. "We're coming up on your renewal in Q1 and wanted to make sure we have time to discuss your plans and any changes to your needs before then."

The month 9 conversation has three goals. First, confirm the account is getting value (if not, address it now while there's still time to fix something). Second, identify any changes in their use case that would affect the tier they should renew at. Third, surface any concerns before they become cancellation reasons.

Between month 9 and renewal, the CSM conducts one executive business review (distinct from the quarterly business reviews). This one is for the economic buyer, not just the technical user. It covers the annual ROI summary, upcoming roadmap items relevant to their use case, and pricing for the renewal term.

If the renewal conversation reveals concerns the CSM can't resolve independently, escalation to the customer success director happens immediately, not after the renewal is already lost. Waiting is how accounts fall through.

Price increases, if any, get disclosed at the month 9 conversation. Never sprung on a customer at renewal. A customer who learns about a price increase for the first time when the invoice arrives is a customer who doesn't renew.

---

### 4.3 ROI Reporting

Every enterprise account receives a monthly report by the fifth business day of the following month. The report is automated but the data is real.

Standard report sections:
- **Usage summary.** API calls made, data records accessed, incident reports submitted by team members during the period, reports accepted vs. rejected.
- **Coverage metrics.** Which model families the team's queries and submissions covered. Useful for teams trying to maintain comprehensive coverage across their AI tool stack.
- **Notable incidents.** Any incidents in the registry during the period that matched the customer's configured model/provider filters. The incidents they would have missed if they didn't have MIR access.
- **Benchmark comparison.** How their team's acceptance rate and submission volume compare to enterprise account averages. Anonymous, aggregate comparison only.
- **Month-over-month trend.** Simple chart showing API usage and submission activity over the trailing 6 months.

Reports are delivered via email as a PDF and available in the enterprise dashboard. Format should be clean and scannable in under 3 minutes. The person reading this is usually a manager or director who didn't personally use MIR that month but needs to justify the subscription to their finance team.

Quarterly reports expand on the monthly format with a year-to-date rollup and a section on how the customer's reported incidents compare to registry-wide incident patterns for the same models. This section gives the customer analyst-level insight they can actually present internally.

---

### 4.4 Quarterly Business Reviews

QBRs happen at months 3, 6, and 9. They're 45 minutes, not 90. If it can't be said in 45 minutes, something is off.

Agenda:
1. Usage review (10 min) — CSM walks through the quarter's data from the ROI report
2. Customer feedback (15 min) — open floor for the customer to share what's working and what's not
3. Roadmap preview (10 min) — CSM shares upcoming features relevant to this account
4. Action items (10 min) — anything that came out of the feedback section, with owners and dates

The roadmap preview section is deliberate. Customers who feel like their feedback is shaping the product roadmap are significantly more likely to renew than customers who feel like they're buying a static service. If a customer raised a feature request in a prior QBR, the month 9 QBR should confirm whether that request is on the roadmap and when. Even "we looked at it and here's why we didn't prioritize it" is better than silence.

QBR notes are documented in the customer record in the CRM with action items tracked to completion. A QBR where nothing is followed up on is worse than no QBR. It signals that MIR doesn't actually listen.

If the customer cancels or reschedules a QBR three or more times, that's a churn signal, not a scheduling issue. See section 4.6.

---

### 4.5 Expansion Triggers

Enterprise tiers are sized by API call volume, data access scope, and team seat count. Expansion happens when a customer outgrows their current tier.

The CSM monitors usage against tier limits monthly. The trigger point for an expansion conversation is 80% of any tier limit. At 80%, the CSM sends a data-backed email noting the usage trend and projecting when they'll hit the limit. The conversation is framed as planning ahead, not as an upsell.

Example: "Based on your API usage trend over the last three months, you'll likely hit your monthly call limit around the middle of Q3. Here are your options: optimize the query patterns your team is using (we can help with this), or move to the next tier, which increases your limit to X and also adds Y and Z that your team hasn't had access to yet."

New use cases are also expansion triggers. If a customer starts asking about features in a tier above their current one, that's a natural upgrade conversation. The CSM tracks these questions and follows up within the week, not at the next QBR.

Expansion conversations should never feel like pressure. If the customer decides to stay on their current tier and optimize their usage instead, the CSM helps them do that, without making them feel like second-class customers.

---

### 4.6 Churn Risk Signals

The CSM reviews each account's health signals weekly. The risk model isn't sophisticated, it's just consistent attention.

High-risk signals (any one of these should trigger an immediate CSM action):
- API usage drops 50%+ month over month
- Zero API usage in current month when prior months showed consistent activity
- Team seat count drops (people are leaving the team or being removed from MIR)
- Three or more cancelled or rescheduled QBRs
- Support ticket volume spikes (usually means something is broken or confusing)
- Primary champion leaves the company (loss of internal sponsor)
- Customer publicly criticizes MIR methodology on social media or in a community forum

Medium-risk signals (flag for discussion in next weekly CSM team meeting):
- Submission quality declining (high rejection rate)
- No new team members added in 3+ months at an account that was previously growing
- Customer hasn't opened the monthly ROI report in two consecutive months
- No response to the month 9 renewal outreach within two weeks

When a high-risk signal fires, the CSM reaches out within 48 hours. Not with a check-in email. With a direct "I noticed X and wanted to understand if something's changed" message, followed by a call within the week.

---

### 4.7 Save Plays

For accounts that have explicitly raised cancellation or are clearly non-responsive, the save play escalates beyond the CSM.

**Step 1: CSM direct conversation.** Understand the actual reason for potential cancellation. Is it value (not seeing ROI), budget (cost reduction initiative), technical (something isn't working), or strategic (their AI model usage is changing)? The fix is completely different in each case.

**Step 2: Executive sponsor call.** If the CSM conversation doesn't resolve the issue, the customer success director or executive director joins a call. This is reserved for accounts above $10,000 ARR. The message is that MIR leadership is paying attention to this account.

**Step 3: Custom offer.** If the cancellation reason is budget, and the account is otherwise healthy and high-value, a custom pricing arrangement can be offered. This is not a standing discount. It's a negotiated accommodation for a specific situation, documented with an expiration date and a reason.

**Step 4: Feature fast-track.** If the cancellation reason is a specific missing capability, and that capability is already on the roadmap, the CSM can commit to a delivery timeline and ask if that changes the renewal decision. This only works if the commitment is real. Promising a feature and not delivering it is worse than not making the promise.

**What we don't do in save plays:** We don't make editorial concessions, we don't change methodology to accommodate a single customer, and we don't offer free access that isn't tied to a legitimate trial or promotional structure. Independence is the product. Compromising it to save a customer destroys the value proposition for everyone else.

---

## 5. Provider Retention

### 5.1 Provider Lifecycle Stages

**Stage 1: New Provider Partner (months 1-3)**

The first three months define the relationship tone. Providers are skeptical of MIR at the start, and reasonably so. They're considering participating in a registry that will publish critical information about their models. The onboarding experience needs to make them confident that the process is fair, consistent, and professional.

Tactics:
- Named relationship manager assigned before the first conversation
- Methodology walkthrough: detailed explanation of how incidents are classified, what evidence is required, and how providers can engage with active reports
- First incident briefing scheduled before any MIR reports about their models go public
- Introduction to the 48-hour advance notice process

**Stage 2: Established Partner (3+ months)**

A provider who has been through at least one advance notice cycle and one public release of reports about their models. At this point, they understand the process and the question is whether they find it valuable or just necessary.

Tactics:
- Quarterly insight summaries (see section 5.5)
- Methodology transparency access
- Regular relationship check-ins

**Stage 3: Strategic Partner**

Providers who actively engage with MIR data, have acknowledged incidents publicly, and are visible participants in MIR's independent oversight function. These relationships are stable and valuable to both parties.

---

### 5.2 Trust Maintenance

Trust is the entire relationship with providers. Without it, they disengage from the advance notice process, stop acknowledging reports, and eventually try to discredit MIR publicly. With it, the relationship is professionally productive and occasionally even collaborative.

Trust maintenance is straightforward in principle and requires consistent execution in practice.

**Equal methodology application.** Every provider's models are evaluated by the same criteria. No exceptions for large providers, no exemptions for small ones. When a major provider's flagship model produces an incident, it gets classified the same way a smaller provider's model would. This sounds obvious. Maintaining it under actual pressure, when a large provider's legal team is asking questions, is where it gets hard.

**Transparent classification.** Providers can request an explanation of how any report about their models was classified. The methodology documentation is public, but providers can also submit formal questions about specific classification decisions. MIR responds to these within 5 business days with a written explanation. If a classification was wrong, we correct it and publish a correction note.

**No editorial surprises.** Providers should never learn about a report through a news article, social media post, or external researcher. If that happens, something has broken in the advance notice process and it needs to be fixed immediately.

**Consistent communication cadence.** Providers hear from their relationship manager at least monthly, even when there's nothing urgent to discuss. Silence from MIR creates space for anxiety. A brief monthly "here's what's active, here's what's coming" message keeps the relationship grounded.

---

### 5.3 Early Access Program

Providers receive all MIR reports about their models 48 hours before those reports become public. This is a standing feature of provider partner status, not a negotiated perk.

The 48-hour window serves two purposes. It gives providers time to prepare a response if they want to issue one. And it gives them the opportunity to flag factual errors, not editorial disagreements, before publication.

The process:
1. Report finalized by MIR editorial team
2. Delivered to provider relationship manager via secure email with embargo notice
3. Provider has 48 hours to respond with factual corrections or acknowledgment
4. MIR reviews any corrections, makes changes if warranted, publishes the report at the embargo expiration
5. If provider submits an acknowledgment, it's appended to the published report with clear labeling

What providers can do in the 48-hour window: point out factual errors, submit an official acknowledgment or comment, flag if they believe they're being treated differently than other providers on the same issue.

What they cannot do: delay publication beyond 48 hours, request removal of accurate information, request changes to classification that are actually editorial decisions. These requests are declined politely but firmly, with an explanation of why.

---

### 5.4 Relationship Management

Each provider partner is assigned a named relationship manager within MIR. This person is their primary point of contact, attends their advance notice calls, tracks their concerns, and escalates internally when needed.

Relationship managers don't rotate frequently. Consistency matters. A provider who has spent six months building a working relationship with one MIR contact shouldn't have to restart that relationship because of an internal reassignment.

Provider relationship managers conduct a formal review of each relationship quarterly. The review covers:
- Any classification disputes and how they were resolved
- Acknowledgment rate (what percentage of their advance-noticed reports resulted in an acknowledgment)
- Any feedback from the provider about the process
- Any concerns the MIR team has about the relationship's health

Results of the quarterly review are shared internally and used to improve provider-facing processes. If a pattern of disputes suggests the classification criteria need clarification for a particular type of incident, that's a signal for the methodology team, not just a relationship problem.

---

### 5.5 Value Demonstration

Providers participate in MIR because it's becoming an expected part of operating in the AI model space, and because the data has genuine value for their model improvement programs. The relationship manager's job is to make sure providers can see that value clearly.

Quarterly insight summaries include:
- Distribution of incident types for their models vs. registry-wide averages
- Incident trend data (are reports about their models increasing or decreasing over time, and in which categories)
- Comparison of their acknowledgment and resolution rate against anonymized provider-wide averages
- Any emerging patterns in the data that may not have surfaced in their internal feedback channels

This data is only available through MIR. Providers can't get it from their own user feedback systems because most users don't file structured incident reports. The registry aggregates and classifies signals that providers would otherwise miss entirely.

The relationship manager presents this data in a brief quarterly call, about 30 minutes. The goal is to make the provider's team feel like MIR is a source of intelligence about their models, not just a source of public criticism.

---

### 5.6 When a Provider Threatens to Leave

This happens when a provider believes they've been treated unfairly, when a high-profile report creates public relations pressure, or when their legal team gets involved and advises disengagement.

The process:

**Step 1: Listen without conceding.** The relationship manager schedules a call within 24 hours. The goal is to understand exactly what the provider believes happened wrong. This is a listening call, not a negotiation call.

**Step 2: Internal review.** After the call, the relationship manager escalates to the executive director. Together they review every interaction with the provider over the prior 90 days, every report that's been filed about their models, every communication. The question is whether any editorial concessions are warranted. Usually they're not.

**Step 3: Response.** The executive director calls the provider's counterpart. The response explains MIR's findings from the internal review. If a classification error was made, it gets corrected and the correction is published. If no error was made, the executive director explains this clearly and professionally.

**Step 4: No editorial concessions.** If the provider wants a report changed because the accurate information makes them look bad, the answer is no. This is communicated without apology. "Our methodology requires us to publish accurate, classified incident data. We've reviewed the report and the classification is correct. We understand this is frustrating."

**Step 5: Document and monitor.** Whether the provider stays or goes, the entire interaction is documented. If they disengage, the methodology and classification decisions that led to the dispute are reviewed in the next methodology review cycle to see if any clarification or improvement is warranted.

A provider leaving the advance notice program doesn't remove their models from the registry. MIR reports on publicly observable behavior of publicly available AI models. Provider participation is voluntary, but MIR's editorial independence is not contingent on it.

---

## 6. Retention Metrics and Targets

These metrics are tracked by the customer success and community teams. Monthly reporting to leadership. Annual targets set during budget cycle.

**Contributor metrics:**
- Month-1 retention rate (submitted twice within 30 days of first submission). Target: 60%
- Month-6 active rate (at least one submission per month for 6 months). Target: 40%
- Core contributor year-over-year retention (20+ lifetime submissions). Target: 80%
- Rejection-to-resubmission rate (what percentage of rejected reports get resubmitted). Target: 35%
- Streak length median (active contributors). Target: 6 weeks
- Churn sequence open rate (30/90/180-day re-engagement emails). Target: 25%/15%/8%

**Enterprise metrics:**
- Gross revenue retention rate. Target: 90%
- Net revenue retention rate (accounting for expansion). Target: 105%
- QBR completion rate. Target: 85%
- Active API usage by month 30. Target: 85% of accounts
- Expansion rate (accounts moving to a higher tier). Target: 20% annually
- At-risk account save rate. Target: 50% of formally identified at-risk accounts

**Provider metrics:**
- Provider acknowledgment rate (advance-noticed reports that result in acknowledgment). Target: 30%
- Advance notice dispute rate (reports where provider disputes classification). Target: under 5%
- Provider retention rate (partners maintaining active engagement). Target: 95%
- Time from report finalization to provider notification. Target: under 4 business hours

Metrics are reviewed in the monthly customer success team meeting. Significant deviations from targets trigger a documented review. The review outcome is either a revised tactic or a revised target with explanation. Targets that consistently fail to be met without explanation aren't targets, they're aspirations.

---

## 7. Cross-References

- [01_UX_Principles.md](01_UX_Principles.md) — Foundation principles that underpin all retention design decisions
- [02_Onboarding_Flows.md](02_Onboarding_Flows.md) — Retention starts at onboarding. The first-week experience directly drives month-1 retention rates.
- [03_Support_Documentation.md](03_Support_Documentation.md) — Support quality affects retention. Poor support is a churn driver for all three user types.
- [04_Community_Building.md](04_Community_Building.md) — Community is the long-term retention layer. Contributors with community ties churn at lower rates.
- [06_Feedback_and_Improvement.md](06_Feedback_and_Improvement.md) — The feedback loop that connects churn signals to product and process improvements.
- [07_Success_Metrics.md](07_Success_Metrics.md) — Retention metrics feed into the broader customer experience scorecard.
- [08_Escalation_Procedures.md](08_Escalation_Procedures.md) — Save plays and provider escalation reference the procedures documented here.

---

*Model Incident Registry (MIR) is an independent 501(c)(3) non-profit organization. This document is internal strategic planning material.*
