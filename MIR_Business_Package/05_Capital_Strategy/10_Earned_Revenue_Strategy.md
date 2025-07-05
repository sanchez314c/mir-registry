# MIR — Model Incident Registry
## Earned Revenue Strategy

**Document:** 10_Earned_Revenue_Strategy.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Why Earned Revenue Matters for a Non-Profit](#1-why-earned-revenue-matters-for-a-non-profit)
2. [Stream 1: Enterprise API](#2-stream-1-enterprise-api)
3. [Stream 2: Provider Data Licensing](#3-stream-2-provider-data-licensing)
4. [Stream 3: Regulatory and Compliance Reports](#4-stream-3-regulatory-and-compliance-reports)
5. [Stream 4: Research Data Access](#5-stream-4-research-data-access)
6. [Revenue Projections Y1-Y3](#6-revenue-projections-y1-y3)
7. [Launch Sequence](#7-launch-sequence)
8. [UBIT Considerations](#8-ubit-considerations)
9. [Pricing Philosophy](#9-pricing-philosophy)

---

## 1. Why Earned Revenue Matters for a Non-Profit

Grant dependency is a fragility problem. If 100% of your budget comes from grants, you're one grant cycle away from a crisis every year. Grant funders change priorities. Foundations shut programs. Key program officers leave and take institutional knowledge with them.

The non-profits that survive long-term are the ones that build earned revenue streams that cover a meaningful portion of operating costs. Consumer Reports funds itself almost entirely through subscriptions. MITRE operates on a mix of government contracts and independent research. The New York Times is a non-profit that earns revenue through subscriptions.

MIR's target: earned revenue covers 40% of operating costs by end of Year 2, and 55%+ by Year 3. This doesn't make MIR commercial — it makes MIR sustainable.

The key constraint: earned revenue cannot compromise independence. Every revenue stream is structured so that the payer has no influence over what gets published, how models get scored, or what incidents get classified. This is documented in every commercial agreement.

---

## 2. Stream 1: Enterprise API

### What It Is

Real-time access to MIR's incident data, model quality scores, and trend analytics via a REST API. Enterprise AI teams use this to:

- Monitor which models are experiencing quality degradation in real time
- Get alerts when failure rates spike for models they use in production
- Build compliance reporting for EU AI Act or internal audit requirements
- Compare provider reliability before making model selection decisions

### Target Customers

- Engineering teams at companies building AI-powered products (series B through enterprise)
- AI platform teams at large enterprises deploying LLMs internally
- AI governance and compliance teams at regulated industries (finance, healthcare, legal)
- Model evaluation teams at AI-first companies (not providers — customers of providers)

### Pricing

| Tier | Price | What's Included |
|---|---|---|
| Basic | Free | Public registry access, 100 API calls/day, no SLA |
| Professional | $500/month | 10,000 API calls/month, basic alerting, email support |
| Team | $1,500/month | 50,000 API calls/month, webhook alerts, Slack integration |
| Enterprise | $2,500/month | Unlimited calls, custom SLA, dedicated support, compliance exports |

The $2,500/month Enterprise tier is the anchor. Most deals will close there. Year 1 target: 2-3 Enterprise customers = $60-90K ARR.

### Go-to-Market

- Developer community outreach first: get engineers using the free tier, then convert to paid as their use case grows
- Conference demos at AI engineering events (QCon, AI Engineer Summit, NeurIPS workshops)
- Direct outreach to AI platform teams at companies known to be heavy LLM users
- Partnership with AI observability tools (Langfuse, LangSmith, Helicone) to position MIR data alongside their tools

### What Makes the API Different

Existing AI observability tools (Langfuse, LangSmith, etc.) track your internal usage data. They tell you how your implementation is behaving. MIR tells you how the model itself is behaving across thousands of other deployments. That's cross-deployment signal no internal tool can provide.

---

## 3. Stream 2: Provider Data Licensing

### What It Is

LLM providers (Anthropic, OpenAI, Google, Mistral, etc.) license access to the subset of MIR's registry that concerns their models. They get structured, de-identified incident data that tells them exactly how their models fail in production.

This is genuinely valuable to providers. They get:
- Structured failure telemetry (something support tickets don't provide)
- Cross-customer failure patterns they can't see from their own logs
- Pre-publication awareness of their model's incidents (same data, same time as everyone else — but structured access)
- Data to inform training and fine-tuning decisions

### What Providers Don't Get

- The ability to suppress or modify incident data
- Advance publication notice for commercial purposes
- Any influence over scoring or classification
- Exclusive access (any similarly-situated provider gets the same terms)

The terms are non-negotiable on the editorial side. Data access, yes. Editorial access, never.

### Pricing

| Tier | Price | What's Included |
|---|---|---|
| Basic Provider Access | $25,000/year | Read access to incidents about their models, monthly exports, standard API |
| Full Provider Access | $75,000/year | Real-time access, structured feeds, bulk export, priority integration support |
| Research License | $150,000/year | Above plus aggregate cross-provider data (anonymized), dedicated research interface |

### Deal Structure

Provider agreements are structured as data licensing agreements, not sponsorships or partnerships. The key terms:

- MIR retains all rights to the data
- Provider may use data for internal quality improvement purposes only
- Provider may not republish or use data for competitive benchmarking against other providers
- Agreement explicitly states provider has no influence over incident classification, scoring, or publication
- Termination by either party with 90 days notice; data access ends at termination

### Year 1 Target

One provider agreement at the Basic tier ($25,000-$50,000). The first deal will take 3-6 months of sales process with a provider who sees genuine value in the structured failure data. Warm introductions through the advisory council or board connections accelerate this.

### Year 2 Target

3 provider agreements totaling $150,000-$250,000. By Year 2, MIR's registry has enough volume to be genuinely interesting to providers.

---

## 4. Stream 3: Regulatory and Compliance Reports

### What It Is

Pre-packaged compliance documentation for organizations that need to demonstrate AI incident monitoring for regulatory purposes.

The EU AI Act (effective August 2026) requires high-risk AI system operators to:
- Monitor AI system performance and report incidents
- Maintain records of AI system failures
- Demonstrate systematic incident tracking

MIR's registry provides the data layer. The compliance report products package that data into structured documentation that satisfies regulatory requirements.

### Products

**Model Scorecards (Free, Published):** Quarterly published reports on model quality across the registry. These are free to the public and serve as MIR's research output and marketing.

**Compliance Evidence Package ($2,500 one-time):** For a specific model and time period, a structured document showing MIR registry data relevant to that model, formatted for regulatory submission. Enterprise teams buying AI systems need to show regulators they have incident monitoring in place. This package is the evidence.

**Regulatory Subscription ($5,000/year):** Monthly compliance evidence packages, updated with new registry data, formatted for ongoing regulatory reporting. For organizations with continuous compliance requirements.

**Custom Research ($10,000-$50,000):** For regulators, law firms, or organizations needing custom analysis of the incident data for a specific question (model comparison, failure rate over time, incident type distribution).

### Target Customers

- Legal teams at enterprise companies deploying high-risk AI systems
- Compliance officers at regulated industries (healthcare, financial services, insurance)
- Consulting firms helping clients with EU AI Act compliance
- Government agencies evaluating AI procurement

### Timeline

Regulatory products aren't launchable until the registry has sufficient data (minimum 1,000 incidents across major models). Target: launch regulatory products Q4 2026 alongside the first Model Scorecard.

---

## 5. Stream 4: Research Data Access

### What It Is

Academic and commercial researchers need full registry data access for AI safety, model quality, and behavioral research. The public registry provides aggregate data. Research access provides the full structured dataset with richer metadata.

### Tiers

| Tier | Price | Who |
|---|---|---|
| Academic Research License | $0-$2,500/year | Verified academic institutions, AI safety orgs |
| Commercial Research License | $5,000-$25,000/year | Consulting firms, analysts, market research |
| Custom Dataset | $5,000-$50,000 one-time | Specific data export for a defined research question |

### Policy

Academic licenses are free or heavily subsidized. MIR's mission is public benefit, and academic research amplifies that. We make money on the commercial side, not by taxing academic researchers.

Research licenses require:
- Description of intended use
- Agreement not to republish raw incident data
- Attribution to MIR in any publications using the data
- Annual report on research outputs using MIR data

---

## 6. Revenue Projections Y1-Y3

| Stream | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Enterprise API | $20,000 | $80,000 | $150,000 |
| Provider data licensing | $30,000 | $100,000 | $250,000 |
| Regulatory/compliance reports | $5,000 | $40,000 | $80,000 |
| Research data access | $2,000 | $15,000 | $35,000 |
| **Total Earned Revenue** | **$57,000** | **$235,000** | **$515,000** |
| Total Operating Budget | $230,000 | $500,000 | $800,000 |
| Earned Revenue % | 25% | 47% | 64% |

Year 1 numbers are conservative because the registry won't have sufficient data to support commercial products until Q3-Q4 2026. The real Year 1 number may be $30,000-$40,000.

Year 3 at 64% earned revenue means MIR is largely self-sustaining. Grants at that point supplement and fund research, not core operations.

---

## 7. Launch Sequence

The order of launch matters. Don't try to sell enterprise API before the registry has useful data.

### Phase 1: Build the registry (March - August 2026)

No earned revenue products yet. Build the CLI, seed the registry, grow the incident base.

### Phase 2: Free tier first (August 2026 - October 2026)

Launch the API with a free tier only. Get developers using it. Collect usage data. Build the community around it. Free API users become paid customers and case studies.

### Phase 3: Professional tier launch (November 2026)

Convert active free-tier users with defined use cases to $500/month Professional. This is the initial market validation.

### Phase 4: Enterprise and provider deals (Q1 2027)

Once there's evidence of commercial interest (paying Professional customers), pursue Enterprise API deals and provider data licensing. The paying customers are the proof point for the bigger deals.

### Phase 5: Regulatory products (Q2 2027)

Launch compliance packages once EU AI Act enforcement begins creating real buyer demand. The first Model Scorecard publication (December 2026) creates the market awareness.

---

## 8. UBIT Considerations

Unrelated Business Income Tax (UBIT) applies when a 501(c)(3) earns income from activities not substantially related to its exempt purpose. If MIR's earned revenue is deemed unrelated business income, it could be taxed at corporate rates.

The argument that MIR's earned revenue IS related to its exempt purpose:
- Enterprise API: Selling access to the public benefit data we create advances our mission by funding more data collection and expanding our reach
- Provider data licensing: Providers using their incident data to improve their models advances MIR's mission of reducing AI model failures
- Research access: Supporting research that uses MIR data advances AI accountability, which is the mission

This argument is credible and standard practice for non-profits that earn revenue from mission-related activities. However, structure matters:
- Keep commercial agreements documented as mission-related
- Don't set up a separate commercial subsidiary without tax advice
- Have the non-profit attorney review any earned revenue model changes

Get a formal UBIT opinion from the non-profit attorney before launching commercial products. Cost: $1,500-$3,000. Worth every dollar.

---

## 9. Pricing Philosophy

Three principles for MIR's earned revenue pricing:

**The public good stays free.** The basic registry, the CLI, individual incident lookup, public model scores, published scorecards — all free forever. The commercial products are built on top of the public good, not gatekeeping it.

**Commercial customers subsidize public access.** Enterprise API revenue funds the engineering that keeps the free registry running. Provider licensing revenue funds the research staff that publishes free scorecards. This is explicit in the organizational narrative.

**Pricing reflects value, not cost.** Enterprise API at $2,500/month is cheap for an AI engineering team that makes model selection decisions worth far more than that. Provider data licensing at $75,000/year is cheap for a provider that spends millions on model training. We're not cost-plus pricing. We're value pricing.

---

*Related: 01_Funding_Strategy_Overview.md | 11_Governance_Structure.md | 12_Impact_Valuation_Methodology.md*
