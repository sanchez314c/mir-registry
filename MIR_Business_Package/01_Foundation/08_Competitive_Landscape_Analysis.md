# MIR — Model Incident Registry
## Competitive Landscape Analysis

**Document:** 08_Competitive_Landscape_Analysis.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Competitive Landscape Overview](#1-competitive-landscape-overview)
2. [Direct Competitors](#2-direct-competitors)
3. [Indirect Competitors and Adjacent Players](#3-indirect-competitors-and-adjacent-players)
4. [Structural Analogs (Non-Competing Reference Models)](#4-structural-analogs-non-competing-reference-models)
5. [Competitive Positioning Matrix](#5-competitive-positioning-matrix)
6. [MIR's Defensible Position](#6-mirs-defensible-position)
7. [Competitive Threats to Monitor](#7-competitive-threats-to-monitor)

---

## 1. Competitive Landscape Overview

The honest competitive assessment is that no direct competitor exists for what MIR specifically targets: a structured, independent, community-governed registry of AI model operational failures at the developer/production deployment level.

That's not a reason for complacency. Adjacent players overlap with parts of MIR's mission, and potential competitors have the resources to enter the space. The landscape breaks into three categories:

1. **Direct competitors** — Organizations doing something close to what MIR does
2. **Indirect competitors** — Adjacent players that solve part of the problem or could expand into MIR's space
3. **Structural analogs** — Non-competing organizations that provide the governance and trust model MIR is building

---

## 2. Direct Competitors

### 2.1 AI Incident Database (AIID)
**Organization:** Partnership on AI (with research support from multiple universities)
**URL:** incidentdatabase.ai
**Founded:** 2019 (public launch)

**What they do:** Track publicly reported AI harms and incidents. Focus on documented cases of AI causing social harm — algorithmic discrimination, autonomous vehicle accidents, facial recognition failures, content moderation errors. Maintained by a small research team with community contributions.

**Scale:** ~700 incidents as of early 2026. Slow growth.

**Why they're not the same as MIR:**
- Focus is on societal harms and public incidents, not developer-facing operational failures
- Target audience is researchers, journalists, and policymakers — not developers and enterprise teams
- No CLI tool, no structured reporting for developers using AI coding agents
- No model quality scoring or enterprise API products
- No real-time data product

**Overlap:** Both track AI incidents. Both care about AI accountability. AIID is the closest thing to a direct competitor.

**MIR's differentiation:** MIR targets the operational layer — the everyday failures that AI coding agent users experience, not just the high-profile public incidents AIID tracks. MIR builds developer tooling (CLI). MIR produces enterprise and provider products. MIR's taxonomy is designed for technical operational failures, not societal harms.

**Relationship potential:** Collaboration, not competition. MIR can cross-reference AIID records for relevant incidents. AIID's governance model is a useful reference.

---

### 2.2 Vendor-Provided Feedback Channels

**Organizations:** Anthropic (thumbs up/down in Claude.ai), OpenAI (flag button), Google (feedback modal)

**What they do:** Collect user feedback on model outputs. Internal, private, unstructured.

**Why they're not the same as MIR:**
- Data is private, not public
- No taxonomy, no structured classification
- No mechanism for developers to check if their issue is known
- Obvious conflict of interest in how data is processed
- Not queryable by other users, researchers, or regulators
- Feedback on one provider's platform doesn't cover other providers

**MIR's differentiation:** Public, structured, independent, cross-provider, queryable. Fundamentally different function.

**Relationship potential:** Providers could integrate MIR as a structured reporting option alongside or instead of their native feedback. This is a partnership opportunity, not a competition.

---

### 2.3 HuggingFace Model Cards and Community Forums

**Organization:** Hugging Face
**Type:** For-profit (raised $235M Series D in 2023)

**What they do:** Model cards provide documented limitations for models hosted on HuggingFace. Community discussions track issues in model-specific forums.

**Why they're not the same as MIR:**
- Model cards are provider-authored documentation, not community incident reports
- Forum discussions are unstructured and ephemeral
- No incident taxonomy, no severity classification, no MIR-IDs
- Coverage primarily for open-source models, limited for frontier proprietary models
- HuggingFace is a for-profit company with commercial interests
- No enterprise products built on the incident data

**MIR's differentiation:** Independent validation, structured taxonomy, cross-provider coverage including closed frontier models, enterprise products.

**Relationship potential:** HuggingFace integration is valuable — MIR incidents could surface in model cards. Partnership, not competition.

---

## 3. Indirect Competitors and Adjacent Players

### 3.1 NIST AI Risk Management Framework (AI RMF)

**Organization:** National Institute of Standards and Technology (US federal)
**Document:** NIST AI RMF 1.0 (January 2023)

**What they do:** Publish voluntary frameworks for managing AI risks, including incident tracking recommendations. NIST has enormous credibility in the standards space.

**Why they're not the same as MIR:**
- Framework, not a registry. NIST tells you *how* to track incidents; they don't track incidents themselves.
- Government body — slow to move, US-only focus in practice
- No developer tooling, no community registry
- Voluntary framework adoption

**Threat level:** Medium. If NIST decides to build an actual AI incident registry (not just recommend one), they have the credibility and government backing to become the de facto standard quickly.

**MIR's response strategy:** Be present in NIST AI RMF working groups. Position MIR as the implementation layer for NIST's recommendations. If NIST builds a registry, collaborate rather than compete — potentially donate MIR's taxonomy or data structure.

---

### 3.2 EU AI Act Enforcement Infrastructure

**Organization:** EU AI Office (created 2024)
**Jurisdiction:** European Union

**What they do:** EU AI Office is the central EU body for coordinating AI Act implementation. Member state market surveillance authorities handle national enforcement. Incident reporting requirements under Article 73.

**Why they're not the same as MIR:**
- Regulatory/enforcement body, not a community registry
- EU jurisdiction only
- Government-run, slow, bureaucratic
- No developer tooling
- Focus on compliance enforcement, not developer quality intelligence

**Threat level:** Low-Medium. If the EU AI Office builds a public incident registry as part of AI Act enforcement infrastructure, it could become the go-to registry in Europe.

**MIR's response strategy:** Engage with EU AI Office early. Position MIR data as input to EU enforcement, not competition with it. MIR's advantage is speed, developer trust, and technical quality — things government bodies struggle to build.

---

### 3.3 Bug Bounty Platforms (HackerOne, Bugcrowd)

**Organizations:** HackerOne ($300M+ raised), Bugcrowd ($100M+ raised)

**What they do:** Structured platforms for reporting security vulnerabilities to companies. Companies pay researchers for valid reports.

**Why they're not the same as MIR:**
- Security vulnerabilities, not AI model quality failures
- Private reporting — reports go to the company, not to a public registry
- Requires company participation (companies invite researchers)
- Financial incentive model (bounties)
- No public dataset, no community registry

**MIR's differentiation:** Public registry (not private disclosure), no company participation required, no financial incentives (removes incentive to manufacture reports), cross-provider.

**Relationship potential:** Bug bounty platforms could add AI model quality reporting tracks. HackerOne's AI security program (launched 2024) is adjacent — MIR could partner for cross-referencing security vs. quality incidents.

---

### 3.4 AI Benchmark and Evaluation Organizations

**Organizations:** Eleuther AI (lm-evaluation-harness), HELM (Stanford CRFM), BIG-bench (Google), LMSYS Chatbot Arena

**What they do:** Systematic benchmark evaluation of AI models on capability tests. LMSYS runs live human preference evaluation (Elo-style rankings).

**Why they're not the same as MIR:**
- Measure capability, not operational reliability
- Controlled evaluation environments, not production deployments
- Not incident-based
- Don't track failure modes, only performance levels
- Provider-run or academic, not community-governed

**MIR's differentiation:** Real-world operational failures vs. controlled benchmark performance. Community-submitted vs. researcher-designed. Production context vs. test environment.

**Relationship potential:** MIR scorecards could reference benchmark data for context. Correlation between benchmark performance and MIR incident rates is itself a research question.

---

### 3.5 Developer Community Platforms (Reddit, Discord, GitHub Issues)

**What they do:** Organic community knowledge sharing about AI tool failures.

**Why they're not the same as MIR:**
- Unstructured, not taxonomy-classified
- Ephemeral — threads get buried, deleted, or forgotten
- No aggregate analysis
- No persistent incident IDs
- No enterprise or provider products

**MIR's differentiation:** Structure, persistence, taxonomy, aggregate analysis.

**Relationship potential:** These communities are MIR's primary user acquisition channel. Partner by being present and useful there, not by competing.

---

## 4. Structural Analogs (Non-Competing Reference Models)

These organizations provide the governance and trust model MIR is building toward. Not competitors — reference models.

### 4.1 MITRE CVE Program
**Relevance:** The clearest analogy. CVE (Common Vulnerabilities and Exposures) is a structured, independent, community-governed registry for software security vulnerabilities. MITRE Corporation (non-profit) runs the CVE Program with government funding. 200,000+ CVE records since 1999. Standard vocabulary adopted globally.

**What MIR learns from CVE:**
- Taxonomy stability matters more than exhaustiveness — the CVE taxonomy is simple and has barely changed in 25 years
- Government partnership provides durable funding and legitimacy
- Standard identifiers (CVE-YYYY-NNNNN) become embedded in tools, documentation, and communication
- The value of the registry compounds slowly — CVE was niche for years before becoming essential
- Operating as infrastructure (not a product) is the right model

**Key difference:** CVE has government funding (DHS/CISA). MIR starts with grants and earned revenue. This is achievable but requires more diversified funding.

### 4.2 National Transportation Safety Board (NTSB)
**Relevance:** Independent federal agency that investigates transportation accidents and makes safety recommendations. Not a regulator (doesn't write rules or issue fines) — purely investigative. Credibility comes from independence and rigor.

**What MIR learns from NTSB:**
- Independence from the regulated industries is the whole product
- Investigation quality matters more than investigation speed
- Publishing recommendations (not mandates) is still powerful — airlines implement NTSB recommendations because the credibility cost of ignoring them is high
- "Probable cause" determinations are carefully worded — epistemic honesty is essential

**Key difference:** NTSB has subpoena power and government authority. MIR has no enforcement authority. MIR's mechanism is transparency and market pressure, not investigation findings.

### 4.3 Consumer Reports
**Relevance:** Independent, non-profit product testing organization. Accepts no advertising. Tests products it buys itself. Publishes findings that directly affect purchasing decisions and create market pressure for quality.

**What MIR learns from Consumer Reports:**
- Accepting no money from the companies you evaluate is the product
- Quality testing methodology is as important as the findings
- Sustained, consistent testing over time builds the credibility that makes single findings meaningful
- The non-profit funding model is viable at scale (Consumer Reports generates $300M+ in revenue)

**Key difference:** Consumer Reports buys and tests products itself. MIR collects community-reported incidents. Different data quality challenges.

### 4.4 VAERS (Vaccine Adverse Event Reporting System)
**Relevance:** US government system (CDC/FDA joint) for reporting adverse events following vaccination. Voluntary reporting from healthcare providers and the public. Known limitation: VAERS captures reports, not confirmed adverse events — a distinction that requires careful communication.

**What MIR learns from VAERS:**
- Voluntary reporting systems need clear communication about what the data does and doesn't prove
- Scale matters — more reports improves statistical power even with noise
- Known limitations, when communicated clearly, don't undermine credibility
- The system is valuable for generating hypotheses and identifying patterns, even if individual reports are unverified

**Key difference:** VAERS is government-run and mandatory for some reporters. MIR is community-run and always voluntary. MIR's validation pipeline is stronger than VAERS's minimal validation.

---

## 5. Competitive Positioning Matrix

|  | Independent | Developer-Facing CLI | Public Registry | Enterprise Products | Cross-Provider | Community-Governed |
|---|---|---|---|---|---|---|
| **MIR** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| AIID | ✓ | ✗ | ✓ | ✗ | Partial | Partial |
| Provider feedback | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| HuggingFace | Partial | ✗ | Partial | ✗ | Partial | Partial |
| NIST AI RMF | ✓ | ✗ | ✗ | ✗ | ✓ | Partial |
| Bug bounty platforms | Partial | ✗ | ✗ | ✓ | ✗ | ✗ |
| AI benchmarks | Partial | ✗ | Partial | ✗ | ✓ | Partial |

MIR is the only organization in this landscape that hits all six critical dimensions.

---

## 6. MIR's Defensible Position

MIR's competitive moat rests on four compounding factors:

**Factor 1: Structural Independence (Non-Replicable by Providers)**
A provider-funded or provider-operated registry cannot be credibly independent. The conflict of interest is structural. MIR's 501(c)(3), community governance, and no-provider-equity rule creates a moat that is literally impossible for providers to replicate without giving up their commercial interests.

**Factor 2: Taxonomy Lock-In (Network Effects)**
Once MIR's taxonomy is embedded in research papers, regulatory documents, enterprise compliance workflows, and developer tools, it becomes very expensive to switch to a different taxonomy. The more widely adopted MIR's vocabulary becomes, the harder it is for a new entrant to compete with a different vocabulary.

**Factor 3: Data Compounding (Scale Effects)**
More incidents make the registry more valuable. More value attracts more reporters. A registry with 100,000 incidents is exponentially more useful than one with 1,000 — aggregate statistics are more meaningful, pattern detection is more reliable, model comparison is more defensible. The first entrant with scale wins.

**Factor 4: Trust as a Slow-Compounding Asset**
Trust in a registry takes years to build. Every incident that MIR validates accurately, every finding that proves reproducible, every scorecard that correctly identifies a real regression — these compound into credibility that a new entrant in Year 5 cannot replicate quickly. This is why early rigor matters more than early scale.

---

## 7. Competitive Threats to Monitor

**Monthly monitoring:**
- GitHub activity from major AI providers' engineering teams building anything resembling incident infrastructure
- Announcements from Partnership on AI working groups that might expand AIID's scope
- NIST AI RMF working group activity on incident database recommendations

**Quarterly monitoring:**
- EU AI Office implementation announcements related to incident reporting infrastructure
- New funding rounds or launches in the AI accountability space
- Academic paper submissions to major conferences describing AI incident registry proposals

**Trigger-based response (immediate):**
- Any announcement of a well-funded AI incident registry from a major provider or VC-backed company
- Any government announcement of official AI incident database for the US market
- Any significant legal challenge to published incident data

---

*Related documents: 07_SWOT_Analysis.md | 09_Unique_Selling_Proposition.md | ../02_Market_Research/07_Competitor_Deep_Dives.md*
