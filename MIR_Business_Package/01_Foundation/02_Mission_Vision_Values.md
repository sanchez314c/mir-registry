# MIR — Model Incident Registry
## Mission, Vision, and Values

**Document:** 02_Mission_Vision_Values.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Mission Statement](#1-mission-statement)
2. [Vision Statement](#2-vision-statement)
3. [Core Values](#3-core-values)
4. [Strategic Principles](#4-strategic-principles)
5. [What We Will Never Do](#5-what-we-will-never-do)
6. [Theory of Change](#6-theory-of-change)
7. [Organizational Culture](#7-organizational-culture)

---

## 1. Mission Statement

**MIR's mission is to make AI model failures visible, structured, and actionable — so developers, enterprises, and regulators can make decisions about AI systems based on evidence, not marketing.**

We build the infrastructure for AI accountability: a free, open-source reporting tool and an independent registry where anyone can report, query, and analyze real-world AI model incidents. We don't score models to shame providers. We score them so the people building on top of them can make informed choices.

### Why this wording matters

"Visible" — right now, AI failures are invisible. They're whispered in Slack channels, buried in support tickets, absorbed as individual developer frustration. We surface them.

"Structured" — anecdotes aren't data. We turn individual incidents into structured, queryable, comparable records with consistent taxonomy.

"Actionable" — data without utility is just overhead. MIR produces scorecards, trend reports, and API feeds that let people act on the information.

---

## 2. Vision Statement

**A world where AI model quality is as transparent and independently verified as drug efficacy, financial disclosures, or vehicle safety ratings — where no organization can deploy or scale an AI system without a clear, independent record of how it performs and fails.**

We are building toward a future where:

- Developers pick AI models the same way they pick open-source libraries — by looking at real-world reliability data, not just vendor benchmarks
- Enterprise teams have independent quality scores before they sign seven-figure LLM contracts
- Regulatory bodies have the data infrastructure to enforce the accountability requirements they're already writing into law
- AI providers compete on actual reliability, because the data to compare them exists and is public
- "My AI did something unexpected" has a place to go, a record number, and a path to resolution

This is a 10-year vision. MIR is the foundation layer.

---

## 3. Core Values

### 3.1 Independence Before Everything

MIR's entire value rests on not being owned, influenced, or financially dependent on the organizations it monitors. We accept no equity investment from AI providers. We accept no advertising. We do not take money that comes with strings about which incidents to publish.

This doesn't mean we're adversarial to providers. It means our relationship with them is clear: they can license their data back, participate in working groups, and contribute to taxonomy development. But they don't get a seat at the governance table just because they write a check.

### 3.2 Data Quality Over Volume

A registry with 100,000 garbage incidents is worse than useless — it's actively misleading. MIR maintains strict validation pipelines. We de-duplicate. We verify. We discard low-quality reports. We prioritize accuracy over growth metrics.

This will sometimes mean slower growth. We accept that.

### 3.3 Openness as Infrastructure

The CLI tool is open source, always. The public registry data is free and downloadable. The taxonomy is public and open for community input. We are not building a data moat — we're building a public good.

Paid tiers fund the work. They don't gate the core mission.

### 3.4 Developer Respect

Every interaction with MIR — submitting a report, querying the registry, reading a scorecard — should feel like it was built by developers who understand that other developers' time is valuable. No friction, no dark patterns, no "sign up to see the data." The CLI takes 30 seconds to submit a report. The registry loads fast. The data is in formats developers actually use.

### 3.5 Epistemic Honesty

We do not overstate our conclusions. When we publish a model scorecard, we are clear about what the data shows, what the sample size is, what the limitations are, and what we can't determine from the available evidence. We don't do hot takes. We don't publish "the worst AI models" lists based on thin data.

We'd rather say "insufficient data to score" than publish a number we can't defend.

### 3.6 Community Governance

The taxonomy, the validation standards, the registry rules — these evolve with input from the community. We run open working groups. We publish RFCs for major changes. We have a technical advisory board with seats for independent researchers who aren't paid by us.

No single organization — including MIR itself — should have unilateral authority over standards that the whole field relies on.

---

## 4. Strategic Principles

These are the operational commitments that translate our values into decisions:

**Principle 1: Free beats paid for adoption.** Every feature that drives registry growth (report submission, public queries, scorecard access) stays free. Revenue comes from the value layered on top of scale, not from gating access.

**Principle 2: Taxonomy stability matters more than completeness.** It's better to have a well-defined taxonomy with 7 incident types than a sprawling one with 70 inconsistently applied categories. We extend the taxonomy slowly, with community review, not in response to every edge case.

**Principle 3: Privacy is non-negotiable.** Reporters can submit anonymously or pseudonymously. We never expose individual reporter identity. We strip identifying information from incident records before publication. We store the minimum data needed to do the job.

**Principle 4: Partner with providers, compete with none.** We are not building a competing LLM product. We don't have a horse in the race. This makes genuine partnership with providers possible — they can use MIR data to improve their models without fear that MIR is building a competing product.

**Principle 5: Build for the long term.** Registry credibility compounds over years. We make decisions (governance, data quality, independence) that look conservative now but build the kind of trust that makes MIR the default reference for AI model quality in 10 years.

---

## 5. What We Will Never Do

These are explicit organizational commitments:

- **Never accept equity investment from AI providers** (Anthropic, OpenAI, Google, Meta, xAI, or any subsidiary or affiliate)
- **Never sell individual reporter data** to any third party
- **Never suppress, hide, or delay publication of valid incidents** at a provider's request
- **Never publish unvalidated incidents** as verified reports
- **Never accept advertising** that could create appearance of bias toward any model or provider
- **Never build a competing LLM product** — MIR is infrastructure, not a product company
- **Never allow a single funder to represent more than 30% of annual revenue** without board disclosure and community notification

These commitments will be codified in the 501(c)(3) bylaws and publicly published.

---

## 6. Theory of Change

```
More structured incident reports
        ↓
Better data on how AI models fail in the real world
        ↓
Developers make model selection decisions based on evidence
        ↓
AI providers face market pressure to improve reliability
        ↓
Regulators have data infrastructure to enforce accountability requirements
        ↓
AI systems become more reliable and trustworthy over time
```

The key insight is that **transparency creates incentive alignment**. Right now, there's no cost to an AI provider shipping a model that's worse than the last one in ways that aren't captured by benchmarks. If MIR publishes a scorecard showing 40% more directive-violation incidents in the new version, that's a cost. The market mechanism that drives improvement requires the information to exist and be trusted.

MIR creates the information. Community governance creates the trust.

---

## 7. Organizational Culture

MIR will operate as a lean, technical organization. The founding team is builders — people who have shipped production AI systems, hit the failures we're documenting, and know what developers actually need.

The culture will be:

**Direct over diplomatic.** We say what the data shows. We don't soften findings because a provider might be unhappy.

**Builders over bureaucrats.** Governance structures exist to maintain trust, not to slow down the work. We keep process minimal and useful.

**Skeptical of our own conclusions.** Every scorecard goes through multiple review passes. Every taxonomy change goes through community review. We are the last people who should be overconfident about AI quality data.

**Small and sustainable over big and fragile.** A 5-person team with $500K/year is better than a 50-person team burning through a $5M seed round and pivoting when the money runs out. We grow revenue before we grow headcount.

---

*Related documents: 01_Business_Concept_Overview.md | 03_Founder_Story_and_Why.md | 04_Problem_Solution_Framework.md | 07_SWOT_Analysis.md*
