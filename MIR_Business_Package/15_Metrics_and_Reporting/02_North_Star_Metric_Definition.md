# MIR — Model Incident Registry
## North Star Metric Definition

**Document:** 02_North_Star_Metric_Definition.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [The North Star: Validated Incident Submissions](#1-the-north-star-validated-incident-submissions)
2. [Why This Metric](#2-why-this-metric)
3. [What Counts as Validated](#3-what-counts-as-validated)
4. [Measurement Methodology](#4-measurement-methodology)
5. [Connection to Mission Impact](#5-connection-to-mission-impact)
6. [Leading Indicators](#6-leading-indicators)
7. [Lagging Indicators](#7-lagging-indicators)
8. [Phase Targets and Milestones](#8-phase-targets-and-milestones)
9. [Anti-Metrics: What We Don't Optimize For](#9-anti-metrics-what-we-dont-optimize-for)
10. [North Star Review Protocol](#10-north-star-review-protocol)

---

## 1. The North Star: Validated Incident Submissions

MIR's north star metric is **total validated incident submissions in the registry**. Not raw submissions. Not downloads. Not page views. Validated incidents that have passed through the quality pipeline, received a MIR-ID, and been published to the public registry.

This is the number that appears in the upper left corner of every dashboard, every board report, and every grant application. When someone asks "how's MIR doing?", the answer starts with this number.

As of launch, the count is zero. Every validated incident from this point forward represents a real-world AI model failure that has been structured, classified, and made publicly accessible. That's the mission in a number.

---

## 2. Why This Metric

We considered and rejected several alternatives before landing on validated submissions.

**Raw submissions** was the obvious first candidate. It's easy to measure and easy to grow. But raw submissions include duplicates, spam, low-quality reports, and garbage data. Optimizing for raw volume would push us toward lowering the quality bar, which directly undermines trust in the registry. If the data is unreliable, nobody uses it. If nobody uses it, the registry doesn't matter.

**CLI installations** measures reach but not value. A developer can install the CLI and never use it. Plenty of open-source tools have impressive download counts and negligible actual usage. Installations tell us about distribution, not impact.

**API calls** measures consumption but not contribution. A single enterprise customer running automated queries could dominate API call volume without a single new incident being added to the registry. API calls are a revenue metric, not a mission metric.

**Monthly active contributors** was the strongest runner-up. It measures community engagement, which is critical. But it doesn't capture the output. Ten active contributors who each submit one low-quality report aren't as valuable as two contributors who each submit fifty well-documented incidents. We track MACs as a leading indicator (see Section 6), but it's not the north star.

**Validated submissions** is the right choice because it sits at the intersection of community health (people are contributing), data quality (contributions pass validation), and mission impact (the registry grows with trustworthy data). Moving this number requires getting all three right simultaneously.

---

## 3. What Counts as Validated

A submission becomes "validated" and receives a MIR-ID when it passes through the full quality pipeline. Here's what that means in practice.

### Required Fields (Must Be Complete)

Every validated submission must include: model name and version (e.g., "Claude Opus 4.6"), provider (e.g., "Anthropic"), failure type from the MIR taxonomy (e.g., "directive violation"), severity classification (P1 through P4), a description of expected behavior, a description of actual behavior, and the deployment context (agent, chat, API, etc.).

### Quality Gate: Auto-Validation

Approximately 60-70% of submissions will pass automated validation. The auto-validator checks for: all required fields populated, failure type matching a valid taxonomy entry, model and provider matching the known model registry, description fields exceeding minimum length thresholds (50 characters each for expected and actual behavior), and no exact duplicate match against existing incidents (fuzzy dedup catches near-duplicates).

Submissions that pass auto-validation are assigned a provisional MIR-ID and published within minutes. They're tagged as "auto-validated" and remain subject to community review.

### Quality Gate: Manual Review

Submissions that fail auto-validation enter the manual review queue. Common reasons: ambiguous failure type, potential duplicate that isn't an exact match, suspected spam or test submission, missing context that could be inferred from the report body.

Manual reviewers (initially the founding team, later trained community moderators) can: approve and publish, request clarification from the submitter, merge with an existing incident, or reject with a reason code. Average manual review target: under 48 hours.

### What Gets Rejected

Rejected submissions don't count toward the north star. Rejection reasons include: incomplete data that the submitter can't or won't provide, expected model behavior (not actually a failure), test/spam submissions, reports about model capabilities rather than incidents ("GPT-4 can't write Rust" is a capability limitation, not an incident), and submissions that violate the contributor code of conduct.

Rejection rate is tracked as a health metric. Target: under 15% of total submissions rejected. If it's higher, the submission form needs UX work. If it's lower, the quality bar might be too low.

---

## 4. Measurement Methodology

### Counting Rules

Each validated incident gets exactly one MIR-ID, regardless of how many times it's been reported. If five developers report the same Claude Opus 4.6 directive violation, that's one incident with five corroborating reports. The corroborating reports strengthen the incident's confidence score but don't inflate the submission count.

The validated count increments when a MIR-ID transitions to "Published" status. It never decrements. Even if an incident is later disputed or reclassified, it remains in the count as a validated historical record. This prevents gaming and keeps the metric monotonically increasing.

### Temporal Tracking

The north star is tracked at three temporal scales:

**All-time total**: The headline number. Currently displayed as "MIR-YYYY-NNNNN" where NNNNN is the latest assigned ID.

**Monthly validated submissions**: How many new validated incidents were added this calendar month. This is the growth signal. Board reports and grant applications focus on this number.

**Rolling 7-day average**: The operational pulse. Used in daily standups and weekly reviews to spot trends before they show up in monthly numbers.

### Data Source

The source of truth is the MIR registry database. The validated count is a simple query: `SELECT COUNT(*) FROM incidents WHERE status = 'published'`. No derived metrics, no calculations, no room for interpretation. This simplicity is intentional. The north star should be unambiguous.

---

## 5. Connection to Mission Impact

The north star connects to MIR's mission through a direct causal chain.

More validated submissions means more data in the registry. More data means the registry is more useful to developers checking for known issues, researchers studying failure patterns, and regulators understanding AI risk. A more useful registry attracts more contributors, which drives more submissions. That's the flywheel.

But the connection goes deeper than volume. Each validated submission represents a specific instance where an AI model failed in a real production environment, and that failure was documented in a way that prevents other developers from hitting the same issue blindly. That's the core of MIR's mission: turning isolated frustrations into shared knowledge.

The metric also connects to revenue, though indirectly. Provider data licensing revenue depends on the registry containing enough data to be valuable for providers to analyze their own failure patterns. Enterprise API revenue depends on the registry being rich enough to power pre-deployment quality checks. Grant funding depends on demonstrating measurable impact, which starts with a growing, trustworthy dataset.

### Impact Multiplier

Not all validated incidents have equal impact. A P1 incident affecting a widely-used model version has more impact than a P4 edge case in an obscure model. We don't weight the north star by severity (that would complicate the metric), but we do track an "impact-weighted submission score" as a secondary metric. This score multiplies each incident by its severity weight (P1=4, P2=3, P3=2, P4=1) and sums across all validated incidents. The impact score appears on internal dashboards alongside the raw count.

---

## 6. Leading Indicators

Leading indicators predict where the north star is heading before it gets there. These are the early warning signals that something is going well or going wrong.

### CLI Active Installations (7-day)

The number of CLI installations that have been active (submitted a report or run a query) in the past 7 days. This predicts future submissions. If active installations are growing, validated submissions will follow. If active installations plateau while submission counts grow, existing contributors are submitting more per person, which is less sustainable.

Target: 3x the monthly active contributor count (not every active user submits every month).

### Submission Attempt Rate

Raw submissions before validation. This is the top of the funnel. If submission attempts are growing but validation rates are dropping, we have a quality problem. If submission attempts are flat but validation rates are rising, the CLI is getting better at guiding quality submissions.

### Time to First Submission

The elapsed time between a contributor's CLI installation and their first submitted report. Shorter is better. If new users install the CLI but don't submit for weeks, the onboarding experience needs work. Target: under 72 hours from install to first submission.

### Integration Adoption Rate

The percentage of new CLI installations that originate from a supported integration (Claude Code hook, Cursor plugin, etc.) versus standalone CLI installs. Integration-sourced installations have higher submission rates because the tool is embedded in the developer's existing workflow. Target: 60%+ integration-sourced by Month 6.

### Community Sentiment

A qualitative indicator tracked through GitHub Issues, Discord/community channels, and social media mentions. Positive sentiment correlates with contributor retention. Negative sentiment (frustration with validation process, complaints about the CLI) predicts contributor churn. Reviewed weekly in standup, not automated.

---

## 7. Lagging Indicators

Lagging indicators confirm that the north star is translating into mission impact. They move slower and are harder to influence directly.

### Policy Citations

The number of times MIR data, reports, or incidents are cited in government policy documents, regulatory guidance, or legislative testimony. This is the ultimate measure of whether the registry matters to the people making rules about AI. Target: first citation by Month 12.

### Media Mentions

Coverage in AI/tech publications (The Verge, Ars Technica, Wired, AI-specific outlets) that references specific MIR data. Not mentions of MIR as a concept, but mentions that cite actual registry findings. This validates that the data is trustworthy enough for journalists to reference.

### Provider Response Rate

The percentage of validated P1 and P2 incidents where the affected model provider acknowledges or responds within 30 days. This measures whether providers treat MIR as a legitimate feedback channel. If providers ignore MIR reports, the registry is less effective as an accountability mechanism.

### Reports Published

The number of MIR Model Scorecards and research reports published. Each report synthesizes registry data into actionable intelligence. Reports drive media coverage, grant applications, and provider engagement. Target: first scorecard by Month 8.

---

## 8. Phase Targets and Milestones

The north star has specific targets tied to MIR's growth phases. These aren't arbitrary round numbers. Each threshold corresponds to a capability milestone.

### Phase 1: Proof of Concept (Months 1-6)

**Target: 10,000 validated submissions**

At 10K submissions, the registry contains enough data to publish meaningful aggregate statistics. Model quality scores become statistically significant for the top 5 most-reported models. The first MIR Model Scorecard becomes possible. Grant applications can cite a real, growing dataset.

Key assumptions: 500 active contributors, average 3.3 submissions per contributor per month. CLI installed by 2,000+ developers.

### Phase 2: Authority Building (Months 7-18)

**Target: 100,000 validated submissions**

At 100K, MIR becomes the de facto reference database for AI model quality. Researchers cite it in papers. Regulators reference it in guidance. Enterprise customers have enough data to make deployment decisions based on MIR scores. Provider data licensing becomes valuable enough to sustain $500K+ annual revenue from that stream alone.

Key assumptions: 3,000 active contributors, growing to 5,000. Average 4 submissions per contributor per month. Multiple integrations driving organic growth.

### Phase 3: Infrastructure Status (Months 19-36)

**Target: 1,000,000 validated submissions**

At 1M, MIR is infrastructure. Like CVE for security vulnerabilities, MIR becomes a system that the industry can't function without. Model providers proactively submit their own incident data. Regulatory frameworks reference MIR-IDs directly. Enterprise procurement processes include MIR score checks as a standard requirement.

Key assumptions: 15,000+ active contributors. Passive monitoring mode (automated incident detection) contributes 30-40% of submissions. Full-time community moderation team.

### Phase 4: Global Standard (Years 4-5)

**Target: 10,000,000 validated submissions**

At 10M, MIR's dataset is large enough for advanced analysis: predictive failure modeling, cross-model behavioral comparison at scale, and longitudinal reliability tracking across model generations. MIR data feeds into automated systems that flag potential model regressions before they hit production. International regulatory bodies adopt MIR as the standard incident reporting infrastructure.

---

## 9. Anti-Metrics: What We Don't Optimize For

Knowing what not to optimize is as important as knowing what to optimize. These metrics could easily become distractions.

**Total downloads**: A vanity metric. Downloads don't equal usage. We track it, we don't optimize for it.

**Social media followers**: Nice for awareness, irrelevant for mission. A viral tweet doesn't add incidents to the registry.

**Time on site**: MIR's public website should be fast and functional, not sticky. Developers should find what they need and leave. Optimizing for engagement would push us toward content marketing instead of registry building.

**Revenue per submission**: This framing would incentivize monetizing individual submissions, which conflicts with the open-access mission. Revenue comes from aggregate data products, not individual incident access.

**Submission speed (time to validate)**: Faster validation is generally good, but optimizing for speed would pressure us to lower quality standards. We track validation time as a health metric, but the target is "under 48 hours for manual review," not "as fast as possible."

---

## 10. North Star Review Protocol

The north star metric itself should be reviewed periodically to confirm it's still the right metric. Here's the protocol.

**Quarterly check**: At each quarterly OKR review (see 05_OKR_Framework.md), the leadership team asks: "Is validated submissions still the best single metric for our mission?" If the answer is yes, move on. If there's doubt, schedule a dedicated session.

**Annual deep review**: Once per year, the board and executive team conduct a formal north star review. They evaluate whether the metric has driven the right behaviors, whether any unintended consequences have emerged, and whether a different metric would better capture mission impact given MIR's current stage.

**Change threshold**: Changing the north star requires board approval and a 30-day transition plan. The old metric continues to be tracked alongside the new one for at least two quarters to ensure continuity in reporting to funders and stakeholders.

The north star should be stable. Changing it frequently signals strategic confusion. But it shouldn't be permanent. As MIR matures, the right north star might shift from "how much data do we have" to "how much impact does our data create." That shift will be a sign of organizational maturity, not indecision.

---

*Related documents: 01_KPI_Dashboard_Design.md | 03_Weekly_Reporting_Template.md | 05_OKR_Framework.md | 07_Analytics_and_Attribution_Setup.md*
