# Break-Even Analysis
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents

1. [Overview](#overview)
2. [Cost Structure](#cost-structure)
3. [Revenue Ramp Assumptions](#revenue-ramp)
4. [Monthly Break-Even Model](#monthly-model)
5. [Break-Even Calculation](#calculation)
6. [Contribution Margin by Revenue Stream](#contribution)
7. [Sensitivity: Break-Even Under Different Scenarios](#sensitivity)
8. [Path to Full Financial Sustainability](#sustainability)

---

## 1. Overview {#overview}

Break-even for MIR is defined as the month in which recurring, earned revenue covers total monthly operating costs without relying on the seed grant principal.

This is distinct from grant-funded solvency (where grants cover costs, which happens from day one). The meaningful question is: when does MIR's earned revenue (data licensing + enterprise API subscriptions) make the organization self-sustaining regardless of future grant outcomes?

**Projected break-even month: Month 20 (August 2027)**

At that point, earned revenue alone crosses the monthly operating cost line. Grant revenue, while still significant, becomes a growth accelerant rather than a survival dependency.

---

## 2. Cost Structure {#cost-structure}

### Fixed Monthly Costs (Year 1 baseline)

These costs occur regardless of revenue level.

| Cost Category | Monthly Amount | Annual |
|---------------|---------------:|-------:|
| Salaries (5 FTE) | $42,500 | $510,000 |
| Payroll taxes and benefits (~18%) | $7,650 | $91,800 |
| Cloud infrastructure (AWS/GCP) | $3,000 | $36,000 |
| Office tools and software subscriptions | $1,200 | $14,400 |
| Legal and compliance (retainer) | $1,500 | $18,000 |
| Accounting and bookkeeping | $800 | $9,600 |
| Insurance (D&O, cyber, general) | $700 | $8,400 |
| Communications and marketing (minimal Y1) | $400 | $4,800 |
| Miscellaneous / contingency | $750 | $9,000 |
| **Total Fixed Monthly (Y1)** | **$58,500** | **$702,000** |

*One-time Y1 startup costs excluded from monthly model (501c3 filing $15K, initial equipment $42K, security deposits $6K = $63K one-time)*

### Variable Costs

Variable costs scale with revenue activity.

| Cost Category | Driver | Rate |
|---------------|--------|------|
| Payment processing | Enterprise API revenue | 2.5% |
| Data pipeline compute (per incident) | Incident volume | ~$0.002/incident |
| Support costs | Enterprise customers | ~$200/customer/mo |
| Contract legal (per deal) | Data licensing deals | ~$3K/deal |

At Y1-Y2 scale, variable costs are minimal (estimated $2K-$8K/month). They become material in Y3+ when enterprise customers and incident volumes scale significantly.

---

## 3. Revenue Ramp Assumptions {#revenue-ramp}

### Grant Revenue (Monthly)

| Period | Monthly Grant Revenue | Notes |
|--------|----------------------:|-------|
| M1-M6 (Jan-Jun 2026) | $12,500 | First grants begin disbursing |
| M7-M12 (Jul-Dec 2026) | $12,500 | Full Y1 annualized: $150K |
| M13-M18 (Jan-Jun 2027) | $25,000 | Y2 grants: $300K annualized |
| M19-M24 (Jul-Dec 2027) | $25,000 | Stable |
| M25+ (2028+) | $33,333 | Y3: $400K annualized |

### Data Licensing Revenue (Monthly)

| Period | Monthly Amount | Deals Active | Notes |
|--------|---------------:|:------------:|-------|
| M1-M6 | $0 | 0 | Building registry, no licensable data yet |
| M7-M9 | $4,200 | 0.5 (pilot) | Paid pilot with 1 provider, partial month |
| M10-M12 | $8,333 | 1 | First full data license deal: $100K/yr |
| M13-M18 | $20,833 | 2.5 avg | 2-3 providers; $250K/yr blended |
| M19-M24 | $33,333 | 4 avg | 4 providers; $400K/yr blended |
| M25+ | $100,000 | 8 avg | Y3 licensing: $1.5M/yr (8 providers) |

*Blended deal size grows over time as providers see value and upgrade. Early deals: $50-75K/yr. Y3 deals: $150-200K/yr for established providers.*

### Enterprise API Subscriptions (Monthly)

Subscribers grow gradually. Churn assumed at 5%/month in Y1, dropping to 2% by Y2.

| Period | Subscribers | Avg MRR/Sub | Monthly Revenue |
|--------|:-----------:|------------:|----------------:|
| M1-M3 | 0 | - | $0 |
| M4-M6 | 3 | $750 | $2,250 |
| M7-M9 | 8 | $900 | $7,200 |
| M10-M12 | 15 | $1,000 | $15,000 |
| M13-M15 | 22 | $1,100 | $24,200 |
| M16-M18 | 30 | $1,200 | $36,000 |
| M19-M21 | 42 | $1,300 | $54,600 |
| M22-M24 | 58 | $1,400 | $81,200 |
| M25-M30 | 80+ | $1,500 | $120,000+ |

---

## 4. Monthly Break-Even Model {#monthly-model}

The following table shows monthly costs vs total revenue for the first 24 months.

| Month | Fixed Costs | Variable | Total Costs | Grant Rev | Data License | API Subs | Total Revenue | Net (month) | Cumulative |
|-------|------------:|---------:|------------:|----------:|-------------:|---------:|--------------:|------------:|----------:|
| M1 | $58,500 | $500 | $59,000 | $12,500 | $0 | $0 | $12,500 | ($46,500) | ($46,500) |
| M2 | $58,500 | $500 | $59,000 | $12,500 | $0 | $0 | $12,500 | ($46,500) | ($93,000) |
| M3 | $58,500 | $500 | $59,000 | $12,500 | $0 | $0 | $12,500 | ($46,500) | ($139,500) |
| M4 | $58,500 | $1,000 | $59,500 | $12,500 | $0 | $2,250 | $14,750 | ($44,750) | ($184,250) |
| M5 | $58,500 | $1,000 | $59,500 | $12,500 | $0 | $2,250 | $14,750 | ($44,750) | ($229,000) |
| M6 | $58,500 | $1,200 | $59,700 | $12,500 | $0 | $2,250 | $14,750 | ($44,950) | ($273,950) |
| M7 | $59,500 | $1,500 | $61,000 | $12,500 | $4,200 | $7,200 | $23,900 | ($37,100) | ($311,050) |
| M8 | $59,500 | $1,800 | $61,300 | $12,500 | $4,200 | $7,200 | $23,900 | ($37,400) | ($348,450) |
| M9 | $59,500 | $2,000 | $61,500 | $12,500 | $4,200 | $7,200 | $23,900 | ($37,600) | ($386,050) |
| M10 | $60,500 | $2,200 | $62,700 | $12,500 | $8,333 | $15,000 | $35,833 | ($26,867) | ($412,917) |
| M11 | $60,500 | $2,400 | $62,900 | $12,500 | $8,333 | $15,000 | $35,833 | ($27,067) | ($439,984) |
| M12 | $60,500 | $2,600 | $63,100 | $12,500 | $8,333 | $15,000 | $35,833 | ($27,267) | ($467,251) |
| M13 | $72,000 | $3,000 | $75,000 | $25,000 | $16,667 | $24,200 | $65,867 | ($9,133) | ($476,384) |
| M14 | $72,000 | $3,200 | $75,200 | $25,000 | $16,667 | $24,200 | $65,867 | ($9,333) | ($485,717) |
| M15 | $72,000 | $3,400 | $75,400 | $25,000 | $20,833 | $36,000 | $81,833 | $6,433 | ($479,284) |
| M16 | $72,000 | $3,600 | $75,600 | $25,000 | $20,833 | $36,000 | $81,833 | $6,233 | ($473,051) |
| M17 | $72,000 | $3,800 | $75,800 | $25,000 | $20,833 | $36,000 | $81,833 | $6,033 | ($467,018) |
| M18 | $72,000 | $4,000 | $76,000 | $25,000 | $25,000 | $36,000 | $86,000 | $10,000 | ($457,018) |
| M19 | $80,000 | $4,500 | $84,500 | $25,000 | $33,333 | $54,600 | $112,933 | $28,433 | ($428,585) |
| M20 | $80,000 | $5,000 | $85,000 | $25,000 | $33,333 | $54,600 | $112,933 | $27,933 | ($400,652) |
| **M20 earned only** | **$85,000** | | | | **$33,333** | **$54,600** | **$87,933** | **$2,933** | |
| M21 | $80,000 | $5,500 | $85,500 | $25,000 | $33,333 | $54,600 | $112,933 | $27,433 | ($373,219) |
| M22 | $82,000 | $6,000 | $88,000 | $25,000 | $33,333 | $81,200 | $139,533 | $51,533 | ($321,686) |
| M23 | $82,000 | $6,500 | $88,500 | $25,000 | $33,333 | $81,200 | $139,533 | $51,033 | ($270,653) |
| M24 | $82,000 | $7,000 | $89,000 | $25,000 | $33,333 | $81,200 | $139,533 | $50,533 | ($220,120) |

*Y2 cost increase reflects team expansion from 5 to 10 FTE beginning M13. Costs jump again at M19 with 2 additional senior hires.*

**Break-even on earned revenue alone: Month 20 (August 2027)**

At M20: Data licensing ($33,333) + API subscriptions ($54,600) = $87,933 vs monthly costs of $85,000.

---

## 5. Break-Even Calculation {#calculation}

### Key Break-Even Metrics

| Metric | Value |
|--------|-------|
| Monthly fixed costs at break-even (M20) | $85,000 |
| Break-even monthly earned revenue required | $85,000 |
| Data licensing contribution at B/E | $33,333/mo ($400K ARR) |
| API subscription contribution at B/E | $54,600/mo (42 subscribers, $1,300 avg MRR) |
| Month achieved | Month 20 (August 2027) |
| Total seed capital consumed by B/E | ~$467,000 of $500,000 seed grant |
| Remaining seed capital at B/E | ~$33,000 |
| Months ahead of fully self-sustaining (total) | Month 15 (first total surplus) |

### Contribution Margin at Break-Even

```
Break-Even Revenue = Fixed Costs / (1 - Variable Cost Rate)
= $85,000 / (1 - 0.06)
= $85,000 / 0.94
= $90,426/month required (full contribution margin basis)

Achieved in Month 20: $87,933 earned revenue
Effective variable cost rate at M20: ~5%
Break-even (contribution margin): $90,426
Shortfall from contribution margin break-even: $2,493/month
Full contribution margin break-even: Month 21
```

---

## 6. Contribution Margin by Revenue Stream {#contribution}

Different revenue streams have very different margins. This matters for growth prioritization.

| Revenue Stream | Gross Revenue | Direct Variable Costs | Contribution Margin | CM % |
|----------------|:-------------:|----------------------:|--------------------:|-----:|
| Grants | $150,000/yr | ~$5,000 (reporting) | $145,000 | 97% |
| Data Licensing | $100,000/yr (Y1) | ~$3,000 (legal per deal) | $97,000 | 97% |
| Enterprise API (Starter $500/mo) | $6,000/yr | ~$300 (support) | $5,700 | 95% |
| Enterprise API (Professional $2K/mo) | $24,000/yr | ~$800 (support) | $23,200 | 97% |
| Enterprise API (Enterprise $5K/mo) | $60,000/yr | ~$2,000 (support + custom) | $58,000 | 97% |
| Research Partnerships | $200,000/yr | ~$20,000 (researcher time) | $180,000 | 90% |

All revenue streams have high contribution margins. MIR is fundamentally a data and intelligence business with low marginal cost of serving additional customers once the infrastructure is in place.

---

## 7. Sensitivity: Break-Even Under Different Scenarios {#sensitivity}

How does the break-even date shift if key assumptions change?

| Scenario | Key Change | B/E Month | Notes |
|----------|------------|:---------:|-------|
| Base case | As modeled | Month 20 | August 2027 |
| Slower API growth (-30%) | 29 subscribers vs 42 at M20 | Month 23 | November 2027 |
| Faster API growth (+50%) | 63 subscribers vs 42 at M20 | Month 17 | May 2027 |
| Data licensing delayed 3 months | First deal M13 vs M10 | Month 22 | October 2027 |
| Grant shortfall (50% of targets) | $75K Y1 vs $150K | Month 20 (same) | Earned B/E unchanged; cash crunch instead |
| Higher headcount (2 extra hires Y1) | Fixed costs +$18K/mo | Month 23 | November 2027 |
| Lower infrastructure costs (-30%) | Cloud at $2,100/mo | Month 18 | June 2027 |

Key insight: API subscription growth rate is the biggest lever. It's the most predictable recurring revenue and has the best unit economics for scaling. Accelerating enterprise customer acquisition by 2-3 months pulls break-even forward meaningfully.

---

## 8. Path to Full Financial Sustainability {#sustainability}

Break-even (earned revenue covers costs) is the first milestone. Full sustainability means the organization can operate indefinitely without new external grants.

| Milestone | Target Date | What It Means |
|-----------|-------------|---------------|
| First total monthly surplus | Month 15 (May 2027) | Revenue (all sources) exceeds monthly costs |
| Earned revenue break-even | Month 20 (Aug 2027) | Non-grant revenue alone covers costs |
| 3-month operating reserve funded | Q4 2027 | Can weather 3 months of zero revenue |
| Grant-independent operations | Q2 2028 | Earned revenue covers 100% of costs with margin |
| Endowment seeding begins | Q1 2029 | Surplus allocated to permanent endowment |
| 12-month operating reserve | Q4 2030 | Foundation stable for any reasonable shock |

The goal isn't to stop applying for grants. Grants are a feature of non-profit finance and should fund mission expansion and R&D, not core operations. By Y3, MIR should be in a position where grants accelerate growth rather than keep the lights on.

Cross-references:
- Monthly cash flow detail: `04_Monthly_Cashflow_Projection_Year1.md`
- Revenue model: `02_Revenue_Model_Detail.md`
- Scenario planning: `14_Scenario_Planning_Best_Base_Worst.md`
- Sensitivity analysis: `10_Sensitivity_Analysis.md`
