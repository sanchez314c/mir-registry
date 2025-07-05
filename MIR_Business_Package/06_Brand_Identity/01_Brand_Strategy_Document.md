# MIR — Model Incident Registry
## Brand Strategy Document

**Document:** 01_Brand_Strategy_Document.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Brand Purpose](#1-brand-purpose)
2. [Strategic Context](#2-strategic-context)
3. [Brand Positioning](#3-brand-positioning)
4. [Target Audiences and What They Need from MIR](#4-target-audiences-and-what-they-need-from-mir)
5. [Competitive Positioning](#5-competitive-positioning)
6. [Brand Architecture Overview](#6-brand-architecture-overview)
7. [Brand Success Metrics](#7-brand-success-metrics)
8. [Strategic Priorities Year 1](#8-strategic-priorities-year-1)

---

## 1. Brand Purpose

MIR exists to make AI systems accountable through independent measurement.

That's the purpose. Not to stop AI. Not to help AI companies. Not to advocate for regulation. To measure what's actually happening and put that data where anyone can use it.

The brand should feel like the purpose: independent, precise, credible, and useful. Not warm and fuzzy. Not threatening. Technical authority in service of a public good.

---

## 2. Strategic Context

### The Moment MIR Enters

AI systems are failing in production every day. Developers have no standard way to report or track those failures. Regulators are writing accountability requirements for infrastructure that doesn't exist. Providers publish their own benchmarks. The information available to people who need to make decisions about AI systems is incomplete, biased, or nonexistent.

This is the moment a credible, independent measurement organization can establish itself as the reference standard. The window is roughly 12-24 months before either a well-funded alternative appears or the regulatory landscape calcifies around a different approach.

### What the Brand Has to Accomplish in Year 1

The brand has one job in Year 1: establish credibility with developers and researchers. Grants, press coverage, provider relationships, and regulatory recognition all flow from being trusted by the technical community. If developers don't trust MIR's process and data, nothing else works.

Everything in the brand strategy in Year 1 is in service of that goal.

### What "Credibility" Means Here

Not charismatic. Not exciting. Not persuasive. Credible in the way a scientific institution is credible: rigorous methodology, transparent process, consistent output, no obvious conflicts of interest.

The brand should feel like something a skeptical engineer would trust. That means:
- No marketing language
- No enthusiasm about AI that looks like promotion
- No adversarial framing that looks like activism
- Clear, documented methodology
- Published data with uncertainty ranges where appropriate

---

## 3. Brand Positioning

**MIR is the independent public record of how AI models actually perform.**

Not how providers claim they perform. Not how they perform on curated benchmarks. How they perform in the real world, as documented by the developers and engineers who work with them every day.

### The Positioning Triangle

Three axes define where MIR sits in the information space:

**Independent:** No ownership by any AI provider. No commercial interest in any model's performance. Funded by grants and earned revenue from data access, not by the providers being measured.

**Measurement-based:** MIR collects and publishes structured data. Not opinions. Not rankings based on unspecified criteria. Structured incident reports, classified against a public taxonomy, with methodology published and open to critique.

**Community-governed:** The taxonomy that classifies incidents is governed by a public process. Anyone can comment on changes. The community of AI developers is both the source of the data and a check on its methodology.

This triangle is what distinguishes MIR from: provider self-reporting (not independent), opinion sites (not measurement-based), and closed research labs (not community-governed).

---

## 4. Target Audiences and What They Need from MIR

### Primary: AI Developers and Engineers

**Size:** 3 million+ globally, 500,000 in the US, growing fast
**What they need from MIR:** A way to report failures that actually gets recorded, and a way to see if the failure they're experiencing is isolated or systemic. They need to trust that the data is real, the process is fair, and their time reporting is worth it.
**What makes them trust MIR:** Open-source CLI, public methodology, no obvious conflicts, actual incident data they recognize as real.
**Brand implication:** MIR should look and feel like a serious developer tool, not a consumer product. Clean, technical, no fluff.

### Secondary: Enterprise AI Governance Teams

**Size:** Tens of thousands of teams globally building with production LLMs
**What they need from MIR:** Reliable quality intelligence to inform model selection and monitor what they've deployed. They need to trust the data enough to put it in front of their leadership and compliance teams.
**What makes them trust MIR:** Non-profit independence, published methodology, track record of accurate data, recognizable citations in press and research.
**Brand implication:** MIR should look professional enough for enterprise environments. Not slick — professional. Think Bloomberg or FactSet, not Airtable.

### Tertiary: AI Safety Researchers

**Size:** Thousands globally; concentrated at major research institutions and labs
**What they need from MIR:** A real-world dataset of AI failures to anchor research in empirical evidence. They need to trust MIR's taxonomy is technically sound and cite it without embarrassment.
**What makes them trust MIR:** Published taxonomy specification, open data, academic partnerships, methodology critiqued and refined through public process.
**Brand implication:** MIR should produce research output that looks like research: documented methodology, published schemas, reproducible analysis.

### Quaternary: Regulators and Policy Staff

**Size:** Hundreds of relevant staff at EU, US, UK, and international bodies
**What they need from MIR:** Structured incident data they can reference in policy and enforcement. They need to trust MIR's classification is consistent and reproducible.
**What makes them trust MIR:** Non-profit status, board governance, published methodology, citations in academic research.
**Brand implication:** Professional, institutional feel. Website and publications should look like something a policy analyst would cite without hesitation.

---

## 5. Competitive Positioning

MIR doesn't have direct competitors doing the same thing. It has adjacent players that define the space:

| Organization | What They Do | How MIR Differs |
|---|---|---|
| AI Safety Institute (AISI, UK/US) | Government AI safety testing | AISI is government; MIR is independent civil society. AISI tests in controlled environments; MIR tracks real-world production data |
| AI Now Institute | AI policy research and advocacy | AI Now is advocacy-focused; MIR is measurement-focused. Different data, different mission |
| Hugging Face / LMSYS Chatbot Arena | Model benchmarking | Benchmarks test curated scenarios; MIR tracks real failures in production. Different data entirely |
| Provider self-reporting | Model cards, system cards | These are provider-authored; MIR is independent third-party measurement |
| Security vulnerability databases (CVE, NVD) | Vulnerability registration | MIR is modeled on this approach applied to AI behavior, not security vulnerabilities |

MIR's differentiated position: **independent, production-data, real-world AI incident registry**. No one else occupies this space today.

---

## 6. Brand Architecture Overview

MIR operates as a single-brand organization with a small number of named products:

**MIR** — the organization and the registry
**MIR CLI** — the open-source command-line tool
**MIR API** — the data access product
**MIR Scorecards** — the quarterly research publications

All products live under the MIR umbrella. No separate brands for sub-products. This keeps the brand concentrated and the credibility concentrated.

See 12_Brand_Architecture.md for full detail.

---

## 7. Brand Success Metrics

By end of Year 1:
- 500+ developers can accurately describe what MIR does when asked (validated via community surveys)
- MIR is mentioned by name in 5+ significant tech publications
- CLI GitHub repo has 1,000+ stars
- "MIR Registry" returns MIR's website as the first result for relevant search queries
- At least 3 funders describe MIR as "credible" and "independent" in their grant documentation

By end of Year 2:
- MIR is cited in at least 5 peer-reviewed research papers
- MIR data is referenced in at least 1 regulatory document or government report
- "AI incident registry" as a search term returns MIR as the clear reference
- Brand recognition among AI engineers in the US and Europe: 20%+ aware of MIR

---

## 8. Strategic Priorities Year 1

**Priority 1: Technical community credibility**
Every brand decision in Year 1 should ask: does this build trust with skeptical engineers? That means open-source CLI on GitHub, public methodology documentation, no marketing language, published data.

**Priority 2: Visual and verbal clarity**
The brand should communicate what MIR is instantly. Not "an AI accountability platform." "The public registry for AI model failures." Direct language, specific claims.

**Priority 3: Institutional positioning**
MIR should look and feel more like MITRE or NIST than like a startup. That means: professional design, consistent documentation, formal governance materials published publicly. This signals permanence and stability.

**Priority 4: Research output**
Publishing the first MIR Model Scorecard is a major brand moment. It should look like research that researchers want to cite. Rigorous methodology, clear data visualization, honest uncertainty ranges.

**Priority 5: Press relationships**
Getting 3-5 substantive articles in credible tech publications (Ars Technica, The Verge, Wired, IEEE Spectrum) in Year 1 builds awareness among all target audiences simultaneously. Press coverage is the most efficient brand-building for an organization with a minimal marketing budget.

---

*Related: 02_Brand_Positioning_Statement.md | 03_Brand_Personality_and_Voice.md | 07_Brand_Messaging_Framework.md*
