# MIR — Model Incident Registry
## Contributor and User Acquisition Cost Model

**Document:** 13_Customer_Acquisition_Cost_Model.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Reframing Customer Acquisition for a Non-Profit](#1-reframing-customer-acquisition-for-a-non-profit)
2. [User Segments and Their Value to MIR](#2-user-segments-and-their-value-to-mir)
3. [Cost per Acquisition by Channel](#3-cost-per-acquisition-by-channel)
4. [Lifetime Value Estimates](#4-lifetime-value-estimates)
5. [Payback Period Analysis](#5-payback-period-analysis)
6. [Channel Efficiency Comparison](#6-channel-efficiency-comparison)
7. [Year 1 Acquisition Targets](#7-year-1-acquisition-targets)
8. [Monitoring and Optimization](#8-monitoring-and-optimization)

---

## 1. Reframing Customer Acquisition for a Non-Profit

MIR doesn't have customers in the traditional sense. It has multiple user segments that contribute different forms of value:
- **Registry reporters** contribute incident data (which is MIR's product input)
- **Registry readers** consume data (which justifies the registry's existence)
- **CLI users** are both reporters and readers
- **API subscribers** generate earned revenue
- **Funders and donors** provide capital
- **Research users** produce academic citations and credibility

"Customer acquisition cost" for MIR measures the cost of acquiring a meaningful user in each of these categories. The goal isn't minimizing cost — it's optimizing the ratio of acquisition cost to the value that user contributes to the mission and the organization.

For this model, we focus on the two primary acquired audiences: **CLI users/registry reporters** (the community) and **enterprise API subscribers** (the earned revenue).

---

## 2. User Segments and Their Value to MIR

### Segment A: Individual CLI Users / Registry Reporters

**Who:** AI developers and engineers who install the CLI and submit incident reports

**Value contribution:**
- Each submitted incident: adds to the registry data that makes all MIR products valuable
- Each active reporter: directly funds the mission (even without payment)
- Retained reporters (submit 10+ incidents): Core data contributors who make longitudinal analysis possible
- Potential conversion: Some become CLI open-source contributors, taxonomy working group members, or advisory council candidates

**Monetization path:** These users are not directly monetized. Their aggregate behavior (incident data) enables:
- Enterprise API subscription value
- Provider data licensing value
- Grant application impact metrics
- Research data licensing

**Proxy value per active reporter:** $25-$50 (estimate based on: value of incident data to the registry, plus grant metric value, minus cost of maintaining that user's account and data)

### Segment B: Enterprise API Subscribers

**Who:** AI governance or engineering teams at companies deploying production LLMs

**Value contribution:**
- Direct revenue: $500-$2,500/month
- Validation: Paying enterprise customers are proof points for grant applications and major donor conversations
- Data quality feedback: Enterprise users identify gaps in the registry most clearly

**Proxy value per enterprise customer:** $6,000-$30,000 ARR (before churn)

### Segment C: Research Users

**Who:** Academic and commercial researchers accessing the registry for studies

**Value contribution:**
- Academic citations that build MIR's credibility
- Potential revenue from commercial research licenses ($5,000-$25,000/year)
- Publication byproducts that generate press coverage

**Proxy value per research relationship:** $5,000-$25,000 in impact equivalent, varying widely by type

---

## 3. Cost per Acquisition by Channel

All costs include both direct spend (zero in most cases) and time cost. Founder time is valued at $150/hour for this model (below market rate for a senior engineer, but appropriate for a bootstrapped non-profit).

### Channel: Hacker News (Show HN)

| Metric | Value |
|---|---|
| Time investment | 8 hours (research, writing, launch day engagement) |
| Direct cost | $0 |
| Total cost | $1,200 (8h × $150) |
| Expected CLI downloads from HN | 500-2,000 |
| Expected registry reporters from HN | 50-200 |
| Cost per CLI download | $0.60-$2.40 |
| Cost per registry reporter | $6-$24 |

HN is one-time but high efficiency. The Show HN post is the single highest-ROI marketing activity.

### Channel: Conference Talk

| Metric | Value |
|---|---|
| Time investment | 20 hours (talk prep, travel) |
| Direct cost | $2,250 (registration + travel) |
| Total cost | $5,250 |
| Expected CLI downloads from talk | 100-300 |
| Expected registry reporters from talk | 20-80 |
| Cost per CLI download | $17-$52 |
| Cost per registry reporter | $65-$262 |

Conferences are less efficient per acquisition but deliver higher-quality relationships. Conference attendees who install MIR have higher retention and conversion rates than HN visitors.

### Channel: Blog Content / SEO

| Metric | Value |
|---|---|
| Time investment | 3 hours per post, 24 posts/year = 72 hours |
| Direct cost | $0 |
| Total cost | $10,800 (72h × $150) |
| Expected CLI downloads from organic search | 1,000-3,000 over 12 months |
| Expected registry reporters from organic | 100-300 |
| Cost per CLI download | $3.60-$10.80 |
| Cost per registry reporter | $36-$108 |

SEO compounds. These numbers improve dramatically in Year 2 and Year 3 as domain authority builds and each post continues to generate traffic.

### Channel: Press Coverage

| Metric | Value |
|---|---|
| Time investment | 30 hours (pitching, interviews, follow-up) |
| Direct cost | $0 |
| Total cost | $4,500 |
| Expected CLI downloads from press | 500-5,000 (varies enormously by outlet) |
| Expected registry reporters from press | 50-500 |
| Cost per CLI download | $0.90-$9 |
| Cost per registry reporter | $9-$90 |

Press is efficient and high-credibility but unpredictable. One Wired article vs. one small blog mention have dramatically different outcomes.

### Channel: Enterprise API (Direct Outreach)

| Metric | Value |
|---|---|
| Time investment | 10 hours per prospect (research, outreach, demos, close) |
| Direct cost | $0 |
| Total cost | $1,500/deal |
| Expected ARR per enterprise customer | $6,000-$30,000 |
| Cost per enterprise customer | $1,500 |
| CAC:LTV ratio | 1:4 to 1:20 |

Enterprise API CAC is the easiest to calculate because there's a direct revenue metric. Even at 10 hours per closed deal, the unit economics work well at $2,500/month contract values.

---

## 4. Lifetime Value Estimates

### Individual CLI User / Registry Reporter

**Average reporter active life:** 18 months before significant reduction in submission frequency

**Value over lifetime:**
- Incident contributions: Average active reporter submits 8-15 incidents over their active life
- Indirect value (registry growth enabling commercial products): $15-$40 per reporter as attributed share
- Referrals: Each active reporter informally refers 1-2 others on average

**Estimated LTV:** $25-$60 per active reporter

### Enterprise API Subscriber

**Average subscription length:** 24 months (estimate; limited data)

**Value over subscription:**
- Revenue: $2,500/month × 24 months = $60,000 for Enterprise tier
- Validation value (used in grant applications): $5,000-$10,000 attributed
- Referral value (enterprise teams refer peers at other companies): 0.5 referrals average

**Estimated LTV:** $60,000-$70,000 at Enterprise tier

### Research User

**Average relationship length:** 3+ years for academic partnerships

**Value:**
- Citations: 2-5 publications citing MIR over 3 years, each worth $3,000-$10,000 in credibility value
- Revenue: $0 (academic free tier) to $25,000/year (commercial research)

**Estimated LTV:** $5,000-$50,000 depending on tier

---

## 5. Payback Period Analysis

### Individual Reporter

- CAC: $6-$100 depending on channel
- LTV: $25-$60
- Payback period: Immediate to 18 months

Reporter acquisition doesn't really "pay back" in traditional sense because reporters aren't paying customers. But the accumulation of reporters builds the registry value that makes enterprise and research products possible. The value is portfolio-level, not individual-level.

### Enterprise Customer

- CAC: $1,500
- Monthly revenue: $2,500
- Payback period: 0.6 months (less than 1 month)

Enterprise API has excellent unit economics. Even with a long sales cycle (2-4 months), the CAC:LTV ratio is very favorable.

---

## 6. Channel Efficiency Comparison

| Channel | CAC (Reporter) | CAC (Enterprise) | Quality Signal | Scalability |
|---|---|---|---|---|
| Hacker News | $6-$24 | N/A (not enterprise channel) | Medium | One-time |
| Blog/SEO | $36-$108 | Low (indirect) | Medium | High |
| Press coverage | $9-$90 | Medium (indirect) | High | Medium |
| Conference | $65-$262 | $1,500-$3,000 | Very high | Limited |
| Direct enterprise outreach | N/A | $1,500 | Very high | Medium |
| Podcast | $15-$60 | Medium (indirect) | High | Medium |
| GitHub organic | $5-$20 | N/A | High (developer) | High |

**Best channels for reporters:** Hacker News, GitHub organic, Blog/SEO
**Best channels for enterprise:** Direct outreach, conference talks, press coverage

---

## 7. Year 1 Acquisition Targets

| Segment | Year 1 Target | Implied CAC Budget | Channel Mix |
|---|---|---|---|
| CLI downloads | 5,000 | $4,500 | HN (1,500), Blog/SEO (1,000), Press (1,000), Conference (500), Other (1,000) |
| Active reporters (5+ incidents) | 500 | $2,500 | HN (150), Blog (100), Press (100), Conference (50), Organic (100) |
| Email subscribers | 500 | $1,500 | CLI README (200), Website (150), Conference (100), Direct (50) |
| Enterprise API (trial) | 5 | $7,500 | Direct outreach (3), Conference (1), Inbound (1) |
| Enterprise API (paid) | 2 | N/A (subset of trial) | — |
| Research API users | 10 | N/A (free tier) | Academic outreach, Scorecard |

Total implied acquisition cost budget: approximately $16,000 (including time cost, which dominates).

---

## 8. Monitoring and Optimization

Track monthly:

| Metric | Frequency | Tool |
|---|---|---|
| CLI downloads by source | Monthly | Package manager analytics + UTM parameters |
| Registry signups by referrer | Monthly | Website analytics |
| Enterprise API inquiries by source | Monthly | CRM / spreadsheet |
| Email signups by source | Monthly | Email service provider analytics |

Quarterly review: Which channels delivered the most reporters and enterprise inquiries at the lowest cost? Allocate more time and budget to highest-performing channels in the next quarter.

No paid acquisition channels in Year 1, so optimization is about time allocation rather than budget reallocation. More blog posts vs. more conference outreach vs. more press pitching — that's where the marginal time gets allocated.

---

*Related: 01_Marketing_Strategy_Overview.md | 11_Marketing_Budget_Allocation.md | 14_Conversion_Funnel_Design.md*
