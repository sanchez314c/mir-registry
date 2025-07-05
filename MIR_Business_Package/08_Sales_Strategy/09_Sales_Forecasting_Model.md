# MIR Sales Forecasting Model

**Organization:** Model Incident Registry (MIR)
**Document:** 08-09 Sales Forecasting Model
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director / Executive Director

---

## Table of Contents

1. [Forecasting Philosophy](#1-forecasting-philosophy)
2. [Key Assumptions](#2-key-assumptions)
3. [Year 1 Forecast (Launch Year)](#3-year-1-forecast)
4. [Year 2 Forecast (Growth Year)](#4-year-2-forecast)
5. [Year 3 Forecast (Scale Year)](#5-year-3-forecast)
6. [Scenario Planning](#6-scenario-planning)
7. [Sensitivity Analysis](#7-sensitivity-analysis)
8. [Headcount Required to Support Growth](#8-headcount-required-to-support-growth)
9. [Revenue vs Expense Burn](#9-revenue-vs-expense-burn)
10. [Forecast Review Process](#10-forecast-review-process)
11. [Cross-References](#11-cross-references)

---

## 1. Forecasting Philosophy

These forecasts are honest estimates, not marketing projections. Every assumption is stated explicitly so you can stress-test it.

MIR's revenue is unusual for a non-profit: it's a mix of earned revenue (enterprise API, provider licensing), contract revenue (research partnerships), and grant revenue (one-time and multi-year). Forecasting them together requires treating them differently.

**Earned revenue** (enterprise API): somewhat predictable once you have conversion rate data. In Year 1, we're guessing. By Year 2, we'll have real data.

**Provider licensing**: lumpy and unpredictable. One deal can take 12 months. Don't model this as a smooth ramp.

**Grants**: binary (you get it or you don't) with long lead times. Budget conservatively and be surprised upward.

**Research partnerships**: manageable once established, but new partnerships require relationship building time.

The 3-year forecast below uses base case assumptions. Scenario planning is in Section 6.

---

## 2. Key Assumptions

State these clearly. When the forecast is wrong, check the assumptions first.

### Registry Growth Assumptions

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| CLI installs (cumulative) | 2,000 | 10,000 | 40,000 |
| Monthly active CLI users | 200 | 1,500 | 8,000 |
| Incidents in registry (cumulative) | 1,000 | 8,000 | 40,000 |
| Contributing organizations | 20 | 100 | 400 |
| API queries per month (end of year) | 10K | 100K | 500K |

**Assumption justification:** CLI tool growth follows a modified S-curve. We're assuming word-of-mouth via HackerNews, dev communities, and conference demos drives adoption. The year 1 → year 2 jump from 2K to 10K installs is aggressive but plausible if we get 2-3 strong press moments (a viral HN post, a notable provider announcing participation, or a high-profile model failure that drives people to check the registry).

### Enterprise API Assumptions

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Trial signups | 200 | 600 | 2,000 |
| Trial → paid conversion rate | 15% | 20% | 22% |
| Paying subscribers at year end | 20 | 100 | 350 |
| Average monthly revenue per subscriber | $900 | $1,200 | $1,600 |
| Monthly churn rate | 5% | 3% | 2% |
| New subscribers per month (end of year) | 5 | 15 | 40 |

**Assumption justification:** 15% trial conversion is standard for developer API tools with a real free trial. The average MRR per subscriber starts at $900 (mix of Starter and Professional) and grows as the subscriber base matures toward Professional. 5% monthly churn in Year 1 is higher than we'd like but realistic for early-stage without strong customer success.

### Provider Licensing Assumptions

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Provider conversations active | 6 | 12 | 20 |
| Pilots signed (free or paid) | 1-2 | 2-4 | 4-6 |
| Paying provider contracts | 0-1 | 2-4 | 5-8 |
| Average annual contract value | $50K (pilot) | $125K | $175K |
| Average deal cycle | 10 months | 9 months | 8 months |

**Assumption justification:** Provider licensing is hard to forecast. In Year 1, we're likely getting pilots at low/no cost to prove the model. Year 2 is when the first real contracts close if pilots go well. The average contract value grows as we establish pricing authority.

### Grant Assumptions

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Applications submitted | 4 | 8 | 10 |
| Award rate | 35% | 40% | 45% |
| Awards received | 1-2 | 3-4 | 4-5 |
| Average award size | $120K | $160K | $200K |
| Total grant revenue | $120K-240K | $480K-640K | $800K-1M |

**Assumption justification:** 35% award rate is achievable for a credible 501(c)(3) with a clear mission and early traction. Average award size grows as MIR develops a track record. Year 2-3 assumes we're competitive for larger NSF grants and multi-year foundation grants.

### Research Partnership Assumptions

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Partnerships signed | 2 | 5 | 10 |
| Average annual funding | $50K | $65K | $75K |
| Total research revenue | $100K | $325K | $750K |

---

## 3. Year 1 Forecast (Launch Year)

**Mission context for Year 1:** Revenue is secondary to registry credibility. A Year 1 where we have 1,000 incidents, 2 provider pilots, 20 paying enterprise subscribers, and $250K in grants is more valuable than chasing $1M in revenue with a thin registry.

### Year 1 Revenue Summary

| Revenue Stream | Conservative | Base Case | Optimistic |
|---------------|-------------|-----------|------------|
| Provider Licensing | $0 | $50K | $150K |
| Enterprise API | $20K | $60K | $120K |
| Research Partnerships | $50K | $100K | $200K |
| Grants | $100K | $200K | $400K |
| **Total** | **$170K** | **$410K** | **$870K** |

### Year 1 Monthly Enterprise API Model

Build from the bottom up. This assumes product launches Month 3 (API publicly available).

| Month | New Trials | New Paid | Total Paid | Churn | End MRR |
|-------|-----------|---------|-----------|-------|---------|
| 3 | 10 | 1 | 1 | 0 | $900 |
| 4 | 15 | 2 | 3 | 0 | $2,700 |
| 5 | 20 | 3 | 6 | 0 | $5,400 |
| 6 | 25 | 4 | 9 | 1 | $7,200 |
| 7 | 25 | 4 | 12 | 1 | $9,900 |
| 8 | 20 | 3 | 14 | 1 | $11,700 |
| 9 | 20 | 3 | 16 | 1 | $13,500 |
| 10 | 25 | 4 | 19 | 1 | $16,200 |
| 11 | 25 | 4 | 22 | 1 | $18,900 |
| 12 | 30 | 5 | 26 | 1 | $22,500 |

**Year 1 enterprise API ARR at end of year:** ~$270K run rate (though only ~$60K recognized in Year 1 given late start)

### Year 1 Key Milestones for Forecast Tracking

| Month | Milestone | Revenue Impact |
|-------|-----------|---------------|
| 1 | First CLI release, HN post | Registry credibility |
| 2 | First 100 incidents submitted | API product readiness |
| 3 | API publicly available, first trials | Start enterprise revenue |
| 4 | First conference presentation (ICLR or similar) | Provider conversation openings |
| 5 | First research partnership conversation | Research revenue pipeline |
| 6 | Mid-year review: adjust forecast | Course correction if needed |
| 7 | First provider pilot agreement (likely free) | Provider pipeline proof |
| 8 | First NSF or foundation grant application submitted | Grant pipeline |
| 10 | First enterprise paying at Professional tier | Revenue validation |
| 12 | Year-end: 1,000 incidents, 20 paying enterprises | Board reporting |

---

## 4. Year 2 Forecast (Growth Year)

By Year 2, we have real data from Year 1 to update assumptions. The forecast below uses Year 1 base case as the starting point.

### Year 2 Revenue Summary

| Revenue Stream | Conservative | Base Case | Optimistic |
|---------------|-------------|-----------|------------|
| Provider Licensing | $150K | $375K | $750K |
| Enterprise API | $180K | $360K | $720K |
| Research Partnerships | $150K | $325K | $500K |
| Grants | $300K | $500K | $800K |
| **Total** | **$780K** | **$1.56M** | **$2.77M** |

### Year 2 Provider Licensing Build

Assumes 1 pilot from Year 1 converts to standard license, and 1-2 new standard licenses close:

| Scenario | Contracts | Avg Value | Total |
|----------|-----------|-----------|-------|
| Conservative | 1 paid + 1 pilot | $150K + $0 | $150K |
| Base | 2 paid + 1 pilot | $150K + $75K + $0 | $375K |
| Optimistic | 3 paid + 1 pilot | $150K + $150K + $75K + $0 | $750K |

### Year 2 Enterprise API Build

Assumes strong churn improvement from customer success investment and product improvements:

| Metric | Year 2 |
|--------|--------|
| Subscribers at start of year | 26 |
| New subscribers (full year) | ~120 |
| Churn (full year) | ~40 |
| End of year subscribers | ~106 |
| Average MRR per subscriber | $1,200 |
| December MRR | $127K |
| Full year enterprise API revenue | ~$360K |

---

## 5. Year 3 Forecast (Scale Year)

Year 3 is when the revenue model becomes genuinely sustainable. The goal is reaching financial sustainability without dependence on a single revenue stream.

### Year 3 Revenue Summary

| Revenue Stream | Conservative | Base Case | Optimistic |
|---------------|-------------|-----------|------------|
| Provider Licensing | $500K | $1M | $2M |
| Enterprise API | $500K | $900K | $1.8M |
| Research Partnerships | $300K | $600K | $900K |
| Grants | $500K | $700K | $1M |
| **Total** | **$1.8M** | **$3.2M** | **$5.7M** |

**Year 3 sustainability check:** If MIR reaches $2M-3M in revenue with 8-10 staff, operating expenses should be approximately $1.8M-2.5M. This puts MIR at break-even or modest surplus in base case. Full financial sustainability achieved.

---

## 6. Scenario Planning

### Scenario A: Conservative (Low Provider Adoption)

**What drives it:** Provider sales cycles stretch past 12 months. Only 1 provider pilot in Year 2, first paying contract in Year 3. Enterprise API grows normally. Grants come through.

**3-year cumulative revenue:** $1.4M-2M
**Risk:** Not financially sustainable without additional grant support or cost reduction

**Mitigation:** If provider pipeline is stalling at Month 9, accelerate enterprise API growth through content marketing and partnership with developer tools that could integrate MIR. Pursue larger federal grants to compensate.

---

### Scenario B: Base Case

**What drives it:** Assumptions above hold. Anthropic pilots in Year 1, converts in Year 2. 1-2 additional providers in Year 2. Enterprise API grows steadily. Grants and research partnerships on plan.

**3-year cumulative revenue:** $3.5M-5M
**Outcome:** Financial sustainability by end of Year 3

---

### Scenario C: Optimistic (Provider First Mover Advantage)

**What drives it:** Anthropic champions MIR publicly in Year 1. This drives 2-3 more providers to move quickly (competitive pressure: "if Anthropic is in, we should be too"). Enterprise API benefits from provider credibility. Major federal grant awarded.

**3-year cumulative revenue:** $6M-10M
**Outcome:** Financial sustainability by mid-Year 2. Ability to hire faster and expand internationally.

---

### Scenario D: Registry Failure (Major Trust Event)

**What drives it:** A provider publicly challenges MIR's classification methodology. A significant incident is misfiled and causes reputational damage. Or a competitor with major funding launches.

**3-year cumulative revenue:** $500K-1M
**Outcome:** Requires major pivot or significant grant support to survive

**Mitigation:** This scenario is why classification methodology, data quality, and the incident challenge process are so important. Also why we're publishing methodology openly and building academic credibility fast.

---

## 7. Sensitivity Analysis

How much does the model change with different assumptions?

### Provider License Count Sensitivity

| Provider Contracts by Year 3 | Year 3 Revenue Impact |
|-----------------------------|---------------------|
| 3 providers (pessimistic) | -$600K from base |
| 6 providers (base) | Base case |
| 10 providers (optimistic) | +$700K from base |

Provider count has the biggest impact on Year 3 revenue. Provider sales should be the BD Director's primary focus in Years 1-2.

### Enterprise Conversion Rate Sensitivity

| Trial → Paid Conversion | Year 2 Revenue Impact |
|------------------------|---------------------|
| 10% (pessimistic) | -$180K from base |
| 20% (base) | Base case |
| 30% (optimistic) | +$180K from base |

Conversion rate is the single most important metric to track in Year 1. If it's below 10%, product changes or pricing changes are needed before Year 2.

### Churn Rate Sensitivity

| Monthly Churn (Year 2) | Year 2 Revenue Impact |
|-----------------------|---------------------|
| 5% | -$90K from base |
| 3% (base) | Base case |
| 1% | +$90K from base |

Churn has a compounding effect. Reducing churn from 5% to 3% is worth more than adding 20% more trials.

### Grant Award Rate Sensitivity

| Award Rate | Year 2 Revenue Impact |
|-----------|---------------------|
| 20% | -$200K from base |
| 40% (base) | Base case |
| 60% | +$200K from base |

Grant revenue is volatile but meaningful. Don't let it become more than 30% of total revenue in Year 3 — over-dependence on grants is a sustainability risk.

---

## 8. Headcount Required to Support Growth

Revenue targets don't materialize without the team to achieve them.

### Year 1 Team (3-4 people)

| Role | Type | Cost Estimate |
|------|------|--------------|
| Executive Director | Full-time | $110K-130K |
| Technical Lead | Full-time | $120K-140K |
| BD Director | Full-time | $85K-115K |
| Operations / Community Manager | Part-time or contractor | $30K-50K |

**Total Year 1 staff cost:** $345K-435K

### Year 2 Team (5-7 people)

Add:
- Software Engineer (API, infrastructure) — $120K-140K
- BD Associate (enterprise sales support) — $65K-80K
- Community Lead (registry quality, contributor relations) — $70K-85K

**Total Year 2 staff cost:** $600K-740K

### Year 3 Team (8-12 people)

Add:
- Data Engineer — $115K-135K
- Security and Compliance Lead — $110K-130K
- 1-2 additional Software Engineers or ML Engineers
- Policy / Regulatory Affairs Lead (EU expansion) — $90K-110K

**Total Year 3 staff cost:** $1.0M-1.4M

---

## 9. Revenue vs Expense Burn

### Simplified P&L by Year

| Line Item | Year 1 | Year 2 | Year 3 |
|-----------|--------|--------|--------|
| Total Revenue | $410K | $1.56M | $3.2M |
| Staff Costs | ($390K) | ($670K) | ($1.2M) |
| Infrastructure (AWS/GCP) | ($40K) | ($100K) | ($200K) |
| Legal and Compliance | ($30K) | ($40K) | ($50K) |
| Marketing and BD | ($30K) | ($60K) | ($100K) |
| G&A (accounting, tools, office) | ($25K) | ($40K) | ($60K) |
| **Net Surplus / (Deficit)** | **($105K)** | **$650K** | **$1.59M** |

Year 1 requires $100K+ of bridge funding (grants, founding donations). Year 2 moves into surplus. Year 3 generates significant surplus that funds reserves and program expansion.

**Reserves target:** 6 months of operating expenses by end of Year 3 (~$800K)

---

## 10. Forecast Review Process

### Monthly

BD Director reviews:
- Actual enterprise API MRR vs forecast
- New trial signups vs target
- Pipeline stage movement

### Quarterly

BD Director + ED review:
- Actual vs forecast by all four revenue streams
- Update base case assumptions with real data
- Adjust headcount plan if revenue is significantly ahead or behind

### Annually

Board reviews:
- Full-year actuals vs forecast
- Updated 3-year model with Year 1 actuals incorporated
- Approve or revise Year 2 headcount plan

---

## 11. Cross-References

- **Revenue stream definitions:** `01_Sales_Strategy_Overview.md`
- **Pipeline stages and conversion tracking:** `02_Sales_Process_and_Pipeline.md`
- **CRM dashboards that feed this forecast:** `06_CRM_Setup_and_Workflow.md`
- **Account-specific revenue expectations:** `10_Key_Accounts_Strategy.md`
- **Financial plan and cash flow:** `../07_Financial_Plan/` (if generated)
- **Grant applications and targets:** `../06_Fundraising/` (if generated)
- **Operating expenses and infrastructure costs:** `../09_Operations/05_Technology_Stack_and_Infrastructure.md`
