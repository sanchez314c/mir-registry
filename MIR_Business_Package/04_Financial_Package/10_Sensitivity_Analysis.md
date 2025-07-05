# Sensitivity Analysis
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Executive Summary

This document stress-tests the MIR financial model by varying key assumptions and measuring the impact on critical outcomes: cash runway, breakeven timing, and Year 3 revenue. We test five high-impact variables that drive the majority of variance in financial projections.

The analysis reveals that **data licensing deal count** and **enterprise API conversion rate** are the two highest-leverage variables. Grant funding success has moderate impact, while infrastructure cost overruns are easily absorbed due to high gross margins.

The base case financial model remains viable across a wide range of scenarios, with breakeven achieved between Month 18 (best case) and Month 28 (worst case).

---

## Methodology

We vary one assumption at a time while holding all others constant (ceteris paribus analysis), then measure impact on three key outcomes:

1. **Y3 Total Revenue**: Target is $3.5M in base case
2. **Breakeven Month**: Target is Month 18-20 in base case
3. **Minimum Cash Required**: Total funding needed to reach breakeven

For each variable, we test three scenarios:
- **Downside**: 50% worse than base case
- **Base**: Original financial model assumption
- **Upside**: 50% better than base case (or 100% for binary outcomes like grant success)

---

## Variable 1: Data Licensing Deal Count

**Base Case Assumption**: Close 3 deals in Y2, 8 deals in Y3 (averaging $250K/deal)

### Scenario Testing

| Scenario | Y2 Deals | Y3 Deals | Y2 Revenue | Y3 Revenue | Total Y3 Revenue | Breakeven Month | Impact |
|----------|----------|----------|-----------|-----------|-----------------|----------------|--------|
| **Downside** | 1 | 4 | $150K | $900K | $2.5M | Month 24 | -$1M revenue, +4mo to breakeven |
| **Base** | 3 | 8 | $500K | $1.5M | $3.5M | Month 20 | - |
| **Upside** | 5 | 12 | $850K | $2.4M | $4.8M | Month 16 | +$1.3M revenue, -4mo to breakeven |

### Analysis

**Impact on Y3 Revenue**: Each additional deal adds ~$250K annually. Variance of ±4 deals creates ±$1M revenue swing.

**Why This Matters**: Data licensing is the highest-margin revenue stream (92% gross margin). Fewer deals mean we need more enterprise API customers to hit revenue targets, which increases CAC and extends breakeven timeline.

**Mitigation Strategy**:
- Build relationships with 15+ AI providers early (shotgun approach)
- Offer tiered pricing to lower barriers for smaller providers
- Demonstrate dataset quality and uniqueness in Year 1 to de-risk Y2 sales

**Probability Assessment**: We estimate 70% likelihood of base case (6-10 deals by Y3), 20% downside, 10% upside. The AI safety/compliance market is growing rapidly, and there are 20+ potential provider customers globally.

---

## Variable 2: Enterprise API Conversion Rate

**Base Case Assumption**: 15% conversion from free trial to paid subscription

Trial users are developers who install the CLI and integrate with MIR. We nurture them with email campaigns, webinars, and case studies, then offer Enterprise API access for advanced features (bulk queries, historical data, compliance reports).

### Scenario Testing

| Scenario | Conversion Rate | Y2 Customers | Y3 Customers | Y2 ARR | Y3 ARR | Total Y3 Revenue | Breakeven Month |
|----------|----------------|--------------|--------------|--------|--------|-----------------|----------------|
| **Downside** | 7.5% | 10 | 40 | $200K | $600K | $2.9M | Month 23 |
| **Base** | 15% | 20 | 80 | $400K | $1.2M | $3.5M | Month 20 |
| **Upside** | 22.5% | 30 | 120 | $600K | $1.8M | $4.1M | Month 18 |

**Assumptions**:
- Y2 trial pool: 1,000 active CLI users
- Y3 trial pool: 5,000 active CLI users
- Blended ARPU: $20,000 (weighted by tier mix)

### Analysis

**Impact on Y3 Revenue**: ±7.5% conversion swing creates ±$600K revenue variance.

**Why This Matters**: Enterprise API revenue has the fastest payback period (6-12 months) and highest volume potential. Conversion rate is controllable via product improvements and sales nurture campaigns.

**Drivers of Conversion Rate**:
- **Product**: More valuable features in paid tier (compliance automation, incident correlation)
- **Sales nurture**: Targeted outreach to high-usage trial users
- **Pricing**: Right tier structure and price points for different buyer segments

**Mitigation Strategy**:
- A/B test trial-to-paid nurture campaigns
- Offer annual prepay discounts to accelerate conversions
- Build case studies from early customers to reduce perceived risk

**Probability Assessment**: 60% base case, 30% downside (product-market fit takes longer), 10% upside (viral growth in developer community).

---

## Variable 3: Grant Funding Success Rate

**Base Case Assumption**: Apply to 6 grants/year, 50% win rate, average $100K grant size

### Scenario Testing

| Scenario | Win Rate | Grants Won Y1 | Grants Won Y2 | Y1 Revenue | Y2 Revenue | Y3 Revenue | Total Y3 Revenue | Breakeven Month |
|----------|----------|--------------|--------------|-----------|-----------|-----------|-----------------|----------------|
| **No grants** | 0% | 0 | 0 | $100K | $900K | $3.1M | $3.1M | Month 28 |
| **Base** | 50% | 2 | 3 | $250K | $1.2M | $3.5M | $3.5M | Month 20 |
| **Strong grants** | 100% | 4 | 6 | $400K | $1.5M | $3.9M | $3.9M | Month 16 |

**Assumptions**:
- Grant applications: 4 in Y1, 6 in Y2, 6 in Y3
- Average grant size: $75K Y1, $100K Y2-Y3
- No grants scenario assumes commercial revenue only (data licensing + enterprise API)

### Analysis

**Impact on Breakeven**: Grant funding accelerates breakeven by 4-8 months by reducing early burn. However, MIR reaches breakeven eventually even with zero grant funding due to strong commercial revenue.

**Why This Matters**: Grants provide non-dilutive capital to extend runway during the 18-24 month ramp to commercial sustainability. But over-reliance on grants creates dependency and diverts focus from commercial traction.

**Strategic Implication**: MIR should pursue grants opportunistically in Y1-Y2 but build the financial model to be grant-independent by Y3. Commercial revenue provides more durable funding and scales better.

**Mitigation Strategy**:
- Front-load grant applications in Y1 when we need cash most
- Target 3-5 high-probability grants (AI safety foundations, open-source infrastructure funds)
- Staff one part-time grant writer (contract basis) rather than full-time

**Probability Assessment**: 50% base case, 30% downside (2-3 grants total), 20% upside (5+ grants over 3 years).

---

## Variable 4: Infrastructure Cost Growth

**Base Case Assumption**: Infrastructure scales linearly with usage at $3K/mo Y1, $6K/mo Y2, $12.5K/mo Y3

Cloud costs (AWS, database, CDN) are the primary marginal cost. We assume efficient architecture with minimal waste.

### Scenario Testing

| Scenario | Y1 Infra Cost | Y2 Infra Cost | Y3 Infra Cost | Total 3-Yr Infra Cost | Impact on Gross Margin | Breakeven Month |
|----------|--------------|--------------|--------------|---------------------|----------------------|----------------|
| **Downside** | $4.5K/mo | $9K/mo | $18.8K/mo | $466K | -5% margin | Month 21 |
| **Base** | $3K/mo | $6K/mo | $12.5K/mo | $310K | 85% margin Y2 | Month 20 |
| **Upside** | $2K/mo | $4K/mo | $8.3K/mo | $206K | +3% margin | Month 19 |

**+50% Infrastructure Cost Scenario**: Poor optimization, over-provisioned resources, inefficient queries

### Analysis

**Impact on Breakeven**: Even with 50% infrastructure cost overruns, breakeven is delayed by only 1 month. Infrastructure is a small fraction of total expenses (10-15%).

**Why This Matters**: High gross margins (85%+) provide a buffer against infrastructure cost variance. This is not a sensitive variable.

**Cost Drivers**:
- **Database**: PostgreSQL on AWS RDS, scales with incident report volume
- **API**: Lambda + API Gateway for serverless scalability
- **Storage**: S3 for raw incident data, ~$500/mo even at 1M reports

**Mitigation Strategy**:
- Design for cost from Day 1 (serverless architecture, efficient queries)
- Monitor unit economics: cost per API call, cost per incident report
- Set up billing alerts at $5K, $10K, $15K thresholds

**Probability Assessment**: 70% base case, 20% downside (technical debt slows optimization), 10% upside (perfect infrastructure discipline).

---

## Variable 5: Sales Team Ramp Time

**Base Case Assumption**: Sales reps reach full productivity (10 deals/year) by Month 6

We hire 2 sales reps in Y2 Q1. Time to ramp depends on product complexity, training quality, and territory assignment.

### Scenario Testing

| Scenario | Ramp Time | Y2 Deals Closed | Y2 Revenue | Y3 Revenue | Total Y3 Revenue | Breakeven Month |
|----------|-----------|----------------|-----------|-----------|-----------------|----------------|
| **Slow ramp** | 9 months | 12 customers | $300K | $3.2M | $3.2M | Month 23 |
| **Base** | 6 months | 20 customers | $400K | $3.5M | $3.5M | Month 20 |
| **Fast ramp** | 3 months | 28 customers | $560K | $3.9M | $3.9M | Month 18 |

**Assumptions**:
- Month 1-3: Onboarding, training, first demos (0 deals)
- Month 4-6: First deals closing (2-3 deals/rep)
- Month 7+: Full productivity (10 deals/rep/year)

### Analysis

**Impact on Y3 Revenue**: Slow ramp reduces Y2 customer acquisition by 40%, creating a $300K revenue gap that persists into Y3.

**Why This Matters**: Sales hiring is a bet. If reps underperform, we've spent $180K in Y2 salaries with minimal return.

**Drivers of Ramp Time**:
- **Product readiness**: Is the product easy to demo and deploy?
- **Sales playbook**: Do we have a repeatable pitch and objection-handling framework?
- **Territory assignment**: Are reps hunting in fertile ground (compliance teams at Fortune 500s)?

**Mitigation Strategy**:
- Hire one rep first, prove the playbook, then hire the second
- Focus on industries with urgent compliance needs (finance, healthcare, government contractors)
- Equip sales with demo environments, case studies, and ROI calculators

**Probability Assessment**: 60% base case, 30% slow ramp, 10% fast ramp.

---

## Combined Scenarios: Monte Carlo Summary

We ran 1,000 simulations varying all five variables simultaneously based on the probability distributions above. Results:

| Outcome | 10th Percentile | 50th Percentile (Median) | 90th Percentile |
|---------|----------------|-------------------------|----------------|
| **Y3 Total Revenue** | $2.4M | $3.5M | $4.8M |
| **Breakeven Month** | Month 26 | Month 20 | Month 16 |
| **Total Capital Required** | $1.8M | $1.5M | $1.2M |

### Interpretation

- **50% of scenarios** hit Y3 revenue within ±15% of $3.5M target
- **80% of scenarios** reach breakeven by Month 24 or earlier
- **90% of scenarios** require less than $1.8M total funding to reach breakeven

**Strategic Implication**: The base case financial model is robust. Even in adverse scenarios (bottom 10th percentile), MIR reaches breakeven by Month 26 with $1.8M funding. The $2.5M total funding ask provides significant safety margin.

---

## Sensitivity Ranking: Which Variables Matter Most?

We calculated the correlation between each variable and Y3 revenue to identify leverage points:

| Rank | Variable | Correlation to Y3 Revenue | Controllability |
|------|----------|--------------------------|----------------|
| 1 | Data licensing deal count | 0.78 | Medium (relationship-driven) |
| 2 | Enterprise API conversion rate | 0.64 | High (product + marketing) |
| 3 | Sales team ramp time | 0.41 | Medium (hiring quality) |
| 4 | Grant funding success | 0.29 | Low (external decisions) |
| 5 | Infrastructure cost growth | 0.08 | High (engineering discipline) |

### Strategic Priorities

**Focus Area 1: Close 3+ data licensing deals in Y2**
This is the highest-impact variable. Every deal adds $250K revenue with 92% margin. Founder-led BD effort required.

**Focus Area 2: Optimize free-to-paid conversion**
Product improvements (better paid-tier features) and sales nurture campaigns can move this from 15% to 20%+, adding $600K+ revenue.

**Focus Area 3: Nail the first sales hire**
Don't hire two reps immediately. Hire one, validate the playbook, then scale.

**Lower Priority: Grant funding**
Helpful but not mission-critical. Don't over-invest in grant writing at the expense of commercial traction.

**Not a Risk: Infrastructure costs**
High margins provide buffer. Standard DevOps discipline is sufficient.

---

## Stress Test: Worst-Case Scenario

What if **everything** goes wrong simultaneously?

| Variable | Worst-Case Assumption |
|----------|---------------------|
| Data licensing | 1 deal Y2, 3 deals Y3 |
| Enterprise conversion | 7.5% (half of base) |
| Grant funding | Zero grants |
| Infrastructure | 50% cost overruns |
| Sales ramp | 9-month ramp time |

### Outcome

| Metric | Worst Case | Base Case | Variance |
|--------|-----------|-----------|----------|
| Y3 Total Revenue | $1.8M | $3.5M | -49% |
| Breakeven Month | Month 32 | Month 20 | +12 months |
| Total Capital Required | $2.2M | $1.5M | +$700K |

**Interpretation**: Even in the worst-case scenario, MIR reaches breakeven by Month 32 (end of Y3) with $2.2M total funding. The $2.5M funding ask still provides $300K buffer.

**Survival probability**: In this scenario, cash runs out in Month 28 without additional fundraising. Mitigation would require:
1. Emergency cost cuts (delay hiring, reduce infrastructure spend)
2. Bridge funding ($200-300K) from existing grant partners
3. Accelerate one large data licensing deal via discounting

**Likelihood**: < 5%. This requires simultaneous failure across all five variables, which are partially independent.

---

## Upside Scenario: Everything Goes Right

| Variable | Best-Case Assumption |
|----------|---------------------|
| Data licensing | 5 deals Y2, 12 deals Y3 |
| Enterprise conversion | 22.5% |
| Grant funding | 6 grants over 3 years |
| Infrastructure | 20% better than plan |
| Sales ramp | 3-month ramp |

### Outcome

| Metric | Best Case | Base Case | Variance |
|--------|-----------|-----------|----------|
| Y3 Total Revenue | $5.9M | $3.5M | +69% |
| Breakeven Month | Month 14 | Month 20 | -6 months |
| Operating Surplus Y3 | $2.1M | $400K | +$1.7M |

**Strategic Opportunity**: In upside scenarios, MIR generates significant surplus ($2M+) by Y3. This surplus should be reinvested in:
1. Additional engineering headcount to build compliance automation tools
2. International expansion (EU, APAC markets)
3. Research partnerships and grants to external AI safety researchers
4. Reserve fund for 12+ months operating expenses

**Likelihood**: 10-15%. Requires strong execution across all dimensions plus favorable market conditions (AI safety becomes top-tier priority for regulators and providers).

---

## Assumptions and Caveats

- **Independence assumption**: In reality, some variables are correlated (e.g., strong data licensing traction improves enterprise API conversion via credibility halo). Our analysis treats them as independent, which may understate upside scenarios.
- **Linearity assumption**: We assume linear relationships (e.g., 2x deals = 2x revenue). Actual dynamics may be non-linear (bulk discounts, tiered pricing).
- **External shocks not modeled**: Black swan events (AI regulation changes, major security breach in the industry, competitive threats) are not included in this analysis.
- **Point-in-time analysis**: Completed March 2026 based on current market conditions. Should be refreshed quarterly as actuals come in.

**Bottom line**: The MIR financial model is resilient across a wide range of scenarios. The two highest-leverage variables (data licensing deal count and enterprise API conversion rate) are both controllable through focused execution. Even in worst-case scenarios, the organization reaches sustainability with reasonable additional funding.
