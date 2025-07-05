# MIR Sales Strategy Overview

**Organization:** Model Incident Registry (MIR)
**Document:** 08-01 Sales Strategy Overview
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [What MIR Is Selling (And What It Isn't)](#1-what-mir-is-selling)
2. [Revenue Streams](#2-revenue-streams)
3. [Strategy Philosophy](#3-strategy-philosophy)
4. [3-Year Revenue Targets](#4-3-year-revenue-targets)
5. [Go-to-Market Sequencing](#5-go-to-market-sequencing)
6. [Competitive Moat](#6-competitive-moat)
7. [Buyer Landscape](#7-buyer-landscape)
8. [Success Metrics](#8-success-metrics)
9. [Cross-References](#9-cross-references)

---

## 1. What MIR Is Selling (And What It Isn't)

MIR is not a SaaS product. It's not a consulting firm. It's a public registry, funded partly by the people who benefit most from having one.

That distinction matters for every sales conversation. When we talk to an LLM provider, we're not pitching them a vendor relationship. We're asking them to participate in the infrastructure that makes the whole AI field more trustworthy. When we talk to an enterprise buyer, we're not selling software. We're selling access to signal that doesn't exist anywhere else.

This shapes everything about how we sell.

**What we're actually selling:**

- **Provider data licensing** - Providers pay to get structured access to aggregated incident data about their own models, plus the ability to respond to incidents in the public record. Think of it as the CVE "vendor response" model, but you pay for the premium data feed.
- **Enterprise API subscriptions** - Companies building on top of LLMs pay for real-time model quality scores, incident history by model version, and alerting when new incident patterns emerge.
- **Research partnerships** - Universities and research labs get data access in exchange for funding and co-authorship on published research.
- **Grants** - Government and foundation grants fund the public-good infrastructure layer.

**What we're not selling:**

- Consulting or professional services (at least not in Year 1-2)
- Proprietary data that undermines our open registry mission
- Access that creates conflicts of interest with our neutrality

---

## 2. Revenue Streams

### Stream 1: Provider Data Licensing

**Who buys it:** AI model providers (OpenAI, Anthropic, Google DeepMind, Mistral, Cohere, Meta AI, and others)

**What they get:**
- Full API access to the incident database with provider-specific filtering
- Structured export of incidents attributed to their models, including taxonomy tags, severity scores, and trend data
- Ability to submit official vendor responses that appear in the public record
- Quarterly trend reports with comparison benchmarking against anonymized peer data
- Early warning on emerging incident patterns before they hit the public registry

**Pricing:**
- Pilot tier: $50K/year (up to 3 model families, no vendor response feature)
- Standard tier: $150K/year (unlimited model families, full vendor response, quarterly reports)
- Enterprise tier: $300K-500K/year (custom data feeds, SLA guarantees, co-branding on reports)

**Sales cycle:** 6-12 months. Procurement at large tech companies is slow. Legal review of data sharing agreements takes time. Expect 2-3 rounds of contract redlines.

**Year 1 target:** 1-2 pilots (likely free or heavily discounted to build proof points)
**Year 2 target:** 3-5 paying providers
**Year 3 target:** 8-12 paying providers

### Stream 2: Enterprise API Subscriptions

**Who buys it:** AI platform teams at mid-to-large companies using LLMs in production, DevOps and ML engineering leads, AI governance and compliance teams

**What they get:**
- REST + GraphQL API access to the MIR incident database
- Real-time quality scores by model and version
- Webhooks for new incident notifications matching their model stack
- Historical incident data going back to registry launch
- Integration libraries for Python, JavaScript, and common CI/CD platforms

**Pricing:**
- Starter: $500/month (API access, 10K queries/month, 30-day incident history)
- Professional: $2,000/month (unlimited queries, full history, webhooks, SLA 99.9%)
- Enterprise: $5,000/month (custom SLA, dedicated support, white-label data options)

**Sales cycle:** 1-3 months. Technical teams can trial first, then push procurement.

**Year 1 target:** 10-50 active subscribers
**Year 2 target:** 100-200 active subscribers
**Year 3 target:** 300-500 active subscribers

### Stream 3: Research Partnerships

**Who buys it:** Academic AI safety labs, CS departments with NLP/ML focus, think tanks studying AI governance

**What they get:**
- Full database access for research purposes (no API rate limits)
- Co-authorship on MIR-supported research
- Early access to new taxonomy development
- Speaking slots at MIR events

**What we get:**
- Research funding ($25K-100K per partnership)
- Credibility and citations
- Academic talent pipeline
- Methodological rigor applied to our taxonomy and classification systems

**Sales cycle:** Varies. Some come inbound from researchers who find the registry. Others require 3-6 month grant-style processes.

**Year 1 target:** 2-3 partnerships
**Year 2 target:** 5-8 partnerships
**Year 3 target:** 10-15 partnerships

### Stream 4: Grants

**Who gives them:** NSF, DARPA, Sloan Foundation, Open Technology Fund, various EU research funds, AI safety-focused philanthropies

**What they fund:** Core infrastructure, safety research, public education, registry operations

**Amounts:** $50K (small foundation grants) to $2M+ (multi-year federal grants)

**Timeline:** 3-9 months from application to funding decision

**Year 1 target:** 1-2 grants totaling $100K-300K
**Year 2 target:** 3-4 grants totaling $300K-700K
**Year 3 target:** Ongoing grant portfolio of $500K-1M/year

---

## 3. Strategy Philosophy

The core tension in MIR's sales strategy is this: the thing that makes us valuable is our independence and neutrality. But to be sustainable, we need revenue from the parties whose data we're publishing.

We resolve this by being very clear about what money does and doesn't buy.

**Money buys:** Data access, structured exports, vendor response capability, early warnings, co-branding on research. These are services that don't compromise the public record.

**Money does not buy:** Influence over incident classification, suppression of incidents, control over what gets published, preferential treatment in severity scoring.

This needs to be communicated clearly and consistently, especially to providers. They need to understand that participating financially doesn't mean controlling the narrative. That's actually the whole value proposition. An industry-funded-but-independent registry is far more credible than a self-regulatory body run by the providers themselves.

**Trust first, revenue second.** In Year 1, we'll probably leave money on the table by not pushing hard on pricing. That's fine. Getting 2-3 credible providers to participate voluntarily, even at low/no cost, builds the registry's legitimacy faster than any marketing can.

**Network effects are the moat.** Every incident submitted makes the database more valuable. Every provider who participates brings more incidents. Every enterprise subscriber has incentive to report incidents because it benefits them when others report too. We're building a commons.

---

## 4. 3-Year Revenue Targets

| Year | Provider Licensing | Enterprise API | Research | Grants | Total |
|------|-------------------|---------------|----------|--------|-------|
| Year 1 | $0-100K | $30K-150K | $50K-200K | $100K-300K | **$180K-750K** |
| Year 2 | $300K-750K | $200K-600K | $125K-400K | $300K-700K | **$925K-2.45M** |
| Year 3 | $750K-2M | $600K-1.8M | $250K-750K | $500K-1M | **$2.1M-5.55M** |

**Year 1 focus:** Prove the model works. Get at least one provider pilot, 20+ enterprise subscribers, and 2 grants. Revenue is secondary to credibility.

**Year 2 focus:** Convert pilots to paying. Grow enterprise subscriber base. Launch formal research partnership program.

**Year 3 focus:** Scale. Add international providers (EU regulations are a tailwind). Expand enterprise into regulated industries (finance, healthcare). Apply for larger federal grants.

These targets assume a team of 3-4 people including a full-time BD director by end of Year 1.

---

## 5. Go-to-Market Sequencing

**Phase 1 (Months 1-6): Launch Open**

The CLI tool launches publicly. We announce on Hacker News, AI safety forums, Twitter/X, and via direct outreach to AI engineering communities. No paywalls. No sales pressure. Just build the registry.

Goal: 500 CLI installs, 100 incidents submitted, 5 organizations contributing.

**Phase 2 (Months 4-9): Build Registry Credibility**

We publish the first public incident reports. We write about patterns we're seeing. We present at AI safety conferences (NeurIPS, ICLR, FAccT). We get cited in academic papers.

Goal: 50+ citations or press mentions, 5+ organizations using the API, first research partnership conversation started.

**Phase 3 (Months 6-12): Approach Providers**

With a real registry and real data, we open conversations with Anthropic first (most mission-aligned), then Google DeepMind (EU regulatory pressure creates an opening), then OpenAI.

Goal: 1-2 provider pilots agreed, even if free.

**Phase 4 (Months 9-18): Monetize**

Convert enterprise API trial users to paid subscribers. Convert provider pilots to paying contracts. Close first research partnership grants.

Goal: $200K+ ARR, financial sustainability visible on the 3-year horizon.

---

## 6. Competitive Moat

**Why can't someone else just build this?**

A few things make MIR hard to replicate:

1. **Neutrality and 501(c)(3) status.** A for-profit company building a model incident registry has obvious conflicts of interest. Investors want growth. Providers can pull access. We don't have those problems. Our non-profit status is a structural advantage, not just a marketing claim.

2. **Data network effects.** The registry is only as good as the data in it. Once we have 10,000 incidents, the cost of building a competing registry from scratch is enormous. Early adopters benefit from contributing because they benefit from everyone else's contributions.

3. **Community and open source.** The CLI tool is Apache 2.0. Anyone can audit it, improve it, and trust it. That's not a moat in the traditional sense, it's the opposite of a moat. But it's the right call because it accelerates adoption and trust. The moat is the data and the registry, not the collection tool.

4. **Academic legitimacy.** Once we've co-authored 10+ papers and have NSF funding, we're the de facto standard. That's hard to displace.

5. **First mover in structured incident data.** There are model benchmarks (HELM, BIG-Bench, MMLU). There are red-teaming firms. There are AI safety organizations. Nobody is running a structured, community-contributed incident registry with a public taxonomy. We own that space if we move quickly.

---

## 7. Buyer Landscape

| Buyer Type | Key Organizations | Decision Maker | Budget Owner |
|------------|-------------------|---------------|--------------|
| LLM Providers | OpenAI, Anthropic, Google DeepMind, Mistral, Cohere, Meta AI | CTO / VP Engineering | CTO / CFO |
| Enterprise API | Fortune 500 AI teams, AI-native startups, consulting firms | AI Platform Lead / ML Eng Manager | Engineering VP / CTO |
| Research | MIT, Stanford, CMU, Berkeley, Oxford, ETH Zurich | PI / Department Chair | Research Office |
| Grants | NSF, DARPA, Sloan, Open Tech Fund, EU Horizon | Program Officer | N/A |

See `08_Territory_and_Account_Strategy.md` for detailed account mapping and `10_Key_Accounts_Strategy.md` for the 8 priority accounts.

---

## 8. Success Metrics

**Pipeline metrics (tracked monthly):**
- Number of active provider conversations by stage
- Number of enterprise trial users
- Number of enterprise paid subscribers
- Active grant applications and their stage
- Monthly recurring revenue (MRR) from enterprise subscriptions

**Registry health metrics (tracked weekly, because these drive sales):**
- Total incidents in registry
- New incidents per week
- Contributing organizations
- CLI installs
- API queries per day

**Relationship metrics (tracked quarterly):**
- Provider NPS (informal)
- Enterprise subscriber churn rate
- Research paper citations
- Conference presentations delivered

---

## 9. Cross-References

- **Pipeline details and stage definitions:** `02_Sales_Process_and_Pipeline.md`
- **Buyer-specific playbooks:** `03_Sales_Playbook.md`
- **Objection handling:** `04_Objection_Handling_Guide.md`
- **Proposal templates:** `05_Proposal_and_Quote_Templates.md`
- **CRM setup:** `06_CRM_Setup_and_Workflow.md`
- **BD team compensation:** `07_Sales_Compensation_Plan.md`
- **Account mapping by provider:** `08_Territory_and_Account_Strategy.md`
- **Revenue forecast model:** `09_Sales_Forecasting_Model.md`
- **Priority account deep-dives:** `10_Key_Accounts_Strategy.md`
- **Entity and legal structure:** `../10_Legal_and_Compliance/01_Entity_Structure_Recommendation.md`
- **Financial projections:** `../07_Financial_Plan/` (if generated)
