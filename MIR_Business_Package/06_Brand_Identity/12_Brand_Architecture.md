# MIR — Model Incident Registry
## Brand Architecture

**Document:** 12_Brand_Architecture.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [The Parent Brand: MIR](#2-the-parent-brand-mir)
3. [Product Brands](#3-product-brands)
4. [Program Brands](#4-program-brands)
5. [Partner and Affiliate Brands](#5-partner-and-affiliate-brands)
6. [Naming Conventions](#6-naming-conventions)
7. [Future Expansion Rules](#7-future-expansion-rules)
8. [What Not to Brand Separately](#8-what-not-to-brand-separately)

---

## 1. Architecture Overview

Brand architecture defines how a parent brand relates to its products, programs, and affiliates. For MIR, this is a single-brand architecture — everything lives under the MIR name.

The logic: MIR is an early-stage organization building credibility. Credibility concentrates under one name. Sub-brands and spin-off identities dilute brand investment and slow recognition. When MITRE says "CVE," the weight of MITRE's reputation transfers to CVE. MIR is building that same relationship between the organization name and its outputs.

The architecture has three layers:
1. **Parent brand:** MIR (Model Incident Registry) — the organization
2. **Product brands:** Named products within the MIR family
3. **Program brands:** Research and community initiatives

All use the "MIR" parent as the primary identifier. No product or program is named in a way that could stand entirely independently of MIR.

---

## 2. The Parent Brand: MIR

**Full name:** MIR (Model Incident Registry)
**Common usage:** MIR
**Domain:** mirregistry.org (or equivalent — verify availability)

The parent brand is used for:
- Organization-level communication (about MIR as an institution)
- Governance and legal documents
- Press materials
- Funder communications
- Any context where the organization is being discussed

**Referring to the organization:**

Correct:
- "MIR" (after first mention introducing the full name)
- "MIR (Model Incident Registry)"
- "the Model Incident Registry"
- "the Registry" (when context is clear)

Not correct:
- "The MIR Registry" (redundant — Registry is in the name)
- "MIR Foundation" (it's not a foundation; it's a 501(c)(3) non-profit)
- "MIR Inc." (unless referring to a specific legal entity context)

---

## 3. Product Brands

### MIR CLI

**What it is:** The open-source command-line tool developers use to submit and query incidents
**Brand treatment:** "MIR CLI" or just "the CLI" in contexts where the product is obvious
**Domain/repo:** github.com/mir-registry/mir-cli (or equivalent)
**Tagline variant:** "Report model failures in 30 seconds."

The CLI is the developer-facing entry point to MIR. Its brand should feel native to developer tooling: the GitHub README is the primary face of the CLI brand, not a marketing landing page.

**Naming:** Always "MIR CLI" (capital CLI as abbreviation). Not "MIR-CLI," not "mir-cli" (except as the GitHub repo slug and package name), not "the MIR command line tool" in casual reference.

### MIR Registry

**What it is:** The public database of incident reports
**Brand treatment:** "MIR Registry" or "the Registry"
**Domain:** mirregistry.org/registry or /incidents

"Registry" with a capital R when referring to MIR's registry specifically. Lowercase when referring to the concept generally.

### MIR API

**What it is:** The programmatic access layer for incident data, model scores, and trend data
**Brand treatment:** "MIR API" — straightforward
**Documentation:** docs.mirregistry.org or similar

**Tier naming:**
- Free tier: "MIR API (Free)"
- Professional: "MIR API Professional"
- Team: "MIR API Team"
- Enterprise: "MIR API Enterprise"

Keep tier names simple and functional. Don't give them clever names (no "Starter," "Growth," "Scale" — those are marketing names that obscure what you actually get).

### MIR Scorecards

**What it is:** Quarterly published research reports on model quality
**Brand treatment:** "MIR Model Scorecard," "the Scorecard"
**URL pattern:** mirregistry.org/scorecards/2026-q1

**Naming convention:** "[Year] Q[n] Model Quality Scorecard" for the formal title. Referred to in casual contexts as "the Q1 Scorecard" or "the latest Scorecard."

The Scorecard is MIR's most prominent published research product. Its visual treatment should look like a research publication: clean layout, full methodology section, clear data visualization. Not a marketing document.

---

## 4. Program Brands

Programs are ongoing initiatives that aren't products but are distinct enough to have their own identity within the MIR family.

### MIR Research

**What it is:** The umbrella for MIR's research outputs — Scorecards, academic papers, the incident taxonomy, and future research publications
**Brand treatment:** "MIR Research"
**URL:** mirregistry.org/research

Not a separate organization. Not a spin-out. MIR's research function, given enough identity to establish credibility in academic and research contexts.

### MIR Taxonomy

**What it is:** The published specification for how incidents are classified
**Brand treatment:** "MIR Incident Taxonomy" or "the Taxonomy"
**URL:** mirregistry.org/taxonomy

The taxonomy has a version number in its name: "MIR Incident Taxonomy v1.0," "MIR Incident Taxonomy v1.2." This is important — researchers cite specific versions, and version changes need to be clearly communicated.

**Version naming:** Major versions (structural changes to categories) increment the whole number (v1.0, v2.0). Minor versions (additions, clarifications) increment the decimal (v1.1, v1.2).

### MIR Community

**What it is:** The developer community around MIR — contributors, reporters, taxonomy working group members
**Brand treatment:** "MIR Community" or "the MIR Community"
**Channels:** GitHub (primary), Discord or similar for discussion

Not a separate product. The community is MIR's most important asset. Its "brand" is primarily the GitHub repository, the contribution guide, and the community norms.

---

## 5. Partner and Affiliate Brands

### Data Licensing Partners

LLM providers that have data licensing agreements with MIR are described as "data licensing partners" — not sponsors, not partners in any governance sense. The term is chosen carefully:
- "Licensing partner" conveys a commercial relationship, not ownership
- "Data licensing" describes exactly what the relationship is

Reference: "MIR has data licensing agreements with [Provider A] and [Provider B], giving those providers structured access to incidents related to their models."

### Grant Funders

Described as "funders" or "grant funders." Not sponsors. Not partners. Funders.

The distinction matters: "sponsor" implies ongoing relationship with brand association (like a sponsorship at an event). "Funder" implies one-time or periodic support with arms-length independence.

### Research Partners

Universities and research institutions that work with MIR's data. Described as "research partners" or "[Institution] researchers working with MIR data."

The research partner relationship is primarily about data access. MIR provides data; researchers publish independent findings. Research partners don't co-author MIR publications unless they contributed to the specific research.

---

## 6. Naming Conventions

### For New Products

Any new product name must:
1. Include "MIR" as the first word
2. Be descriptive, not clever (describes what it is, not what you feel about it)
3. Be distinguishable from existing product names
4. Not conflict with a product or organization name that already exists in the field

Process: new product names are decided by the Executive Director. Names for major products (anything public-facing with its own landing page) are reviewed by the board at the next board meeting.

### For New Programs

Same rules as products. Programs that are primarily internal (community programs, operational initiatives) can use simpler naming without the "MIR" prefix in casual reference.

### For MIR-IDs

MIR-IDs are permanent identifiers assigned to each registry incident. Format: `MIR-YYYY-NNNNN`

- `MIR-` prefix: always present, always uppercase, hyphen not em dash
- `YYYY`: 4-digit year of initial report submission
- `NNNNN`: 5-digit sequential number, zero-padded

The ID system is sequential within a year. No gaps. IDs are never reused, even if an incident is later removed (which would be very rare and documented).

---

## 7. Future Expansion Rules

As MIR grows, there may be pressure to create new brands for new things. The rules:

**New brands are a last resort.** Before creating a sub-brand, ask: can this thing live clearly under the MIR parent brand? Usually yes.

**Geographic expansion doesn't require new brands.** "MIR Europe" as a separate brand creates confusion. MIR serves a global community; geographic offices or programs don't need separate identities.

**Research initiatives don't require new brands.** "MIR Center for AI Incident Research" sounds impressive but fragments the brand. Just call it MIR Research.

**A new brand is justified when:**
- A product serves a distinctly different audience that would be confused by the parent brand (e.g., a consumer-facing product vs. the technical registry)
- A program must be legally separated from MIR for compliance reasons
- A major funder or partnership requires a distinct branded entity

Even then, the new brand should have a clear relationship to MIR and use shared visual elements.

---

## 8. What Not to Brand Separately

These things might seem like candidates for their own brands but shouldn't get one:

**The validation pipeline:** This is an internal process. Not a product. Not something to brand.

**The community forum:** It's "the MIR Community" on whatever platform it lives on. Don't create "MIRHub" or "MIRCommunity.io."

**Individual scorecard series:** The annual scorecard series isn't "MIR Intelligence" or "MIR Insights." It's "MIR Scorecards." Keep it simple.

**Enterprise tier features:** "MIR Enterprise" is a tier of the API, not a separate brand. Same data, same system, different access level.

**A "threat intelligence" product:** If MIR ever packages incident data as security intelligence, resist the temptation to call it "MIR Threat Intel" or similar. It's still MIR data. The product is "MIR API Enterprise" with specific use case documentation for security teams.

The principle: brand simplicity compounds. Every brand element that gets added divides attention and slows recognition. Resist additions unless they're structurally necessary.

---

*Related: 01_Brand_Strategy_Document.md | 02_Brand_Positioning_Statement.md | 10_Brand_Guidelines_Document.md*
