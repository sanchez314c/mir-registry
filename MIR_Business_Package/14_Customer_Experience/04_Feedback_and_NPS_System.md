# Model Incident Registry (MIR)
## Customer Experience Series | Document 04
# Feedback and NPS System

**Document Type:** Operational Process
**Series:** 14 — Customer Experience
**Version:** 1.0
**Last Updated:** 2026-03-14
**Status:** Active

---

## Table of Contents

1. [Overview](#overview)
2. [NPS Methodology](#nps-methodology)
   - [Why Standard NPS Doesn't Fit](#why-standard-nps-doesnt-fit)
   - [Contributor NPS Track](#contributor-nps-track)
   - [Enterprise NPS Track](#enterprise-nps-track)
   - [Scoring and Benchmarks](#scoring-and-benchmarks)
3. [In-CLI Feedback Collection](#in-cli-feedback-collection)
   - [Trigger Logic](#trigger-logic)
   - [Question Rotation](#question-rotation)
   - [Anonymization and Opt-In](#anonymization-and-opt-in)
4. [Annual Survey](#annual-survey)
   - [Structure and Format](#structure-and-format)
   - [Incentives and Response Targets](#incentives-and-response-targets)
5. [Advisory Panels](#advisory-panels)
   - [Contributor Advisory Panel](#contributor-advisory-panel)
   - [Enterprise Advisory Board](#enterprise-advisory-board)
   - [Provider Advisory Council](#provider-advisory-council)
6. [Feedback-to-Roadmap Pipeline](#feedback-to-roadmap-pipeline)
   - [Collection and Categorization](#collection-and-categorization)
   - [Monthly Review Process](#monthly-review-process)
   - [Public Roadmap and Community Communication](#public-roadmap-and-community-communication)
7. [Provider Feedback (Special Handling)](#provider-feedback-special-handling)
   - [What Providers Can and Cannot Influence](#what-providers-can-and-cannot-influence)
   - [Editorial Independence Firewall](#editorial-independence-firewall)
8. [Metrics and Reporting](#metrics-and-reporting)
9. [Related Documents](#related-documents)

---

## Overview

MIR runs on trust. Developers submit incident reports because they believe the data is accurate, the methodology is sound, and the registry serves the broader community. Enterprise teams license the data because they trust MIR's independence. That trust is only maintained if MIR actively listens to its users and acts on what it hears.

This document describes how MIR collects feedback from every user type, how that feedback is processed, and how it flows into product and policy decisions. It covers two NPS tracks adapted for MIR's non-profit context, in-CLI micro-surveys, the annual full survey, three advisory panels, and the process for handling provider feedback without compromising editorial independence.

This system is designed to give MIR a genuine, ongoing read on user satisfaction, not just vanity metrics. Every feedback channel feeds into a single review process with a documented path from input to outcome.

---

## NPS Methodology

### Why Standard NPS Doesn't Fit

Traditional Net Promoter Score assumes a commercial relationship. The standard question, "How likely are you to recommend us to a friend or colleague?" works when money changes hands and users have chosen to pay. MIR's contributor base is different. Contributors are developers who chose to install a free, open-source CLI tool. Their reasons for using MIR, and their definition of "recommending" it, are different from a SaaS customer's.

That doesn't mean NPS is useless. It means the question framing and scoring targets need to reflect the actual relationship. MIR runs two separate NPS tracks with distinct questions and distinct benchmark targets.

### Contributor NPS Track

**Question:** "How likely are you to recommend MIR to a fellow developer?" (0-10 scale)

This is sent to all registered contributors who have submitted at least three incidents. One-time submitters are excluded because they haven't experienced enough of the tool to give a meaningful rating.

**Frequency:** Quarterly. Contributors receive a single-question NPS survey in the first week of each calendar quarter (January, April, July, October). The survey is delivered via email if the contributor opted into email communication, or surfaced as an in-CLI prompt if not.

**Format:** Single question, 0-10 scale, with an optional open text field. The open text field prompt is: "What's the main reason for your score? (optional)" No other questions are attached to the NPS send. Bundling NPS with other questions degrades response rate.

**Delivery method:** Email first. If no email on file, in-CLI prompt on next session after the quarter opens. Contributors who respond in-CLI don't get the email.

**Target score:** 50 or above. Non-profits and open-source tools typically score higher than commercial software because users have lower expectations of polish and higher alignment with mission. A score below 50 triggers a root cause review. A score below 40 triggers an emergency feedback session with the Contributor Advisory Panel.

### Enterprise NPS Track

**Question:** "How likely are you to recommend MIR to another engineering team?" (0-10 scale)

This is sent to the primary contact at each enterprise account. If an account has multiple contacts, MIR sends to the technical lead, not the procurement contact. The technical lead has the strongest opinion about whether MIR is worth recommending.

**Frequency:** Semi-annual. Enterprise NPS is measured in January and July. This is less frequent than contributor NPS because enterprise relationships are slower-moving. A quarterly send to enterprise accounts is too aggressive and risks survey fatigue with contacts who are already doing quarterly business reviews.

**Format:** Same single-question format as contributor NPS, with an optional text field. Enterprise contacts also get a brief follow-up offered (not required): "Would you be open to a 15-minute call to discuss your score? (yes/no)" If they say yes, the customer success team reaches out within five business days.

**Target score:** 40 or above. Enterprise buyers in technical infrastructure categories score lower than consumer products because the stakes are higher and expectations are more demanding. A score below 40 triggers an account review. A score below 30 triggers escalation to the executive director.

### Scoring and Benchmarks

NPS is calculated the standard way: percentage of Promoters (9-10) minus percentage of Detractors (0-6). Passives (7-8) are excluded from the calculation but tracked separately.

| Metric | Target | Review Trigger | Escalation Trigger |
|--------|--------|---------------|--------------------|
| Contributor NPS | 50+ | Below 50 | Below 40 |
| Enterprise NPS | 40+ | Below 40 | Below 30 |
| Contributor response rate | 30%+ | Below 20% | Below 15% |
| Enterprise response rate | 70%+ | Below 60% | Below 50% |

Response rate matters. A 70% response rate with an NPS of 45 is more reliable than a 20% response rate with an NPS of 65. Low response rates get investigated before the score is acted on.

---

## In-CLI Feedback Collection

### Trigger Logic

After every fifth successful submission, the CLI surfaces a single optional feedback question. The trigger is per-device, tracked in the local config file (`.mirrc`). It fires only after a confirmed successful submission, never mid-flow, never on error, never on a rejected submission.

The prompt appears as a single line after the standard success message:

```
Incident MIR-2024-00847 submitted. (model: gpt-4o | severity: medium)

Quick question (optional): What's one thing that would make reporting faster?
Type your answer or press Enter to skip:
```

If the user presses Enter without typing anything, the CLI resumes normally. No retry, no follow-up, no guilt. If the user types a response and submits, the CLI thanks them with one line: "Thanks, noted." Then it resumes.

The feedback prompt must never interrupt the submission flow. This is a hard rule. The only place this prompt can appear is after a successful submission confirmation, before the CLI returns to the shell prompt.

### Question Rotation

Four question categories rotate in a fixed sequence. Each device cycles through all four before repeating. The sequence is: satisfaction, missing features, pain points, model coverage gaps.

**Cycle 1 (Satisfaction):**
"Quick question (optional): On a scale of 1-5, how would you rate the reporting experience today? (1=frustrating, 5=smooth)"

**Cycle 2 (Missing Features):**
"Quick question (optional): Is there anything you wanted to report that the current fields didn't cover?"

**Cycle 3 (Pain Points):**
"Quick question (optional): What's one thing that would make reporting faster?"

**Cycle 4 (Model Coverage Gaps):**
"Quick question (optional): Are there AI models you're working with that MIR doesn't currently cover?"

The rotation resets after cycle 4. If MIR adds more question categories later, they get added to the end of the rotation without disrupting the sequence for users mid-cycle.

### Anonymization and Opt-In

All in-CLI feedback is anonymous by default. The submission contains: the question text, the response text, the device's operating system, CLI version, and the user's region (country-level only, derived from IP at submission time). It does not contain the user's GitHub handle, email, or any identifying information.

Users who want to be attributed can opt in during initial CLI setup or any time after by running `mir config --feedback-identity on`. When opted in, their GitHub handle is attached to feedback submissions. This has no effect on how their incident reports are handled. It only affects feedback data.

Response rate target for in-CLI feedback is 15% to 20%. This is high for in-product prompts, where 5% to 10% is typical. MIR targets higher because the question fires infrequently (every 5th submission) and appears only after a successful, satisfying interaction. Users who just submitted an incident are engaged. The timing is good.

---

## Annual Survey

### Structure and Format

Once per year, MIR sends a full-length survey to all registered contributors and all enterprise contacts. The survey runs in February, after the January NPS cycle, so users aren't hit with two feedback requests in the same week.

The survey is 15 to 20 questions and takes roughly 10 minutes to complete. It's delivered via email with a direct link to a Typeform (or equivalent). No login required. The link is unique per recipient so MIR can track whether someone started but didn't finish.

The survey is structured in five sections:

**Section 1: Tool Satisfaction (3-4 questions)**
Covers the CLI experience, submission speed, field structure, and error handling. Includes one open-text question: "Is there anything about the tool that you'd change if you could?"

**Section 2: Registry Usefulness (3-4 questions)**
Covers how often contributors check the public registry, what they use it for, and whether the data has influenced any professional decisions (model selection, project risk assessment, etc.).

**Section 3: Community Quality (2-3 questions)**
Covers confidence in other contributors' incident reports, perceived quality of incident metadata, and whether users have disputed or flagged a report.

**Section 4: Feature Priorities (3-4 questions)**
A ranked-choice question presenting 8-10 potential features. Respondents drag to rank their top 3. This feeds directly into the roadmap prioritization meeting. Results are shared publicly in the changelog.

**Section 5: Trust in Methodology (2-3 questions)**
Covers confidence in MIR's classification system, the incident severity rubric, and MIR's editorial independence from AI providers. This section exists specifically to catch early signals of credibility problems before they surface publicly.

**Enterprise variant:** Enterprise contacts get three additional questions covering API reliability, report format utility, and account support quality. The enterprise variant is slightly longer (18-22 questions) but still under 15 minutes.

### Incentives and Response Targets

All survey respondents get early access to MIR's annual State of AI Incidents report. This report is published publicly in April. Survey respondents get access in March, 30 days ahead of public release. Access is delivered via email with a private PDF link. No paywall, no account required. It's just a thank-you.

| Audience | Target Response Rate | Minimum Acceptable |
|----------|---------------------|--------------------|
| Contributors | 25% | 15% |
| Enterprise contacts | 80% | 60% |

Enterprise response targets are high because MIR's customer success team actively follows up with non-respondents at the two-week mark. A personal email from the CSM, not an automated reminder, noting the respondent's specific account. Enterprise contacts who still don't respond get a phone call at four weeks if the relationship warrants it.

Contributor follow-up is lighter touch: one automated reminder email at the two-week mark. No phone calls, no pressure. Contributors are volunteers. Pestering them damages the relationship.

---

## Advisory Panels

MIR maintains three advisory panels. Each has a different purpose, a different composition, and different rules about what influence panel members can exercise.

### Contributor Advisory Panel

**Purpose:** Direct input on the CLI tool, submission flow, incident classification, and community norms.

**Composition:** 12 to 15 active contributors selected once per year. "Active" means at least 10 verified incident submissions in the past 12 months. Diversity across employer type (startups, enterprises, freelancers, academics), geography, and which AI tools they primarily work with.

**Selection process:** Self-nomination opens in November. MIR's head of community reviews nominations and selects the cohort by December 1st. Selection criteria are posted publicly. If demand exceeds capacity, priority goes to contributors in underrepresented regions or those covering model categories with thin incident data.

**Term length:** One year, renewable once. No one serves more than two consecutive years. This keeps perspectives fresh.

**Meeting cadence:** Quarterly video calls, 60 to 90 minutes. Agenda is set two weeks in advance and sent to all panel members. All panel members can submit agenda items.

**What they influence:** CLI roadmap, submission form fields, severity classification rubric, community guidelines, dispute resolution processes. Panel input is advisory, not binding. MIR makes the final call, but significant panel pushback gets documented and explained in the changelog.

**Compensation:** No cash. Panel members get a MIR contributor swag kit (shirt, stickers, enamel pin) at the start of their term, recognition in the annual report, and a "MIR Advisory Panel" badge in the public contributor directory. This is not nothing in developer communities. Public recognition for serious contributors matters.

### Enterprise Advisory Board

**Purpose:** Input on data API design, report formats, enterprise workflow integration, and pricing model feedback.

**Composition:** 6 to 8 enterprise customers. Selected from current enterprise accounts, weighted toward customers who've been on the platform more than six months and represent different verticals (fintech, healthcare, legal tech, developer tooling, etc.).

**Selection process:** Invitations go out from the executive director. Participation is opt-in and is mentioned during enterprise onboarding as something offered to active accounts. No formal application. The ED selects based on account tenure, usage depth, and vertical diversity.

**Term length:** Tied to the enterprise contract. Board membership is included in the enterprise contract terms. If an account churns, their representative leaves the board.

**Meeting cadence:** Semi-annual, 90-minute meetings. Alternates between in-person (when feasible) and video. One meeting is typically scheduled to coincide with a major developer conference where enterprise contacts are already traveling.

**What they influence:** API endpoint design, data schema evolution, report delivery formats, enterprise-specific features, pricing feedback (though pricing decisions remain internal). Like the Contributor Advisory Panel, this is advisory, not binding.

**Compensation:** Board membership is written into the enterprise contract as an included benefit. No additional payment. Enterprise contacts participate because early visibility into the roadmap helps their own planning.

### Provider Advisory Council

**Purpose:** Methodology review and report format feedback. This panel is strictly limited to technical and methodological topics. It has no influence on editorial content.

**Composition:** 4 to 6 AI providers. Invitation-only. MIR approaches providers after they've accumulated a meaningful number of incidents in the registry (threshold: 50+ verified incidents). This ensures the provider has real skin in the game before being invited into methodology discussions.

**Selection process:** Executive director extends invitations annually. Providers may also request an invitation. All requests are reviewed by the board's audit committee before approval.

**Term length:** Annual. Renewed by mutual agreement.

**Meeting cadence:** One annual meeting, three hours. Agenda is published in advance. Providers may submit methodology questions or format feedback requests in writing before the meeting. The session is recorded (audio only) and a summary is published publicly within 30 days.

**What they influence:** Classification methodology, severity rubric definitions, report format legibility, API data schema. Nothing else.

**Compensation:** None. Providers participate because they have an interest in accurate, fair classification of incidents involving their models. That's the entire value proposition. MIR does not pay providers for their time, and providers do not pay MIR for a seat on this council.

---

## Feedback-to-Roadmap Pipeline

Good feedback systems fail when feedback disappears into a void. MIR's process is built to close the loop, publicly, every time a piece of feedback results in a change.

### Collection and Categorization

All feedback from every channel (in-CLI, NPS open text, annual survey, advisory panel notes, GitHub issues, email) flows into a single internal feedback tracker. MIR uses a GitHub Project board for this, which keeps the process close to where the engineering team already works.

Each feedback item gets tagged with:

- **Source:** in-CLI, NPS, annual survey, advisory panel, GitHub issue, email, social
- **Category:** CLI usability, submission fields, classification accuracy, registry search, API, documentation, model coverage, community quality, methodology, pricing
- **User type:** contributor, enterprise, provider, prospective
- **Sentiment:** positive, negative, neutral, feature request
- **Priority:** critical (blocks usage), high (significant friction), medium (improvement), low (nice to have)

Categorization takes place within 48 hours of receipt. A community team member owns this triage. Feedback that contains potential security or policy concerns gets flagged immediately and routed to the appropriate team lead rather than sitting in the general queue.

### Monthly Review Process

On the first Tuesday of each month, the product lead, engineering lead, and community lead meet for a 60-minute feedback review. The agenda is always the same:

1. Review all new feedback from the past 30 days (15 minutes)
2. Identify items that are actionable now versus future consideration (10 minutes)
3. Promote high-priority items to the active roadmap (10 minutes)
4. Review any feedback items that have been addressed since last month (10 minutes)
5. Assign "you asked, we built" changelog entries to resolved items (5 minutes)
6. Update the public roadmap board (10 minutes)

The output of each meeting is a list of newly prioritized items, a list of closed items, and changelog entries. Meeting notes are internal, but the roadmap board and changelog are public.

### Public Roadmap and Community Communication

MIR maintains a public roadmap board at `mir.dev/roadmap`. It's organized into four columns: Under Consideration, Planned, In Progress, In Production. Each card includes a brief description of the feature or fix and, when applicable, a note indicating it was requested by the community.

When a feedback item is promoted to the roadmap, the contributor who submitted it (if identified) gets an email notification. The email is short: what they asked for, that it's on the roadmap, and a rough timeframe. No promises about exact release dates.

When an item ships, the changelog entry follows the "you asked, we built" format:

```
[CLI 1.4.2] Faster duplicate detection

You asked: Several contributors noted that the duplicate-detection step on
submission was adding 3-4 seconds to the flow.

We built: Duplicate checks now run against a local cache first, falling back
to the API only when needed. Median submission time dropped from 8.2s to 4.1s.

Reported by: 14 contributors via in-CLI feedback, 3 GitHub issues
```

This format is deliberate. It names the source, quantifies the improvement, and credits the community. It doesn't just announce a feature. It closes a loop.

---

## Provider Feedback (Special Handling)

AI providers have a direct financial interest in how MIR classifies incidents involving their models. A string of high-severity incident reports from a major provider's flagship model is legitimately bad for their business. That creates pressure, and MIR needs a documented process for handling it.

### What Providers Can and Cannot Influence

Providers who participate in the Provider Advisory Council can give feedback on:

- The clarity and consistency of the incident classification rubric
- The severity scoring methodology
- The accuracy of technical descriptions in published incidents
- The format of provider-facing reports and API data
- Taxonomy definitions (what counts as a "hallucination" vs. a "refusal failure")

Providers cannot give feedback on:

- Whether a specific incident should have been accepted or rejected
- Whether an incident's severity rating should be changed after publication
- Which incidents appear in public reports or trend analyses
- How contributors' submissions are weighted or validated
- MIR's public communications about provider quality trends

These limits are written into the council participation agreement that providers sign before their first meeting.

### Editorial Independence Firewall

All provider feedback goes through a two-step review before any action is taken. First, the community lead reviews the feedback and classifies it as "methodology" (permitted) or "editorial" (not permitted). Second, any feedback classified as methodology that would affect existing published incidents goes to the executive director and board chair before being implemented.

The firewall exists because the two categories can blur. A provider might frame an editorial complaint as a methodology question. "Your severity rubric is inconsistently applied" might be legitimate methodology feedback, or it might be a way of asking MIR to downgrade a specific incident. The two-step review is designed to catch this.

When a provider submits feedback that crosses the editorial line, the process is:

1. The community lead documents the specific request and the reason it crosses the line.
2. The community lead responds to the provider in writing, explaining why MIR can't act on it.
3. The documentation goes into the provider's account file.
4. If the same provider makes three editorial boundary violations in a 12-month period, the executive director reviews whether their participation in the council is still appropriate.

This process is disclosed publicly in MIR's methodology documentation. MIR doesn't announce individual provider violations, but the existence of the process and the boundary criteria are not secret. That transparency is itself part of how MIR maintains credibility.

---

## Metrics and Reporting

MIR tracks these feedback metrics monthly and reports them quarterly in the internal operations review. Selected metrics are published in the annual transparency report.

| Metric | Frequency | Owner | Public? |
|--------|-----------|-------|---------|
| Contributor NPS | Quarterly | Community Lead | Annual avg only |
| Enterprise NPS | Semi-annual | Customer Success | No |
| In-CLI response rate | Monthly | Product | Annual avg only |
| Annual survey response rate | Annual | Community Lead | Yes |
| Feedback items received (by category) | Monthly | Community Lead | Yes |
| Feedback items promoted to roadmap | Monthly | Product Lead | Yes |
| Items shipped with "you asked, we built" | Monthly | Engineering Lead | Yes |
| Advisory panel attendance rate | Per session | Community Lead | No |
| Provider editorial boundary flags | Monthly | Exec Director | No |

The full operations dashboard is available internally to all MIR staff and board members. The subset published in the annual transparency report is selected to give the public a genuine read on how well MIR is listening to its community, without exposing commercially sensitive enterprise data.

---

## Related Documents

This document is part of the 14 — Customer Experience series. Related docs in this series:

- **01_User_Personas_and_Segments.md** — Detailed profiles of each user type referenced in this document (contributor, enterprise, provider, prospective). Useful for understanding why feedback collection differs by segment.
- **02_Onboarding_Flows.md** — Covers the onboarding touchpoints where feedback preferences are set, including the email opt-in and feedback identity toggle.
- **03_Support_and_Help_System.md** — Describes how support tickets are handled. Support data feeds into the feedback tracker described in this document's pipeline section.
- **05_Community_Building.md** — The Contributor Advisory Panel described here is part of the broader community program. Community building doc covers the full contributor recognition system.
- **06_Enterprise_Customer_Success.md** — Expands on the enterprise relationship touchpoints, including how the Enterprise Advisory Board is managed within the customer success workflow.
- **07_Trust_and_Transparency.md** — The editorial independence firewall described in the provider feedback section is grounded in MIR's broader trust policy. This doc provides the full policy context.
- **08_Communications_and_Engagement.md** — Covers how MIR communicates roadmap updates and "you asked, we built" entries to the broader community.

---

*Model Incident Registry (MIR) is a 501(c)(3) nonprofit organization. MIR is the independent authority on AI model behavior, providing open, structured incident data to the developer community.*

*Document maintained by: Community and Product teams*
*Review cycle: Annual (or following major methodology changes)*
