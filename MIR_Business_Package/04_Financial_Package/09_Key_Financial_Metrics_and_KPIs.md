# Key Financial Metrics and KPIs
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Executive Summary

This document defines the 18 key performance indicators that MIR tracks to measure financial health, growth trajectory, mission impact, and operational efficiency. Each metric includes a definition, measurement methodology, and targets for Years 1-3.

These KPIs are reviewed monthly by the executive team and quarterly by the Board of Directors. Red/yellow/green thresholds are established for each metric to trigger strategic adjustments when performance deviates from plan.

---

## Financial Health Metrics

### 1. Monthly Recurring Revenue (MRR)

**Definition**: Predictable monthly revenue from Enterprise API subscriptions, normalized to monthly equivalent for annual contracts.

**Measurement**: Sum of all active subscription contracts divided by contract length in months.

**Formula**: MRR = (Annual Contract Value / 12) for all active subscriptions

| Period | Target MRR | Notes |
|--------|-----------|-------|
| Y1 Q4 | $5,000 | 2-3 pilot customers at Starter tier |
| Y2 Q4 | $33,333 | 20 customers, blended tier mix |
| Y3 Q4 | $100,000 | 80 customers, weighted toward Professional tier |

**Thresholds**: Green ≥ 90% of target, Yellow 70-90%, Red < 70%

---

### 2. Annual Recurring Revenue (ARR)

**Definition**: MRR × 12. Annualized run-rate of subscription revenue.

**Measurement**: Calculated monthly based on current MRR.

| Period | Target ARR |
|--------|-----------|
| Y1 Q4 | $60,000 |
| Y2 Q4 | $400,000 |
| Y3 Q4 | $1,200,000 |

---

### 3. Cash Runway

**Definition**: Months of operating expenses covered by current cash balance.

**Measurement**: Cash balance / Average monthly burn rate

**Formula**: Runway (months) = Current Cash / ((Total Expenses Last 3 Months) / 3)

| Period | Target Runway | Notes |
|--------|--------------|-------|
| Y1 Q1 | 12+ months | Post-seed funding close |
| Y1 Q4 | 8-10 months | Before Y2 revenue ramps |
| Y2 Q4 | 10-12 months | Revenue now covering 60%+ of expenses |
| Y3 Q4 | 15+ months | Approaching breakeven |

**Red flag**: Runway < 6 months triggers emergency fundraising.

---

### 4. Burn Rate

**Definition**: Monthly cash consumption before revenue.

**Measurement**: (Total operating expenses - Revenue) / number of months

| Period | Target Burn Rate | Notes |
|--------|-----------------|-------|
| Y1 avg | $60,000/mo | Team of 5, minimal infrastructure |
| Y2 avg | $55,000/mo | Revenue now offsetting 50%+ of expenses |
| Y3 avg | $25,000/mo | Revenue covering 85%+ of expenses |

**Target**: Reduce burn rate 30%+ year-over-year through revenue growth (not cost cuts).

---

### 5. Revenue per Employee

**Definition**: Total annual revenue divided by full-time equivalent headcount.

**Measurement**: Calculated annually.

| Period | Target Revenue/FTE | Headcount | Total Revenue |
|--------|-------------------|-----------|---------------|
| Y1 | $50,000 | 5 | $250,000 |
| Y2 | $109,091 | 11 | $1,200,000 |
| Y3 | $200,000 | 17.5 | $3,500,000 |

**Benchmark**: Healthy non-profits target $150K-$250K revenue per FTE. MIR reaches benchmark by Y3.

---

## Growth Metrics

### 6. Revenue Growth Rate (YoY)

**Definition**: Year-over-year percentage increase in total revenue.

**Formula**: ((Revenue This Year - Revenue Last Year) / Revenue Last Year) × 100

| Period | Target Growth Rate |
|--------|-------------------|
| Y1 to Y2 | 380% |
| Y2 to Y3 | 192% |
| Y3 to Y4 | 71% |

**Note**: Growth rate decelerates as base grows, but absolute dollar growth accelerates.

---

### 7. Net New ARR

**Definition**: ARR added (new customers + expansions) minus ARR lost (churn + contractions) in a given period.

**Measurement**: Calculated quarterly.

| Period | Target Net New ARR | Notes |
|--------|-------------------|-------|
| Y2 Q1 | $60,000 | Early sales traction |
| Y2 Q2-Q4 | $90,000/quarter | Sales team fully ramped |
| Y3 Q1-Q4 | $200,000/quarter | Multiple sales reps, inbound flow |

**Red flag**: Two consecutive quarters of declining net new ARR.

---

### 8. Customer Acquisition Cost (CAC)

**Definition**: Total sales and marketing expenses divided by new customers acquired.

**Measurement**: Calculated quarterly, reviewed against unit economics.

| Period | Target CAC | Notes |
|--------|-----------|-------|
| Y2 | $12,000 | Heavy outbound, building brand |
| Y3 | $8,000 | Inbound improving, content working |
| Y4 | $6,500 | Strong brand, word-of-mouth referrals |

**Target**: CAC payback < 12 months. See Unit Economics doc for LTV/CAC targets.

---

### 9. Customer Lifetime Value (LTV)

**Definition**: Total gross profit expected from a customer over their entire relationship.

**Measurement**: (Average Annual Revenue per Customer × Gross Margin % × Average Retention Years)

| Period | Target Blended LTV | Notes |
|--------|-------------------|-------|
| Y2 | $88,463 | Weighted by tier mix |
| Y3 | $115,000 | Mix shifting toward Professional/Enterprise |
| Y4 | $150,000 | Mature customer base, proven retention |

**Target**: LTV/CAC ratio > 3.0x (MIR targets 10x+).

---

### 10. Logo Count

**Definition**: Total number of paying Enterprise API customers.

**Measurement**: Count of active subscriptions (any tier).

| Period | Target Logos | Notes |
|--------|-------------|-------|
| Y1 Q4 | 3 | Pilot phase |
| Y2 Q4 | 20 | Product-market fit validated |
| Y3 Q4 | 80 | Scaling motion |
| Y4 Q4 | 200 | Market penetration |

**Note**: Logo count is vanity metric unless paired with revenue mix. Track tier distribution separately.

---

## Mission Impact Metrics

### 11. Incident Reports Collected

**Definition**: Total number of structured incident reports submitted to MIR registry via CLI tool.

**Measurement**: Database query, updated daily.

| Period | Target Reports | Notes |
|--------|---------------|-------|
| Y1 Q4 | 5,000 | Early adopter community |
| Y2 Q4 | 50,000 | Product growing, more integrations |
| Y3 Q4 | 250,000 | Mainstream adoption |

**Impact**: More reports = better dataset = higher value to AI providers.

---

### 12. Active CLI Installations

**Definition**: Unique installations of MIR CLI tool with at least one incident report in the last 30 days.

**Measurement**: Telemetry data (anonymized, opt-in).

| Period | Target Active Installs | Notes |
|--------|----------------------|-------|
| Y1 Q4 | 500 | Developer early adopters |
| Y2 Q4 | 5,000 | Community growth, integrations with Cursor, Claude Code |
| Y3 Q4 | 25,000 | Mainstream tool, bundled with agents |

**Target**: 10% monthly active usage rate (installs that report at least once per month).

---

### 13. Registry Coverage (Model-Versions Tracked)

**Definition**: Number of distinct AI model versions with at least one incident report in MIR registry.

**Measurement**: Database query of unique (model_name, version) pairs.

| Period | Target Model Versions | Notes |
|--------|---------------------|-------|
| Y1 Q4 | 25 | Claude, GPT-4, Gemini variants |
| Y2 Q4 | 100 | Expanded coverage across providers |
| Y3 Q4 | 300 | Comprehensive coverage including open-source models |

**Impact**: Breadth of coverage increases value for researchers and AI safety teams.

---

### 14. Public Citations and References

**Definition**: Number of academic papers, blog posts, and media articles citing MIR data.

**Measurement**: Manual tracking via Google Scholar, media monitoring.

| Period | Target Citations | Notes |
|--------|-----------------|-------|
| Y1 | 5 | Early research partnerships |
| Y2 | 25 | Growing awareness in AI safety community |
| Y3 | 75 | Established as authoritative source |

**Impact**: Public citations validate mission impact and attract grant funding.

---

## Operational Efficiency Metrics

### 15. Gross Margin %

**Definition**: (Revenue - Cost of Goods Sold) / Revenue × 100

**COGS includes**: Infrastructure (AWS, database), support costs directly attributable to customers.

**Measurement**: Calculated monthly.

| Period | Target Gross Margin | Notes |
|--------|-------------------|-------|
| Y1 | 70% | Early infrastructure buildout overhead |
| Y2 | 85% | Economies of scale kicking in |
| Y3 | 88% | Optimized infrastructure, automated support |

**Benchmark**: SaaS companies target 75-85%. MIR exceeds due to low marginal cost.

---

### 16. Churn Rate (Annual)

**Definition**: Percentage of customers lost in a 12-month period.

**Formula**: (Customers Lost in Year / Customers at Start of Year) × 100

**Measurement**: Calculated annually, monitored quarterly.

| Period | Target Annual Churn | Notes |
|--------|-------------------|-------|
| Y2 | ≤ 15% | Some pilot customers may not renew |
| Y3 | ≤ 10% | Product maturity, customer success team in place |
| Y4 | ≤ 8% | Best-in-class retention for compliance tools |

**Red flag**: Churn > 20% indicates product-market fit issues.

---

### 17. Support Ticket Resolution Time (Median)

**Definition**: Median hours from ticket creation to resolution for Enterprise API customers.

**Measurement**: Helpdesk system metrics.

| Period | Target Median Resolution | Notes |
|--------|------------------------|-------|
| Y2 | 24 hours | Small team, manual support |
| Y3 | 12 hours | Dedicated support engineer, better docs |
| Y4 | 6 hours | Automated triage, knowledge base mature |

**SLA commitment**: Enterprise tier customers receive 24-hour response guarantee.

---

### 18. Infrastructure Cost as % of Revenue

**Definition**: (Total AWS + database + CDN costs) / Total Revenue × 100

**Measurement**: Calculated monthly.

| Period | Target % | Monthly Infrastructure Cost | Revenue |
|--------|---------|---------------------------|---------|
| Y1 | 14.4% | $3,000/mo | $20,833/mo avg |
| Y2 | 6.0% | $6,000/mo | $100,000/mo avg |
| Y3 | 4.3% | $12,500/mo | $291,667/mo avg |

**Target**: Infrastructure costs should decline as % of revenue as we scale.

---

## Dashboard and Reporting Cadence

### Monthly Executive Review
- Cash runway, burn rate, MRR/ARR
- Revenue growth vs. plan
- CAC and LTV trends
- Incident report volume

### Quarterly Board Reporting
- All financial health metrics
- Growth metrics with YoY comparison
- Mission impact metrics with qualitative case studies
- Operational efficiency trends

### Annual Strategic Planning
- 5-year revenue and impact projections
- Revisit assumptions in financial model
- Adjust targets based on market conditions

---

## Red/Yellow/Green Thresholds

| Metric | Green | Yellow | Red |
|--------|-------|--------|-----|
| Revenue vs. Plan | ≥ 90% | 70-90% | < 70% |
| Cash Runway | ≥ 10 mo | 6-10 mo | < 6 mo |
| Annual Churn | ≤ 10% | 10-20% | > 20% |
| LTV/CAC | ≥ 5.0x | 3.0-5.0x | < 3.0x |
| Gross Margin | ≥ 80% | 70-80% | < 70% |
| Incident Reports vs. Plan | ≥ 85% | 60-85% | < 60% |

---

## Assumptions and Caveats

- **Tier mix assumptions**: Projected customer tier distribution based on early sales conversations. Actual mix will vary based on market dynamics.
- **Churn rate projections**: Based on comparable compliance/security SaaS products. MIR's non-profit status may increase trust and reduce churn.
- **Infrastructure scaling**: Assumes linear cost growth with usage. Actual costs may spike during platform migrations or scaling events.
- **Mission impact metrics**: Incident report volume depends on CLI adoption, which is driven by developer community engagement (hard to forecast precisely).

**Review cycle**: This KPI document is reviewed and updated annually. Targets are adjusted based on actual performance and market feedback.
