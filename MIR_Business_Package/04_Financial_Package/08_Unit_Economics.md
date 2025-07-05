# Unit Economics
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Executive Summary

MIR operates three distinct revenue streams with vastly different unit economics. Enterprise API subscriptions demonstrate classic SaaS economics with predictable CAC and LTV. Data licensing to AI providers operates on a relationship-based model with high initial acquisition costs but exceptional lifetime value. Grant funding has minimal acquisition cost but requires ongoing relationship management and reporting overhead.

This document breaks down the unit economics for each revenue stream, calculates blended metrics across the portfolio, and identifies the leverage points that will drive profitability at scale.

---

## Enterprise API Subscriptions

### Pricing Tiers

| Tier | Monthly Price | Annual (prepay) | Target Customer |
|------|--------------|-----------------|-----------------|
| Starter | $500 | $5,400 (10% discount) | Small teams, pilot programs |
| Professional | $2,000 | $21,600 (10% discount) | Mid-size orgs, production use |
| Enterprise | $5,000 | $54,000 (10% discount) | Large orgs, compliance-driven |

### Customer Acquisition Cost (CAC)

| Cost Component | Annual Budget | Customers Acquired/Year | Per-Customer Cost |
|----------------|---------------|-------------------------|-------------------|
| Sales team (2 FTE Y2) | $180,000 | 20 customers Y2 | $9,000 |
| Marketing (content, events) | $40,000 | 20 customers Y2 | $2,000 |
| Sales engineering/demos | $20,000 | 20 customers Y2 | $1,000 |
| **Total CAC Y2** | **$240,000** | **20** | **$12,000** |

**Y3 CAC improvement**: As brand recognition grows and inbound leads increase, we project CAC declining to $8,000 per customer by Y3 (60 net new customers on $480K sales/marketing spend).

### Lifetime Value (LTV)

| Tier | Avg Annual Revenue | Gross Margin | Avg Retention (years) | LTV |
|------|-------------------|--------------|----------------------|-----|
| Starter | $5,400 | 85% | 2.5 | $11,475 |
| Professional | $21,600 | 88% | 4.0 | $76,032 |
| Enterprise | $54,000 | 90% | 5.5 | $267,300 |

**Tier mix assumption**: Y2-Y3 mix is 40% Starter, 40% Professional, 20% Enterprise. By Y4-Y5, we expect 20% Starter, 50% Professional, 30% Enterprise as larger deals close.

**Blended Y2-Y3 LTV**: (0.4 × $11,475) + (0.4 × $76,032) + (0.2 × $267,300) = **$88,463**

### LTV/CAC Ratio and Payback Period

| Metric | Y2 | Y3 | Y4 Target |
|--------|----|----|-----------|
| Blended LTV | $88,463 | $115,000 | $150,000 |
| CAC | $12,000 | $8,000 | $6,500 |
| **LTV/CAC** | **7.4x** | **14.4x** | **23.1x** |
| Payback Period | 8 months | 5 months | 4 months |

**Interpretation**: Enterprise API subscriptions show exceptional unit economics even in early years. LTV/CAC above 3.0x is considered healthy for SaaS; MIR exceeds this significantly due to low churn in compliance-driven use cases and minimal marginal cost to serve.

### Cost to Serve

| Component | Per Customer/Year | Notes |
|-----------|------------------|-------|
| Infrastructure (API, DB) | $120 | AWS costs scale linearly with query volume |
| Support (avg 2 hrs/mo) | $600 | Support engineer time at $25/hr fully loaded |
| Customer success | $300 | Quarterly check-ins, renewal management |
| **Total** | **$1,020** | 95%+ gross margin |

---

## Data Licensing to AI Providers

### Deal Structure

Data licensing deals are negotiated annually with AI model providers (Anthropic, OpenAI, Google, etc.). Pricing is based on dataset size, update frequency, and exclusivity terms.

| Deal Type | Annual Fee | Target Count Y2 | Target Count Y3 |
|-----------|-----------|----------------|----------------|
| Standard (non-exclusive) | $150,000 | 2 | 4 |
| Premium (early access) | $350,000 | 1 | 3 |
| Enterprise (exclusive vertical) | $500,000 | 0 | 1 |

**Y2 Revenue**: (2 × $150K) + (1 × $350K) = $500K
**Y3 Revenue**: (4 × $150K) + (3 × $350K) + (1 × $500K) = $1,650K

### CAC for Data Licensing

| Cost Component | Annual Budget | Deals Closed | Per-Deal CAC |
|----------------|---------------|--------------|-------------|
| BD team (1 FTE Y2) | $140,000 | 3 | $46,667 |
| Legal (contract negotiation) | $30,000 | 3 | $10,000 |
| Technical integration support | $15,000 | 3 | $5,000 |
| **Total** | **$185,000** | **3** | **$61,667** |

**Y3 CAC**: With an established pipeline and reference customers, CAC drops to $40,000 per deal (8 deals on $320K BD spend).

### LTV for Data Licensing

| Metric | Value | Notes |
|--------|-------|-------|
| Avg deal size | $250,000 | Blended across tiers |
| Gross margin | 92% | Minimal cost to serve (data delivery automation) |
| Avg contract length | 4.5 years | Multi-year commitments with annual renewals |
| **LTV** | **$1,035,000** | $250K × 92% × 4.5 years |

### LTV/CAC Ratio

| Metric | Y2 | Y3 |
|--------|----|----|
| LTV | $1,035,000 | $1,035,000 |
| CAC | $61,667 | $40,000 |
| **LTV/CAC** | **16.8x** | **25.9x** |

**Payback period**: 3-4 months (one-time CAC recovered in first year revenue).

**Interpretation**: Data licensing demonstrates exceptional economics due to the value asymmetry. AI providers pay significant fees for structured incident data that improves model safety and performance, while MIR's marginal cost to deliver is near zero once collection infrastructure is built.

---

## Grant Funding

### Unit Economics

Grant funding operates differently from commercial revenue. CAC is primarily staff time spent on grant writing and relationship management with foundations.

| Metric | Y1 | Y2 | Y3 |
|--------|----|----|-----|
| Grant revenue | $150,000 | $300,000 | $400,000 |
| Grants secured | 2 | 3 | 3 |
| Avg grant size | $75,000 | $100,000 | $133,333 |
| Grant writing cost (staff time) | $8,000 | $12,000 | $15,000 |
| **CAC per grant** | **$4,000** | **$4,000** | **$5,000** |

**LTV**: Grants are typically 1-2 year commitments. Assuming 30% of grantors renew:
- Avg total value per grant relationship: $75K initial + ($75K × 30% renewal rate × 1.5 additional years) = **$108,750**

**LTV/CAC**: $108,750 / $4,000 = **27.2x**

**Note**: Grant economics are favorable but non-scalable. Total addressable market is limited, and ongoing reporting requirements create operational overhead.

---

## Blended Portfolio Economics

### Y2 Revenue Mix

| Stream | Revenue | % of Total | Customers/Deals | Blended CAC | Blended LTV |
|--------|---------|-----------|----------------|-------------|-------------|
| Enterprise API | $400,000 | 33% | 20 | $12,000 | $88,463 |
| Data Licensing | $500,000 | 42% | 3 | $61,667 | $1,035,000 |
| Grants | $300,000 | 25% | 3 | $4,000 | $108,750 |
| **Total** | **$1,200,000** | **100%** | **26** | **$17,128** | **$246,821** |

**Blended LTV/CAC Y2**: 14.4x
**Blended Payback Period Y2**: 6 months

### Y3 Revenue Mix

| Stream | Revenue | % of Total | Customers/Deals | Blended CAC | Blended LTV |
|--------|---------|-----------|----------------|-------------|-------------|
| Enterprise API | $1,200,000 | 34% | 80 | $8,000 | $115,000 |
| Data Licensing | $1,500,000 | 43% | 8 | $40,000 | $1,035,000 |
| Grants | $400,000 | 11% | 3 | $5,000 | $108,750 |
| Research Partnerships | $400,000 | 11% | 2 | $20,000 | $200,000 |
| **Total** | **$3,500,000** | **100%** | **93** | **$10,570** | **$247,849** |

**Blended LTV/CAC Y3**: 23.4x
**Blended Payback Period Y3**: 4 months

---

## Key Insights and Leverage Points

### What Drives Profitability

1. **Data licensing scales with minimal marginal cost**: Once incident collection infrastructure is built, serving additional provider customers costs almost nothing. This is the highest-leverage revenue stream.

2. **Enterprise API churn is exceptionally low**: Compliance and safety use cases create sticky customers. We project 90%+ annual retention in Professional and Enterprise tiers.

3. **CAC improves dramatically with brand recognition**: Y1-Y2 requires heavy outbound effort. By Y3-Y4, inbound leads and word-of-mouth reduce CAC by 40-60%.

### Risk Factors

1. **Data licensing concentration risk**: Losing a single $500K provider deal in Y3 would reduce revenue by 14%. Mitigation: diversify across 8+ providers by Y4.

2. **Enterprise sales cycle**: Professional and Enterprise tier deals take 3-6 months to close. Cash flow timing requires careful management.

3. **Grant non-renewals**: Foundation priorities shift. We assume only 30% grant renewal rate and plan commercial revenue to cover operations by Y3.

### Optimization Priorities

- **Y1-Y2**: Prove product-market fit, close first 3 data licensing deals, build enterprise pipeline
- **Y3-Y4**: Scale enterprise API motion, expand data licensing to 8+ providers, reduce CAC through content marketing
- **Y5+**: Launch additional products (compliance automation, incident response tools) to increase LTV

---

## Assumptions and Caveats

- **Gross margin assumptions**: 85-92% based on cloud infrastructure costs scaling linearly with usage. Does not include overhead (support, customer success).
- **Retention rates**: Based on comparable compliance/security SaaS products. Actual retention will vary by customer segment.
- **CAC improvement trajectory**: Assumes successful content marketing and brand building. If inbound lead generation underperforms, CAC may remain elevated.
- **Data licensing deal sizes**: Based on early conversations with 2 AI providers. Actual pricing may vary based on competitive dynamics and dataset quality.

**Bottom line**: MIR's unit economics are exceptionally strong across all revenue streams. The combination of high-value data licensing, sticky enterprise subscriptions, and efficient grant funding creates a sustainable financial model that supports the non-profit mission while generating surplus for reinvestment.
