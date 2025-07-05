# MIR — Model Incident Registry
## Pricing Strategy and Analysis

**Document:** 08_Pricing_Strategy_and_Analysis.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Pricing Philosophy](#1-pricing-philosophy)
2. [Tier Structure](#2-tier-structure)
3. [Free Tier — Developer Access](#3-free-tier--developer-access)
4. [Research Tier](#4-research-tier)
5. [Enterprise Tier](#5-enterprise-tier)
6. [Provider Tier](#6-provider-tier)
7. [Grant and Crowdfunding Pricing](#7-grant-and-crowdfunding-pricing)
8. [Pricing Rationale and Competitive Analysis](#8-pricing-rationale-and-competitive-analysis)
9. [Price Sensitivity Analysis](#9-price-sensitivity-analysis)
10. [Pricing Evolution Roadmap](#10-pricing-evolution-roadmap)

---

## 1. Pricing Philosophy

MIR's pricing is designed around one core principle: **the most important use cases must be free, and paid tiers must generate enough revenue to fund the free infrastructure.**

This isn't altruism — it's strategic. The free tier generates the data. The data makes paid tiers valuable. Charging for the free tier would kill the data flywheel.

### The Freemium Non-Profit Model

MIR's model is not typical SaaS freemium, where you give away a crippled version to upsell a full product. MIR's free tier is the full product for developers. What paid tiers add is:
- Higher volume access
- Real-time vs. delayed data
- Structured formats and APIs optimized for enterprise workflows
- Compliance documentation that requires active curation work
- Dedicated support

The paid tiers fund the free tier's existence. This is the non-profit earned revenue model — selling derived products that don't compromise the public good.

### Willingness to Pay Anchors

These are the reference points that anchor MIR's pricing:

- **Developer tools they pay for:** GitHub Pro ($4/month), Cursor Pro ($20/month), Claude Pro ($20/month). These anchor the "reasonable monthly spend" for individual developers — which is why the developer tier is free. Charging a developer $20/month would kill adoption.

- **Enterprise AI governance tools:** Credo AI ($2,000-$8,000/month), Arthur AI ($3,000-$15,000/month), DataRobot ($3,000-$10,000/month). These anchor enterprise willingness to pay in the $2,500-$10,000/month range.

- **Data licensing deals:** Bloomberg Terminal ($24,000/year), S&P Capital IQ ($10,000-$50,000/year), SimilarWeb ($10,000-$100,000/year). These anchor B2B data licensing deals — MIR's provider tier pricing ($50,000-$250,000/year) is consistent with enterprise data licensing norms.

- **Research data access:** Compustat academic license ($1,000-$5,000/year), WRDS ($500-$2,000/year). These anchor academic licensing pricing — MIR's research tier ($0-$500/year) is on the low end of academic data pricing.

---

## 2. Tier Structure

| Tier | Target | Price | Key Constraint | Revenue Contribution |
|---|---|---|---|---|
| Free (Developer) | Individual developers, researchers | $0 | Rate limits, no priority support | Data generation |
| Research | Academic researchers | $0-$500/year | Academic use only, no commercial | Credibility |
| Enterprise | Business teams deploying LLMs | $500-$10,000/month | — | Primary revenue |
| Provider | LLM companies | $50,000-$250,000/year | Per-provider data only | High-value revenue |
| Grants | Foundations, government | Project-based | Deliverables required | Primary Year 1 revenue |
| Crowdfunding | Individual supporters | $5-$100/month | No service commitment | Community signal |

---

## 3. Free Tier — Developer Access

### What's Included

- `mir report` — Submit incident reports (up to 10/month per user, no account required)
- Public registry search — Full search across all published incidents
- CLI tool — All features, MIT license, no restrictions
- Model scorecards — All published scorecards, free download
- RSS/webhook feeds — Free for up to 3 models, weekly digest frequency
- API access — Read-only, rate-limited (100 requests/hour)
- Incident history — Permanent access to all public incidents

### Rate Limits

- 10 incident submissions/month (no account) — removes friction for most users, prevents automation spam
- 100 API requests/hour — sufficient for individual developer use
- No limit on registry searches or scorecard downloads

### What's Excluded

- Real-time incident alerts (Enterprise tier)
- Bulk data export (Research tier)
- Compliance documentation (Enterprise tier)
- Priority support (Enterprise tier)
- Custom model monitoring (Enterprise tier)

### Why Free

Charging individual developers would reduce reporter volume significantly. The estimated elasticity: a $5/month charge would reduce CLI adoption by 60-70% based on comparable open-source tool adoption patterns. The data loss is worth far more than the revenue gain.

Free is also the right choice on mission grounds: developers who experience AI failures should be able to report them without any friction. Payment is friction.

---

## 4. Research Tier

### What's Included

- Full database download (complete incident dataset, updated weekly)
- Research API — higher rate limits (10,000 requests/hour), bulk query support
- All public data in machine-readable formats (JSON, CSV, Parquet)
- Incident metadata including validation notes (de-identified)
- Citation format and DOI for research publications
- Academic attribution (papers published using MIR data credited on mir.dev)

### Pricing

**Individual researchers:** Free
Rationale: Removing financial friction for individual researchers maximizes adoption and academic credibility building.

**Institutional licenses (universities):**
- Single department: $250/year
- Multi-department / university-wide: $500/year
- For-profit research entities using for academic publication: $1,000/year

Rationale: Institutional fees are small enough to clear easily through grant budgets, but signal that MIR is sustainable enough to maintain long-term access.

### Application Process

1. Submit application with institution affiliation, research description, and agreement to academic-use terms
2. Approved within 48 hours (no manual review for academic institutions)
3. API key issued with research-tier rate limits

### Revenue Projection

Year 1: ~20 institutional licenses × $350 avg = $7,000
Year 2: ~50 institutional licenses × $375 avg = $18,750
Year 3: ~100 institutional licenses × $400 avg = $40,000

---

## 5. Enterprise Tier

### Tier Structure

**Starter — $500/month ($5,400/year)**

Target: Small enterprise teams, startups with production AI deployments

Includes:
- Real-time incident alerts for up to 3 monitored models
- Weekly model quality digest report (PDF)
- API access (1,000 requests/hour)
- Basic compliance export (CSV format)
- Email support (48-hour response)

**Professional — $2,500/month ($27,000/year)**

Target: Mid-size enterprise AI teams, regulated industries

Includes all Starter features plus:
- Real-time incident alerts for up to 10 monitored models
- Custom severity thresholds and alert rules
- Full API access (10,000 requests/hour)
- EU AI Act compliance documentation package
- NIST AI RMF reporting templates
- Monthly model quality trend report with analysis
- Priority support (4-hour response), technical onboarding

**Enterprise — $10,000/month ($108,000/year)**

Target: Large enterprises with complex AI deployments, financial services, healthcare

Includes all Professional features plus:
- Unlimited monitored models
- Custom taxonomy categories (for proprietary model types)
- White-label reporting (enterprise's name on reports)
- Dedicated technical account manager
- Custom data format integration
- SOC 2 Type II documentation
- Legal review support for AI Act compliance questions
- 1-hour SLA for critical alerts

### Enterprise Add-Ons

- **Annual incident audit:** $5,000/year — MIR reviews all incidents related to enterprise's deployed models and produces structured audit report
- **Custom taxonomy development:** $15,000 one-time — MIR develops custom incident categories for enterprise's specific use cases
- **Executive briefing:** $2,500/engagement — Analyst presentation of model quality findings for board or executive team

### Revenue Model

Year 1 (partial year): 5 Starter + 3 Professional + 0 Enterprise = $52,500
Year 2: 15 Starter + 12 Professional + 2 Enterprise = $462,000
Year 3: 30 Starter + 25 Professional + 5 Enterprise = $1,245,000

---

## 6. Provider Tier

### Structure

Provider tier is a custom B2B data licensing arrangement, not a self-serve product. Every deal is negotiated.

**What providers get:**
- Structured incident feed for their specific models — all incidents classified, version-tagged, severity-rated
- Near-real-time data (30-minute maximum lag from validation to feed)
- Taxonomy-classified exports in JSON and CSV formats ready for ML pipeline ingestion
- Quarterly failure pattern report — aggregate analysis of their model's incident profile by failure type, severity, deployment context
- Version-comparative analysis — incident rate comparison across model versions
- Optional: early notification of emerging patterns (before formal classification)

**What providers don't get:**
- Control over incident content or classification
- Ability to suppress or modify published incidents
- Reporter identity (always de-identified)
- Data about other providers' models

### Pricing Tiers

**Tier 1 — Major Providers (Anthropic, OpenAI, Google DeepMind):**
$200,000 — $250,000/year

Rationale: These providers have substantial safety teams with the budget and motivation to use this data. The incident volume for Tier 1 providers is also highest — they're the most widely deployed models. At Anthropic's approximate $1B revenue scale, $200K is under 0.02% of revenue.

**Tier 2 — Mid-Tier Providers (xAI, Mistral, Cohere, Databricks, Perplexity):**
$75,000 — $125,000/year

Rationale: Mid-tier providers have growing but smaller safety teams. Incident volume is sufficient for useful analysis. $75K-$125K is within a single team's discretionary budget.

**Tier 3 — Smaller Providers:**
$25,000 — $50,000/year

Rationale: Smaller providers have limited budget. Low pricing keeps them in the ecosystem as their user base (and incident volume) grows.

### Deal Terms

- Annual contracts with quarterly review
- 60-day cancellation clause (to protect MIR from providers using the contract relationship as leverage)
- Explicit agreement that provider participation does not grant any editorial control over published incidents
- Public disclosure that provider participates in MIR data licensing program (transparency)

### Revenue Projection

Year 1: 1 deal (Tier 2) × $75,000 = $75,000
Year 2: 3 deals (1 Tier 1 + 2 Tier 2) × $160,000 avg = $480,000
Year 3: 6 deals (2 Tier 1 + 3 Tier 2 + 1 Tier 3) × $175,000 avg = $1,050,000

---

## 7. Grant and Crowdfunding Pricing

### Grant Pricing

Grants are project-based, not subscription-based. Each grant has:
- A specific research question or infrastructure deliverable
- A budget covering personnel time, infrastructure, and sometimes overhead
- A reporting requirement (progress reports, final deliverable)

MIR's grant budgets include:
- Personnel: 50-60% of grant
- Infrastructure: 15-20%
- Community/outreach: 10-15%
- Indirect/overhead: 15% (standard non-profit indirect rate)

### Crowdfunding (Open Collective)

**Community Supporter — $5/month ($60/year)**
Recognition: Name in annual report (optional), supporter badge on mir.dev

**Community Contributor — $20/month ($240/year)**
Recognition: Name in annual report (optional), direct forum access, early access to MIR publications

**Community Sustainer — $100/month ($1,200/year)**
Recognition: All above, recognized at conference talks and on website, ability to propose registry improvements for community consideration

**Organization Sponsor — $500/month ($6,000/year)**
Recognition: Logo on mir.dev, recognized in publications, ability to submit one taxonomy improvement proposal per year for community review

### Crowdfunding Revenue Projection

Year 1: $12,500 (growing from $0 at launch to $2,000/month by year end)
Year 2: $50,000
Year 3: $80,000

---

## 8. Pricing Rationale and Competitive Analysis

### Enterprise Pricing vs. Competitors

| Product | Price | MIR Comparison |
|---|---|---|
| Credo AI | $2,000-$8,000/month | MIR Professional at $2,500 is comparable; complements Credo, doesn't replace |
| Arthur AI | $3,000-$15,000/month | MIR Enterprise at $10,000 is competitive for similar budget |
| WhyLabs | $1,000-$5,000/month | MIR Starter at $500 is below; MIR Professional overlaps |
| Robust Intelligence | $2,500-$10,000/month | MIR Professional overlaps at similar price |

MIR's pricing is positioned in the middle of the enterprise AI governance market — accessible enough to not require a lengthy procurement fight, but not so cheap that it signals lower quality.

### Provider Pricing vs. Data Market Norms

| Comparable Data Product | Price | MIR Comparison |
|---|---|---|
| Bloomberg Terminal | $20,000-$24,000/year | MIR Tier 1 at $200-250K is 10x — but MIR data has no substitute |
| SimilarWeb Pro | $10,000-$100,000/year | MIR overlaps at Tier 2-3 pricing |
| Sensor Tower | $25,000-$100,000/year | MIR Tier 2 at $75-125K is consistent |
| Bombora intent data | $50,000-$200,000/year | MIR Tier 1-2 is consistent with premium B2B data |

The provider pricing is justified by the uniqueness of the data. There is no other source of structured, community-validated, taxonomy-classified real-world AI model failure data from independent deployments. The willingness to pay for unique, mission-critical data is high.

---

## 9. Price Sensitivity Analysis

### Developer Tier: High Sensitivity

Developers are extremely price-sensitive for non-essential tools. Any charge above $0 would significantly reduce adoption. The free tier is non-negotiable.

**Sensitivity test:** What happens if MIR charges $5/month for CLI reporting?
- Estimated adoption reduction: 70-80%
- Revenue gained: ~500 paying developers × $5/month = $2,500/month = $30,000/year
- Data volume lost: 70-80% of current reporting volume
- Downstream revenue loss (enterprise and provider tiers depend on data): $150,000+ annually

**Conclusion:** Free tier for developers is financially optimal, not just mission-driven.

### Enterprise Tier: Moderate Sensitivity

Enterprise buyers have budget for AI governance tools. Moderate price sensitivity — a 50% price increase would reduce pipeline by 20-30%, but professional buyers expect to pay real money for quality data.

**Sweet spot:** $2,000-$3,000/month for Professional tier — enough to be sustainable, not enough to require VP-level approval at most companies.

### Provider Tier: Low Sensitivity at Validated Quality

Provider deals are driven by data quality and uniqueness, not price. If the data is valuable, $200K/year is a small fraction of provider safety budgets. If the data quality isn't there yet, no price makes it valuable.

The sensitivity here is to **data quality and volume**, not to price.

---

## 10. Pricing Evolution Roadmap

### Year 1 (Current)

- Free developer tier launched at CLI public release
- Enterprise Starter and Professional tiers at launch
- First provider deal negotiated individually

### Year 2

- Enterprise tier add-ons formalized
- Provider tier Tier 1 pricing activated as registry scale justifies it
- Research tier institutional licensing formalized

### Year 3

- Evaluate Enterprise add-ons for packaged offerings
- Consider volume discounts for multi-year enterprise contracts
- Evaluate whether Tier 3 provider pricing is sustainable given validation costs

### Pricing Governance

Price changes for Enterprise tier require 60 days notice. Provider tier prices are set at contract renewal. Free and research tiers are guaranteed free in perpetuity for non-commercial use — this is published as a formal commitment in MIR's operating principles.

---

*Related documents: ../01_Foundation/05_Business_Model_Canvas.md | 02_Serviceable_Addressable_Market_SAM.md | 03_Serviceable_Obtainable_Market_SOM.md*
