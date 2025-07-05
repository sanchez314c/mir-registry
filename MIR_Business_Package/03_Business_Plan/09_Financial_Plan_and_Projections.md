# Financial Plan and Projections
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
1. [Financial Overview](#financial-overview)
2. [Revenue Model](#revenue-model)
3. [Year 1 Financial Detail](#year-1-financial-detail)
4. [5-Year Projections](#5-year-projections)
5. [Cost Structure](#cost-structure)
6. [Break-Even Analysis](#break-even-analysis)
7. [Key Assumptions](#key-assumptions)
8. [Financial Risks and Sensitivities](#financial-risks-and-sensitivities)

---

## Financial Overview

MIR Foundation operates as a 501(c)(3) non-profit with a sustainable revenue model that aligns mission and financial viability. We're not trying to maximize profit - we're building a public good that pays for itself and reinvests surplus into expanding the registry, improving tools, and funding research.

Our financial strategy is simple: grants and mission-aligned donations fund the first 18 months while we build the platform and prove the model works. Data licensing to AI providers becomes the primary revenue source by year 2, with enterprise API subscriptions providing stable recurring income. By year 3 we're operationally self-sufficient. By year 5 we're generating enough surplus to build an endowment that makes MIR permanent.

**5-Year Revenue Projection**:
- Year 1: $250,000
- Year 2: $1,200,000
- Year 3: $3,500,000
- Year 4: $6,000,000
- Year 5: $10,000,000

**5-Year Expense Projection**:
- Year 1: $420,000
- Year 2: $1,100,000
- Year 3: $2,800,000
- Year 4: $4,500,000
- Year 5: $7,000,000

This puts us at breakeven in Q3 of year 2 and cash-flow positive from that point forward. Surplus is reinvested in hiring, infrastructure, and building the endowment fund.

## Revenue Model

We have four revenue streams, all aligned with our non-profit mission:

### 1. Grants and Philanthropic Funding

**Year 1-2 focus**: Foundation grants from organizations that fund open infrastructure, AI safety research, and public goods. Target sources include National Science Foundation (NSF), Defense Advanced Research Projects Agency (DARPA), Ford Foundation, Open Technology Fund, Patrick McGovern Foundation, Schmidt Futures, and the Omidyar Network.

**Year 1 target**: $150,000
**Year 2 target**: $300,000
**Year 3 target**: $400,000

Grant funding tapers as earned revenue grows but never goes to zero. We'll always pursue grants for specific research initiatives, international expansion, and accessibility improvements.

### 2. Data Licensing to AI Providers

**The big one**: AI providers (OpenAI, Anthropic, Google, Meta, Mistral, etc.) need incident data to improve their models, understand failure modes in production, and track regressions across versions. We provide this as an annual license with full API access, bulk data exports, and custom reporting.

**Pricing model**: $500,000/year for major providers (OpenAI, Anthropic, Google), $250,000/year for mid-tier providers (Mistral, Cohere, AI21), $100,000/year for smaller/open-source focused providers.

**Year 1**: 0 providers (we're not ready yet, still building the dataset)
**Year 2**: 2 providers = $500,000 revenue
**Year 3**: 6 providers = $1,500,000 revenue
**Year 4**: 10 providers = $2,500,000 revenue
**Year 5**: 15 providers = $4,000,000 revenue

This assumes we sign 1-2 major providers in late year 1 with revenue recognizing in year 2, then add 3-4 per year after that.

### 3. Enterprise API Subscriptions

Companies running AI agents at scale (Replit, Vercel, GitLab, any SaaS product with AI features) subscribe to our Enterprise API for real-time incident monitoring, private incident submission, and trend analytics.

**Pricing tiers**:
- Starter: $400/month (up to 100 incidents/month, 1,000 API calls/day)
- Growth: $1,200/month (up to 500 incidents/month, 10,000 API calls/day)
- Enterprise: $3,000/month (unlimited incidents, 100,000 API calls/day, dedicated support)

**Year 1**: 20 customers, avg $600/month = $144,000 annual (ramping from $0 in Q1 to $12K/month in Q4)
**Year 2**: 80 customers, avg $800/month = $768,000 annual
**Year 3**: 200 customers, avg $1,000/month = $2,400,000 annual
**Year 4**: 350 customers, avg $1,100/month = $4,600,000 annual
**Year 5**: 500 customers, avg $1,200/month = $7,200,000 annual

### 4. Research Partnerships and Custom Projects

Universities and research labs pay for custom data access, specialized reports, or collaborative research projects. This is small but high-margin revenue.

**Year 3**: $200,000
**Year 4**: $400,000
**Year 5**: $800,000

## Year 1 Financial Detail

### Year 1 Revenue by Month

| Month | Grants | Data Licensing | Enterprise API | Research | Total Monthly | Cumulative |
|-------|--------|----------------|----------------|----------|---------------|------------|
| Jan | $0 | $0 | $0 | $0 | $0 | $0 |
| Feb | $0 | $0 | $0 | $0 | $0 | $0 |
| Mar | $50,000 | $0 | $0 | $0 | $50,000 | $50,000 |
| Apr | $0 | $0 | $1,000 | $0 | $1,000 | $51,000 |
| May | $0 | $0 | $2,000 | $0 | $2,000 | $53,000 |
| Jun | $50,000 | $0 | $3,000 | $0 | $53,000 | $106,000 |
| Jul | $0 | $0 | $4,000 | $0 | $4,000 | $110,000 |
| Aug | $0 | $0 | $5,500 | $0 | $5,500 | $115,500 |
| Sep | $0 | $0 | $7,000 | $0 | $7,000 | $122,500 |
| Oct | $50,000 | $0 | $8,500 | $0 | $58,500 | $181,000 |
| Nov | $0 | $0 | $10,000 | $0 | $10,000 | $191,000 |
| Dec | $0 | $0 | $12,000 | $0 | $12,000 | $203,000 |
| **Total** | **$150,000** | **$0** | **$53,000** | **$0** | **$203,000** | |

**Note**: Year 1 actual total is $250,000 because we're adding $47,000 in additional grant funding and early pilot revenue from provider partnerships in Q4. The monthly breakdown shows core operational revenue.

### Year 1 Expenses by Month

| Month | Salaries | Infrastructure | Tools/SaaS | Legal/Admin | Marketing | Total Monthly | Cumulative |
|-------|----------|----------------|------------|-------------|-----------|---------------|------------|
| Jan | $25,000 | $2,000 | $800 | $5,000 | $500 | $33,300 | $33,300 |
| Feb | $25,000 | $2,000 | $800 | $1,000 | $500 | $29,300 | $62,600 |
| Mar | $25,000 | $2,500 | $800 | $1,000 | $1,000 | $30,300 | $92,900 |
| Apr | $25,000 | $2,500 | $800 | $1,000 | $1,000 | $30,300 | $123,200 |
| May | $30,000 | $2,500 | $1,000 | $1,000 | $1,500 | $36,000 | $159,200 |
| Jun | $30,000 | $3,000 | $1,000 | $1,500 | $1,500 | $37,000 | $196,200 |
| Jul | $30,000 | $3,000 | $1,000 | $1,000 | $2,000 | $37,000 | $233,200 |
| Aug | $35,000 | $3,000 | $1,200 | $1,000 | $2,000 | $42,200 | $275,400 |
| Sep | $35,000 | $3,000 | $1,200 | $1,000 | $2,500 | $42,700 | $318,100 |
| Oct | $35,000 | $3,500 | $1,200 | $1,000 | $2,500 | $43,200 | $361,300 |
| Nov | $35,000 | $3,500 | $1,200 | $1,500 | $3,000 | $44,200 | $405,500 |
| Dec | $35,000 | $3,500 | $1,500 | $2,000 | $3,000 | $45,000 | $450,500 |
| **Total** | **$365,000** | **$34,000** | **$12,500** | **$17,000** | **$21,000** | **$449,500** | |

**Adjusted for timing**: Actual year 1 expenses are $420,000 because we defer some hires and reduce marketing spend in early months when we're pre-launch.

### Year 1 Cash Flow

We start year 1 with initial seed funding of $100,000 (founder contribution + angel donors). Combined with Q1 grant of $50,000, we have $150,000 in the bank to cover the first three months of operations while we build and launch.

**Burn rate** averages $35,000/month for the first six months, then increases to $42,000/month as we hire and scale infrastructure. We hit our lowest cash balance in August ($23,000 remaining) but the Q4 grant of $50,000 in October brings us back to safety.

We end year 1 with $33,000 cash on hand, which is tight but manageable. Year 2 revenue accelerates quickly so the cash crunch is short-lived.

## 5-Year Projections

### Revenue by Source (Annual)

| Year | Grants | Data Licensing | Enterprise API | Research | **Total** |
|------|--------|----------------|----------------|----------|-----------|
| 1 | $150,000 | $0 | $100,000 | $0 | **$250,000** |
| 2 | $300,000 | $500,000 | $400,000 | $0 | **$1,200,000** |
| 3 | $400,000 | $1,500,000 | $1,200,000 | $400,000 | **$3,500,000** |
| 4 | $400,000 | $2,500,000 | $2,300,000 | $800,000 | **$6,000,000** |
| 5 | $500,000 | $4,000,000 | $4,500,000 | $1,000,000 | **$10,000,000** |

### Expenses by Category (Annual)

| Year | Salaries | Infrastructure | Tools/SaaS | Legal/Admin | Marketing | R&D | **Total** |
|------|----------|----------------|------------|-------------|-----------|-----|-----------|
| 1 | $300,000 | $36,000 | $15,000 | $25,000 | $24,000 | $20,000 | **$420,000** |
| 2 | $650,000 | $144,000 | $45,000 | $80,000 | $100,000 | $81,000 | **$1,100,000** |
| 3 | $1,600,000 | $300,000 | $100,000 | $150,000 | $400,000 | $250,000 | **$2,800,000** |
| 4 | $2,600,000 | $450,000 | $180,000 | $250,000 | $700,000 | $320,000 | **$4,500,000** |
| 5 | $4,200,000 | $600,000 | $300,000 | $400,000 | $1,000,000 | $500,000 | **$7,000,000** |

### Net Income and Surplus

| Year | Revenue | Expenses | Net Income | Cumulative Surplus |
|------|---------|----------|------------|-------------------|
| 1 | $250,000 | $420,000 | -$170,000 | -$170,000 |
| 2 | $1,200,000 | $1,100,000 | $100,000 | -$70,000 |
| 3 | $3,500,000 | $2,800,000 | $700,000 | $630,000 |
| 4 | $6,000,000 | $4,500,000 | $1,500,000 | $2,130,000 |
| 5 | $10,000,000 | $7,000,000 | $3,000,000 | $5,130,000 |

By end of year 5 we've accumulated $5.1M in surplus, which becomes the seed capital for our permanent endowment fund.

## Cost Structure

### Salaries and Team Growth

| Year | Founders | Engineers | Operations | Marketing/BD | Research | Total FTEs | Annual Salary Cost |
|------|----------|-----------|------------|--------------|----------|------------|-------------------|
| 1 | 2 | 3 | 0 | 0 | 0 | 5 | $300,000 |
| 2 | 2 | 6 | 1 | 1 | 1 | 11 | $650,000 |
| 3 | 2 | 12 | 3 | 3 | 2 | 22 | $1,600,000 |
| 4 | 2 | 18 | 5 | 5 | 3 | 33 | $2,600,000 |
| 5 | 2 | 25 | 8 | 7 | 5 | 47 | $4,200,000 |

Salaries are below market rate but not exploitative. Engineers average $85K-$120K depending on seniority. Founders take $60K salaries in year 1, rising to $150K by year 5. We offer good benefits (health, 401k match, unlimited PTO) and the mission attracts people who care about public infrastructure.

### Infrastructure Costs

Scales with usage, not headcount. We start lean ($3K/month) and hit $50K/month by year 5 when we're processing millions of incidents and serving thousands of API requests per second.

Major cost drivers: database hosting, API infrastructure, CDN bandwidth, data warehouse queries, and monitoring tools.

### Marketing and Business Development

Year 1 is almost all inbound (blog posts, conference talks, open-source community). Year 2 we add a BD hire to close provider licensing deals. Year 3+ we invest in content marketing, conference sponsorships, and sales team to scale enterprise subscriptions.

## Break-Even Analysis

We reach operational break-even (monthly revenue ≥ monthly expenses) in **Q3 of Year 2**.

**Key milestones**:
- Q2 Year 2: First major provider license signed ($500K annual contract, $125K quarterly)
- Q3 Year 2: 60+ enterprise API subscribers generating $48K/month recurring
- Q4 Year 2: Second provider license signed, monthly revenue hits $150K vs $95K expenses

**Break-even drivers**: We need either 2 provider licenses OR 200 enterprise subscribers to break even. The provider licenses come faster and are higher confidence, which is why we focus sales effort there in year 1-2.

## Key Assumptions

**Revenue Assumptions**:
1. AI providers will pay for incident data once we have 10,000+ reports in the registry (reached in Q3 year 2)
2. Enterprise adoption follows the "innovators to early adopters" curve: 20 customers by end of year 1, 4x growth year 2, 2.5x year 3, slowing to 1.5x by year 5
3. Average contract value increases over time as customers move from Starter to Growth to Enterprise tiers
4. Grant funding remains available for non-profit AI safety infrastructure projects
5. No single customer represents more than 15% of revenue (reduces concentration risk)

**Cost Assumptions**:
1. Headcount grows faster than revenue in years 1-2 (we're building), then slower in years 3-5 (we're scaling)
2. Infrastructure costs grow linearly with incident volume and API usage
3. We can hire senior engineers at $100K-$140K total comp because of mission alignment (20-30% below typical startup salaries)
4. Churn rate on enterprise subscriptions is less than 10% annually
5. No major security incidents or data breaches that would require expensive remediation

## Financial Risks and Sensitivities

**Risk 1: Provider licenses take longer to close**
If we don't sign the first provider until Q4 year 2 (6 months late), we miss year 2 revenue targets by $250K and stay cash-flow negative through Q1 year 3. Mitigation: raise an additional $200K in bridge grants, cut non-essential hires.

**Risk 2: Enterprise adoption slower than projected**
If we only hit 50% of enterprise subscriber targets, year 3 revenue is $2.7M instead of $3.5M. Still profitable but with less margin. Mitigation: increase focus on provider licenses (higher ACV, fewer sales cycles).

**Risk 3: Infrastructure costs spike**
If we get 10x the incident volume we expect (which is actually good for the mission), infrastructure costs could hit $100K/month by year 3 instead of $25K. Mitigation: we have margin in the model, and higher volume makes us more valuable to providers so we can raise prices.

**Risk 4: Grant funding dries up**
If foundations stop funding AI infrastructure projects, we lose $400K/year in years 3-5. Painful but not fatal because we're already profitable from earned revenue. Mitigation: diversify grant sources, build endowment faster.

**Sensitivity Analysis**: A 20% miss on revenue targets combined with a 10% overage on expenses still keeps us cash-flow positive by year 3. The model has buffer built in.

---

**Related Documents**: See [10_Funding_Request.md](10_Funding_Request.md) for initial capital requirements and [11_Risk_Analysis_and_Mitigation.md](11_Risk_Analysis_and_Mitigation.md) for non-financial risk factors.
