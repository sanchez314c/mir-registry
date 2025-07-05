# MIR Key Accounts Strategy

**Organization:** Model Incident Registry (MIR)
**Document:** 08-10 Key Accounts Strategy
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [Overview](#1-overview)
2. [Account 1: Anthropic](#2-account-1-anthropic)
3. [Account 2: OpenAI](#3-account-2-openai)
4. [Account 3: Google DeepMind](#4-account-3-google-deepmind)
5. [Account 4: Meta AI](#5-account-4-meta-ai)
6. [Account 5: NSF (National Science Foundation)](#6-account-5-nsf)
7. [Account 6: Alfred P. Sloan Foundation](#7-account-6-sloan-foundation)
8. [Account 7: Microsoft / GitHub (Enterprise Anchor)](#8-account-7-microsoft-github)
9. [Account 8: Palantir, Scale AI, or Primer (Enterprise AI Anchor)](#9-account-8-enterprise-ai-anchor)
10. [Account Review Cadence](#10-account-review-cadence)
11. [Cross-References](#11-cross-references)

---

## 1. Overview

These eight accounts represent MIR's highest-priority relationships. Each gets a detailed engagement plan, relationship map, and 12-month milestone timeline. Progress on these accounts is reviewed monthly by the BD Director and quarterly by the ED.

A note on the account selection: the first four are the LLM providers most likely to participate in MIR. The next two are grant funders that represent MIR's most realistic large funding opportunities. The last two are enterprise anchor clients who would significantly validate the enterprise API product.

One important rule: **the BD Director should not be the only person who knows these relationships.** Every key account should have at least two MIR contacts who know the relationship. If the BD Director leaves, MIR should not lose the account.

---

## 2. Account 1: Anthropic

### Current State

Anthropic is MIR's most natural early partner. They were founded explicitly around AI safety. Their leadership (Dario Amodei, Daniela Amodei, Chris Olah) has been vocal about the need for external accountability mechanisms in AI development. Their public Constitutional AI approach and model cards are evidence they're willing to be transparent about model behavior in ways other providers aren't.

No active relationship as of registry launch. Target state: first meeting within Month 1-2.

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Revenue potential | $150K-300K/year (Standard or Enterprise tier) |
| Mission alignment | Very high — natural champion |
| Credibility multiplier | Extremely high — "Anthropic uses MIR" changes every other provider conversation |
| Reference-ability | High — Anthropic is generally willing to participate in AI safety ecosystem initiatives |

### Relationship Map

**Targets:**
- **Chris Olah** (Research Director) — Interpretability researcher, cares deeply about understanding model behavior. Not a purchasing decision maker, but a strong internal champion.
- **Head of Deployment / AI Safety** — Whoever owns Claude's production reliability and safety monitoring. This is the budget owner for a MIR license.
- **Legal / Policy team** — Will need to review any data sharing agreement. Better to involve early than late.

**MIR connections to activate:**
- Any AI safety researchers MIR has relationships with who know Anthropic staff
- Conference contacts from NeurIPS, ICLR where Anthropic researchers present

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1 | Identify warmest intro path (mutual contact, conference, cold outreach) | BD Director |
| 1-2 | First meeting (mission alignment conversation, not licensing pitch) | BD Director + ED |
| 2-3 | Technical demo: show Claude incident data in MIR | BD Director + Tech Lead |
| 3-4 | Data review: 30-day read-only API access for their team | BD Director |
| 4-6 | Legal review of data sharing agreement | Legal + BD Director |
| 6-8 | Pilot agreement signed (likely free or heavily discounted for Year 1) | ED |
| 8-12 | Pilot operating, quarterly check-ins | BD Director |
| 12 | Begin paid license conversation | BD Director + ED |

### Success Metrics

- Meeting confirmed by Month 2
- Pilot signed by Month 8
- Paid license in negotiation by Month 12

### Risk Factors

- **Internal politics:** Anthropic may have internal tension about external data sharing, even for a safety-aligned registry
- **Legal caution:** They're funded by big investors and operate cautiously on anything that creates liability
- **Scope creep risk:** They may want to negotiate the incident taxonomy before participating — this could delay but is actually a good sign of engagement

**Mitigation:** Don't let perfect be the enemy of good. A free pilot with Anthropic that produces 6 months of operational data is worth far more than a perfect contract that takes 18 months to sign.

---

## 3. Account 2: OpenAI

### Current State

OpenAI is the highest-revenue potential account and the most politically complicated. They've had the most high-profile model failures (ChatGPT content issues, GPT-4 safety incidents, Sora limitations) and face the most regulatory scrutiny. They also have the most to lose from a poorly characterized incident in the public record — and the most to gain from vendor response capability.

No active relationship. Target state: first meeting within Month 3-6 (after establishing Anthropic relationship as credibility foundation).

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Revenue potential | $200K-500K/year |
| Mission alignment | Medium — they care about safety but are more commercially oriented |
| Credibility multiplier | Extremely high — if OpenAI is in, this becomes the industry standard |
| Relationship difficulty | High — they're large, bureaucratic, and protective |

### Relationship Map

**Targets:**
- **VP of Safety** or equivalent — Whoever leads safety operations and deployment monitoring
- **Head of Enterprise** or enterprise reliability team — They're fielding enterprise customer complaints about model failures constantly
- **Government and regulatory affairs** — EU AI Act compliance pressure is a real opening
- **Research scientists on safety team** — Conference contacts, academic credibility

**Do not start with:**
- Sam Altman (too high, too soon)
- Communications / PR team (wrong angle)
- Sales team (they'll route it incorrectly)

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1-3 | Use Anthropic relationship to find warm intro to OpenAI | BD Director |
| 3-4 | Initial outreach, goal is a research-level conversation | BD Director |
| 4-6 | Technical demo using GPT-4 / o1 incident data | BD Director + Tech Lead |
| 6-9 | Navigate internal stakeholders, get to decision maker | BD Director + ED |
| 9-12 | Legal / procurement review | Legal + BD Director |
| 12-18 | First pilot or license | ED |

### Success Metrics

- Intro meeting by Month 5
- Internal champion identified by Month 8
- Legal review started by Month 12

### Risk Factors

- **Size and bureaucracy:** OpenAI procurement can stall indefinitely
- **Competitive concern:** They might see MIR as something they should build internally
- **PR sensitivity:** Any public mention of OpenAI conversations before a deal is signed could complicate things

**Mitigation:** Be patient. This is a Year 2 close at earliest. Keep the relationship warm. The regulatory environment will create urgency that MIR doesn't have to manufacture.

---

## 4. Account 3: Google DeepMind

### Current State

Google DeepMind faces the EU AI Act with more urgency than US-only providers. Their Gemini models are deployed at massive scale. They have both a strong safety research culture (from the DeepMind side) and commercial pressure (from the Google side). The regulatory angle is the strongest opening.

No active relationship. Target state: first meeting within Month 3-6.

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Revenue potential | $200K-500K/year |
| Mission alignment | Medium-high — safety research culture, but Google commercial pressures |
| Credibility multiplier | Very high — Google DeepMind participation validates MIR globally |
| EU angle | Strong — Gemini serves EU users and faces direct EU AI Act obligations |

### Relationship Map

**Primary targets:**
- EU policy and regulatory affairs team
- Head of Gemini Deployment / Reliability
- Safety research team (DeepMind heritage)

**Angle:** EU AI Act Article 62 requires serious incident reporting. MIR is building the infrastructure that makes that process organized and credible. Frame MIR as a compliance asset, not a liability.

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1-3 | Research EU AI Act compliance contacts at Google | BD Director |
| 3-5 | Initial outreach via EU AI Act angle | BD Director |
| 5-7 | Demo featuring EU-relevant incident categories | BD Director + Tech Lead |
| 7-10 | Internal stakeholder navigation | BD Director + ED |
| 10-14 | Legal review | Legal + BD Director |
| 14-18 | Pilot or license | ED |

### Success Metrics

- First meeting by Month 6
- EU compliance angle confirmed as strong entry point by Month 8
- Pilot agreement in negotiation by Month 14

---

## 5. Account 4: Meta AI

### Current State

Meta's AI position is unusual: Llama is open weights, which means the "provider licensing" model doesn't translate directly. Meta doesn't have customers in the traditional sense for Llama — the model is publicly downloadable. The incident taxonomy for open weights models is different (failures happen at the deployer level, not the provider level).

That said, Meta cares about Llama's reputation. Academic credibility matters to them. And they are deploying proprietary models in their own products (Meta AI assistant, Messenger, Instagram). There's a dual conversation: open weights community participation and proprietary model licensing.

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Revenue potential | $50K-150K/year (more complex deal structure) |
| Mission alignment | Medium — primarily open source and community credibility |
| Community value | Very high — Meta's blessing for Llama integration brings a huge open source community |
| Deal complexity | High — need to invent a deal structure |

### Proposed Deal Structure

Rather than a standard data license, propose:
1. **Community partnership** for Llama/open weights ecosystem — Meta gets recognition as a "founding community partner," helps promote MIR in the open source community, gets access to Llama-attributed incident data
2. **Standard license** for Meta's proprietary models (Meta AI assistant) at Standard tier pricing

This lets Meta engage without requiring them to pay for something that's publicly available (Llama data) while still creating revenue from their proprietary deployments.

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 3-6 | Outreach via open source AI channels (Llama research team) | BD Director |
| 6-9 | Propose community partnership structure | BD Director + ED |
| 9-12 | Negotiate dual structure (community + proprietary license) | ED + Legal |
| 12-18 | Agreement signed | ED |

---

## 6. Account 5: NSF (National Science Foundation)

### Current State

NSF's Division of Information and Intelligent Systems (IIS) funds open-source AI infrastructure and AI safety research. MIR fits squarely within their priority areas. NSF also has a Convergence Accelerator program that occasionally funds non-traditional AI infrastructure projects.

No active relationship. Need to identify the right program officer before submitting.

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Potential award size | $500K-2M (multi-year) |
| Award probability | Medium — competitive, but MIR has a clear fit |
| Timeline | 9-18 months from first contact to award |
| Strategic impact | Federal funding dramatically increases credibility with both providers and enterprises |

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1-2 | Identify IIS program officers aligned with MIR's work | ED + BD Director |
| 2-3 | "Dear Colleague" call or email to relevant program officer | ED |
| 3-4 | Submit Letter of Inquiry (if program accepts) | ED + BD Director |
| 4-6 | Research existing NSF grantees in adjacent areas (look for collaboration angles) | BD Director |
| 6-8 | Full proposal preparation | ED + BD Director + external PI |
| 8-9 | Submit proposal | ED |
| 9-18 | Review period | Track, follow up at 90 days |

### Key Application Tips

- Frame MIR as infrastructure (like CVE) that enables research, not just as a registry
- Identify a university co-PI who can lend academic credibility to the proposal
- Reference specific NSF priority programs: AI Safety, Open Source Infrastructure, Human-AI Interaction

---

## 7. Account 6: Alfred P. Sloan Foundation

### Current State

The Sloan Foundation funds technology and society research, including AI governance and accountability. They've funded AI Now Institute, Algorithmic Justice League, and similar organizations. MIR's mission overlaps cleanly.

Awards range from $100K to $1M+. Application process involves a Letter of Inquiry followed by full proposal.

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Potential award size | $200K-500K |
| Award probability | Medium-high — clear mission fit |
| Timeline | 6-12 months |
| Relationship required | Program officer relationship helps significantly |

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1-2 | Research program officer for Technology and Society | BD Director |
| 2-3 | Attend or speak at an event where Sloan program officers are present | ED |
| 3-5 | Submit Letter of Inquiry | ED + BD Director |
| 5-7 | If invited, submit full proposal | ED |
| 7-12 | Review and decision period | Track |

---

## 8. Account 7: Microsoft / GitHub (Enterprise Anchor)

### Current State

GitHub Copilot has been the most publicly visible AI coding assistant with documented failure modes. Microsoft Azure AI services are widely deployed. Microsoft's enterprise footprint is enormous.

An enterprise subscription from Microsoft would be the highest-revenue single enterprise contract possible and would serve as an anchor reference for enterprise sales ("Microsoft uses MIR for Copilot incident tracking").

### Strategic Value

| Factor | Assessment |
|--------|-----------|
| Revenue potential | $60K/year (Enterprise tier) |
| Reference value | Extremely high |
| Decision complexity | High — Microsoft procurement is slow |
| Technical team accessibility | Medium — GitHub has a culture of engaging with developer tools |

### Engagement Plan (12 Months)

| Month | Milestone | Lead |
|-------|-----------|------|
| 1-3 | Identify GitHub Copilot reliability or safety team | BD Director |
| 3-5 | Developer-level outreach (GitHub engineers are reachable via Twitter/X, GitHub discussions) | BD Director |
| 5-7 | Technical demo, focus on Copilot incident data | Tech Lead + BD Director |
| 7-10 | Navigate to budget decision maker | BD Director + ED |
| 10-14 | Enterprise subscription proposal | BD Director |

### Entry Strategy

Don't approach through Microsoft's enterprise sales motion. Go directly to GitHub engineering teams who are responsible for Copilot quality. They can champion MIR internally without going through Microsoft procurement first.

---

## 9. Account 8: Enterprise AI Anchor

### Current State

The final key account represents a target enterprise anchor client from the AI-native company category. The specific company to target first depends on Year 1 registry data — which companies are already generating incidents that appear in MIR?

**Top candidates (reassess based on registry data at Month 3-6):**
- **Scale AI** — Builds training data for AI; deep understanding of model failure modes
- **Palantir** — Enterprise AI in regulated industries (defense, finance, healthcare); strong compliance angle
- **Primer** — NLP for national security; different use case but high stakes for model quality
- **Harvey** — Legal AI; one of the highest-stakes domains for model accuracy failures

### Engagement Strategy (Generic, Adapt to Actual Target)

The enterprise anchor strategy is:
1. Get them on a free trial early (first 90 days of API availability)
2. Find the one thing in MIR that's most useful to their specific domain
3. Convert to Enterprise tier with a 2-year commitment
4. Get a public case study or reference customer quote in exchange for a modest discount

The reference value is worth a 20% discount on the Enterprise contract.

---

## 10. Account Review Cadence

### Monthly Account Health Check (BD Director)

For each of the 8 key accounts, update in CRM:
- Last touchpoint date and outcome
- Next action and due date
- Stage movement (if any)
- Blockers and how to resolve them
- Confidence score (High / Medium / Low / Stalled)

### Quarterly Key Account Review (BD Director + ED)

60-minute review:
- Which accounts progressed? What drove that?
- Which accounts are stalled? What's needed?
- Any new contacts or relationship developments?
- Should any account be promoted/demoted from the key account list?
- What does each account need from MIR in the next 90 days?

---

## 11. Cross-References

- **Territory framework and full provider account tier list:** `08_Territory_and_Account_Strategy.md`
- **Engagement plays by persona:** `03_Sales_Playbook.md`
- **Proposal templates for each account type:** `05_Proposal_and_Quote_Templates.md`
- **Revenue forecast by account:** `09_Sales_Forecasting_Model.md`
- **Pipeline stage management for active deals:** `02_Sales_Process_and_Pipeline.md`
- **Grant application details for NSF and Sloan:** `../06_Fundraising/` (if generated)
