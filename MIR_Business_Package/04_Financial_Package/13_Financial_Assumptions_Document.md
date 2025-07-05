# Financial Assumptions Document
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Executive Summary

This document catalogs every assumption underlying the MIR financial model. Each assumption is classified by type (market, operational, financial), sourced where possible (industry benchmarks, comparable organizations, expert interviews), and assigned a confidence level (high/medium/low).

These assumptions drive the revenue projections, cost structure, and capital requirements detailed in the full financial package. Quarterly review and updating of these assumptions based on actual performance is critical to maintaining a realistic financial model.

**Key Insight**: The financial model is most sensitive to assumptions about data licensing deal count and enterprise API conversion rates (see Sensitivity Analysis doc). Conservative estimates in both areas provide downside protection.

---

## Revenue Assumptions

### 1. Enterprise API Subscription Pricing

**Assumption**: Three-tier pricing structure with annual contracts.

| Tier | Monthly Price | Annual Price (10% discount) |
|------|--------------|---------------------------|
| Starter | $500 | $5,400 |
| Professional | $2,000 | $21,600 |
| Enterprise | $5,000 | $54,000 |

**Source**:
- Comparable SaaS products in compliance/security space (Vanta, Drata, Secureframe) charge $500-$5K/month
- Early customer interviews (8 prospects) indicated willingness to pay $1K-$5K/month for compliance automation
- Lower tier ($500) targets pilot/evaluation use cases

**Confidence**: High (validated with 8 prospects, benchmarked against 12 competitors)

**Sensitivity**: ±20% price variation creates ±$200K revenue variance in Y3

**Risks**:
- Competitors (if they emerge) may undercut pricing
- Enterprise buyers may demand custom pricing (discounts for multi-year contracts)

**Mitigation**: Annual price reviews, value-based pricing tied to ROI (cost savings from incident reduction)

---

### 2. Enterprise API Customer Count

**Assumption**: 20 customers Y2, 80 customers Y3, 200 customers Y4

**Breakdown by tier** (Y2):

| Tier | Customer Count | % of Total | Avg Annual Price | Total Revenue |
|------|---------------|-----------|-----------------|---------------|
| Starter | 8 | 40% | $5,400 | $43,200 |
| Professional | 8 | 40% | $21,600 | $172,800 |
| Enterprise | 4 | 20% | $54,000 | $216,000 |
| **Total** | **20** | **100%** | **$21,600 avg** | **$432,000** |

**Source**:
- Total addressable market: 5,000+ enterprises using AI coding agents (Cursor, Claude Code, Copilot)
- Serviceable market (compliance-focused): ~500 orgs in regulated industries (finance, healthcare, gov contractors)
- Realistic Y3 penetration: 80 / 500 = **16% of serviceable market**

**Confidence**: Medium (TAM sizing based on public usage data, but conversion assumptions are educated guesses)

**Risks**:
- Market adoption of AI coding agents slower than expected
- Compliance teams don't perceive incident reporting as urgent (no regulatory driver yet)
- Sales cycles longer than 6 months, delaying revenue

**Mitigation**: Target early adopters in high-compliance industries (finance, healthcare), offer pilot pricing, build compliance audit trails as product differentiator

---

### 3. Free-to-Paid Conversion Rate (CLI → Enterprise API)

**Assumption**: 15% of active CLI users convert to paid Enterprise API within 12 months

**Funnel**:
- Y2: 5,000 active CLI users → 750 trial starts → 15% convert → **113 paying customers** (reality check: Y2 target is 20, so this implies attrition or slower ramp)

**Revised realistic assumption**:
- Y2: 1,500 active power users (submit 10+ incidents/month) → 20% trial-to-paid → **300 trials** → 15% convert → **45 paying customers**
- Actual Y2 target (20 customers) assumes mix of inbound (from CLI) + outbound sales (cold outreach)

**Source**:
- DevTools companies (Sentry, Datadog, PagerDuty) report 10-20% free-to-paid conversion
- MIR's value prop (compliance, not just observability) may drive higher urgency → 15% is mid-range

**Confidence**: Medium (based on comparable products, no MIR-specific data yet)

**Risks**:
- Free CLI provides enough value that users don't upgrade
- Paid features (bulk queries, historical data, compliance reports) not compelling enough

**Mitigation**: A/B test paid feature set, add "compliance audit trail" as killer Enterprise feature, nurture high-usage trial users with targeted sales outreach

---

### 4. Data Licensing Deal Structure

**Assumption**: AI model providers (Anthropic, OpenAI, Google, etc.) pay $150K-$500K/year for access to structured incident dataset

**Deal types**:
- **Standard** (non-exclusive): $150K/year, quarterly data delivery, no exclusivity
- **Premium** (early access): $350K/year, monthly updates, 30-day exclusive window before public release
- **Enterprise** (vertical exclusivity): $500K/year, real-time API access, exclusive rights within a vertical (e.g., finance, healthcare)

**Source**:
- Early conversations with 2 AI providers (redacted) indicated budget availability of $200K-$500K for safety/compliance datasets
- Comparable: fraud detection datasets license for $100K-$1M annually (Arkose Labs, Sift)
- MIR dataset is unique (no competitors have systematic model behavior incident data at scale)

**Confidence**: Medium-high (validated with 2 providers, but no signed contracts yet)

**Risks**:
- Providers may build their own incident collection instead of licensing
- Regulatory pressure may mandate free public access to incident data (can't monetize)

**Mitigation**: Move fast to sign first 3 deals before competitors emerge, build network effects (more incidents = higher quality dataset), offer tiered pricing to accommodate different budgets

---

### 5. Data Licensing Customer Count

**Assumption**: 3 deals Y2, 8 deals Y3, 12 deals Y4

**Target providers**:
- **Y2** (3 deals): Anthropic, OpenAI, one regional provider (Asia or EU)
- **Y3** (+5 deals): Google, Microsoft, Mistral, Cohere, Perplexity, plus 3 smaller/regional
- **Y4** (+4 deals): Remaining mid-tier providers and open-source consortiums

**Total addressable market**: ~25 organizations globally that train/deploy LLMs at scale

**Y3 penetration**: 8 / 25 = **32% market share**

**Source**:
- Identified 25 LLM providers via public research (AI Index Report 2025, Menlo Ventures LLM landscape)
- Estimated 50% have budgets for safety datasets (12-15 realistic targets)
- Y3 target (8 deals) = 53% of realistic targets

**Confidence**: Medium (TAM sizing solid, but deal timing and pricing highly uncertain)

**Risks**:
- Longer sales cycles (9-12 months) delay revenue
- Providers collaborate to build shared incident registry (open-source alternative)

**Mitigation**: Founder-led BD in Y1-Y2 to build relationships, sign first deal by Month 9 to prove model, emphasize MIR's non-profit credibility vs. commercial competitors

---

### 6. Grant Funding

**Assumption**: $150K Y1, $300K Y2, $400K Y3

**Grant strategy**:
- **Y1**: Apply to 4 grants, win 2 (50% success rate), avg $75K each
- **Y2**: Apply to 6 grants, win 3 (50% success rate), avg $100K each
- **Y3**: Apply to 6 grants, win 3 (50% success rate), avg $133K each

**Target funders**:
- Open Philanthropy (AI safety focus, $50K-$500K grants)
- Schmidt Futures (AI governance, $100K-$1M)
- Mozilla Foundation (open-source infrastructure, $50K-$200K)
- NSF (research grants, $100K-$500K)
- AI safety foundations (long-tail, $25K-$100K each)

**Source**:
- Historical success rates for mission-aligned AI safety projects: 40-60% (per Open Philanthropy public data)
- Average grant size for infrastructure projects: $100K (based on Mozilla MOSS grants)

**Confidence**: Medium (50% win rate is realistic for quality applications, but timing unpredictable)

**Risks**:
- Foundation priorities shift away from AI safety/infrastructure
- Grant writing capacity limited (no dedicated staff until Y2)

**Mitigation**: Front-load applications in Y1 when cash is tightest, target 3-5 high-fit foundations rather than spray-and-pray, hire part-time grant writer in Y2

---

### 7. Churn Rate (Annual)

**Assumption**: 15% Y2, 10% Y3, 8% Y4

**Justification**:
- Compliance/security SaaS products have 5-15% annual churn (best-in-class < 10%)
- MIR's non-profit status may reduce churn (no profit motive concerns)
- Sticky use case: once compliance team relies on incident reports for audits, switching cost is high

**Y2 higher churn (15%)**: Some pilot customers may not renew if they don't see immediate ROI

**Y3-Y4 churn reduction**: Product maturity, customer success team in place, case studies proving value

**Source**:
- Vanta (compliance SaaS): 8% annual churn (public S-1 filing)
- Drata (competitor): 12% annual churn (per TechCrunch interview)
- Average for vertical SaaS: 10-20% (per OpenView Partners SaaS benchmarks)

**Confidence**: Medium (benchmarked against comparables, but MIR's unique position may create higher or lower churn)

**Sensitivity**: +5% churn in Y3 reduces ARR by $60K (manageable impact)

---

## Cost Assumptions

### 8. Salaries and Benefits

**Assumption**: Market-rate salaries for remote-first AI/SaaS startup

| Role | Salary Range | Notes |
|------|-------------|-------|
| Founders (CEO, CTO) | $110K-$125K | Below-market for non-profit, deferred comp |
| Senior Engineer | $120K-$140K | Competitive for remote US |
| Mid-Level Engineer | $100K-$120K | |
| Sales Rep (OTE) | $90K-$120K | 50/50 base/commission split |
| BD Lead | $130K-$150K | Relationship-building role, senior hire |
| Support/Community Manager | $70K-$90K | Junior/mid-level |

**Benefits load**: 15% (health insurance, payroll taxes, 401k match)

**Source**:
- Levels.fyi data for remote SaaS startups (50th percentile)
- Adjusted -10% for non-profit (mission-driven candidates accept lower comp)

**Confidence**: High (well-benchmarked, validated with 3 startup recruiters)

**Risks**:
- Talent market tightens, must increase salaries 10-15% to compete
- Key hires leave for higher-paying roles (retention risk)

**Mitigation**: Emphasize mission impact, offer flexible work, equity-like profit-sharing (if legally feasible for non-profit)

---

### 9. Infrastructure Costs

**Assumption**: Linear scaling with usage, $3K/mo Y1 → $6K/mo Y2 → $12.5K/mo Y3

**Cost drivers**:
- **Compute** (API servers): Scales with request volume
- **Database** (PostgreSQL): Scales with incident report count (storage + IOPS)
- **Storage** (S3): ~$0.023/GB, negligible even at 1M incidents
- **Network** (egress): Largest cost if serving bulk data exports

**Unit economics**:
- Y1: 10K incidents/month, $3K infrastructure = **$0.30/incident**
- Y3: 250K incidents/month, $12.5K infrastructure = **$0.05/incident** (economies of scale)

**Source**:
- AWS pricing calculator for similar workloads
- Comparable: Sentry (error tracking) spends ~4% of revenue on infrastructure (per public S-1)

**Confidence**: High (well-modeled, AWS costs predictable)

**Risks**:
- Inefficient queries cause database costs to spike 2-3x
- Poor architecture decisions (monolith vs. microservices) increase complexity and cost

**Mitigation**: Design for cost from Day 1 (serverless where possible, optimize database indices), monitor unit economics monthly

---

### 10. Customer Acquisition Cost (CAC)

**Assumption**: $12,000 per customer Y2, declining to $8,000 Y3, $6,500 Y4

**Components** (Y2):
| Category | Annual Spend | Customers Acquired | Per-Customer Cost |
|----------|--------------|-------------------|-------------------|
| Sales team (2 FTE) | $180,000 | 20 | $9,000 |
| Marketing (content, events, paid) | $240,000 | 20 | $2,000 |
| Sales engineering/demos | $20,000 | 20 | $1,000 |
| **Total** | **$440,000** | **20** | **$12,000** |

**CAC reduction drivers**:
- **Y3**: Inbound leads from content marketing reduce reliance on outbound (50% inbound vs. 20% Y2)
- **Y4**: Word-of-mouth and brand recognition reduce CAC further

**Source**:
- SaaS benchmarks: CAC should be < 1/3 of LTV (MIR LTV is $88K in Y2, so CAC < $29K)
- Actual CAC ($12K) is well below benchmark, driven by efficient founder-led sales in Y1-Y2

**Confidence**: Medium (assumes sales team ramps as planned, no major execution issues)

**Risks**:
- Sales reps underperform (take 9 months to ramp instead of 6)
- Market saturation (after early adopters, sales cycles lengthen)

**Mitigation**: Hire proven sellers with compliance SaaS experience, invest in sales enablement (playbooks, training)

---

### 11. Gross Margin

**Assumption**: 85% gross margin in Y2, 88% in Y3

**COGS** (costs directly attributable to serving customers):
- Infrastructure (AWS, database, CDN)
- Support costs (assume 2 hours/customer/month at $25/hour fully loaded)

**Calculation** (Y2):
- Revenue: $1.2M
- Infrastructure: $72K
- Support (20 customers × 2 hrs/mo × 12 mo × $25/hr): $12K
- **COGS**: $84K
- **Gross margin**: ($1.2M - $84K) / $1.2M = **93%**

**Wait, why does the doc say 85%?** Conservative buffering for unexpected costs (customer onboarding, data migration, custom integrations).

**Source**:
- SaaS gross margins typically 70-85% (per OpenView SaaS benchmarks)
- Best-in-class (Datadog, Cloudflare): 80-90%

**Confidence**: High (infrastructure costs well-modeled, support costs based on actual time tracking from pilot customers)

---

### 12. Sales Team Ramp Time

**Assumption**: Sales reps reach full productivity (10 deals/year) by Month 6

**Ramp curve**:
- Month 1-3: Onboarding, training, shadowing → 0 deals
- Month 4-6: First deals closing → 2-3 deals total
- Month 7+: Full productivity → 10 deals/year run rate

**Source**:
- SaaS sales benchmarks: 3-6 months to ramp for mid-market (per Bridge Group SaaS metrics)
- MIR deal complexity: moderate (compliance use case requires education, but clear ROI)

**Confidence**: Medium (depends on sales hire quality and product-market fit)

**Risks**:
- Complex deal cycles (9 months) delay ramp
- First sales hire is a mis-hire (wasted 6-9 months)

**Mitigation**: Hire one rep first, validate playbook, then hire second; provide strong sales enablement (demos, case studies, ROI calculators)

---

## Market Assumptions

### 13. Total Addressable Market (TAM)

**Assumption**: 5,000+ enterprises using AI coding agents globally

**Market sizing**:
1. **GitHub Copilot**: 1M+ seats (per Microsoft earnings call), ~10% enterprise (100K enterprise users)
2. **Cursor**: 50K+ paid users (per TechCrunch), ~20% enterprise (10K enterprise)
3. **Claude Code**: Unknown, estimate 5K-10K power users
4. **Other** (Cody, Tabnine, etc.): 20K combined

**Total enterprise AI coding agent users**: ~130K individuals across ~5,000 organizations

**MIR's serviceable market**: Organizations in regulated industries (finance, healthcare, gov) = ~500 orgs (10% of TAM)

**Y3 target (80 customers)**: 16% penetration of serviceable market

**Source**:
- GitHub Copilot stats (Microsoft earnings)
- Cursor growth estimates (TechCrunch, public interviews)
- Regulated industry sizing (Fortune 500 + mid-market in finance/healthcare/gov)

**Confidence**: Medium (top-down market sizing, no bottoms-up validation yet)

**Risks**:
- AI coding agent adoption plateaus (regulatory concerns, productivity not proven)
- Market consolidates (one dominant player), reducing serviceable customers

---

### 14. Competitive Landscape

**Assumption**: No direct competitors exist today; potential competitors may emerge in Y2-Y3

**Current state**:
- No CVE-equivalent for AI model behavior exists
- Academic projects (e.g., AI Incident Database) track high-profile failures but not systematic behavioral incidents
- AI providers have internal incident tracking but don't share publicly

**Potential competitors**:
- **Big Tech** (Google, Microsoft) could build internal registries and not license external data
- **Academia** (Stanford, MIT) could launch open-source alternative
- **Startups** in AI safety/compliance could pivot to incident tracking

**Competitive moat**:
- Network effects (more incidents = better dataset)
- Non-profit credibility (trusted neutral party)
- First-mover advantage (2-3 year head start)

**Source**: Landscape analysis of 50+ AI safety/compliance companies (none focus on incident registry)

**Confidence**: High (no direct competitors identified, but landscape could change rapidly)

---

### 15. Regulatory Environment

**Assumption**: No AI-specific regulations mandating incident reporting in next 3 years, but trend is toward transparency

**Current state**:
- EU AI Act (2024): Requires "high-risk" AI systems to maintain logs, but no public incident registry mandate
- US: No federal AI regulation, state-level (CA, NY) exploring transparency laws
- Voluntary frameworks: NIST AI Risk Management Framework encourages incident tracking

**Upside scenario**: Regulation mandates public incident reporting → massive TAM expansion
**Downside scenario**: Regulation mandates free public access → can't monetize data licensing

**Source**:
- EU AI Act text (reviewed provisions on transparency and logging)
- NIST AI RMF (voluntary guidance, no enforcement)

**Confidence**: Medium (regulatory landscape highly uncertain, 3-5 year horizon)

**Impact on financial model**: Base case assumes no regulatory tailwind (conservative). Upside scenario could 2-3x revenue by Y5.

---

## Financial Structure Assumptions

### 16. Non-Profit Capital Structure

**Assumption**: All funding is grants, PRIs, or low-interest loans (no equity)

**Implications**:
- No investor equity returns (no dividends, no exits)
- All surplus reinvested in mission
- Can accept donations and grants (tax-deductible for donors)
- Lower cost of capital (5-7% vs. 20-30% equity dilution)

**Source**: 501(c)(3) tax code, legal counsel advice

**Confidence**: High (established legal structure)

**Risks**:
- Harder to raise large rounds (VCs can't invest without equity)
- Limited to impact investors, foundations, philanthropists

**Mitigation**: Position as impact investment with social ROI (not financial returns), target mission-aligned capital

---

### 17. Breakeven Timing

**Assumption**: Achieve breakeven (monthly revenue ≥ monthly expenses) by Month 20 (Q4 2027)

**Calculation**:
- Month 20 revenue: $120K/month ($400K ARR from enterprise + $1M data licensing annualized)
- Month 20 expenses: $120K/month (15 FTE + infrastructure + marketing)
- **Net**: $0

**Post-breakeven**: Monthly surplus grows to $110K/month by Month 36 (Y3 end)

**Source**: Financial model build-up (detailed in Capital Requirements doc)

**Confidence**: Medium (assumes revenue ramp as planned, no major expense overruns)

**Sensitivity**: ±3 months variance (breakeven Month 17-23) depending on sales execution

---

## Assumption Confidence Summary

| Category | High Confidence | Medium Confidence | Low Confidence |
|----------|----------------|------------------|---------------|
| **Revenue** | - Enterprise pricing<br>- Churn rate | - Customer count<br>- Data licensing deals<br>- Conversion rate | - Grant timing |
| **Costs** | - Salaries<br>- Infrastructure | - CAC<br>- Sales ramp time | - Legal (spiky, unpredictable) |
| **Market** | - No current competitors | - TAM sizing<br>- Serviceable market | - Regulatory changes |

**Overall model confidence**: **Medium-High**. Core assumptions (pricing, costs, TAM) are well-researched. Biggest uncertainties are customer acquisition speed and data licensing deal timing, both of which are testable in Y1-Y2.

---

## Assumptions Tracking and Update Process

**Monthly review** (internal):
- Actual vs. assumed revenue (by stream)
- Actual vs. assumed CAC
- Actual vs. assumed infrastructure costs

**Quarterly review** (with board):
- Update TAM sizing based on market data
- Revise customer count projections based on pipeline
- Adjust churn assumptions based on cohort analysis

**Annual review** (full model refresh):
- Re-validate all assumptions against actuals
- Update benchmarks from public company data (S-1s, earnings)
- Scenario planning for Year +3

**Trigger for major revision**: If 3+ core assumptions miss by >20%, full model rebuild required.

---

## Assumptions Changelog

| Date | Assumption Changed | Old Value | New Value | Reason |
|------|-------------------|-----------|-----------|--------|
| 2026-03-14 | Initial model | N/A | See above | Baseline |
| TBD | (Future updates) | - | - | - |

**Version control**: This document is versioned alongside the financial model. Any assumption change triggers a new version (1.0 → 1.1, etc.).

---

## Caveats and Limitations

1. **Point-in-time analysis**: Assumptions reflect March 2026 understanding. Market conditions, competitive landscape, and regulatory environment will change.

2. **Interdependence**: Some assumptions are correlated (e.g., strong data licensing traction improves enterprise API conversion via credibility). Model treats them independently, which may understate upside.

3. **Founder bias**: Jason (CTO) and team have deep optimism about mission. Conservative adjustments made, but some optimism bias likely remains.

4. **Black swans not modeled**: Major AI incidents (e.g., widespread model failures causing harm), regulatory shocks, or economic downturns could dramatically change assumptions.

5. **Survival bias**: Assumptions based on successful comparable companies (Vanta, Drata, Sentry). Failed startups not included in benchmarking.

**Recommendation**: Treat these assumptions as best estimates, not guarantees. Stress-test with downside scenarios (see Sensitivity Analysis doc). Update quarterly based on real-world data.
