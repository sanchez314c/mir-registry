# MIR — Model Incident Registry
## Conversion Funnel Design

**Document:** 14_Conversion_Funnel_Design.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Funnel Overview](#1-funnel-overview)
2. [Developer Funnel](#2-developer-funnel)
3. [Enterprise Funnel](#3-enterprise-funnel)
4. [Funder Funnel](#4-funder-funnel)
5. [Funnel Metrics and Targets](#5-funnel-metrics-and-targets)
6. [Funnel Optimization Principles](#6-funnel-optimization-principles)
7. [Friction Points and Mitigations](#7-friction-points-and-mitigations)

---

## 1. Funnel Overview

MIR has three distinct conversion funnels for its three primary audiences:

1. **Developer funnel:** Awareness → Install CLI → Report incident → Become active contributor → Community member
2. **Enterprise funnel:** Awareness → Explore registry → API trial → Paid subscription
3. **Funder funnel:** Awareness → Engagement → Relationship → Application/Ask → Funding

Each funnel has different stages, different friction points, and different conversion metrics. The developer funnel is the foundation — it generates the registry data that makes the enterprise and funder funnels work.

---

## 2. Developer Funnel

### Stage 1: Awareness

**Where they are:** GitHub, Hacker News, blog post, conference talk, colleague recommendation, social media, search engine

**What they know:** Probably nothing or very little about MIR

**Conversion goal:** Visit mirregistry.org or the GitHub repository

**Key content:** HN post, conference talk, blog posts, search result for "AI model failure reporting"

**Typical conversion rate to Stage 2:** 5-15% of unique visitors proceed to Stage 2

---

### Stage 2: Interest

**Where they are:** mirregistry.org homepage or CLI GitHub README

**What they know:** Basic understanding of what MIR is

**Conversion goal:** Read enough to understand the value proposition; explore the registry

**Key content:**
- Homepage hero: "The public registry for AI model failures." (clear, immediate)
- Featured incidents showing what the data looks like
- Taxonomy overview showing it's a real system, not a complaint box
- "Try querying the registry" CTA

**Conversion rate to Stage 3:** 20-40% of interest-stage visitors proceed to installation

**Friction point:** If the registry looks empty, conversion rate drops significantly. Must have 100+ incidents before public launch.

---

### Stage 3: Trial (CLI Installation)

**Where they are:** CLI installation page or GitHub release page

**What they know:** They want to try it; may have had a recent model failure in mind

**Conversion goal:** Successfully install the CLI and understand how to use it

**Key content:**
- Installation instructions that work first time (critical)
- Quickstart guide (less than 2 minutes to first `mir report`)
- Examples for their specific AI tool (Claude Code, Cursor, Aider)

**Conversion rate to Stage 4:** 40-60% of installs result in at least one incident report

**Friction point:** Installation complexity. Every additional step in the installation process loses ~10-15% of users. The install should be one command.

```
pip install mir-cli
# or
brew install mir
# or
npm install -g mir-cli
```

---

### Stage 4: First Conversion (First Incident Report)

**Where they are:** Their terminal, having just used the CLI for the first time

**What they know:** How to use `mir report`; what their report will look like in the registry

**Conversion goal:** Submit a complete, valid incident report

**Key content:**
- The `mir report` interactive prompt (must be clear and quick)
- Confirmation showing the MIR-ID of the submitted report
- Link to see their incident in the registry

**Conversion rate to Stage 5:** 30-50% of first-time reporters submit a second incident within 30 days

**Friction point:** If the report process feels burdensome (too many fields, unclear questions), first-time reporters don't return.

---

### Stage 5: Activation (Active Reporter)

**Where they are:** Regular CLI users; have submitted 3+ incidents

**What they know:** How MIR works, the taxonomy, their incidents are in the registry

**Conversion goal:** Become a regular contributor (5+ incidents over 90 days)

**Key content:**
- Account dashboard showing their submitted incidents
- Notification when their incidents are referenced in analysis or a Scorecard
- Contributor acknowledgment at milestones (10 incidents = Active Contributor tier)

**Conversion rate to Stage 6:** 20-30% of activated reporters (5+ incidents) become Core Contributors (50+) over their active lifetime

---

### Stage 6: Advocacy (Community Member)

**Where they are:** GitHub, Discord, developer community

**What they know:** MIR well enough to explain it to others; have stake in its success

**Conversion goal:** Refer at least 2 other developers to MIR; contribute to CLI or taxonomy governance

**This stage is not managed — it emerges.** Community advocacy is the result of providing enough genuine value that people want others to benefit from it. You can't force it. You can create conditions for it.

---

## 3. Enterprise Funnel

### Stage 1: Awareness

**How they find MIR:** Press coverage, conference talk, colleague recommendation, developer on their team who uses MIR, search for "AI model quality data" or "LLM reliability metrics"

**Conversion goal:** Visit mirregistry.org and explore the registry

---

### Stage 2: Exploration

**Where they are:** Registry interface, API documentation

**What they know:** MIR exists; it has incident data; it might be relevant to their work

**Conversion goal:** Understand how MIR's API could fit their use case

**Key content:**
- Registry with enough data that aggregate stats are meaningful
- API documentation showing what's queryable and how
- Use case descriptions: "How enterprise AI teams use MIR" section
- Clear pricing for Professional and Enterprise tiers

**Conversion rate:** 10-20% of enterprise visitors request API access or contact sales

---

### Stage 3: Qualification and Trial

**How:** API key request form; optional discovery call with Jason (or future enterprise contact)

**What they need:**
- Understanding of what data they can access (model coverage, incident types, query capabilities)
- Confidence that the data quality justifies the price
- A trial period (30 days free API access for qualified enterprise prospects)

**Conversion rate to paid:** 30-50% of qualified enterprise trials convert to paid

**Friction points:** Data coverage gaps (not enough incidents for their specific models) and trust in data quality (validation methodology documentation is essential here).

---

### Stage 4: Subscription

**Conversion goal:** Signed agreement, first payment

**Key content:**
- Clear, fair contract (no predatory terms)
- Easy payment (credit card for Professional tier; invoice for Enterprise tier)
- Onboarding email with API documentation and key use cases

**Retention rate:** Target 85%+ annual retention. Enterprise customers who cancel usually do so because their specific models aren't well-covered in the registry — a data coverage problem, not a product problem.

---

## 4. Funder Funnel

### Stage 1: Awareness

**How:** Press coverage, conference talks, academic citations, word of mouth from program officers at other foundations

**Conversion goal:** Foundation staff or individual donor becomes aware of MIR and forms a positive initial impression

---

### Stage 2: Research

**What they do:** Visit mirregistry.org, read the annual report, look at the board, check coverage in press, look at the GitHub repository

**Conversion goal:** Decide MIR is worth a more serious look

**Key content:**
- Professional, informative website
- Published governance documents (board bios, conflict of interest policy)
- Annual report with financials
- Press coverage (social proof)
- Published research output (Scorecards)

---

### Stage 3: Engagement

**How:** Program officer attends a conference where MIR is speaking, founder reaches out, or program officer initiates contact

**Conversion goal:** Direct conversation with MIR

**Key content:** In this stage it's personal. The conversation is the content. Jason needs to be able to have a substantive 30-minute conversation about MIR's theory of change, methodology, governance, and specific funding ask.

---

### Stage 4: Application

**How:** Formal grant application, LOI, or major donor package submitted

**Conversion goal:** Application enters formal review

**Success rate:** Varies widely by funder; 20-40% of completed applications receive some level of funding

---

### Stage 5: Funding

**How:** Grant award or major donor gift

**Retention:** Grant and donor relationships need ongoing stewardship (impact reports, personal updates, relationship maintenance). See email marketing and donor stewardship sections.

---

## 5. Funnel Metrics and Targets

### Developer Funnel

| Stage | Year 1 Target | Conversion Rate |
|---|---|---|
| Awareness (website visitors) | 20,000 unique | — |
| Interest (registry exploration) | 6,000 (30%) | 30% |
| Trial (CLI installation) | 3,000 (50%) | 50% |
| First conversion (first report) | 1,500 (50%) | 50% |
| Activation (5+ reports) | 500 (33%) | 33% |
| Advocacy (refers 2+ developers) | 100 (20%) | 20% |

### Enterprise Funnel

| Stage | Year 1 Target | Conversion Rate |
|---|---|---|
| Awareness (enterprise visitors) | 500 | — |
| Exploration (API docs) | 75 (15%) | 15% |
| Trial | 10 (13%) | 13% |
| Paid subscription | 3-5 (40%) | 40% |

### Funder Funnel

| Stage | Year 1 Target | Conversion Rate |
|---|---|---|
| Awareness (program officers) | 20 | — |
| Research (reviewed MIR materials) | 10 (50%) | 50% |
| Engagement (direct conversation) | 6 (60%) | 60% |
| Application submitted | 4 (67%) | 67% |
| Funded | 2-3 (50-75%) | 50-75% |

---

## 6. Funnel Optimization Principles

**Remove friction at every stage.** Every extra step loses users. The install process should be one command. The report form should be under 10 questions. The API trial should be instant.

**Match content to stage.** A developer at the awareness stage doesn't need to see the API pricing. An enterprise buyer at the trial stage doesn't need the founding story. Segment content by funnel stage.

**Prove value before asking for anything.** The developer must see real, useful incident data before installing the CLI. The enterprise buyer must see the API returning meaningful data before signing a contract. The funder must see evidence of impact before the formal ask.

**Reduce time to first value.** The faster someone experiences the core value of MIR, the higher the conversion rate. Target: a developer can submit their first incident within 3 minutes of installing the CLI.

**Track drop-off points.** Where do people leave the website without installing? Where does the install fail? Where does the report form get abandoned? These are the priorities for optimization.

---

## 7. Friction Points and Mitigations

| Stage | Friction | Mitigation |
|---|---|---|
| Awareness → Interest | Empty registry at launch | Seed 100+ incidents before public launch |
| Awareness → Interest | Complex explanation of what MIR is | Homepage: one clear tagline + 3 bullets, not 5 paragraphs |
| Interest → Trial | Complicated installation | Single-command install across package managers |
| Interest → Trial | Unclear how to integrate with their specific tool | Dedicated integration guides for each major AI coding agent |
| Trial → First report | Too many fields in the report form | Minimum viable form: model, failure type, severity, description. Rest optional. |
| Trial → First report | Unclear what counts as a reportable incident | Examples and decision tree on the report page |
| First report → Activation | No visible confirmation that report was recorded | Immediate display of MIR-ID after submission; link to see it in registry |
| Activation → Advocacy | No community to connect to | Discord/forum as a genuine community, not a promotional channel |
| Enterprise: Exploration → Trial | No API key without sales process | Self-serve API key for free tier; immediate access |
| Enterprise: Trial → Paid | Data coverage gaps | Focus seeding effort on models that enterprise teams use most |
| Funder: Engagement → Application | Governance not documented | All governance docs publicly accessible before first funder conversation |

---

*Related: 02_Go_To_Market_GTM_Plan.md | 13_Customer_Acquisition_Cost_Model.md | 15_Launch_Campaign_Plan.md*
