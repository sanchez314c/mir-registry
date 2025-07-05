# MIR — Model Incident Registry
## Total Addressable Market (TAM)

**Document:** 01_Total_Addressable_Market_TAM.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [TAM Definition and Methodology](#1-tam-definition-and-methodology)
2. [AI Developer Tools Market](#2-ai-developer-tools-market)
3. [Enterprise AI Governance and Compliance Market](#3-enterprise-ai-governance-and-compliance-market)
4. [AI Safety and Evaluation Market](#4-ai-safety-and-evaluation-market)
5. [Regulatory Compliance Infrastructure Market](#5-regulatory-compliance-infrastructure-market)
6. [LLM Provider Market (Data Licensing)](#6-llm-provider-market-data-licensing)
7. [Combined TAM Summary](#7-combined-tam-summary)
8. [TAM Growth Assumptions](#8-tam-growth-assumptions)

---

## 1. TAM Definition and Methodology

### What TAM Means for MIR

Total Addressable Market for MIR represents the maximum annual revenue available if MIR captured 100% of each market segment it operates in. Because MIR operates in five distinct market segments with different buyer profiles, this document analyzes each separately before combining.

Important caveat: MIR is a non-profit. TAM matters for two reasons:
1. Demonstrating that the earned revenue streams are large enough to fund operations long-term
2. Demonstrating to grant funders that MIR addresses a meaningful market opportunity

The goal is not to capture TAM — it's to operate sustainably within it.

### Methodology

TAM is calculated using two approaches per segment:
- **Top-down:** Total market size × percentage MIR can realistically address
- **Bottom-up:** Number of buyers × realistic price point

Both approaches are cross-referenced. The conservative estimate is used where they diverge.

### Data Sources

- Gartner AI Market Research (2025)
- IDC Global AI Spending Guide (2025)
- GitHub's State of the Octoverse (2025)
- EU AI Act impact assessments (2024)
- Stack Overflow Developer Survey (2025)
- SlashData Developer Nation Survey (Q3 2025)
- Company revenue disclosures (where available)
- Academic literature on AI deployment rates

---

## 2. AI Developer Tools Market

### Market Context

The AI developer tools market covers software, platforms, and services that help developers build, deploy, and manage AI-powered applications. This includes AI coding assistants, LLM APIs, agent frameworks, and associated tooling.

### Market Size

**Global AI developer tools market (2025):** $8.4 billion
**CAGR (2025-2030):** 28.3%
**Projected 2030:** $29.5 billion

Key data points:
- GitHub Copilot: 1.8M paid subscribers at $19/month = $410M ARR (2024 estimate)
- Cursor: $100M ARR run rate reported Q4 2025
- OpenAI API revenue: $3.4B (2024), much developer-driven
- Anthropic API revenue: ~$1B (2024 estimate based on reported growth)
- AI coding tool market specifically: $4.2B (2025), growing 41% YoY

### Developer Population

**Active software developers globally:** ~27M (SlashData 2025)
**Developers using AI coding tools:** ~13.5M (50% adoption rate, growing)
**Developers using AI coding agents specifically (Claude Code, Cursor, Aider, etc.):** ~4.2M (2026 estimate)

### MIR's Addressable Portion

MIR targets developers using AI coding agents — the subset who have the most direct experience with model operational failures and the highest motivation to report them.

**Target developer population:** 4.2M
**Realistic reporting adoption (comparable to open-source issue reporting rates):** 3-8%
**Active MIR users target:** 125,000 – 336,000 developers by Year 3

For the free tier, direct revenue is zero. But this population generates the data that makes paid tiers valuable.

**Revenue-adjacent value:** If MIR achieves 100,000 active reporters, that's a community asset worth $10M-$50M in equivalent data collection costs if providers were to replicate it commercially.

**Enterprise tools within developer market:** ~15,000 enterprises with dedicated AI/ML teams deploying LLMs
- Enterprise tier pricing: $500-$10,000/month
- TAM (enterprise segment only): $15,000 × $2,500/month avg × 12 = **$450M/year**

---

## 3. Enterprise AI Governance and Compliance Market

### Market Context

The enterprise AI governance market covers tools and services that help companies manage AI risk, ensure compliance, document AI decision-making, and monitor AI system behavior in production.

### Market Size

**Global AI governance market (2025):** $1.9 billion
**CAGR (2025-2030):** 46.1%
**Projected 2030:** $12.4 billion

This is one of the fastest-growing enterprise software categories because:
- EU AI Act enforcement begins 2026-2027
- US NIST AI RMF adoption is accelerating
- Board-level AI risk oversight is becoming standard
- AI incidents are increasingly material to financial disclosures

Key players in adjacent spaces:
- Credo AI: $48M raised, AI governance platform
- Robust Intelligence: $30M raised, AI reliability testing
- Arthur AI: $42M raised, model monitoring
- WhyLabs: $35M raised, data and ML observability

None of these provide the public incident registry component — they provide internal governance tooling for individual enterprises.

### MIR's Addressable Portion

MIR's Enterprise API and compliance documentation products address the compliance documentation and model quality intelligence parts of this market.

**Total AI governance market addressable by MIR:** 20-25% (the independent quality data and compliance documentation segments)
**MIR addressable governance market (2026):** $380M — $475M
**MIR addressable governance market (2030):** $2.5B — $3.1B

---

## 4. AI Safety and Evaluation Market

### Market Context

AI safety research, model evaluation, and red teaming services represent a growing market as providers and enterprises invest in understanding and improving model safety and reliability.

### Market Size

**AI safety and evaluation market (2025):** Estimated $650M — $950M (fragmented, early-stage)

This market is growing due to:
- LLM provider investment in safety teams (Anthropic's safety team is ~25% of company)
- Enterprise demand for third-party AI audits
- Regulatory pressure for documented safety testing
- Academic research funding (NSF, DARPA, Open Philanthropy)

Key players:
- Anthropic's Constitutional AI and red team work (internal)
- Scale AI's model evaluation services ($1B+ valuation)
- ARC Evals (acquired by Anthropic 2023)
- Apollo Research (UK AI safety startup)
- Redwood Research (AI safety non-profit)

### MIR's Addressable Portion

MIR's research tier (full database access for academic research) and the data licensing to safety teams represent the relevant portion.

**Academic research licensing TAM:** ~3,000 active AI safety researchers × $500/year = $1.5M/year (small but high credibility value)

**Provider safety team data licensing (overlaps with Section 6):** Major providers spend $10M-$50M/year on safety evaluation. MIR's structured failure data can replace or supplement a meaningful portion of this.

---

## 5. Regulatory Compliance Infrastructure Market

### Market Context

The EU AI Act, US AI governance frameworks, and emerging regulations globally are creating demand for compliance infrastructure. This is analogous to GDPR compliance tools (a $2.4B market by 2025) but earlier stage.

### EU AI Act Compliance Market

**EU AI Act compliance spending (projected 2026):** $1.2B — $2.8B across affected organizations

This estimate is based on:
- ~13,000 organizations in the EU with high-risk AI systems subject to AI Act requirements
- Average compliance cost estimated at €50,000 — €300,000 per organization for initial compliance
- Ongoing annual compliance cost estimated at €20,000 — €100,000

Incident reporting infrastructure is one component of this compliance cost.

**MIR-addressable portion of EU AI Act compliance market:** The incident reporting and documentation component is approximately 10-15% of total compliance spending.
**MIR-addressable EU regulatory market (2026):** $120M — $420M

### US AI Governance Market

US regulatory requirements are less specific than EU AI Act but growing:
- NIST AI RMF adoption (voluntary but enterprise-driven)
- Federal contractor AI requirements
- Sector-specific requirements (financial services, healthcare)

**US AI governance compliance market (2026):** $800M — $1.5B
**MIR-addressable US regulatory portion:** ~10%, **$80M — $150M**

---

## 6. LLM Provider Market (Data Licensing)

### Market Context

The LLM provider market represents MIR's highest-value per-customer revenue stream. Major providers are spending hundreds of millions on model evaluation, red teaming, and safety research. Structured real-world failure data from independent deployments is something they cannot produce internally.

### LLM Provider Market Size

**Global LLM API market revenue (2025):** ~$15B
**Major providers:** Anthropic (~$1B revenue), OpenAI (~$4B revenue), Google (AI services ~$10B+), Meta (open-source focused), xAI (launch stage), Mistral, Cohere, Databricks

**LLM provider investment in model quality and safety:**
- Anthropic: Estimated 25-30% of headcount in safety/quality = $100M+ annually
- OpenAI: Safety research budget publicly discussed as "hundreds of millions"
- Google DeepMind: Dedicated safety team, significant investment

### MIR Data Licensing TAM

If MIR becomes the standard source for real-world failure telemetry, the addressable market is a portion of provider safety and evaluation budgets.

**Conservative scenario:** 6 major providers pay $50,000 — $250,000/year for structured incident data about their models
**TAM (provider data licensing):** 6 × $150,000 avg = **$900,000/year**

This is a small TAM in absolute terms, but it's high-margin revenue that validates the registry's value.

**Expansion scenario (Year 3-5):** MIR data becomes embedded in provider safety evaluation workflows
**Expanded TAM:** 15+ providers × $100,000 — $500,000 = **$1.5M — $7.5M/year**

---

## 7. Combined TAM Summary

| Market Segment | 2026 TAM | 2030 TAM | MIR Target Share (Year 3) |
|---|---|---|---|
| Enterprise AI teams (governance/compliance) | $450M | $2.8B | 0.5% = $2.25M |
| EU AI Act compliance infrastructure | $270M | $1.5B | 0.5% = $1.35M |
| US AI governance compliance | $115M | $800M | 0.3% = $345K |
| LLM provider data licensing | $900K | $7.5M | 50% = $450K |
| Academic research licensing | $1.5M | $5M | 30% = $450K |
| **Total TAM (2026)** | **~$838M** | | |
| **MIR Year 3 Revenue Target** | | | **$4.8M** |

**Combined TAM (2026):** ~$838M across all segments
**Combined TAM (2030):** ~$12B+ (driven primarily by AI governance market growth)

MIR targeting $1.5M revenue in Year 3 represents less than 0.2% of the 2026 TAM. This is a defensible and achievable target.

---

## 8. TAM Growth Assumptions

### Growth Drivers

**Driver 1: AI coding agent adoption accelerating.** The developer TAM grows as more developers adopt AI coding tools. Current adoption is ~50% of professional developers; heading toward 80%+ by 2028.

**Driver 2: EU AI Act enforcement creates mandatory demand.** The transition from voluntary to mandatory incident reporting for high-risk AI systems significantly expands the compliance market starting mid-2026.

**Driver 3: Enterprise AI deployment maturing.** Early enterprise AI deployments are moving from pilot to production. Production deployments have higher reliability requirements and generate more demand for independent quality data.

**Driver 4: AI incidents will grow in public visibility.** As AI systems handle more consequential tasks (healthcare, finance, legal, infrastructure), public incidents will drive demand for accountability infrastructure.

**Driver 5: LLM provider competition intensifies.** More providers competing means more need for differentiated quality signals. MIR's independent quality scores become more valuable as provider differentiation becomes harder.

### Assumptions That Could Prove Wrong

- **AI regulatory environment stays constructive.** A regulatory rollback (US) or enforcement delay (EU) would reduce the compliance market component. Mitigated by grant funding not being regulation-dependent.
- **AI developer market continues to grow.** An AI investment contraction reduces the developer population and enterprise AI team spending. Partially mitigated by MIR's counter-cyclical appeal during AI failures.
- **MIR maintains independence and trust.** A scandal or credibility breach would collapse MIR's market position. Mitigated by governance structure and operational discipline.

---

*Related documents: 02_Serviceable_Addressable_Market_SAM.md | 03_Serviceable_Obtainable_Market_SOM.md | ../01_Foundation/05_Business_Model_Canvas.md*
