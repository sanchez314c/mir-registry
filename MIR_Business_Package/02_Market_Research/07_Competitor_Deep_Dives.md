# MIR — Model Incident Registry
## Competitor Deep Dives

**Document:** 07_Competitor_Deep_Dives.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Competitive Analysis Scope](#1-competitive-analysis-scope)
2. [Deep Dive: AI Incident Database (AIID)](#2-deep-dive-ai-incident-database-aiid)
3. [Deep Dive: MITRE CVE Program](#3-deep-dive-mitre-cve-program-analog-not-competitor)
4. [Deep Dive: Credo AI](#4-deep-dive-credo-ai)
5. [Deep Dive: Arthur AI](#5-deep-dive-arthur-ai)
6. [Deep Dive: Scale AI Evaluations](#6-deep-dive-scale-ai-evaluations)
7. [Deep Dive: LMSYS / Chatbot Arena](#7-deep-dive-lmsys--chatbot-arena)
8. [Potential Future Entrants](#8-potential-future-entrants)
9. [Competitive Matrix Summary](#9-competitive-matrix-summary)

---

## 1. Competitive Analysis Scope

This document provides detailed analysis of the most relevant competitive and adjacent organizations. Some are current indirect competitors, some are analogs that MIR is modeling itself on, and some are potential future entrants.

The purpose is to:
1. Understand where each organization's boundaries are and where MIR's white space lies
2. Identify potential partnership opportunities vs. competitive dynamics
3. Anticipate how each organization might respond to MIR's launch
4. Inform MIR's differentiation messaging

---

## 2. Deep Dive: AI Incident Database (AIID)

**Status:** Closest existing competitor (indirect)

### Organization Overview

- **Org:** Partnership on AI (PaI) initiative, with research support from McIntyre Foundation
- **URL:** incidentdatabase.ai
- **Founded:** 2019 (Sean McGregor, began as research project)
- **Funding:** Partnership on AI member organizations, research grants
- **Structure:** Non-profit, multi-stakeholder governance
- **Location:** US-based, global scope

### What They Do

AIID collects and publishes reports of AI incidents — defined broadly as situations where AI caused harm or behaved unexpectedly in a way that had societal impact. Their database includes ~700 incidents as of early 2026.

Example AIID incidents:
- Incident #1: YouTube recommendation algorithm leading to radicalization
- Incident #50: GPT-3 generating racist content
- Incident #350: Facial recognition misidentification leading to false arrest
- Incident #589: AI-generated misinformation in election context

### Strengths

- Established organization (5+ years)
- Academic and policy community recognition
- Partnership on AI's multi-stakeholder credibility
- Open database, free access
- Existing user community including journalists, researchers, policymakers

### Weaknesses

- **Wrong level of abstraction for MIR's target market.** AIID tracks "the algorithm discriminated against this group" — important, but not useful for a developer asking "why is my AI agent ignoring my system prompt"
- **Slow growth.** ~700 incidents in 5 years is ~140/year. MIR targets 5,000+ in Year 1.
- **No developer tooling.** No CLI, no API for developers, no integration with coding tools
- **No real-time or near-real-time data products.** Incidents are submitted and reviewed slowly
- **No enterprise or provider commercial products.** Revenue model underdeveloped
- **Inconsistent incident quality.** Some reports are very detailed; some are very thin. No structured taxonomy that enables consistent comparison.
- **No model quality scoring.** Doesn't produce scorecards or quality metrics from the data.

### How AIID Would Respond to MIR

AIID is unlikely to view MIR as a competitive threat. Their scope (societal harms) and MIR's scope (developer-facing operational failures) are sufficiently different. More likely response: collaboration and cross-referencing.

MIR's larger risk from AIID is confusion in the minds of grant funders: "isn't this what AIID already does?" — The answer is no, but MIR needs crisp differentiation messaging.

### Partnership Opportunity

- Cross-reference: Operational incidents in MIR that become societal harms can be cross-listed with AIID
- Taxonomy sharing: MIR's operational taxonomy and AIID's harm taxonomy are complementary layers
- Shared advocacy: Both benefit from AI accountability being taken seriously

---

## 3. Deep Dive: MITRE CVE Program (Analog, Not Competitor)

**Status:** The primary structural model for MIR. Not competing — learning from.

### Organization Overview

- **Org:** MITRE Corporation (non-profit, federally funded)
- **URL:** cve.org
- **Founded:** 1999
- **Funding:** CISA (US government), DHS
- **Structure:** MITRE is a non-profit operating government-funded R&D centers

### How CVE Works

CVE maintains a list of publicly disclosed cybersecurity vulnerabilities. Each vulnerability gets a CVE ID (CVE-YYYY-NNNNN). CVE doesn't assess severity — that's CVSS, a separate standard. CVE doesn't provide exploitation data — that's NVD and other databases built on top.

CVE is a coordination layer: it assigns identifiers and maintains the canonical list. The ecosystem of security tools (scanners, patch management, threat intelligence) builds on top.

**Scale:** 200,000+ CVE records. 300+ CVE Numbering Authorities (CNAs) globally who can assign CVE IDs.

### What MIR Learns from CVE

**Lesson 1: Taxonomy stability matters enormously.** CVE's definition of what counts as a vulnerability has been remarkably stable. MIR must resist scope creep in its taxonomy.

**Lesson 2: Government backing creates durability.** CVE survived multiple near-death funding crises because US government dependency made defunding it politically difficult. MIR should seek similar dependency from regulatory bodies.

**Lesson 3: The identifier system becomes the universal language.** "CVE-2021-44228" (Log4Shell) is understood by every security professional globally. MIR-IDs should become the equivalent for AI model incidents.

**Lesson 4: Distributed authority scales better than centralized.** CVE's CNA system lets 300+ organizations assign CVE IDs, massively scaling throughput. MIR could develop a similar "MNA" (MIR Numbering Authority) system as volume grows.

**Lesson 5: Building on top creates the ecosystem.** NVD, Snyk, GitHub Dependabot, all the security tools — they're built on CVE. The more useful CVE is to tool builders, the larger the ecosystem. MIR should prioritize developer-friendly data formats from Day 1.

### Why CVE Is Relevant to MIR's Competitive Positioning

When MIR says "we're the CVE for AI," it immediately communicates:
- Independent, not vendor-controlled
- Standardized identifiers
- Public, queryable database
- Foundation for an ecosystem of tools

This shorthand works because CVE is deeply understood in the developer and security community that MIR is targeting.

---

## 4. Deep Dive: Credo AI

**Status:** Indirect competitor in enterprise AI governance market

### Organization Overview

- **Type:** For-profit startup
- **Founded:** 2020
- **Funding:** $48M total (Series B 2023)
- **Valuation:** ~$200M (estimated)
- **Focus:** Enterprise AI governance platform

### What They Do

Credo AI provides an enterprise governance platform for internal AI risk management. Features include:
- AI policy management (what policies apply to each AI system)
- Compliance documentation
- Model cards and documentation templates
- Audit trail for AI decisions
- Integration with popular AI/ML platforms

### Strengths

- Well-funded, established enterprise customer base
- Strong compliance and regulatory focus
- Good integrations with existing enterprise tooling
- SOC 2 Type II certified (important for enterprise procurement)

### Weaknesses

- **No independent external data.** Credo AI helps enterprises document their own AI systems — it doesn't provide independent quality data from external sources
- **No public registry.** Everything is internal to the enterprise's Credo AI instance
- **Provider-neutral in the wrong way.** Doesn't have incident data about specific models — just governance tooling around whatever models the enterprise uses
- **High price point.** Enterprise-only pricing puts them out of reach for smaller teams
- **Not community-governed.** A VC-backed company with investor-driven priorities

### Overlap with MIR

- Both sell to enterprise AI teams with compliance requirements
- Both produce documentation for AI governance

### MIR Differentiation vs. Credo AI

| Dimension | Credo AI | MIR |
|---|---|---|
| Data source | Enterprise's own data | Community-reported incidents |
| Scope | Internal governance | External quality intelligence |
| Independence | VC-backed, commercial | 501(c)(3), no provider equity |
| Registry | No public registry | Public, searchable registry |
| Pricing | $25K-$100K+/year | $500-$10K/month |
| Developer tooling | None | CLI tool, developer API |

**These are complementary products, not substitutes.** An enterprise might use both Credo AI (internal governance) and MIR (external quality intelligence). A potential partnership angle.

---

## 5. Deep Dive: Arthur AI

**Status:** Indirect competitor in model monitoring space

### Organization Overview

- **Type:** For-profit startup
- **Founded:** 2018
- **Funding:** $42M total
- **Focus:** ML model monitoring and observability

### What They Do

Arthur AI provides tools for monitoring ML models in production: drift detection, performance degradation alerts, explainability, fairness monitoring. Primarily targets data science teams deploying traditional ML models, with growing LLM monitoring features.

### Strengths

- Mature monitoring platform with enterprise customers
- Strong drift detection and alerting capabilities
- Good integrations with ML platforms (SageMaker, Databricks, etc.)
- Technical depth in model observability

### Weaknesses

- **Internal monitoring only.** Arthur monitors a company's own models — no external incident data, no public registry
- **No independent scoring.** Can't provide third-party quality comparison
- **Primarily traditional ML.** LLM monitoring features are newer and less mature
- **No community component.** No developer reporting mechanism

### Overlap with MIR

- Both alert enterprise teams to model quality changes
- Both help enterprises understand how their AI systems are performing

### MIR Differentiation vs. Arthur AI

MIR complements Arthur for enterprise customers who need both internal monitoring (Arthur) and external context (MIR). Key differentiator: Arthur shows you your model's metrics; MIR shows you how your model compares to what the community is experiencing with the same underlying models.

---

## 6. Deep Dive: Scale AI Evaluations

**Status:** Indirect competitor in model evaluation market

### Organization Overview

- **Type:** For-profit (unicorn, $14B+ valuation as of 2024)
- **Founded:** 2016
- **Focus:** AI data labeling and model evaluation services

### What They Do

Scale AI provides human-powered evaluation services for AI models. Enterprise customers pay Scale to evaluate their models' performance, generate training data, and conduct red team assessments. Scale has evaluated models for OpenAI, Google, Microsoft, and most major AI providers.

### Strengths

- Massive scale of human evaluators (tens of thousands of workers)
- Deep relationships with all major AI providers
- Proprietary evaluation methodologies
- Strong revenue ($1B+ ARR estimated)

### Weaknesses

- **Not independent.** Scale is paid by providers to evaluate their models — significant conflict of interest
- **No public registry.** Results are proprietary to the client
- **Not community-governed.** Commercial, investor-driven
- **Not developer-facing.** B2B enterprise product, not a developer tool

### Overlap with MIR

Minimal direct overlap. Scale operates in controlled evaluation environments; MIR captures real-world production failures. Scale sells to AI providers and large enterprises; MIR serves developers and provides external intelligence to enterprises.

### MIR Differentiation vs. Scale AI

Scale AI provides paid, proprietary evaluation for providers. MIR provides free, public, community-sourced data for developers, and independent quality intelligence for enterprises. They're targeting different buyers with different products.

---

## 7. Deep Dive: LMSYS / Chatbot Arena

**Status:** Interesting analog in community-based AI evaluation

### Organization Overview

- **Type:** Academic research project (UC Berkeley)
- **URL:** chat.lmsys.org / lmarena.ai
- **Founded:** 2023
- **Funding:** Research grants

### What They Do

Chatbot Arena runs a "human preference" evaluation system where users chat with two anonymous AI models simultaneously and vote for the better response. The votes are aggregated into an Elo-style leaderboard.

**Scale:** 1M+ human ratings, 100+ models evaluated, cited in academic papers and widely referenced in industry.

### Strengths

- Genuine community participation (millions of users)
- Novel evaluation methodology (human preference, head-to-head)
- Academic credibility (Berkeley researchers, peer-reviewed papers)
- Free to use, open data

### Weaknesses

- **Tests capabilities, not production reliability.** Arena tests whether a response is "good" in a chat context — not whether a model follows instructions in production systems
- **Synthetic evaluation environment.** The chat context is designed; production failures happen in real deployment contexts
- **No failure taxonomy.** No structured way to categorize why one response was worse than another
- **No incident registry.** Ratings are aggregated into scores, not preserved as individual incident records

### Overlap with MIR

Both use community input to generate AI model quality data. Both produce quality rankings.

### MIR Differentiation vs. LMSYS

LMSYS measures preference (which model gives a better chat response?). MIR captures failures (where did this model break in production?). Different questions, different data, different value to different audiences.

**Partnership opportunity:** MIR scorecards could reference Chatbot Arena capability scores for context while providing the complementary production reliability scores.

---

## 8. Potential Future Entrants

### Threat 1: Provider-Funded "Independent" Registry

**Who:** A consortium of AI providers funding a jointly governed registry with nominal independence
**Timeline:** 12-24 months
**Probability:** Medium
**Why they'd do it:** Pre-empt independent registries; control the narrative; provide a compliance answer for EU AI Act

**Why it fails:** Developer and regulatory community won't trust provider-funded oversight. But it could create market confusion and slow MIR's adoption if launched with strong marketing before MIR establishes credibility.

**MIR response:** Establish credibility and first-mover position before this materializes. The 501(c)(3) structure and community governance documentation are the primary differentiators.

### Threat 2: MITRE Expansion

**Who:** MITRE Corporation extends CVE program to cover AI model quality incidents
**Timeline:** 24-48 months
**Probability:** Low-Medium
**Why they'd do it:** CISA or NSF funding, government mandate, logical extension of CVE program

**Why it could work:** MITRE has unmatched credibility in the identifier-and-registry space.

**MIR response:** If MITRE enters, MIR's best response is to collaborate and potentially contribute the MIR taxonomy and dataset to MITRE governance. The goal is for a good registry to exist — not for MIR specifically to run it.

### Threat 3: GitHub/Microsoft Building Native Incident Tracking

**Who:** GitHub, which is embedded in every AI coding agent workflow, builds incident reporting into GitHub
**Timeline:** 18-36 months
**Probability:** Low
**Why they'd do it:** GitHub already has Issues, Discussions, and Security features. An AI incident layer is a natural extension.

**Why it fails:** Microsoft owns OpenAI (partial), creating a massive conflict of interest. Developer community would not trust GitHub as an independent AI quality monitor.

**MIR response:** Focus on integration with GitHub (not opposition). A MIR action that creates a GitHub issue or comment from an incident report creates symbiosis, not competition.

---

## 9. Competitive Matrix Summary

| Organization | Focus | Independence | Public Data | Dev Tooling | Enterprise Product | Provider-Facing | Community Governed |
|---|---|---|---|---|---|---|---|
| **MIR** | Operational failures | Full | Yes | Yes (CLI) | Yes | Yes | Yes |
| AIID | Societal harms | Full | Yes | No | No | No | Partial |
| Credo AI | Internal governance | For-profit | No | No | Yes | No | No |
| Arthur AI | Internal monitoring | For-profit | No | Partial | Yes | No | No |
| Scale AI | Paid evaluation | For-profit (COI) | No | No | Yes | Yes | No |
| LMSYS Arena | Capability ranking | Academic | Yes | No | No | No | Partial |
| CVE/MITRE | Security vulns | Full | Yes | Ecosystem | Yes | Partial | Yes |

**MIR is the only organization hitting all 7 dimensions.** No single competitor or adjacent player fills the same space.

---

*Related documents: ../01_Foundation/08_Competitive_Landscape_Analysis.md | 06_Market_Trends_and_Dynamics.md | ../01_Foundation/09_Unique_Selling_Proposition.md*
