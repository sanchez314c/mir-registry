# MIR — Model Incident Registry
## Serviceable Addressable Market (SAM)

**Document:** 02_Serviceable_Addressable_Market_SAM.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [SAM Definition and Methodology](#1-sam-definition-and-methodology)
2. [SAM for Individual Developer Segment](#2-sam-for-individual-developer-segment)
3. [SAM for Enterprise Segment](#3-sam-for-enterprise-segment)
4. [SAM for LLM Provider Segment](#4-sam-for-llm-provider-segment)
5. [SAM for Research Segment](#5-sam-for-research-segment)
6. [SAM for Regulatory Segment](#6-sam-for-regulatory-segment)
7. [Combined SAM](#7-combined-sam)
8. [SAM Constraints and Barriers](#8-sam-constraints-and-barriers)

---

## 1. SAM Definition and Methodology

### What SAM Means Here

Serviceable Addressable Market narrows the TAM to the portion MIR can realistically serve given its actual constraints: geographic reach, language capabilities, product maturity, operational capacity, and legal structure.

Unlike a for-profit scaling to capture maximum TAM, MIR's SAM is shaped by:
- **Language:** English-first. CLI docs, registry, and scorecards are English. The EU market is accessible but localization is limited in Year 1-2.
- **Operational capacity:** Year 1 has 1.5 FTE. This limits enterprise customer count and validation throughput.
- **Product maturity:** Year 1 product serves individual developers and initial enterprise customers. Provider tier and regulatory tier are Year 2+ products.
- **Geographic focus:** US-incorporated non-profit. Strong legal grounding for US and English-speaking markets. EU market accessible but slower due to regulatory relationship-building.

SAM for each segment is calculated as:
**SAM = TAM × (serviceable fraction based on constraints)**

---

## 2. SAM for Individual Developer Segment

### TAM Recap
4.2M developers using AI coding agents globally (2026 estimate)

### SAM Constraints Applied

**Language filter:** ~65% of AI coding agent users are comfortable with English-primary tooling = 2.73M developers

**Awareness and reachability filter:** In Year 1, MIR can reach developers through:
- GitHub (strong reach in English-speaking developer communities)
- Hacker News (broad but self-selecting toward engaged developers)
- AI coding agent communities (Discord, Reddit, specific tool forums)
- Tech press coverage of launch

Realistically reachable developer community in Year 1-2: ~800,000 (developers who would encounter MIR through its launch channels)

**Motivation filter:** Of developers who encounter MIR, the subset who have experienced a reportable AI failure and are motivated to report it = ~40%

**Adoption filter:** Of motivated developers, the subset who will actually install a CLI tool and submit a report = ~15-20% (consistent with open-source tool adoption rates)

### SAM Calculation (Individual Developers)

| Filter | Population |
|---|---|
| AI coding agent users globally | 4,200,000 |
| English-accessible | 2,730,000 |
| Reachable through launch channels | 800,000 |
| Motivated (have had failures) | 320,000 |
| Will adopt CLI tool | 64,000 — 80,000 |
| **Year 2 SAM (active users)** | **~70,000 developers** |

**Revenue from this segment:** $0 (free tier)
**Strategic value:** This segment generates the data that makes all paid tiers valuable.

---

## 3. SAM for Enterprise Segment

### TAM Recap
~15,000 enterprises globally with dedicated AI/ML teams deploying LLMs. Enterprise tier TAM ~$450M/year.

### SAM Constraints Applied

**Language and jurisdiction filter:** English-speaking markets (US, UK, Canada, Australia) + EU enterprises with English-capable technical teams = ~9,000 enterprises

**Problem relevance filter:** Enterprises using frontier LLMs in production (not just AI-assisted internal tools) = ~4,500 enterprises (50% of the 9,000)

**Budget and procurement filter:** Enterprises with:
- An identified budget for AI governance/compliance tooling
- Procurement processes MIR can navigate without a sales team
- Decision-making authority at the technical/engineering level (MIR's natural buyers)

This reduces to approximately: ~2,500 enterprises in Year 1-2 SAM

**Operational constraint filter:** With 1.5 FTE in Year 1, MIR can support maximum 20-30 enterprise customers without support quality degrading. This is the binding constraint in Year 1.

**Year 1 binding constraint:** 20-30 enterprise customers (operational limit)
**Year 2 SAM (with additional ops capacity):** 200-500 enterprise customers

### SAM Calculation (Enterprise)

| Period | Serviceable Customers | Avg Monthly Price | Annual SAM |
|---|---|---|---|
| Year 1 | 20 customers | $2,500/mo | $600,000 |
| Year 2 | 150 customers | $3,000/mo | $5,400,000 |
| Year 3 | 400 customers | $3,500/mo | $16,800,000 |

**Note:** Year 1 SAM is operationally constrained, not market-constrained. The real SAM is limited by support capacity, not by customer demand.

---

## 4. SAM for LLM Provider Segment

### TAM Recap
~28 identifiable LLM providers globally. Provider data licensing TAM ~$900,000/year at current scale.

### SAM Constraints Applied

**Qualification filter — "Major providers" only for initial approach:**
MIR needs a critical mass of incidents about a provider's models before the data is valuable enough to license. This limits Year 1 SAM to providers whose models are already widely used in AI coding agents.

Models with sufficient deployment to generate meaningful incident volume:
- Anthropic (Claude series) — dominant in AI coding agents
- OpenAI (GPT-4o series, o-series) — major deployment
- Google (Gemini series) — growing agent deployment
- xAI (Grok) — growing
- Mistral (Mistral Large, etc.) — growing
- Cohere (Command series) — enterprise focus

**6 providers with sufficient deployment volume for SAM consideration**

**Relationship readiness filter:** Provider partnerships require executive-level buy-in and legal review. In Year 1, MIR realistically initiates conversations with 6 providers and closes 1. In Year 2, closes 2-3 more.

**Pricing range for qualified providers:**
- Tier 1 (Anthropic, OpenAI, Google): $150,000 — $250,000/year
- Tier 2 (xAI, Mistral, Cohere): $50,000 — $100,000/year

### SAM Calculation (Providers)

| Period | Provider Partnerships | Avg Deal Size | Annual SAM |
|---|---|---|---|
| Year 1 | 1 | $75,000 | $75,000 |
| Year 2 | 3 | $125,000 | $375,000 |
| Year 3 | 6 | $175,000 | $1,050,000 |

---

## 5. SAM for Research Segment

### TAM Recap
~3,000 active AI safety researchers globally. Research tier TAM ~$1.5M/year.

### SAM Constraints Applied

**Reachable institutions:** Academic AI safety programs MIR can practically reach for institutional partnerships in Years 1-2:
- MIT CSAIL, MIT Media Lab
- Stanford HAI (Human-Centered AI Institute)
- CMU Software Engineering Institute
- University of Cambridge Center for the Study of Existential Risk
- Oxford Future of Humanity Institute
- UC Berkeley CHAI (Center for Human-Compatible AI)
- Cornell Tech
- University of Washington
- NYU Center for Data Science
- Imperial College London AI safety research groups

Approximately 20-30 institutions with active AI safety/reliability research in English-speaking universities.

**Adoption filter:** Institutions that will use MIR data in active research = 30-50% of reachable institutions in Year 1-2

**Individual researcher licensing (non-institutional):** Some researchers access individually rather than through institutions. Estimate: 200-500 individual researcher licenses at $0-$500/year.

### SAM Calculation (Research)

| Period | Institutional Licenses | Individual Licenses | Annual SAM |
|---|---|---|---|
| Year 1 | 5 × $500 | 100 × $200 | $22,500 |
| Year 2 | 12 × $500 | 300 × $300 | $96,000 |
| Year 3 | 20 × $500 | 500 × $400 | $210,000 |

**Note:** Research tier revenue is small but strategically important. Academic publications using MIR data validate the methodology and build credibility that supports all other revenue streams.

---

## 6. SAM for Regulatory Segment

### TAM Recap
EU AI Act compliance market TAM ~$270M, US AI governance ~$115M.

### SAM Constraints Applied

**Relationship-building timeline:** Government relationships take 12-24 months to develop. MIR is not in a position to close government contracts in Year 1. Year 2 is the earliest realistic SAM for regulatory revenue.

**Type of engagement:** Government agencies don't typically purchase SaaS subscriptions. Revenue comes through:
- Research grant relationships (NIST, NSF, CISA)
- Government contracts (formal MOU with data sharing, possible fee)
- Foundation grants that are policy-motivated

**Jurisdictional focus:** EU AI Office and US NIST/CISA are Year 1-2 relationship targets. Other jurisdictions (UK, Canada, Australia) are Year 3+ targets.

### SAM Calculation (Regulatory)

| Period | Type | Amount |
|---|---|---|
| Year 1 | Relationship building, no revenue | $0 |
| Year 2 | 1 government grant/MOU with data component | $50,000 |
| Year 3 | 2-3 government relationships with formal agreements | $150,000 |

---

## 7. Combined SAM

### SAM Summary Table

| Segment | Year 1 SAM | Year 2 SAM | Year 3 SAM |
|---|---|---|---|
| Individual Developers | $0 (free tier) | $0 (free tier) | $0 (free tier) |
| Enterprise Teams | $50,000 (partial year launch) | $450,000 | $1,400,000 |
| LLM Providers | $50,000 | $250,000 | $700,000 |
| Research | $10,000 | $50,000 | $150,000 |
| Grants (all segments) | $150,000 | $300,000 | $400,000 |
| Crowdfunding | $20,000 | $50,000 | $80,000 |
| Regulatory | $0 | $50,000 | $150,000 |
| **Total SAM Revenue** | **$280,000** | **$1,150,000** | **$2,880,000** |

**Year 1 SAM** supports the $250,000 revenue target with reasonable buffer.

**Year 2 SAM** supports scaling the team to 4 FTE and expanding operational capacity.

**Year 3 SAM** positions MIR as a financially sustainable non-profit with room for program expansion.

### SAM as % of TAM

| Period | SAM Revenue | TAM | SAM/TAM |
|---|---|---|---|
| Year 1 | $280,000 | $838M | 0.033% |
| Year 2 | $1,150,000 | $1.1B | 0.105% |
| Year 3 | $2,880,000 | $1.5B | 0.19% |

MIR doesn't need to take significant market share to be sustainable. The serviceable market is many times larger than MIR's near-term targets.

---

## 8. SAM Constraints and Barriers

### Constraint 1: Operational Capacity (Primary Year 1 Constraint)

With 1.5 FTE in Year 1, MIR cannot support more than 20-30 enterprise customers or maintain a validation pipeline processing more than 200 incidents/month without quality degradation. This limits Year 1 SAM more than demand does.

**Resolution path:** Grant funding → hire part-time operations support → increase enterprise customer capacity by Q4 2026.

### Constraint 2: Language and Localization

English-only limits reach in Asian markets (Japan, South Korea, China are major AI developer markets) and non-English EU markets. The CLI and registry are English. Localization is Year 2+ investment.

### Constraint 3: Validation Pipeline Throughput

Report quality requires human review of a sample of submissions. Without automated validation tooling, this creates a bottleneck. The validation pipeline engineering is a Year 1 priority precisely because it constrains SAM.

### Constraint 4: Provider Partnership Lead Time

Provider deals take 6-18 months from first contact to signed agreement. Starting conversations in Month 3 means the earliest close is Month 9-15. Year 1 provider revenue reflects only one deal that can close in the second half of the year.

### Constraint 5: Grant Application Timeline

NSF grants take 6-12 months from application to award. Mozilla and Sloan can move faster (3-6 months). Year 1 grant revenue depends on starting applications in Month 1 and having fast-track foundation relationships.

---

*Related documents: 01_Total_Addressable_Market_TAM.md | 03_Serviceable_Obtainable_Market_SOM.md | 08_Pricing_Strategy_and_Analysis.md*
