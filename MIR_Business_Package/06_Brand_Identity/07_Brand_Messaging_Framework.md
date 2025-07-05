# MIR — Model Incident Registry
## Brand Messaging Framework

**Document:** 07_Brand_Messaging_Framework.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Framework Overview](#1-framework-overview)
2. [Core Message](#2-core-message)
3. [Message Pillars](#3-message-pillars)
4. [Audience-Specific Messages](#4-audience-specific-messages)
5. [Proof Points Library](#5-proof-points-library)
6. [Message Hierarchy for Common Contexts](#6-message-hierarchy-for-common-contexts)
7. [Messages to Avoid](#7-messages-to-avoid)

---

## 1. Framework Overview

This messaging framework ensures that everyone who writes or speaks for MIR — the founder, advisors, grant writers, community members — communicates consistently. Not identically, but in alignment around the same core ideas and with evidence that supports those ideas.

The framework has three levels:
1. **Core message:** The single most important thing MIR needs to communicate
2. **Pillars:** The three supporting ideas that make the core message credible
3. **Proof points:** The specific, factual evidence behind each pillar

All MIR communication starts from this framework and adapts to the audience and context.

---

## 2. Core Message

**MIR is the independent public record of how AI models actually perform in production — not how providers say they perform.**

This core message does four things:
1. States what MIR is (a public record)
2. Establishes the differentiator (independent)
3. Defines the data type (production, real-world)
4. Positions against the alternative (provider claims)

Everything MIR communicates supports or expands this core message. When in doubt, come back to this.

---

## 3. Message Pillars

### Pillar 1: Independence Is the Foundation

The most important thing about MIR is that no one with a financial interest in AI model quality owns or controls it. MIR is a 501(c)(3). No AI provider has equity in it, a board seat on it, or contractual influence over what it publishes. This structural independence makes the data trustworthy.

**Why this pillar matters:** Developers and researchers are appropriately skeptical of AI quality claims. They know benchmarks are designed by providers. They've seen "independent" organizations turn out to be not so independent. MIR's independence claim needs to be backed by structure, not just stated.

**How to communicate it:** Concrete and structural. "No AI provider has a board seat. No AI provider has equity. The conflict of interest policy is published at [link]. Every grant we accept has an editorial independence clause that the funder signs."

### Pillar 2: Real Data from Real Failures

MIR's data comes from production environments — systems that real developers built and real failures broke. This is categorically different from benchmark data or controlled research scenarios.

**Why this pillar matters:** Benchmarks test what providers choose to test. Real-world data captures what actually happens when developers deploy these systems. The gap between benchmark performance and production performance is often significant. MIR captures the gap.

**How to communicate it:** Specific and concrete. Not "we have real data" but "the registry has [N] incidents submitted by [N] developers from [N] countries, covering [N] distinct model versions across [N] failure types. The CLI integrates directly with the tools developers already use — Claude Code, Cursor, Aider — which is how the data arrives."

### Pillar 3: Built for the Long Term

MIR is not a project. It's infrastructure. Infrastructure meant to be around in 20 years, not deprecated after the next funding cycle. The non-profit structure, the community governance, the open-source tooling — all of these choices are about longevity.

**Why this pillar matters:** Developers don't invest time contributing to something they expect to disappear. Funders don't write large grants to organizations without staying power. The longevity signal matters.

**How to communicate it:** Reference comparables that have lasted. CVE has been the reference standard since 1999. The NTSB has investigated accidents since 1967. These institutions became indispensable because they were here consistently, doing the same thing, for decades. MIR is built on the same model.

---

## 4. Audience-Specific Messages

### For AI Developers

**Primary need:** A way to report failures and see if they're isolated or systemic. Trust that the process is fair and their time is worth it.

**Core message adaptation:** "Your failures have nowhere to go right now. When a model ignores your system prompt, there's no bug report, no database, nothing. MIR changes that. `mir report` takes 30 seconds. The data goes to a public registry. If 50 other developers hit the same thing, you'll know."

**Proof points to lead with:**
- Open-source CLI on GitHub (they can verify it themselves)
- MIT license (no vendor lock-in)
- Developer data is de-identified (privacy respected)
- The taxonomy is public and technically defensible

### For Enterprise AI Governance Teams

**Primary need:** Reliable quality intelligence to inform model selection, monitor what they've deployed, and satisfy compliance requirements.

**Core message adaptation:** "You're making model selection decisions based on provider documentation and internal testing. MIR gives you a third source: cross-customer production failure data, updated continuously, queryable by model, failure type, and severity. No other source has this."

**Proof points to lead with:**
- Enterprise API pricing (specific tier, what's included)
- What failure types are tracked and what they mean operationally
- How MIR's data supplements internal monitoring, not replaces it
- Non-profit independence as a reason the data isn't biased

### For AI Safety Researchers

**Primary need:** A real-world dataset to anchor empirical research. The ability to cite MIR without embarrassment.

**Core message adaptation:** "MIR is the first systematically collected, publicly available dataset of AI model behavior failures in production environments. The taxonomy, the methodology, and the data are all published. You can query it, cite it, and critique it."

**Proof points to lead with:**
- Taxonomy specification published on GitHub
- Public API with research license tier
- Academic papers that have already cited MIR data (once they exist)
- Community governance that keeps the taxonomy honest

### For Regulators and Policy Staff

**Primary need:** Structured incident data they can reference in policy and enforcement. Infrastructure that makes their requirements implementable.

**Core message adaptation:** "The EU AI Act mandates incident reporting for high-risk AI systems. The infrastructure for that doesn't fully exist yet. MIR is building it: a public registry, a standard taxonomy, structured compliance-ready data. We're not waiting for regulation to mandate a registry — we're building it so the regulation can work."

**Proof points to lead with:**
- 501(c)(3) structure (civil society, not government, not commercial)
- Taxonomy compatibility with existing frameworks (EU AI Act categories, NIST AI RMF)
- Structured data format (JSON, queryable API)
- Non-profit status makes MIR eligible for regulatory reference without commercial conflict

### For Foundation Program Officers

**Primary need:** Confidence that MIR is credible, will use funds effectively, and will produce measurable impact.

**Core message adaptation:** "MIR builds the shared measurement infrastructure that everyone in AI needs but no commercial actor has the incentive to build independently. We're modeled on CVE, which required ~$5-10M in public investment over its first five years and is now estimated to prevent $500M+ in annual harm. The moment for AI is now, before the space hardens around a provider-controlled alternative."

**Proof points to lead with:**
- CVE comparable (credibility by analogy)
- Specific Year 1 metrics (incident count, CLI downloads, research output)
- Non-profit governance structure with published policies
- Earned revenue path to sustainability (MIR isn't perpetually grant-dependent)
- Regulatory tailwinds (EU AI Act, NIST) creating institutional demand

---

## 5. Proof Points Library

These are the factual statements that back up MIR's messaging claims. All must be accurate and updatable as MIR grows.

### About Independence

- "MIR is incorporated as a 501(c)(3) nonprofit. No AI provider holds equity or governance rights."
- "Our bylaws prohibit current employees of major LLM providers from serving on the board."
- "Every grant agreement MIR signs includes an editorial independence clause: funders cannot influence incident classifications, model scores, or publication decisions."
- "Our conflict of interest policy is published publicly at [link]."

### About the Data

- "The registry has [N] incidents submitted across [N] models, [N] providers, and [N] failure types."
- "Reports are submitted by real developers using the MIR CLI integrated with Claude Code, Cursor, Aider, and GitHub Copilot."
- "Our validation pipeline includes automated consistency checks and manual review for reports above P2 severity."
- "Reporter identity is never published. All incident data is de-identified before entering the public registry."

### About the Taxonomy

- "The MIR incident taxonomy is published as a specification at [link] under [license]."
- "Major taxonomy changes go through a 30-day public comment period before adoption."
- "The taxonomy covers [N] failure types across [N] severity levels and [N] domains."

### About Governance

- "MIR's board includes [N] members with expertise in AI, law, finance, and research. No board member is employed by a major LLM provider."
- "Board meeting minutes are published on the MIR website."
- "The organization's annual report, including financials, is published at [link]."

---

## 6. Message Hierarchy for Common Contexts

### 60-Second Elevator Pitch

Lead: "When an AI model fails in production — ignores instructions, degrades between versions, produces harmful output — there's currently nowhere to report that. No database, no standard, no accountability."

Problem: "Developers have no recourse. Regulators have no data. Providers have no structured feedback on real-world failures."

Solution: "MIR is the CVE for AI model failures. A public registry, a standard taxonomy, an open-source CLI. 501(c)(3), no provider ownership, no editorial control by funders."

Ask (if a funder): "We're building this now, before the regulatory moment forces a worse version into existence. [Specific ask based on context.]"

### One-Page Overview

1. The problem (2-3 sentences)
2. What MIR is (3-4 sentences)
3. How it works (brief: CLI → validation → registry → API/products)
4. Why non-profit (2 sentences)
5. The comparable (CVE, 1 sentence)
6. Year 1 targets (bullet list)
7. Call to action

### Press Pitch

Angle: "The CVE equivalent for AI model failures doesn't exist yet. A new non-profit is building it."

Lead with the regulatory angle for news hook: "The EU AI Act (effective August 2026) mandates AI incident reporting. The infrastructure for that doesn't exist. MIR is building it, open-source, non-profit, now."

Data point to include: [Most striking registry finding once data exists — e.g., "12% of P1 incidents involve directive violations, suggesting models are ignoring instructions at a higher rate than providers have documented"]

---

## 7. Messages to Avoid

**"We hold AI companies accountable"**
This sounds adversarial and activist. MIR measures. What happens with the measurements is up to regulators, developers, and the market. Don't claim to be the accountability mechanism — claim to be the measurement that enables accountability.

**"AI is dangerous"**
MIR doesn't have a view on AI danger. We have a view on measurement. Don't import a position that MIR hasn't taken.

**"We're changing how AI is developed"**
Too much. It may be true eventually. Don't claim it before it's demonstrable.

**"Our AI-powered platform..."**
MIR doesn't use AI to run itself in any way that should be highlighted. MIR is about AI failures. Describing MIR itself as "AI-powered" creates cognitive confusion.

**"Join the movement"**
MIR is not a movement. It's infrastructure. Movements get dismissed by technical audiences. Infrastructure gets adopted.

**"The AI industry needs to do better"**
Opinion, not data. MIR publishes data. Industry actors draw conclusions. Don't let MIR take positions it can't back with measurement.

---

*Related: 02_Brand_Positioning_Statement.md | 03_Brand_Personality_and_Voice.md | 08_Tagline_and_Slogans.md | 11_Tone_of_Voice_Guide.md*
