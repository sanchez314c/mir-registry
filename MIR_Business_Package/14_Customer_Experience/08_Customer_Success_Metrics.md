# Model Incident Registry (MIR)
## Customer Success Metrics
### Document 08 of 14 | Customer Experience Series

**Version**: 1.0
**Date**: March 2026
**Status**: Active
**Owner**: Operations & Strategy

---

## Table of Contents

1. [Overview](#overview)
2. [Submission Quality Metrics](#submission-quality-metrics)
3. [Contributor Metrics](#contributor-metrics)
4. [Enterprise Metrics](#enterprise-metrics)
5. [Registry Quality Metrics](#registry-quality-metrics)
6. [Community Health Metrics](#community-health-metrics)
7. [Financial Health Metrics](#financial-health-metrics)
8. [Mission Impact Metrics](#mission-impact-metrics)
9. [Dashboards](#dashboards)
10. [Reporting Cadence](#reporting-cadence)
11. [Metric Health Thresholds](#metric-health-thresholds)
12. [Cross-References](#cross-references)

---

## Overview

This document defines what "good" looks like for MIR across every dimension of the organization. These aren't vanity metrics. Each one exists because it tells us something specific about whether MIR is working, and more importantly, whether it'll keep working six months from now.

MIR's success depends on three things staying healthy at the same time: the quality of what gets submitted, the trust we build with contributors and enterprise customers, and the credibility of the registry itself. These metrics track all three. If any pillar weakens, it shows up here before it shows up as a real problem.

Most of these targets are set conservatively for the first 18 months. We'll revisit thresholds quarterly as we accumulate baseline data.

Related documents in this series cover the contributor experience (see [01_Contributor_Onboarding.md](01_Contributor_Onboarding.md)), enterprise onboarding (see [03_Enterprise_Onboarding.md](03_Enterprise_Onboarding.md)), and support protocols (see [05_Support_Protocols.md](05_Support_Protocols.md)).

---

## Submission Quality Metrics

The registry is only as good as what goes into it. These metrics tell us whether the CLI is guiding people well, whether submitted data is usable, and whether our triage process can keep up with volume.

### Submission Acceptance Rate

**Target**: 85% or higher
**Calculation**: Accepted submissions / total submissions submitted

This is one of the most direct signals we have about CLI quality. If people are submitting reports that fail validation or get rejected on review, the problem is almost always upstream, either the prompts in the CLI are confusing, the required fields aren't clear, or the tool isn't catching bad data before it goes out.

A rate below 80% triggers a CLI review. Below 75% is a red alert and means something is systematically wrong with the submission flow. We'd expect to see this paired with contributor complaints or a spike in time-to-first-submission numbers. See [01_Contributor_Onboarding.md](01_Contributor_Onboarding.md) for how onboarding flows into first submissions.

Acceptance rate is calculated separately for first-time contributors vs. repeat contributors. New contributors getting rejected at high rates points to an onboarding problem. Repeat contributors getting rejected points to schema drift or a model update that changed expected fields.

### Average Submission Quality Score

**Target**: 7.0 or higher (on a 1-10 scale)
**Calculation**: Automated scoring across five dimensions: completeness (30%), reproducibility (25%), evidence quality (25%), context richness (15%), and formatting compliance (5%)

Scores below 6.0 indicate the submission is technically accepted but marginally useful. The registry should carry weight with researchers and providers. A registry full of 5.5-scored reports doesn't do that.

This metric is trended monthly. A decline of more than 0.5 points month-over-month triggers a review of recent accepted submissions to identify what's degrading. Common causes: a new model release flooding the system with low-quality first reports, a viral social post bringing in contributors who haven't read the documentation, or a CLI update that accidentally removed a validation step.

### Duplicate Submission Rate

**Target**: Under 10%
**Calculation**: Submissions flagged as duplicates by deduplication system / total submissions

High duplicate rates mean one of two things. Either the search and discovery tooling isn't surfacing existing reports before someone submits, or there's a surge of similar behavior that genuinely produces many independent reports (which is actually useful signal, not noise). The deduplication system needs to tell the difference.

A duplicate rate above 15% in any given month triggers a UX review of the pre-submission duplicate check. See [02_CLI_Experience.md](02_CLI_Experience.md) for the duplicate detection flow and how it surfaces to contributors before submission.

Duplicate clusters, meaning 10 or more submissions about the exact same incident, are auto-escalated to the triage team for potential consolidation into a single canonical report with a contributor count attached.

### Time to Triage

**Target**: Under 4 hours for critical severity, under 24 hours for standard
**Calculation**: Timestamp from submission confirmation to first classification action

Triage time matters most for critical reports. A critical severity incident, meaning one with evidence of significant harm potential or widespread impact, sitting unclassified for 12 hours is a credibility problem. Providers watching the registry and researchers citing it both expect fast response on high-severity items.

Standard triage at 24 hours is workable for the current team size. As volume scales, this target tightens. At 500 submissions per day we'd want standard triage under 8 hours, which requires either automation-assisted pre-classification or a larger volunteer reviewer pool. The reviewer program is documented in [06_Reviewer_Program.md](06_Reviewer_Program.md).

### Classification Accuracy

**Target**: 95% or higher agreement rate on spot-checks
**Calculation**: Research team re-classifies a random 5% sample monthly, compares against original classification

This is the quality control check on the triage process itself. If the research team consistently disagrees with frontline classification, either the classification rubric is unclear or reviewers need more training. A sustained accuracy rate below 90% means the rubric needs revision, not just reviewer retraining.

Monthly spot-checks are documented and retained. Annual analysis of classification disagreements feeds into rubric updates.

### Submissions Requiring Manual Correction

**Target**: Under 15%
**Calculation**: Submissions that required post-acceptance correction by the triage team / total accepted submissions

Some corrections are inevitable. Metadata errors, wrong model version tagged, minor evidence gaps filled in after the fact. But if more than 15% of accepted submissions need manual touch-ups, the validation layer before acceptance is too loose.

This metric is reviewed alongside the quality score distribution. High correction rates with decent quality scores usually mean the automated checks are catching the big stuff but missing detail-level problems.

---

## Contributor Metrics

Contributors are MIR's supply chain. Without a healthy, growing contributor base, the registry stagnates. These metrics track whether that base is growing, whether people are sticking around, and whether the experience is good enough that they'd tell others.

### Monthly Active Contributors

**Target**: See trajectory below
**Calculation**: Unique submitters with at least one accepted submission in the calendar month

Month 6 target: 500 MACs
Month 12 target: 2,000 MACs
Month 24 target: 8,000 MACs

Growth below 15% month-over-month after the first six months is a yellow flag. Below 5% is red, and usually means a growth channel has dried up or the experience is breaking down somewhere in the funnel.

MACs are segmented by contributor type: developers using the CLI in their normal workflow, researchers submitting targeted findings, and institutional contributors submitting in bulk. Each segment behaves differently and needs different retention strategies.

### Contributor Retention

**30-day retention target**: 40%
**90-day retention target**: 25%
**Annual retention target**: 15%

A contributor is "retained" if they submit at least one accepted report within the relevant window after their first submission.

These targets are lower than typical software product retention benchmarks because MIR is episodic by nature. People submit when they encounter problems. The goal isn't daily engagement, it's that people remember MIR exists when something happens and come back.

30-day retention below 30% means the post-submission experience is broken. If someone submits a good report and never hears anything about what happened to it, they won't come back. Closing the loop, confirmation emails, triage notifications, and eventual outcome updates, is the primary retention driver at 30 days. See [04_Communication_Templates.md](04_Communication_Templates.md) for the post-submission communication flow.

90-day retention below 18% is a signal that the broader value proposition isn't landing. People tried it, liked it enough to come back once, but then drifted. This often correlates with contributor NPS in the 30-40 range.

### Time to First Submission

**Target**: Under 5 minutes from CLI install to first accepted report submission
**Calculation**: Median time across first-time contributor cohorts, measured by CLI telemetry (opt-in)

This is the single most important UX metric for the CLI. If it takes 20 minutes to submit a first report, most people who try will give up. The target of 5 minutes includes install, configuration, running through the submission wizard, and hitting send.

"Under 5 minutes" doesn't mean we want people rushing through low-quality submissions. It means the friction for a straightforward, clear incident should be minimal. The CLI should ask smart questions, not exhausting ones.

P50 under 5 minutes. P90 under 12 minutes (complex incidents take longer and that's fine). P99 over 30 minutes is a UX problem regardless of incident complexity.

### Average Submissions per Active Contributor per Month

**Target**: 2-3 submissions per MAC per month

This target reflects realistic behavior. Someone who uses AI coding tools daily might encounter a few submission-worthy incidents per month. More than 5-6 per month from a single contributor is worth examining for quality (volume submitters sometimes sacrifice depth for breadth).

Average below 1.5 per MAC suggests contributors are churning after one or two submissions, not engaging repeatedly. Average above 5 per MAC suggests the definition of submission-worthy may be too loose or a small group of power users is dominating the submission mix.

### Contributor Net Promoter Score

**Target**: 50 or higher
**Calculation**: Standard NPS survey, sent to contributors after their 3rd accepted submission and quarterly thereafter

NPS of 50 is a strong score. For context, developer tools typically land between 30-50. Getting above 50 means contributors genuinely feel like MIR is worth recommending, not just worth using themselves.

NPS below 40 triggers a qualitative review of recent detractor responses. The most common complaint categories are tracked monthly. See [07_Feedback_Loops.md](07_Feedback_Loops.md) for how contributor feedback flows into product decisions.

Surveys are kept short, 2 questions max: the NPS question and one open-ended follow-up. Response rates above 25% are acceptable. Below 15% means the survey delivery is broken or contributors don't see value in responding.

### Contributor Churn Rate

**Monthly churn target**: Under 8%
**Quarterly churn target**: Under 20%
**Annual churn target**: Under 60%

A contributor is "churned" if they've had no accepted submission in 90 days after previously being active. Annual churn of 60% sounds high, but given the episodic nature of the tool, it's realistic. The goal is to make sure the inflow of new contributors exceeds churn comfortably.

### Reactivation Rate

**Target**: 20% of churned contributors return within 6 months

Churned contributors who return tend to be higher quality. They already know the tool. Reactivation campaigns, usually triggered by major registry milestones or relevant news about a model they've reported on previously, are tracked for effectiveness in [07_Feedback_Loops.md](07_Feedback_Loops.md).

### Geographic Distribution

**Target**: No single country exceeding 50% of MACs by month 18

MIR's credibility as an independent international registry depends on not looking like a US-centric project. Geographic diversity also gives us coverage of non-English AI tool usage, which surfaces different incident types.

Top 10 countries by contributor count are tracked monthly. If the US share exceeds 60% for two consecutive months, community growth strategy gets a geographic targeting review.

### Model Coverage Breadth

**Target**: At least 10 accepted reports per month for each of the top 20 most-used AI models

Coverage gaps make the registry less useful. If MIR has rich data on Claude and GPT-4 but almost nothing on Gemini or Llama variants, enterprise customers using those models get less value. Coverage breadth is tracked by model family and by provider.

Models with less than 5 reports in 90 days are flagged as coverage gaps. The community team may run targeted campaigns to solicit reports from users of underrepresented models.

---

## Enterprise Metrics

Enterprise customers fund MIR's independence. These metrics track whether we're delivering the reliability and value they're paying for.

### Enterprise Net Promoter Score

**Target**: 40 or higher
**Calculation**: Standard NPS survey sent to enterprise contacts quarterly

Enterprise NPS is typically lower than consumer NPS because the stakes are higher and expectations are more demanding. A score of 40 is genuinely good for a B2B technical product. Below 30 is a yellow flag. Below 20 is a red flag requiring immediate account review.

Enterprise NPS surveys go to the primary technical contact and the economic buyer separately. They often have different satisfaction drivers: the technical contact cares about API reliability and data quality; the economic buyer cares about outcomes and ROI. Tracking both separately is more useful than a single combined score.

### API Uptime

**Target**: 99.9% measured monthly (allows roughly 44 minutes of downtime per month)

This is a hard commitment in enterprise contracts. Falling below 99.5% in any calendar month triggers SLA review and potentially service credits depending on the contract tier. Below 99.0% in any month is a red alert, regardless of contract terms.

Uptime is measured by an independent monitoring service, not internal systems. The status page at status.modelincidentregistry.org is public and updated in real time. Enterprise customers can subscribe to incident notifications.

### API Response Time

**p50 target**: Under 200ms
**p99 target**: Under 2,000ms
**Calculation**: Measured at the API gateway, not client-side

p50 degradation above 300ms usually indicates database query performance issues. p99 above 3,000ms means some requests are timing out for edge-case payloads or complex registry queries.

Response time is monitored continuously. Any p99 spike above 5,000ms for more than 5 minutes triggers an automated alert to the engineering on-call.

### Enterprise Customer Retention Rate

**Annual target**: 90% or higher
**Calculation**: Customers renewing / customers eligible for renewal

90% annual retention means we can lose at most one in ten enterprise customers per year without it becoming an existential problem. Below 80% means the value proposition isn't landing with a meaningful portion of customers. Below 70% means churn is structural, not random.

Customers who don't renew get an exit survey. The reasons are tracked and reviewed quarterly. Common churn reasons are categorized and drive roadmap prioritization.

### Net Revenue Retention

**Target**: 110% or higher
**Calculation**: (Starting MRR from existing customers + expansions - contractions - churn) / Starting MRR

NRR above 100% means existing customers are spending more over time even after accounting for churn. At 110%, we can grow revenue without acquiring a single new customer (though we still should). NRR is the strongest indicator of product-market fit for enterprise software.

NRR below 100% means we're losing more from churn and downgrades than we're gaining from expansions. That's a retention problem that compounds every quarter.

### Time from Contract to First API Call

**Target**: Under 48 hours

Enterprise customers who take two weeks to get their integration working are unhappy customers, and they'll tell others. The goal is a same-day integration experience for straightforward setups, with 48 hours as the ceiling for complex environments.

This metric is tracked per customer cohort. If a particular contract tier or industry vertical consistently takes longer, it usually means the documentation or SDK doesn't cover their typical setup. See [03_Enterprise_Onboarding.md](03_Enterprise_Onboarding.md) for the full onboarding flow.

### Support Ticket Resolution Time

**Standard tier target**: Under 24 hours
**Premium tier target**: Under 4 hours
**Calculation**: From ticket creation to resolution confirmed by customer

Resolution time is distinct from response time. A ticket that gets a response in 2 hours but isn't actually resolved for 3 days scores poorly on this metric. We measure when the customer confirms the issue is resolved, or when we close it after no response within the follow-up window.

Tickets older than 72 hours without resolution are escalated to the head of customer success automatically.

### Customer Health Score

**Target**: Average health score of 70 or higher across enterprise accounts (0-100 scale)

The health score is a composite of four signals weighted as follows: API usage vs. contract baseline (40%), support ticket volume and recency (25%), NPS score (25%), and executive engagement (10%).

Scores are calculated weekly per account:

- 80-100: Healthy. Monitor normally.
- 60-79: At-risk. Schedule proactive check-in within 2 weeks.
- 40-59: Distressed. Schedule urgent call within 3 business days.
- Under 40: Critical. Escalate to head of customer success same day.

See [03_Enterprise_Onboarding.md](03_Enterprise_Onboarding.md) and [05_Support_Protocols.md](05_Support_Protocols.md) for the playbooks that respond to each health tier.

### Monthly Recurring Revenue Growth Rate

**Target**: 15% month-over-month in year one, stabilizing to 8-10% by year two

MRR growth is tracked net of churn. A month where we close two new accounts but lose three existing ones at the same contract value is flat, not growth. The metric that matters is the net number.

---

## Registry Quality Metrics

The registry's credibility is MIR's core asset. These metrics track whether the data is good, growing, and trustworthy.

### Total Incidents and Growth Rate

**Target**: 10% month-over-month growth in total incidents through year one

Total incident count is a credibility metric more than an operational one. A registry with 500 incidents doesn't carry the same weight as one with 50,000. Sustained growth signals that the contributor pipeline is healthy.

Growth rate matters more than absolute count in early stages. A flat month of growth when contributor counts are growing means submission quality thresholds may be too high, or the funnel from CLI install to submission has a leak.

### Incidents per Model per Month

**Target**: At least 5 incidents per major model per month (top 20 models)

Sparse model coverage makes the registry less useful for anyone trying to evaluate a specific model. This metric is reported in the public dashboard to encourage targeted contribution.

Models with 0 incidents in 60 days are flagged as registry gaps. The research team may generate baseline reports for widely-used models with no submissions to seed initial coverage.

### Provider Response Rate

**Target**: 60% of incidents acknowledged by the relevant provider within 30 days

This is an aspirational target for year one. Getting providers to engage with MIR reports requires relationship-building and credibility first. Provider response rates are tracked publicly and reported quarterly. Public visibility is a deliberate incentive.

Providers who respond to at least 70% of reports within 30 days receive a "responsive" designation in the registry. This creates positive incentive and rewards good behavior.

### Provider Resolution Rate

**Target**: 30% of acknowledged incidents addressed within 90 days

Resolution means the provider has documented a fix, a workaround, or an explanation of why the reported behavior is working as intended. Disagreements count as resolutions if documented. Silence does not.

Resolution rates are tracked per provider and published in the quarterly transparency report.

### Median Time to Provider Acknowledgment

**Target**: Under 14 days for providers with formal MIR partnerships, under 30 days for others

Providers with API access and formal data-sharing agreements get a dedicated notification channel. The 14-day target applies to those partners. Non-partner providers get standard outreach through public reporting.

### False Positive Rate

**Target**: Under 5%
**Calculation**: Incidents later reclassified as user error or working-as-intended after initial acceptance / total accepted incidents

False positives damage credibility more than anything else. A registry that regularly misclassifies normal model behavior as incidents becomes unreliable. The 5% target is strict. Above 7% triggers a review of the classification rubric and pre-acceptance validation criteria.

False positives are documented with their original classification, the reclassification reason, and whether the error was in the CLI guidance, the triage process, or contributor understanding.

### Data Completeness Score

**Target**: 85% average completeness across all accepted submissions
**Calculation**: Percentage of optional and required fields populated, averaged across the full corpus

Required fields must be 100% populated for a submission to be accepted. The completeness score measures how well optional fields, which add significant research value, are being filled in.

Completeness below 75% means contributors are stopping at the minimum viable submission and not providing context that would make the data more useful. This usually requires a CLI UX fix that surfaces the value of optional fields more clearly.

---

## Community Health Metrics

MIR's community is how we grow without a sales team. These metrics track whether the community is active, engaged, and growing in influence.

### Discord Activity

**Target**: 20% daily active users relative to total Discord members

Daily active users are tracked via Discord's built-in analytics. A community where 80% of members are inactive is a vanity metric community, not a real one. The 20% target means if we have 1,000 Discord members, at least 200 should be engaging daily.

Monthly, we track the top 10 most active channels. Channels that go quiet for 30 days are either archived or consolidated.

### GitHub Metrics

Stars are a vanity metric. What actually matters is forks (people using the code), open PRs (people contributing), and contributor count (people invested enough to submit a pull request).

**Targets by month 12**:
GitHub forks: 500+, open PRs resolved within 7 days on average, total external contributors: 50+. Stars are tracked but not used for internal performance assessment.

### Newsletter and Blog

**Newsletter subscriber target**: 5,000 by month 12, 20,000 by month 24
**Open rate target**: 35% or higher (industry average for developer newsletters is around 28%)
**Blog traffic target**: 50,000 monthly unique visitors by month 18

Newsletter open rates below 25% mean the content isn't compelling or the send cadence is wrong. Below 20% means the list has significant inactive subscribers who are dragging the average down and should be cleaned.

Blog traffic is secondary to newsletter performance. The blog exists to give people something worth linking to. Organic search traffic from research-focused queries is the primary traffic driver we care about.

### Media Mentions and Academic Citations

**Target**: 10 media mentions per month by month 12, at least 5 academic citations per quarter by month 18

These are credibility metrics. A mention in Wired or MIT Technology Review carries more weight than 100 blog posts from AI enthusiasts. Academic citations mean researchers are treating MIR as a primary source, which is the long-term credibility goal.

Citations are tracked using Google Scholar and Semantic Scholar alerts. Media mentions are tracked via a media monitoring service. Both are reported in the quarterly board report.

### Community Sentiment

Sentiment is tracked through two channels: automated analysis of Discord and GitHub discussions (weekly), and a quarterly manual review by a community team member who reads a sample of 100 recent conversations.

**Target**: Net positive sentiment ratio above 70% (positive mentions / total sentiment-tagged mentions)

Sustained negative sentiment above 35% for more than two weeks triggers a community health review. Common causes: a controversial registry decision, a high-profile false positive, or a major provider pushing back publicly on a report.

---

## Financial Health Metrics

MIR is a 501(c)(3). Financial health means mission sustainability, not profit maximization.

### Revenue by Segment

Revenue is tracked across five segments: enterprise API subscriptions, intelligence reports, provider data partnerships, grants, and individual donations.

Year one targets:

- Enterprise API: $280,000
- Intelligence reports: $60,000
- Provider partnerships: $40,000
- Grants: $150,000
- Donations: $20,000
- Total: $550,000

Segment mix is monitored quarterly. If any single segment exceeds 50% of total revenue, concentration risk is flagged to the board. MIR should not be financially dependent on any one customer or funding source.

### Cost per Incident

**Target**: Under $2.00 per processed incident at 10,000 incidents/month scale
**Calculation**: Total monthly operating costs / total incidents processed

This metric drives operational efficiency decisions. High cost per incident at low volume is expected. But if cost per incident isn't declining as volume grows, the architecture or process isn't scaling efficiently.

At 1,000 incidents/month, expected cost is around $8-12 per incident (fixed costs dominate). At 10,000/month, the target of $2.00 should be achievable with current infrastructure. At 100,000/month, the target drops to under $0.50.

### Contributor Acquisition Cost

**Target**: Under $5.00 per new monthly active contributor
**Calculation**: Monthly marketing and community spend / new MACs acquired

$5 CAC for an open-source project is achievable through organic growth, conference presence, and developer community outreach. Paid acquisition is not a planned channel in year one.

If CAC exceeds $15 for two consecutive months, the growth channel mix needs review.

### Enterprise Customer Acquisition Cost

**Target**: Under $8,000 per enterprise customer closed
**Calculation**: Sales and marketing spend attributable to enterprise / new enterprise customers closed

At an average contract value of $25,000-$50,000, a $8,000 CAC gives a healthy payback period. If CAC approaches $15,000, the sales process is too long or the targeting is off.

### Runway

**Target**: Minimum 12 months of operating expenses in reserve at all times

MIR is a non-profit and can't raise equity to cover a bad quarter. Runway below 6 months triggers a board-level emergency review. Below 3 months is an existential risk.

Operating reserve target is 18 months for a stable baseline. The reserve calculation uses the trailing 3-month average of operating expenses, not the budget.

### Grant Pipeline

**Target**: At least 2x annual grant target in active applications at any given time

If we need $150,000 in grant funding for the year, we should have at least $300,000 in applications outstanding. Grants have unpredictable success rates (typically 20-40% for first-time applicants). The pipeline buffer covers rejection risk.

---

## Mission Impact Metrics

These metrics exist to answer one question: is MIR making AI models better? Everything else supports this.

### Provider Behavior Change Rate

**Target**: 25% of filed incidents result in documented model improvement within 6 months

This is hard to measure and requires follow-up with providers. We track it through provider resolution documentation and independent verification where possible. If a provider marks an incident resolved and the behavior persists, it's escalated back as a new submission.

### Industry Citation Rate

**Target**: MIR cited in at least 2 major industry reports per quarter by year two

"Major" means publications from established research organizations, policy bodies, or publications with significant AI industry readership. Being cited in a GAO report or an NIST framework update is a meaningful signal. Being cited in a startup's blog post is not tracked here.

### Policy Influence

**Target**: Referenced in at least 1 regulatory or legislative context per year by year two

This is a long-horizon metric. Regulatory bodies move slowly. The target is conservative. Being cited in EU AI Act implementation guidance, NIST AI RMF updates, or Congressional testimony would qualify.

Policy influence is documented and reported to the board with context about the nature and significance of each citation.

### Model Quality Trend

**Target**: Measurable decline in incident rates for established models year-over-year

If MIR is working, models should get better over time in response to documented incidents. We track this by measuring incident rates per model per quarter, controlling for changes in contributor volume. A model that had 200 incidents in Q1 and 150 in Q4, with stable contributor counts, shows a positive trend.

This metric takes at least 18 months of data to be meaningful. It's reported annually.

---

## Dashboards

### Executive Dashboard (5-7 Metrics, Reviewed Weekly)

The executive dashboard gives leadership a fast read on organizational health. It shows seven numbers:

Monthly active contributors with a 3-month trend line. Enterprise customer health score average. Registry incident volume with 30-day growth rate. API uptime for the trailing 30 days. Submission acceptance rate. Financial runway in months. Provider response rate.

Each metric shows current value, target, and a directional arrow. No charts, just numbers with color coding. The point is to read it in 90 seconds and know if anything needs attention.

### Operational Dashboard (Daily Monitoring)

The ops dashboard is for staff who need to catch problems before they become incidents. It runs continuously and updates every 15 minutes.

It shows: triage queue depth and average wait time, API p50 and p99 response times from the last hour, error rates by endpoint, support ticket queue with SLA timers, and the last 20 submissions with acceptance/rejection status.

Alerts are configured for: triage queue exceeding 200 items, API p99 above 3,000ms for 5 consecutive minutes, error rate above 2% on any endpoint, and any support ticket from a premium-tier enterprise customer going unresponded for more than 2 hours.

### Board Reporting Dashboard (Quarterly)

The board dashboard covers a full quarter with year-over-year comparison where applicable. It's a structured PDF generated from the data platform, not a live dashboard.

Sections: financial summary with actuals vs. budget, contributor growth and retention cohort analysis, enterprise metrics including NRR and churn, registry quality scorecard, mission impact metrics with narrative context, and a risk section covering anything in red status.

Board reports are prepared by operations, reviewed by the executive director, and distributed 5 business days before each quarterly board meeting.

### Public Transparency Dashboard

MIR publishes selected metrics publicly at modelincidentregistry.org/transparency. This reflects MIR's commitment to accountability as a non-profit and independent registry.

Public metrics include: total incidents in the registry, incidents added in the last 30 days, number of unique models represented, provider response rate by provider (anonymized for providers who haven't consented to public attribution), average time to triage, and geographic distribution of contributors.

Financial metrics are published in the annual transparency report, not the live dashboard. Specific revenue figures are included; grant sources are disclosed per grant requirements.

The public dashboard is updated daily. The methodology for each metric is documented and linked from the dashboard. If the methodology changes, the change is logged with an explanation.

---

## Reporting Cadence

**Daily**: Ops team reviews the operational dashboard at start of day. Any red alerts from overnight get actioned before 10am. A daily ops note goes out to the team Slack summarizing anything that needs attention.

**Weekly**: Team standup every Monday covers seven key metrics: MACs from last week, submission acceptance rate, triage queue health, API uptime, support ticket count and SLA performance, enterprise health score changes, and any notable registry events (major provider responses, high-profile submissions).

**Monthly**: Full metrics review covering all sections of this document. Prepared by the operations analyst, reviewed in a 90-minute all-hands. A written summary goes to the advisory panels referenced in [07_Feedback_Loops.md](07_Feedback_Loops.md).

**Quarterly**: Board report compiled from monthly metrics. Includes trend analysis, cohort analysis for contributor retention, enterprise account reviews, financial actuals vs. budget, and a forward-looking section with projections and risks. Board meeting follows within 5 business days of distribution.

**Annually**: Public transparency report covering the full year. All non-sensitive metrics published. Grant sources and amounts disclosed. Mission impact metrics with narrative. Available as a PDF and as a web page.

---

## Metric Health Thresholds

| Metric | Green | Yellow | Red |
|--------|-------|--------|-----|
| Submission acceptance rate | 85%+ | 75-84% | Under 75% |
| Average quality score | 7.0+ | 6.0-6.9 | Under 6.0 |
| Duplicate submission rate | Under 10% | 10-15% | Over 15% |
| Time to triage (critical) | Under 4h | 4-8h | Over 8h |
| Time to triage (standard) | Under 24h | 24-48h | Over 48h |
| Classification accuracy | 95%+ | 90-94% | Under 90% |
| Submissions needing correction | Under 15% | 15-25% | Over 25% |
| 30-day contributor retention | 40%+ | 30-39% | Under 30% |
| Time to first submission | Under 5min | 5-10min | Over 10min |
| Contributor NPS | 50+ | 40-49 | Under 40 |
| MAC growth MoM | 15%+ | 5-14% | Under 5% |
| Enterprise NPS | 40+ | 30-39 | Under 30 |
| API uptime | 99.9%+ | 99.5-99.89% | Under 99.5% |
| API p99 response | Under 2s | 2-3s | Over 3s |
| Enterprise retention | 90%+ | 80-89% | Under 80% |
| Net revenue retention | 110%+ | 100-109% | Under 100% |
| False positive rate | Under 5% | 5-7% | Over 7% |
| Data completeness | 85%+ | 75-84% | Under 75% |
| Financial runway | 18mo+ | 12-17mo | Under 12mo |
| Cost per incident | Under $2 | $2-$4 | Over $4 |
| Provider response rate | 60%+ | 40-59% | Under 40% |
| Customer health score avg | 70+ | 55-69 | Under 55 |

Any metric in red status gets flagged in the weekly standup and requires a written action plan within 5 business days. Two consecutive months in red for any metric triggers a formal review with the executive director.

---

## Cross-References

This document connects to every other file in the Customer Experience series:

- [01_Contributor_Onboarding.md](01_Contributor_Onboarding.md): Onboarding flow directly affects time-to-first-submission and 30-day retention.
- [02_CLI_Experience.md](02_CLI_Experience.md): CLI quality drives submission acceptance rate, quality score, and duplicate rate.
- [03_Enterprise_Onboarding.md](03_Enterprise_Onboarding.md): Onboarding efficiency drives time-to-first-API-call and initial health scores.
- [04_Communication_Templates.md](04_Communication_Templates.md): Post-submission communications are the primary 30-day retention driver.
- [05_Support_Protocols.md](05_Support_Protocols.md): Support SLAs map directly to ticket resolution metrics and enterprise NPS.
- [06_Reviewer_Program.md](06_Reviewer_Program.md): Reviewer quality determines triage time and classification accuracy.
- [07_Feedback_Loops.md](07_Feedback_Loops.md): Feedback systems feed contributor NPS data and drive metric-informed product changes.

---

*Model Incident Registry (MIR) is a 501(c)(3) non-profit organization. Independent. Open-source. Accountable.*

*Document series: 14_Customer_Experience | File: 08_Customer_Success_Metrics.md*
