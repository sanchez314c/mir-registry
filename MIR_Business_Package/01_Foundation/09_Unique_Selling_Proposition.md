# MIR — Model Incident Registry
## Unique Selling Proposition

**Document:** 09_Unique_Selling_Proposition.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Core USP Statement](#1-core-usp-statement)
2. [USP by Audience](#2-usp-by-audience)
3. [The Structural Proof Points](#3-the-structural-proof-points)
4. [What Makes This Different](#4-what-makes-this-different)
5. [Messaging Framework](#5-messaging-framework)
6. [Taglines and One-Liners](#6-taglines-and-one-liners)

---

## 1. Core USP Statement

**MIR is the only independent, structured, community-governed registry for AI model operational failures — building the accountability infrastructure that AI providers won't build and regulators haven't built yet.**

Every word in that statement matters:

- **Only** — No direct equivalent exists. This is a claim that can be defended factually.
- **Independent** — 501(c)(3) non-profit, no provider equity, no advertising, community governance.
- **Structured** — Standardized taxonomy, consistent classification, queryable data. Not a forum or a feed.
- **Community-governed** — Open RFCs for taxonomy changes, technical advisory board, transparent methodology. Not dictated by one organization.
- **AI model operational failures** — The developer-facing, production-level failures. Not theoretical alignment problems, not high-profile societal harms. The everyday failures that developers actually hit.
- **Infrastructure** — MIR is not a product competing with AI providers. It's a public good they can build on top of.

---

## 2. USP by Audience

The core USP resonates differently across segments. Each audience needs a different framing of the same fundamental value.

### For Individual Developers

**The USP:** MIR is the first place where your AI agent failure isn't just your problem — it becomes a permanent, searchable, public record that the whole community benefits from.

**Why it's unique:**
- No other tool turns a developer's frustration into structured community data
- No other registry gives you a MIR-ID to reference when describing the failure
- No other system lets you check "is this a known issue?" before spending hours debugging

**Elevator pitch:**
> "You know when your AI coding agent ignores what you told it to do and breaks something? There's now a place to report that. It takes 30 seconds. And next time someone else hits the same bug, they'll find your report instead of starting from zero."

### For Enterprise AI Teams

**The USP:** MIR is the first independent, third-party quality rating for AI models in production — the thing that's been missing from every enterprise AI procurement process.

**Why it's unique:**
- All current quality data comes from the vendors being evaluated
- No structured, independent, aggregate source of real-world production performance exists
- MIR turns community incident data into the kind of third-party validation that legal and risk teams actually need

**Elevator pitch:**
> "Before you sign a six-figure LLM contract, you can now look up that model's real-world failure rate from thousands of independent production deployments — not just the benchmark numbers the vendor published."

### For LLM Providers

**The USP:** MIR gives you structured failure telemetry from real-world deployments that you cannot get from your own feedback channels — the data you actually need to fix the problems you don't know about.

**Why it's unique:**
- Internal feedback is unstructured and biased toward certain user types
- MIR captures failures from the developers most likely to find edge cases — people building complex production systems
- Pattern recognition across thousands of independent deployments reveals systemic issues that no internal team can see

**Elevator pitch:**
> "Your users are reporting your model's failures to Reddit threads. MIR gives you that same signal in structured, taxonomy-classified form that you can actually act on."

### For AI Safety Researchers

**The USP:** MIR is the first standardized, large-scale dataset of AI model operational failures from real-world production deployments — the dataset the field has needed and nobody has built.

**Why it's unique:**
- Benchmark datasets are designed to show capability, not capture failure modes
- Real-world production failure data has been locked in private provider systems
- No standardized taxonomy has existed for describing how models fail operationally

**Elevator pitch:**
> "We're building the dataset that lets you study how AI systems actually fail in production, with a consistent taxonomy that makes cross-model and cross-version comparison possible for the first time."

### For Regulators

**The USP:** MIR is the independent accountability infrastructure that EU AI Act requirements point toward but nobody has built — ready before enforcement begins.

**Why it's unique:**
- The law requires incident reporting; the registry to receive reports doesn't exist
- Government-built alternatives will take years and lack practitioner trust
- MIR is community-governed, which means it has legitimacy with the developer community that a government registry wouldn't automatically have

**Elevator pitch:**
> "The EU AI Act mandates incident reporting. MIR is the independent infrastructure that can fulfill that requirement — built by the practitioner community, not by the providers being regulated."

---

## 3. The Structural Proof Points

A USP only holds up if it's defensible. MIR's uniqueness is structural, not just claimed.

**Proof Point 1: Independence Is Legally Codified**

MIR's bylaws will explicitly prohibit:
- Equity investment from AI providers
- Any single funder representing more than 30% of revenue without board disclosure
- Suppression of valid incidents at provider request

These aren't promises. They're legal obligations. A for-profit competitor cannot replicate this without changing its legal structure.

**Proof Point 2: Taxonomy Is Designed for Operational Failures**

MIR's incident taxonomy is purpose-built for the failure modes AI coding agents and production LLM deployments actually exhibit — directive violation, capability regression, behavioral drift, context loss. This is different from:
- AIID's taxonomy, which is designed for societal harms
- NIST's framework, which describes risk categories not incident types
- Provider documentation, which describes intended behavior not failure modes

**Proof Point 3: Cross-Provider Coverage**

MIR covers incidents across all AI providers — Anthropic, OpenAI, Google, xAI, Mistral, Cohere, and others — using consistent taxonomy. No provider-operated system does this. No existing registry does this at the operational level.

**Proof Point 4: Developer Tooling**

The CLI tool is a concrete differentiation point. No existing accountability organization for AI has built developer tooling that integrates with AI coding agents at the point of use. MIR meets developers where they are.

**Proof Point 5: Enterprise Products on Open Data**

The combination of a free, open, public registry plus enterprise products built on top of that registry is unusual. It creates a flywheel: the open registry drives community adoption, community adoption drives data quality, data quality enables enterprise products, enterprise products fund the open registry.

---

## 4. What Makes This Different

The differences worth emphasizing in communications:

| What Exists | What MIR Adds |
|---|---|
| Provider feedback buttons (private, unstructured) | Public, structured, independent, queryable |
| Academic AI safety research (theoretical) | Practitioner operational failure data |
| Developer forum discussions (ephemeral, anecdotal) | Persistent, taxonomy-classified, aggregate-analyzable |
| AI benchmarks (capability tests) | Production failure rates (reliability data) |
| AIID (societal harms, high-profile incidents) | Developer-facing operational failures at scale |
| Regulatory frameworks (what to do) | Registry infrastructure (where to do it) |

The white space MIR fills is: **structured, independent, real-world, developer-facing, operational failure data at scale.**

---

## 5. Messaging Framework

### Core Messages (in priority order)

**Message 1: The Independence Message (leads most communications)**
> "MIR is the only AI model failure registry that doesn't answer to AI providers. No provider equity. No advertising. Community governed."

**Message 2: The Infrastructure Message (for policy and enterprise audiences)**
> "MIR is the CVE for AI. We're building the accountability infrastructure that makes AI models as transparent as drugs, cars, and financial products — independently tested, publicly reported."

**Message 3: The Developer Message (for developer audiences)**
> "AI coding agent failures happen to everyone. Now there's a place to report them in 30 seconds and check if your failure is a known issue before spending hours debugging."

**Message 4: The Urgency Message (for grant and regulatory audiences)**
> "The EU AI Act requires incident reporting starting August 2026. The infrastructure to fulfill that requirement doesn't exist. MIR is building it now, before enforcement begins."

**Message 5: The Data Message (for providers and researchers)**
> "Your models fail in ways your internal feedback channels don't show you. MIR collects structured operational failure data from thousands of real-world deployments and puts it in a form you can actually use."

### Message Architecture

```
For everyone:   "Independent AI model failure registry"
For developers: "Report failures in 30 seconds. Know if your issue is known."
For enterprise: "Third-party model quality data for procurement decisions"
For providers:  "Real-world failure telemetry you can't get internally"
For regulators: "The incident reporting infrastructure AI Act requires"
For researchers: "First standardized operational failure dataset"
```

---

## 6. Taglines and One-Liners

**Primary tagline:**
> **"AI accountability infrastructure. Built by developers. Trusted by everyone."**

**Alternate taglines:**
> "CVE for AI models."

> "When AI breaks your code, MIR keeps the record."

> "The model quality score your vendor won't give you."

> "Public. Independent. Permanent. AI model incident reports."

**For grant applications:**
> "MIR is building the accountability infrastructure that makes AI model reliability as transparent and independently verified as vehicle safety ratings — a public good that no commercial organization will build."

**For press:**
> "MIR is the NTSB for AI coding agents — an independent body that investigates when the technology fails and makes sure the findings are public."

**For conference talks:**
> "Before MIR: your AI agent broke your production system and that failure disappeared. After MIR: it's MIR-2026-00247, classified, searchable, and part of a growing public record."

---

*Related documents: 06_Value_Proposition_Canvas.md | 08_Competitive_Landscape_Analysis.md | 02_Mission_Vision_Values.md | ../02_Market_Research/04_Customer_Personas.md*
