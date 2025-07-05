# MIR — Model Incident Registry
## Brand Positioning Statement

**Document:** 02_Brand_Positioning_Statement.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [The Positioning Statement](#1-the-positioning-statement)
2. [Breaking Down the Statement](#2-breaking-down-the-statement)
3. [Supporting Proof Points](#3-supporting-proof-points)
4. [Positioning in Practice](#4-positioning-in-practice)
5. [What Positioning Excludes](#5-what-positioning-excludes)
6. [Competitive Differentiation](#6-competitive-differentiation)

---

## 1. The Positioning Statement

**For AI developers, researchers, and organizations deploying language models, MIR is the independent public registry of real-world AI model behavior failures. Unlike provider benchmarks or closed research, MIR's data comes from production environments, follows a public taxonomy, and is governed by the developer community — giving anyone who works with AI systems a reliable, independent source of truth.**

---

## 2. Breaking Down the Statement

### "For AI developers, researchers, and organizations deploying language models"

This defines who the positioning is for. Not the general public. Not AI companies (though they benefit). The people who make daily decisions about which AI systems to trust and use in production.

### "The independent public registry"

Three words that do most of the work:

**Independent:** No ownership by AI providers. No financial conflicts with the organizations being measured. This is the thing that makes everything else possible.

**Public:** Free access to the registry data. No paywall for basic incident lookup. The public is the point. Enterprise and research products sit on top of a public foundation.

**Registry:** This is a specific, technical word with a defined meaning. It's not a "database" or a "platform" or a "tool." A registry is an official, authoritative record. The word carries institutional weight intentionally.

### "Real-world AI model behavior failures"

Not benchmark results. Not hypothetical scenarios. Real failures, in production, reported by developers who experienced them. This is the differentiated data source that no benchmarking organization can replicate.

### "Unlike provider benchmarks or closed research"

Direct competitive differentiation without naming specific competitors. Provider benchmarks are self-serving. Closed research is inaccessible. MIR is neither.

### "Follows a public taxonomy"

The methodology is transparent. Anyone can read how incidents get classified. This is what makes MIR scientifically credible rather than just a complaint aggregator.

### "Governed by the developer community"

The people who use MIR also shape it. Taxonomy changes go through public comment. This is the community trust signal that distinguishes MIR from a top-down institution.

### "A reliable, independent source of truth"

The destination. When someone needs to know how a model actually performs, MIR is where they go. Not provider documentation, not anecdotes, not Twitter threads. The registry.

---

## 3. Supporting Proof Points

Every element of the positioning statement needs evidence behind it. Here's what supports each claim:

**"Independent"**
- 501(c)(3) non-profit structure
- No equity investment from any AI provider
- Board bylaws prohibiting provider employees from board service
- Published conflict of interest policy
- No provider employees on the advisory council

**"Public"**
- Registry accessible at mirregistry.org with no login required
- Full incident lookup free to all
- Public API with free tier
- MIT-licensed CLI

**"Real-world production data"**
- CLI integrates with actual developer workflows (Claude Code, Cursor, Aider)
- Reports require description of production context
- Validation process filters out theoretical or benchmark scenarios
- Founding incidents sourced from public GitHub issues and developer reports

**"Public taxonomy"**
- Taxonomy v1.0 published as a specification on GitHub and the website
- Version history and changelog publicly maintained
- Major changes require 30-day public comment period

**"Community governed"**
- Taxonomy Working Group selected by public application
- Public comment periods documented and published
- All taxonomy decisions published with rationale

---

## 4. Positioning in Practice

The positioning statement is not marketing copy. It's a strategic framework. In practice, it gets expressed differently for different audiences and contexts.

### For a developer landing on the website

"The public registry for AI model failures. Built by the community. Not owned by anyone trying to sell you a model."

### For a grant application

"MIR is an independent 501(c)(3) non-profit that operates the first public registry for AI model behavior incidents in production environments. Our data is sourced from real developer experiences, classified against a community-governed taxonomy, and made freely available to researchers, regulators, and the public."

### For a press pitch

"Think CVE for AI model failures. MIR is the independent registry where developers report when language models break — ignore instructions, degrade between versions, hallucinate in production. Right now there's no place to put that information. We're building it."

### For a conference talk

"If a CVE database gave cybersecurity researchers 30 years of credibility to say 'this software is vulnerable,' what happens when we build the same thing for AI model behavior? That's what MIR is building."

---

## 5. What Positioning Excludes

Positioning is as much about what you're not as what you are. MIR's position explicitly excludes:

**Advocacy:** MIR doesn't have policy positions. We don't campaign for regulation. We don't say AI is good or bad. We measure what it does. Advocates should cite MIR data. MIR should not become an advocacy organization.

**Consulting or advisory services:** MIR doesn't tell you which model to use. We publish the data; you make the decision. Moving into consulting would create conflicts with the data-publishing independence.

**Benchmarking on curated tasks:** Standardized benchmarks (MMLU, HumanEval, etc.) are different from incident registry. We don't compete with that. Our data is messier and more real than curated benchmarks, which is a feature.

**User review aggregation (Yelp for AI):** MIR is not a ratings site. Incidents are structured, classified, validated data. Not stars, not prose reviews, not sentiment analysis.

---

## 6. Competitive Differentiation

The key differentiation from each major adjacent space:

**vs. AI Safety Research Labs**
They study AI risk in controlled environments. MIR documents AI failures in production. Complementary, not competing. MIR data is their empirical grounding.

**vs. Provider Benchmarks**
Benchmarks are what providers want to measure, in scenarios they designed. MIR is what developers actually experienced. The populations are different, the incentives are different, the data is different.

**vs. Consumer Review Sites**
Reviews are subjective. MIR uses structured classification. A P2 incident with failure type "directive violation" in domain "code generation" is a specific, reproducible definition. Not a "3/5 stars, wish it was better."

**vs. Academic Research Papers**
Academic papers report on specific studies. MIR is the ongoing, continuous, public record. Papers cite MIR data as a reference. MIR doesn't replace papers; it provides the dataset papers need.

**vs. Government AI Safety Programs**
Government programs (NIST, AISI) focus on policy and controlled testing. MIR is civil society infrastructure, community-governed, and independent of government. We're complementary — regulatory bodies reference MIR data.

---

*Related: 01_Brand_Strategy_Document.md | 07_Brand_Messaging_Framework.md | 08_Tagline_and_Slogans.md*
