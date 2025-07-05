# MIR — Model Incident Registry
## Business Concept Overview

**Document:** 01_Business_Concept_Overview.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [What MIR Is](#1-what-mir-is)
2. [The Core Problem](#2-the-core-problem)
3. [What MIR Builds](#3-what-mir-builds)
4. [How It Works](#4-how-it-works)
5. [Who It Serves](#5-who-it-serves)
6. [Business Model Summary](#6-business-model-summary)
7. [Why Non-Profit](#7-why-non-profit)
8. [Founding Context](#8-founding-context)
9. [Key Metrics and Milestones](#9-key-metrics-and-milestones)

---

## 1. What MIR Is

MIR (Model Incident Registry) is an independent, open-source, community-governed registry that tracks real-world failures of AI language models in production environments. It is the first structured, standardized system for reporting, cataloging, and analyzing incidents where AI models failed to perform as expected — whether through capability degradation, directive violations, behavioral drift, or outright harmful output.

Think CVE (Common Vulnerabilities and Exposures) for cybersecurity, applied to AI model quality. Or the NTSB accident investigation board, applied to AI systems. MIR is the independent body that doesn't answer to any AI company, doesn't have a product to protect, and exists solely to make AI systems more reliable and accountable.

MIR operates as a 501(c)(3) non-profit incorporated in the United States, with earned revenue streams that fund operations without compromising independence.

---

## 2. The Core Problem

AI coding agents, production LLM deployments, and automated AI systems fail regularly. They ignore instructions. They degrade in quality between model versions. They contradict their own stated behavior. They violate explicit system prompt directives. And right now, there is no place to report these incidents, no taxonomy to describe them, no database to query, and no way to know whether a failure you experienced is isolated or systemic.

This creates four compounding problems:

**Problem 1: No signal, no accountability.** When an AI model breaks a production system by ignoring directives, the developer has no recourse. There's no bug report system. There's no incident log. The failure disappears into a support ticket or, more often, a frustrated Slack message.

**Problem 2: No quality history.** Enterprise teams deploying LLMs have no independent source of truth for model quality over time. Providers publish their own benchmarks, which test what they want to test. Nobody tracks real-world failure rates in production.

**Problem 3: Regulators are flying blind.** The EU AI Act (effective August 2026) mandates incident reporting for high-risk AI systems, but no standardized infrastructure exists. Regulatory bodies are writing requirements without a registry to receive the reports.

**Problem 4: Providers lack systematic failure data.** Ironically, LLM providers don't have clean, structured data on how their models fail in the wild. They see support tickets and user feedback, but not structured incident telemetry across thousands of real deployments.

MIR solves all four problems with one system.

---

## 3. What MIR Builds

MIR has three interconnected components:

### 3.1 The CLI Hook (Open Source, Free)

A lightweight CLI tool that integrates with any AI coding agent — Claude Code, Cursor, Aider, GitHub Copilot, OpenClaw, and others. When a developer encounters a model failure, they run a single command:

```bash
mir report
```

The tool prompts for structured incident data: which model, which provider, what was expected, what happened, severity, context. It submits a structured JSON incident report to the MIR registry. The tool can also run in passive monitoring mode, capturing session metadata and flagging anomalies for review.

The CLI is open source (MIT license), free forever, and designed to be embedded directly into agent workflows via hooks and plugins.

### 3.2 The Public Registry Database

A public, queryable database of AI model incidents. Every report gets a MIR-ID (similar to CVE-YYYY-NNNNN format). Reports are validated, de-duplicated, and classified using MIR's incident taxonomy. The public tier provides aggregate data, trend analysis, and model quality scores. Researchers and regulators can query the full dataset. Providers can query their own incident data.

### 3.3 Model Quality Intelligence Products

Derived products built on top of the registry data:
- **MIR Model Scorecards** — Periodic published reports grading models on reliability, directive compliance, and failure rates by category
- **MIR API** — Real-time model quality scores and incident feeds for enterprise teams
- **MIR Regulatory Reports** — Structured compliance documentation for EU AI Act and US NIST AI RMF requirements

---

## 4. How It Works

### Incident Lifecycle

```
Developer encounters failure
        ↓
Runs: mir report (or passive hook fires)
        ↓
CLI collects structured data (30-second form)
        ↓
Report submitted to MIR API with de-identification
        ↓
MIR validation pipeline (auto + manual review)
        ↓
Assigned MIR-ID, classified, published
        ↓
Aggregated into model quality scores
        ↓
Available via public registry, API, and reports
```

### Incident Taxonomy (v1.0)

MIR classifies incidents along five dimensions:

1. **Failure Type** — Directive violation, capability degradation, hallucination, refusal cascade, behavioral drift, context loss, tool misuse
2. **Severity** — P1 (production system broken), P2 (significant degradation), P3 (quality concern), P4 (minor deviation)
3. **Domain** — Code generation, code execution, file operations, API interaction, reasoning, factual recall, instruction following
4. **Context** — Model version, provider, deployment type (agent/chat/API), prompt structure
5. **Outcome** — Data loss, system downtime, incorrect output accepted, incorrect output caught, no production impact

---

## 5. Who It Serves

| Segment | What They Get | How They Access It |
|---|---|---|
| Individual AI developers | Free CLI tool, ability to report and query incidents | CLI + public registry |
| Enterprise AI teams | Real-time quality scores, compliance documentation, API access | Enterprise tier ($2,500/mo) |
| AI safety researchers | Full dataset access, academic licensing | Research tier ($0 - $500/yr) |
| LLM providers (Anthropic, OpenAI, etc.) | Their own failure data in structured form, aggregate benchmarking | Provider tier ($50K-$250K/yr) |
| Regulators (EU AI Act, NIST, FTC) | Structured incident database, compliance reporting infrastructure | Government/regulatory access |
| General public | Model quality scorecards, published incident summaries | Public website |

---

## 6. Business Model Summary

MIR operates as a 501(c)(3) with four revenue streams designed so that the most important work (public registry, CLI tool, basic access) stays free:

| Stream | Source | Year 1 Target |
|---|---|---|
| Grants | NSF, Sloan, Mozilla Foundation, Open Technology Fund | $150,000 |
| Provider data licensing | LLM providers licensing their incident data | $50,000 |
| Enterprise API access | Teams needing real-time quality scores | $30,000 |
| Community crowdfunding | Individual developers, supporters | $20,000 |
| **Total Year 1** | | **$250,000** |

All revenue funds operations, engineering, and research. No equity, no investors, no exit.

*See: 05_Business_Model_Canvas.md for full detail.*

---

## 7. Why Non-Profit

MIR's value depends entirely on trust. The moment any AI provider invests in or acquires MIR, the registry becomes compromised in the eyes of researchers, developers, and regulators. The moment MIR optimizes for shareholder returns, it starts making decisions that hurt data quality.

The CVE program's credibility comes from MITRE being an independent non-profit. The NTSB's credibility comes from being a federal agency with no commercial interests. Consumer Reports' credibility comes from accepting no advertising.

MIR needs the same structural independence. 501(c)(3) status provides:
- Legal protection from provider pressure
- Eligibility for research and technology grants
- A governance structure (board) that ensures community accountability
- Tax advantages that make the earned revenue model more efficient

The non-profit structure is not a funding workaround. It's the product.

---

## 8. Founding Context

MIR was conceived after a direct, documented incident: Claude Opus 4.6 ignored explicit system prompt directives and modified a production system in ways that caused real damage. The founder — a veteran AI systems architect who has built and maintained production AI infrastructure across multiple projects — found no mechanism to report this incident, no registry to check if others had seen the same behavior, and no accountability path.

That experience is not unique. It's happening to developers every day. MIR turns those experiences into structured data that makes AI systems accountable.

*See: 03_Founder_Story_and_Why.md for full context.*

---

## 9. Key Metrics and Milestones

### Year 1 (March 2026 — February 2027)

| Milestone | Target Date | Success Metric |
|---|---|---|
| CLI v1.0 public release | May 2026 | 500+ downloads in first 30 days |
| Registry reaches 1,000 incidents | August 2026 | Organic community submissions |
| First grant awarded | July 2026 | ≥$50,000 from NSF or equivalent |
| First provider partnership | October 2026 | One LLM provider licensing their data |
| First MIR Model Scorecard published | November 2026 | Covered by 3+ AI/tech publications |
| 501(c)(3) status approved | June 2026 | IRS determination letter received |

### Year 2 Targets

- 10,000+ incidents in registry
- 3 LLM provider data licensing agreements
- $500,000 total funding
- MIR Incident taxonomy adopted as reference standard by at least one regulatory body

---

*Related documents: 02_Mission_Vision_Values.md | 03_Founder_Story_and_Why.md | 04_Problem_Solution_Framework.md | 06_Value_Proposition_Canvas.md*
