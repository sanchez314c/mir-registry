# MIR — Model Incident Registry
## Business Model Canvas

**Document:** 05_Business_Model_Canvas.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Canvas Summary](#1-canvas-summary)
2. [Customer Segments](#2-customer-segments)
3. [Value Propositions](#3-value-propositions)
4. [Channels](#4-channels)
5. [Customer Relationships](#5-customer-relationships)
6. [Revenue Streams](#6-revenue-streams)
7. [Key Resources](#7-key-resources)
8. [Key Activities](#8-key-activities)
9. [Key Partners](#9-key-partners)
10. [Cost Structure](#10-cost-structure)
11. [Financial Summary](#11-financial-summary)

---

## 1. Canvas Summary

MIR operates a **platform business model** for a public-good registry. The core platform — incident collection, validation, and publication — is free and open. Revenue comes from value-added layers (structured data access, real-time APIs, compliance documentation) that enterprises, providers, and researchers are willing to pay for because the underlying registry is trusted and independent.

The model is similar to:
- **Wikipedia** — free core, Wikimedia Foundation funded by grants and donations
- **CVE/MITRE** — government and grant funded, outputs are public
- **Let's Encrypt** — free core product (certificates), operations funded by sponsors who benefit from widespread adoption

The critical difference from a typical SaaS: MIR's most important customers (developers, researchers, regulators) get the core product for free. Revenue customers (providers, enterprises) pay for structured access to data created by the free tier.

---

## 2. Customer Segments

### Segment A: Individual AI Developers (Free Tier)
**Size:** ~4.2M developers actively using AI coding agents globally (2026 estimate)
**Behavior:** Build with Claude Code, Cursor, Aider, Copilot, OpenClaw, and similar tools. Hit model failures regularly. Currently have no structured way to report or look up incidents.
**What they need:** Fast CLI tool, public registry search, validation that their problem is real, community knowledge sharing.
**Revenue contribution:** None directly. They generate the data that makes all paid tiers valuable.

### Segment B: Enterprise AI Teams (Enterprise Tier)
**Size:** ~15,000 enterprises globally with dedicated AI/ML teams deploying LLMs in production
**Behavior:** Evaluate and deploy LLMs for customer-facing or internal production systems. Need independent quality data for procurement decisions. Need compliance documentation as EU AI Act and US regulations tighten.
**What they need:** Real-time model quality scores, incident alerts for models they're running, structured compliance reporting.
**Revenue contribution:** $2,500/month per organization. Year 1 target: 12 enterprise customers = $360,000 annualized (partial year = $30,000 Year 1 given late-year launch of enterprise tier).

### Segment C: LLM Providers (Provider Tier)
**Size:** ~8 major providers (Anthropic, OpenAI, Google, Meta, xAI, Mistral, Cohere, Databricks) plus ~20 smaller ones
**Behavior:** Deploy new model versions regularly. Have limited visibility into real-world operational failures outside their own feedback channels. Need structured failure data to improve models.
**What they need:** Structured feeds of incidents specific to their models, aggregate failure telemetry, taxonomy-classified reports they can feed into model improvement workflows.
**Revenue contribution:** $50,000–$250,000/year per provider. Year 1 target: 1 provider partnership = $50,000.

### Segment D: AI Safety Researchers (Research Tier)
**Size:** ~3,000 active researchers globally in AI safety, reliability, and evaluation
**Behavior:** Publish papers, contribute to policy, evaluate models. Need real-world datasets, not just benchmark results.
**What they need:** Full database access, export capabilities, citation-ready incident records.
**Revenue contribution:** $0–$500/year for institutional access. Year 1: Primarily goodwill and ecosystem building. Revenue secondary.

### Segment E: Regulators and Government Bodies
**Size:** EU AI Act enforcement bodies (EU member states), US agencies (NIST, CISA, FTC), UK CMA AI unit, others
**Behavior:** Writing and beginning to enforce AI accountability requirements. Need infrastructure they didn't build.
**What they need:** Structured reporting infrastructure, aggregate statistics, incident database access, formal MOU relationships.
**Revenue contribution:** Government contracts or grants possible in Year 2+. Year 1: Relationship building.

---

## 3. Value Propositions

### For Individual Developers
- Turn a frustrating, invisible failure into a documented, MIR-ID-referenced incident in 30 seconds
- Search the registry before adopting a model for production use
- Know whether a failure you're experiencing is isolated or systemic
- Contribute to accountability infrastructure that benefits the whole developer community

### For Enterprise Teams
- Independent model quality scores that don't come from the vendor being evaluated
- Real-time incident feeds for models in production (know about regressions before they cause downtime)
- Structured compliance documentation for EU AI Act and US regulatory requirements
- Defensible, third-party-validated data for AI procurement decisions

### For LLM Providers
- Structured real-world failure telemetry they can't get from their own systems
- Pattern recognition across thousands of independent deployments
- Data that feeds directly into model improvement workflows
- Optional public-facing transparency signal: participating providers can note they use MIR data to improve their models

### For Researchers
- The first standardized operational failure dataset for AI models
- Direct connection to practitioner community experiencing the failures
- Registry data that's reproducible and citable (unlike ephemeral forum posts)

### For Regulators
- Ready-made incident reporting infrastructure for AI Act compliance
- Independent data source for enforcement activities
- Taxonomy and standards developed by practitioners, not bureaucrats

---

## 4. Channels

### Discovery Channels
- **GitHub** — The primary channel for developer discovery. MIT-licensed CLI repository with good documentation. Hackernews submissions for releases.
- **Developer communities** — Direct engagement in AI developer Discord servers, subreddits (r/LocalLLaMA, r/MachineLearning, r/programming), and Slack communities
- **AI coding agent integrations** — Native plugin/hook support for Claude Code, Cursor, Aider drives discovery at point of use
- **Hacker News / Show HN** — Launch post targeting HN developer audience
- **Tech press** — TechCrunch, The Register, MIT Technology Review, The Verge for launch coverage of the accountability angle

### Delivery Channels
- **CLI tool** — Primary delivery for individual developers (npm install, brew install, pip install)
- **Public website (mir.dev)** — Registry search, scorecards, documentation
- **REST API** — Enterprise and provider tier access
- **Email digest** — Weekly model quality report for subscribers

### Trust-Building Channels
- **Published Scorecards** — Quarterly model quality reports distributed widely
- **Academic partnerships** — Co-authored research with universities using MIR data
- **Conference presence** — Presentations at NeurIPS, ICLR, DEF CON AI Village, AI safety conferences

---

## 5. Customer Relationships

### Individual Developers
- **Self-serve** — CLI tool works without any account required for basic reporting
- **Community-driven** — GitHub discussions, Discord server, open working groups for taxonomy development
- **Zero-pressure** — No email capture required for free tier. No sales contact.

### Enterprise Teams
- **High-touch onboarding** — First 30 days of setup support, integration assistance
- **Ongoing account management** — Quarterly reviews, custom reporting requests
- **SLA-backed** — API uptime guarantees, incident feed latency SLAs

### LLM Providers
- **Formal partnership agreements** — Multi-year data licensing contracts
- **Dedicated technical contact** — Direct line to MIR engineering for data format questions
- **Working group participation** — Optional seats on taxonomy advisory board (not governance board)

### Researchers
- **Academic licensing program** — Institutional agreements with universities
- **Minimal friction** — Application and approval, then direct data access
- **Feedback loop** — Published research using MIR data credited and shared

---

## 6. Revenue Streams

### Stream 1: Research Grants
**Description:** Competitive grants from foundations and government agencies funding AI safety, open-source infrastructure, and digital accountability work.

**Primary targets:**
- NSF (National Science Foundation) — CISE directorate, Safe AI program: $100,000–$500,000
- Mozilla Foundation — Technology for Humanity grants: $50,000–$200,000
- Sloan Foundation — Technology program: $100,000–$300,000
- Open Technology Fund — Internet freedom and accountability: $50,000–$150,000
- Patrick J. McGovern Foundation — AI and data philanthropy: $50,000–$200,000
- MacArthur Foundation — Digital safety: $100,000–$500,000

**Year 1 target:** $150,000 from 2-3 grants
**Year 2 target:** $300,000 from 4-6 grants

### Stream 2: Provider Data Licensing
**Description:** LLM providers pay for structured access to incident data about their own models.

**Pricing:** $50,000–$250,000/year depending on provider size and data volume
- Tier 1 (major providers: Anthropic, OpenAI, Google): $250,000/year
- Tier 2 (mid-tier: xAI, Mistral, Cohere, Databricks): $100,000/year
- Tier 3 (smaller providers): $50,000/year

**Year 1 target:** $50,000 (1 partnership, likely Tier 2-3)
**Year 2 target:** $300,000 (3 partnerships)

### Stream 3: Enterprise API Access
**Description:** Enterprises pay for real-time model quality scores, incident alerts, and compliance documentation via API.

**Pricing:**
- Starter: $500/month — API access, standard incident feeds
- Professional: $2,500/month — Real-time alerts, custom model scoring, compliance reports
- Enterprise: $10,000/month — Custom taxonomy, dedicated support, bulk export, white-label reporting

**Year 1 target:** $30,000 (3 Professional customers, partial year)
**Year 2 target:** $180,000 (12 Professional + 3 Enterprise customers)

### Stream 4: Community Crowdfunding
**Description:** Individual developers and supporters funding the public good infrastructure.

**Platform:** Open Collective (aligns with non-profit structure, transparent finances)
**Tiers:** $5/month (supporter), $20/month (contributor), $100/month (sustainer)

**Year 1 target:** $20,000
**Year 2 target:** $50,000

### Revenue Summary

| Stream | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Research Grants | $150,000 | $300,000 | $400,000 |
| Provider Data Licensing | $50,000 | $300,000 | $600,000 |
| Enterprise API | $30,000 | $180,000 | $420,000 |
| Crowdfunding | $20,000 | $50,000 | $80,000 |
| **Total** | **$250,000** | **$830,000** | **$1,500,000** |

---

## 7. Key Resources

### Intellectual Resources
- **MIR Incident Taxonomy** — The proprietary classification framework. Everything else is built on its quality.
- **Registry database** — The accumulated incident data. Grows in value with scale.
- **Brand and trust** — The perception of independence is a resource that takes years to build and moments to destroy.

### Human Resources
- **Founder/CTO** (Jason) — Full-time. Architecture, engineering, community, initial partnerships.
- **Part-time operations coordinator** — Year 1 (20 hrs/week). Grant applications, community management, reporting.
- **Advisory board** — 5-7 unpaid advisors from academia, policy, and industry. Credibility and guidance.

### Technical Resources
- **CLI tool (open source)** — The developer-facing product
- **Registry API** — Backend infrastructure (PostgreSQL, Redis, Node.js/TypeScript stack)
- **Public website** — mir.dev
- **CI/CD pipeline** — Automated validation pipeline for incoming reports

### Financial Resources
- **Year 1 budget:** $250,000
- **Infrastructure costs:** ~$24,000/year (hosting, domains, tooling)
- **Legal/compliance:** ~$15,000 (501(c)(3) filing, data policy, privacy policy)

---

## 8. Key Activities

### Core Activities (ongoing)
- **Incident validation** — Reviewing, classifying, and publishing submitted incidents
- **Taxonomy maintenance** — Evolving the classification framework with community input
- **CLI development** — Shipping new features, integrations, bug fixes
- **Registry operations** — Infrastructure uptime, data quality, API performance

### Growth Activities
- **Community engagement** — Developer community presence, conference talks, content
- **Grant applications** — Research and writing grant proposals
- **Partnership development** — Provider and enterprise customer relationships
- **Scorecard publication** — Quarterly model quality reports

### Governance Activities
- **Board meetings** — Quarterly (founding board)
- **Community RFC process** — For taxonomy and policy changes
- **Annual transparency report** — Published finances, incident statistics, methodology

---

## 9. Key Partners

### Technical Partners
- **AI coding agent platforms** — Claude Code, Cursor, Aider, GitHub Copilot: CLI integration partnerships that drive adoption at the tool level
- **Infrastructure** — AWS or GCP credits via nonprofit program (AWS Activate, Google for Nonprofits)
- **Open Collective** — Fiscal sponsorship and crowdfunding platform

### Credibility Partners
- **Academic institutions** — University AI safety labs (MIT CSAIL, Stanford HAI, CMU SEI) that validate methodology and co-author research
- **Industry associations** — Partnership on AI, AI Now Institute — alignment on standards and advocacy

### Policy Partners
- **NIST** — Relationship with AI Risk Management Framework team
- **EU AI Office** — Engagement with the new EU body created by the AI Act for incident reporting standards

### Distribution Partners
- **AI developer newsletters** — The Batch (DeepLearning.AI), Last Week in AI, TLDR AI for launch distribution
- **Developer conferences** — Sponsorship relationships for MIR presence at AI conferences

---

## 10. Cost Structure

### Year 1 Budget: $250,000

| Category | Amount | % of Budget | Notes |
|---|---|---|---|
| Personnel | $120,000 | 48% | Founder salary $100K + part-time ops coordinator $20K |
| Infrastructure | $24,000 | 10% | Hosting, CDN, database, monitoring, domains |
| Legal and Compliance | $20,000 | 8% | 501(c)(3) filing, data policy, privacy counsel |
| Community and Marketing | $15,000 | 6% | Conference presence, content creation, community tools |
| Grant Writing | $12,000 | 5% | Professional grant writer (contract, 3 proposals) |
| Security and Audit | $10,000 | 4% | Security audit of registry infrastructure |
| Advisory Board | $5,000 | 2% | Travel stipends, meeting costs |
| Research and Development | $24,000 | 10% | Taxonomy development, validation pipeline R&D |
| Operations Buffer | $20,000 | 8% | Contingency |
| **Total** | **$250,000** | **100%** | |

### Cost Drivers
- Personnel is the dominant cost. Keeping headcount minimal in Year 1 is critical.
- Infrastructure scales with registry volume but starts low (under $2,000/month for Year 1 scale).
- Legal costs are front-loaded — 501(c)(3) filing and data policy setup are Year 1 expenses that don't recur.

### Cost Structure Philosophy
- Open-source infrastructure (PostgreSQL, Redis, Node.js) keeps licensing costs at zero
- AWS/GCP nonprofit credits can cover 50-100% of infrastructure costs in Year 1
- No office lease — fully remote
- Advisory board is unpaid with minimal expense reimbursement

---

## 11. Financial Summary

| Metric | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Total Revenue | $250,000 | $830,000 | $1,500,000 |
| Total Expenses | $250,000 | $550,000 | $900,000 |
| Net (reinvested) | $0 | $280,000 | $600,000 |
| Headcount (FTE equiv.) | 1.5 | 4 | 7 |
| Incidents in registry | 5,000+ | 25,000+ | 75,000+ |
| Active CLI users | 2,000+ | 10,000+ | 35,000+ |

Year 3 surplus funds expanded research programs, taxonomy development, and potential regulatory infrastructure support.

---

*Related documents: 01_Business_Concept_Overview.md | 06_Value_Proposition_Canvas.md | ../02_Market_Research/01_Total_Addressable_Market_TAM.md | ../02_Market_Research/08_Pricing_Strategy_and_Analysis.md*
