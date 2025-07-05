# MIR Proposal and Quote Templates

**Organization:** Model Incident Registry (MIR)
**Document:** 08-05 Proposal and Quote Templates
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [How to Use These Templates](#1-how-to-use-these-templates)
2. [Template A: Provider Data Licensing Proposal](#2-template-a-provider-data-licensing-proposal)
3. [Template B: Enterprise API Subscription Proposal](#3-template-b-enterprise-api-subscription-proposal)
4. [Template C: Research Partnership Proposal](#4-template-c-research-partnership-proposal)
5. [Pricing Reference Sheet](#5-pricing-reference-sheet)
6. [Customization Guidelines](#6-customization-guidelines)
7. [Cross-References](#7-cross-references)

---

## 1. How to Use These Templates

Each template is a starting framework. Customize it for the specific organization before sending. The worst proposals look like form letters.

**Before you send any proposal:**
1. Make sure you've had at least one discovery call. Sending a proposal cold rarely works.
2. Reference at least 2-3 specific things from your conversation in the executive summary.
3. Have the ED review any proposal over $100K before it goes out.
4. Log it in CRM the same day you send it.

The templates below include actual sample language, not just section headers. Edit them, don't just fill in blanks.

---

## 2. Template A: Provider Data Licensing Proposal

---

**[MIR Letterhead / Logo]**

**Proposal: MIR Data Licensing Partnership**
**Prepared for:** [Provider Organization Name]
**Prepared by:** [BD Director Name], Business Development Director, MIR
**Date:** [Date]
**Proposal Reference:** MIR-P-[YYYY]-[###]

---

### Executive Summary

[Provider Name] operates [describe their model portfolio in 1-2 sentences based on your research]. As AI systems become embedded in production environments at scale, the demand for structured, trustworthy incident documentation has grown substantially across the industry.

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the public registry for AI model behavioral incidents — similar in structure and purpose to the Common Vulnerabilities and Exposures (CVE) system for software security.

This proposal outlines a data licensing partnership that would give [Provider Name]:
- Full API access to the MIR incident database filtered to your model portfolio
- Vendor response capability to add official context to any incident attributed to your models
- Quarterly trend reports with anonymized benchmarking against peer providers
- Early notification on emerging incident patterns before they reach the public registry

The total investment for the first year is $[amount], with a 3-year renewal option.

---

### What We're Asking For — And Why

MIR's mission is to make AI model behavioral data available to the public in a structured, verifiable format. We track incidents not to expose or embarrass providers, but to build the shared infrastructure the AI field needs.

The precedent is clear. When the software security community built CVE in the late 1990s, software vendors were initially resistant. Today, CVE is the standard that everyone — including vendors — relies on. The vendors who engaged early shaped the taxonomy, gained vendor response rights, and built relationships with the security community that benefited them for decades.

We're at the same inflection point for AI.

Providers who work with MIR now:
- Have input into how incidents are classified (taxonomy working group)
- Have vendor response capability so their perspective is in the public record
- Access data about their models from production environments they'd never see otherwise
- Are positioned ahead of regulatory requirements that are moving quickly in the EU and US

Providers who wait:
- Have incidents attributed to their models without their input
- Have no ability to add context or corrections
- Miss the window to shape how the field thinks about incident classification

---

### What the Registry Contains

As of [date], the MIR registry contains:
- [X] total incidents across [N] model families
- Incidents spanning [list top categories: code generation errors, factual hallucinations, safety guideline failures, context window failures, tool call errors, etc.]
- Data submitted by [X] contributing organizations across [N] countries
- Structured taxonomy with [N] primary categories and [N] subcategories

A sample incident record looks like this:

```
Incident ID: MIR-2025-04821
Model: [Provider]-[Model Name] v[version]
Date Reported: 2025-11-14
Category: Code Generation / Logic Error
Subcategory: Off-by-one error in loop bounds
Severity: Medium (3/5)
Reproducibility: High (reported by 4 independent submitters)
Description: Model consistently generates loop bounds using exclusive upper
  bound where inclusive is correct, resulting in silent data truncation in
  array processing tasks.
Affected Versions: v2.1, v2.2 (v2.3 unconfirmed)
Vendor Response: [None / if present, displayed here]
```

No raw prompts. No user conversations. No proprietary model weights or training details. The record is structured and specific — actionable for engineers, clear for researchers, meaningful for regulators.

---

### Data Licensing Terms

**Tier: [Pilot / Standard / Enterprise]**

**What's included:**

| Feature | Pilot | Standard | Enterprise |
|---------|-------|----------|------------|
| API access (your model data) | Read-only | Read + export | Full access |
| Vendor response capability | No | Yes | Yes |
| Quarterly trend reports | No | Yes | Yes + custom |
| Early warning notifications | No | No | Yes |
| Taxonomy working group seat | No | Yes | Yes |
| SLA | Best effort | 99.5% uptime | 99.9% uptime |
| Annual fee | $50,000 | $150,000 | $300,000-500,000 |

**Term:** 12 months, renewable annually. 3-year term available at 15% discount.

**Data ownership:** [Provider Name] retains ownership of all information related to its own models. MIR retains rights to publish incident classifications in the public registry per the Data Sharing Agreement.

**Privacy:** No personally identifiable information is collected or stored. No raw prompt or response content is included in any MIR record. Full privacy protocol available in MIR Privacy Policy [link].

**Incident challenge process:** If [Provider Name] believes an incident has been misclassified or inaccurately attributed, you may submit a formal challenge through the vendor portal. MIR's review panel will assess the challenge within 30 days. Vendor responses appear in the public record regardless of the outcome.

---

### Investment and Payment

**Year 1 fee:** $[amount]
**Payment schedule:** 50% on signing, 50% at 6 months
**Invoicing:** MIR is a 501(c)(3) non-profit. Payments may be tax-deductible as a charitable contribution in the United States (confirm with your tax advisor; the deductible amount may be reduced by the value of services received).

---

### Implementation Timeline

| Week | Activity |
|------|----------|
| 1-2 | Contract execution, API credentials issued |
| 2-3 | Technical onboarding call, confirm data feed configuration |
| 3-4 | [Provider Name] technical team reviews sample data feed |
| 4-6 | Vendor response portal setup and training |
| Month 3 | First quarterly trend report delivered |
| Month 6 | 6-month review call |

---

### Next Steps

To move forward, we need:
1. [Provider Name] to confirm which tier fits (we're recommending [tier] based on our conversations)
2. Legal review of the Data Licensing Agreement (we'll provide the template)
3. A signature on both sides

We're happy to schedule a follow-up call with your legal or procurement team to walk through the agreement directly.

**Contact:** [BD Director Name], [email], [phone]

---

*MIR is a 501(c)(3) non-profit registered in Delaware. Apache 2.0 CLI tool, CC-BY-SA 4.0 data license.*

---

## 3. Template B: Enterprise API Subscription Proposal

---

**[MIR Letterhead / Logo]**

**Proposal: MIR Enterprise API Subscription**
**Prepared for:** [Organization Name]
**Prepared by:** [BD Director Name], MIR
**Date:** [Date]

---

### The Problem

AI model failures in production are expensive, and the industry doesn't have a shared signal for when new failure patterns emerge.

When [Organization Name] rolls out a new model version, you're doing so with limited data about failure modes that other teams have already discovered. Internal monitoring catches your failures. It doesn't catch patterns that are just starting to appear across the industry, before they hit your stack.

That information gap costs companies real money: engineering time to investigate "was this the model or our code?", support costs when model failures surface in user-facing products, and missed SLAs when production systems behave unexpectedly after model updates.

---

### What MIR Provides

MIR is a community-contributed registry of AI model behavioral incidents. Think of it as a flight data recorder for the AI industry.

**For [Organization Name], this means:**

- **Before you upgrade:** Query MIR for incident patterns on the new model version. See what other teams have already encountered, before it's your problem.
- **When you see unexpected behavior:** Check if it's isolated or part of a broader pattern. Knowing if 40 other teams are seeing the same thing changes how you prioritize a fix.
- **For your compliance and governance team:** An auditable, third-party source of model quality data. Not just your own logs.

**API capabilities:**
- Query incidents by model name, version, category, and severity
- Get quality scores by model version (composite score based on incident volume, severity, and resolution rate)
- Subscribe to webhooks for new incidents matching your model stack
- Historical incident data from registry launch to present
- Python, JavaScript, and Go client libraries

---

### Subscription Tiers

| Feature | Starter | Professional | Enterprise |
|---------|---------|-------------|------------|
| Monthly price | $500 | $2,000 | $5,000 |
| API queries/month | 10,000 | Unlimited | Unlimited |
| Incident history | 30 days | Full | Full |
| Webhooks | No | Yes | Yes |
| Quality score endpoint | Yes | Yes | Yes |
| SLA | None | 99.9% uptime | 99.9% + dedicated support |
| Onboarding support | Self-serve | 2 hours | Dedicated CSM |
| Multi-year discount | No | 15% (2yr) / 25% (3yr) | Custom |

**Recommended tier for [Organization Name]:** [Tier, with 1-sentence rationale based on conversation]

---

### Implementation

**Day 1:** API keys delivered, client library docs sent
**Week 1:** First queries running in your environment
**Month 1:** Webhook alerts configured for your model stack
**Ongoing:** Monthly usage report, quarterly check-in call (Professional and Enterprise)

The API is REST + GraphQL. Integration with your existing monitoring stack takes 1-3 days of engineering time.

---

### What It Costs to Not Have This

One production incident requiring 40 hours of engineering investigation: ~$8,000 in salary cost alone, before any customer impact.

Professional tier annual cost: $24,000.

If MIR prevents 3 engineering investigations per year by either (a) confirming a behavior is a known model issue, or (b) flagging a pattern before it hits your stack, it pays for itself.

This isn't a hard number. Your team will have to assess the actual ROI. But it's not a hard case to make.

---

### Next Steps

1. Start a 30-day free trial (no credit card required)
2. If you've already trialed: select a tier and we'll move to billing
3. Questions: schedule a 20-minute call at [calendar link]

---

## 4. Template C: Research Partnership Proposal

---

**[MIR Letterhead / Logo]**

**Proposal: Research Partnership — [Research Focus Area]**
**Prepared for:** [PI Name], [Institution]
**Prepared by:** [BD Director Name], MIR
**Date:** [Date]

---

### Background and Research Opportunity

MIR maintains a production incident database for AI model behavioral events. The database currently contains [X] incidents across [N] model families, submitted by [N] organizations in production environments.

This dataset is unique in the field: it's real-world, crowd-contributed, structured, and growing. Most AI reliability research relies on curated benchmarks or synthetic data. MIR's data captures what actually breaks when real users push models in production contexts.

We're proposing a research partnership with [PI Name]'s lab to investigate [specific research questions based on their published work].

---

### Research Questions

Based on our conversations and your published work on [reference their research], we believe the following questions are well-suited to MIR's dataset:

1. [Specific research question 1 — be concrete]
2. [Specific research question 2]
3. [Specific research question 3]

We're open to additional questions your team identifies once you've had access to the full dataset.

---

### What MIR Provides

**Data access:**
- Full read access to the incident database (no rate limits)
- Raw incident records with all metadata fields
- Historical data export in CSV, JSON, or Parquet format
- Access to the incident taxonomy and classification methodology
- Direct contact with MIR's technical team for data questions

**Collaboration:**
- MIR staff co-investigator on the project
- Review of drafts before submission (for factual accuracy, not content approval)
- MIR's network for dissemination of published findings
- Speaking slot at MIR's annual incident review event

**Funding:**
- Research partnership funding: $[amount] per year for [N] years
- Payable to [Institution] as a research subcontract
- Budget covers: [X% researcher time, Y% student support, Z% compute, etc.]

---

### What We Ask In Return

**From the research team:**
- MIR acknowledgment in all publications using MIR data
- Co-authorship for MIR staff contributors where appropriate (ICMJE criteria)
- Pre-publication review window of 30 days (for factual corrections only)
- A summary of findings shared with the MIR community
- Right to reference published research in MIR's materials

---

### Proposed Timeline

| Month | Milestone |
|-------|-----------|
| 1 | Partnership agreement signed, data access granted |
| 1-3 | Exploratory analysis, research question refinement |
| 3-6 | Primary analysis |
| 6-9 | Draft paper preparation |
| 9-12 | Submission to target venue: [specific venue] |
| 12 | Summary report to MIR community |

---

### Intellectual Property and Publication Rights

The research team retains full ownership of the research outputs. MIR retains the right to reference published findings in its public materials and grant applications. MIR does not require approval rights over the content of publications.

Data use is governed by MIR's Research Data Use Agreement. Key provisions: data may only be used for the research purposes described in this proposal, data may not be shared with third parties without MIR approval, and raw incident data may not be republished in identifiable form.

---

### Funding and Payment Schedule

**Total award:** $[amount] over [N] years
**Year 1:** $[amount], payable [schedule]
**Year 2:** $[amount], contingent on satisfactory progress report at Month 12

---

### Contact and Next Steps

To move forward, we need a countersigned copy of the Research Partnership Agreement and confirmation of the institutional contact for payment processing.

Questions: [BD Director Name], [email]

---

## 5. Pricing Reference Sheet

Use this internally. Don't send it as a standalone document.

### Provider Licensing

| Tier | Annual Fee | Notes |
|------|-----------|-------|
| Pilot | $0-50K | First partnership, likely discounted to build proof point |
| Standard | $150K | Full feature set, recommended for established providers |
| Enterprise | $300K-500K | Custom data feeds, co-branded reports, dedicated SLA |
| 3-year prepay discount | 15% | Requires upfront payment |

### Enterprise API

| Tier | Monthly | Annual | Notes |
|------|---------|--------|-------|
| Starter | $500 | $6,000 | Good for small teams, exploration |
| Professional | $2,000 | $24,000 | Main tier for serious production users |
| Enterprise | $5,000 | $60,000 | Custom SLA, dedicated support |
| 2-year prepay | — | -15% | Apply to Professional or Enterprise |
| 3-year prepay | — | -25% | Apply to Professional or Enterprise |

### Research Partnerships

| Partnership Type | Amount | Notes |
|-----------------|--------|-------|
| Single-year, single PI | $25K-50K | Exploratory or small-scale |
| Multi-year, lab-level | $75K-150K/yr | Ongoing data access + research output |
| Joint grant co-PI | Variable | MIR as co-applicant on federal grants |

---

## 6. Customization Guidelines

**What to always customize:**
- Executive summary: reference specific conversations, their model portfolio, their stated challenges
- Research questions (Template C): must be specific to the PI's published work
- Tier recommendation: always explain why you're recommending what you're recommending

**What to keep standard:**
- Data privacy terms: don't negotiate these away without BD Director + ED + legal sign-off
- Incident challenge process: this is core to MIR's neutrality, don't modify it
- IP provisions in Template C: the 30-day review window is standard, the co-authorship criteria are standard

**Approval required before sending:**
- Any proposal with non-standard pricing: BD Director + ED
- Any proposal over $100K: ED sign-off
- Any template that modifies data ownership or privacy terms: legal review

---

## 7. Cross-References

- **Pipeline stages and when to send proposals:** `02_Sales_Process_and_Pipeline.md`
- **Objections you'll get on the proposal:** `04_Objection_Handling_Guide.md`
- **CRM logging requirements after sending:** `06_CRM_Setup_and_Workflow.md`
- **Full contract templates:** `../10_Legal_and_Compliance/08_Contract_Templates_Overview.md`
- **Provider account strategy (who gets which tier):** `08_Territory_and_Account_Strategy.md`
