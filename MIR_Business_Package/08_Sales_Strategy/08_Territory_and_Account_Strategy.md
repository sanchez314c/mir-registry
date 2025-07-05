# MIR Territory and Account Strategy

**Organization:** Model Incident Registry (MIR)
**Document:** 08-08 Territory and Account Strategy
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [Territory Framework Overview](#1-territory-framework-overview)
2. [Provider Account Tiers](#2-provider-account-tiers)
3. [Enterprise Account Segments](#3-enterprise-account-segments)
4. [Research and Grant Territory](#4-research-and-grant-territory)
5. [Geographic Expansion Plan](#5-geographic-expansion-plan)
6. [Relationship Ownership and Cadence](#6-relationship-ownership-and-cadence)
7. [Provider Org Chart: Who to Target](#7-provider-org-chart-who-to-target)
8. [Account Strategy Execution](#8-account-strategy-execution)
9. [Cross-References](#9-cross-references)

---

## 1. Territory Framework Overview

MIR's "territory" isn't geographic in the traditional sense. It's organized by provider account tier, industry segment, and institutional type. One BD Director manages everything in Year 1. In Year 2-3, if a BD Associate is hired, split responsibilities by account type (provider vs. enterprise vs. research), not by geography, since the team is fully remote.

The framework below is the master account map. Every organization MIR might engage is classified into a tier with a defined strategy, communication cadence, and relationship owner.

---

## 2. Provider Account Tiers

### Tier 1: Flagship Providers (3 accounts)

These are the highest-priority, highest-value, and most politically sensitive accounts. All three are US-based with flagship frontier models. A single license from any of these justifies a full year of BD effort.

**Tier 1 Accounts:**

| Provider | Model Portfolio | Regulatory Pressure | Mission Alignment | Revenue Potential |
|----------|--------------|---------------------|------------------|-----------------|
| Anthropic | Claude 3.x / 4.x family | High (EU + US) | Very High | $150K-300K/yr |
| OpenAI | GPT-4o, o1, o3 family | Very High | Medium | $200K-500K/yr |
| Google DeepMind | Gemini 1.5/2.x, Gemma | Very High (EU first) | Medium-High | $200K-500K/yr |

**Tier 1 Strategy:**
- BD Director owns all three relationships directly
- ED involved in all Tier 1 calls, especially first meetings and contract discussions
- Outreach starts with mission-aligned framing, not licensing pitch
- Expect 9-12 month cycles; don't rush
- Entry point: safety/alignment team at Anthropic, deployment/reliability team at OpenAI and Google
- Quarterly in-person meetings once relationship is established (budget for travel)

**Tier 1 Timeline (Year 1-2):**
- Month 1-3: Anthropic relationship opened (most likely first mover, given mission alignment)
- Month 3-6: OpenAI and Google conversations initiated
- Month 6-12: At least 1 Tier 1 pilot agreement reached (paid or free)
- Month 12-18: First Tier 1 paying contract

---

### Tier 2: Established Mid-Tier Providers (4 accounts)

Significant model portfolios, real enterprise deployment, but smaller scale than Tier 1. Often more agile in their decision-making. Good targets for Year 1 pilots because they're faster to move.

**Tier 2 Accounts:**

| Provider | HQ | Key Angle | Revenue Potential | Cycle Est. |
|----------|-----|-----------|-----------------|------------|
| Mistral AI | Paris, France | GDPR-aligned, EU AI Act exposure, open weights | $75K-150K/yr | 6-9 months |
| Cohere | Toronto + SF | Enterprise-focused, API-first, natural enterprise BD partner | $75K-150K/yr | 6-9 months |
| Meta AI | Menlo Park | Llama open weights — different conversation than proprietary providers | $50K-150K/yr | 8-12 months |
| Stability AI | London + SF | Image/video/audio models, different incident taxonomy | $50K-100K/yr | 6-9 months |

**Tier 2 Strategy:**
- BD Director manages, with BD Associate support when available
- Mistral: lead with EU AI Act compliance angle; MIR incident documentation is directly relevant to their regulatory obligations
- Cohere: lead with enterprise reliability angle; their customers are exactly who's submitting enterprise API incidents to MIR
- Meta AI: Llama is open weights, so the licensing model is different — focus on their interest in academic credibility and community data, potentially structure as a research partnership rather than a traditional license
- Stability AI: extend MIR's taxonomy to multimodal incidents; position this as expanding the registry's value, not just another license

**Tier 2 Timeline:**
- 1-2 Tier 2 conversations initiated in Month 1-3 (parallel to Tier 1)
- First Tier 2 pilot: Month 4-8
- First Tier 2 paying contract: Month 8-14

---

### Tier 3: Emerging and Niche Providers (ongoing pipeline)

Smaller providers, open source projects, and academic model releases. Individual deal values are smaller, but they add breadth to the registry and data network effects.

**Categories:**

| Category | Examples | Value to MIR | Revenue Potential |
|----------|---------|-------------|-----------------|
| Inference startups | Together AI, Replicate, Fireworks AI | Wide model coverage, close to enterprise users | $25K-75K/yr |
| Open source projects | Hugging Face (model hub), Falcon, Mistral-7B community | Registry legitimacy, community data | Partnership / donation |
| Specialized model providers | Character.AI, Perplexity, Inflection | Consumer-facing failure modes, different taxonomy | $25K-75K/yr |
| Hardware/infra with model products | NVIDIA NIM, AWS Bedrock, Azure AI | B2B integration opportunity | Custom |

**Tier 3 Strategy:**
- Lower-touch outreach: email-first, inbound encouraged via registry
- Prioritize based on model deployment volume and incident submission rate
- For open source: structure as community contribution, not licensing — they can't pay, but they can contribute incidents and data quality
- Review Tier 3 list quarterly; promote emerging providers to Tier 2 if their deployment grows

---

## 3. Enterprise Account Segments

Enterprise accounts are managed by industry segment. These aren't exclusive lists — they're focus areas for prioritized outreach.

### Segment 1: AI-Native Technology Companies

**Who they are:** Companies where AI is the core product (not a feature). They have the highest model dependency and the most to lose from model failures.

**Examples:** GitHub (Copilot), Salesforce (Einstein), Notion AI, Grammarly, Jasper, Writer, Harvey (legal AI)

**BD approach:** Engineering-led outreach. These companies have ML platform teams that are sophisticated. Lead with API capabilities. Free trial, then let the product sell.

**Target titles:** Head of AI/ML, Principal ML Engineer, AI Platform Lead

**Expected tier:** Professional or Enterprise subscription

### Segment 2: Financial Services

**Who they are:** Banks, insurance companies, fintech firms using LLMs for fraud detection, customer service, document processing, risk modeling.

**Why they're important:** Highest regulatory exposure. Most motivated to have third-party AI quality documentation. Most likely to have a formal AI governance function.

**Examples:** JPMorgan AI research, Goldman Sachs data analytics, Mastercard AI labs, progressive insurers

**BD approach:** Compliance and governance angle. Lead with AI risk documentation and audit trails. The CI/CD integration angle is secondary here — it's the "auditable third-party incident data" that lands.

**Target titles:** Chief AI Officer, Head of AI Governance, VP Technology Risk

**Expected tier:** Enterprise subscription, with potential for multi-year contracts

### Segment 3: Healthcare and Life Sciences

**Who they are:** Hospital systems, pharmaceutical companies, diagnostics labs, and health tech companies using LLMs for clinical decision support, research, patient communication.

**Why they're important:** FDA AI/ML guidance creates documentation requirements. Model failures in healthcare have direct patient safety implications. High willingness to pay for validated quality data.

**BD approach:** Patient safety angle. "Your model selection process should include external incident data, not just internal validation." Position MIR alongside FDA AI/ML documentation workflows.

**Target titles:** Chief Medical Information Officer, VP of AI, Director of Clinical AI

**Note:** These deals may require legal review of healthcare-specific data privacy provisions. Work with MIR's legal team before promising anything specific.

### Segment 4: Enterprise Software Integrators

**Who they are:** Large consulting firms and software companies embedding LLMs into client-facing products (Accenture, Deloitte, IBM, ServiceNow, SAP, Workday).

**Why they're interesting:** One enterprise integrator could represent dozens of downstream deployments. They have strong incentive to understand model quality because their reputation is on the line when models fail in client implementations.

**BD approach:** Risk management framing. They need to show due diligence to clients. MIR data is part of that.

---

## 4. Research and Grant Territory

### Research Territory: Top Institutions

**Tier A: Target immediately (Year 1)**

| Institution | Key Lab / Group | Research Focus | Why Now |
|------------|----------------|---------------|---------|
| MIT | CSAIL, AI safety group | Alignment, interpretability | Strong publication record, NSF connections |
| Stanford | HAI (Human-Centered AI) | AI governance, human-AI interaction | Policy influence, industry connections |
| Berkeley | CHAI (Center for Human-Compatible AI) | Safety, RLHF | Stuart Russell's group, high citation rate |
| CMU | LTI, Software Engineering Institute | NLP, reliability, software safety | Industrial partnerships, strong applied research |

**Tier B: Build toward (Year 2)**

Oxford Future of Humanity Institute, ETH Zurich AI Center, Alan Turing Institute, Seoul National University AI Lab, National University of Singapore

### Grant Territory: Funders by Priority

**Priority 1 (apply in Year 1):**
- NSF Division of Information and Intelligent Systems (IIS) — open source infrastructure grants, $200K-2M
- NSF Convergence Accelerator — if a relevant track opens for AI safety infrastructure
- Open Technology Fund (OTF) — open source tools for a free and open internet, $100K-900K

**Priority 2 (Year 1-2):**
- Alfred P. Sloan Foundation — technology and society programs, $100K-500K
- MacArthur Foundation — technology, media, and democracy, $250K-1M
- Omidyar Network — open source and responsible tech, $250K-2M

**Priority 3 (Year 2-3, larger cycles):**
- DARPA (AI program offices) — if aligned with specific BAA topics, $1M-5M
- EU Horizon Europe — requires EU partner organization or affiliated European institution
- NIST (AI Safety Institute) — cooperative research agreements

---

## 5. Geographic Expansion Plan

MIR is US-incorporated and initially focused on the English-speaking AI ecosystem.

**Year 1:** US-primary. US-based providers, research institutions, and enterprises.

**Year 2:** EU expansion. The EU AI Act creates demand for structured incident documentation, and Mistral (France), several UK labs, and ETH Zurich are natural partners. May require a European Advisory Board member or EU-based contractor.

**Year 3:** Consider: Japan (METI AI governance initiatives), South Korea (Samsung AI, Kakao), and Canada (Vector Institute, Mila).

**Note on EU expansion:** MIR will need GDPR-compliant data handling before actively marketing to EU enterprises. Operations document `../09_Operations/05_Technology_Stack_and_Infrastructure.md` covers the infrastructure requirements. Legal document `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md` covers GDPR compliance.

---

## 6. Relationship Ownership and Cadence

### Communication Cadence by Account Tier

| Tier | Relationship Owner | Pre-close Cadence | Post-close Cadence |
|------|-------------------|-------------------|-------------------|
| Tier 1 Provider | BD Director + ED | Weekly touchpoint during active deal | Monthly, then quarterly |
| Tier 2 Provider | BD Director | Every 2 weeks during active deal | Quarterly |
| Tier 3 Provider | BD Director | Monthly | Semi-annual |
| Enterprise Enterprise tier | BD Director | Weekly during trial | Quarterly check-in |
| Enterprise Professional tier | Self-serve primary | Monthly usage report (automated) | Annual NPS survey |
| Tier A Research | BD Director | Monthly | Per-project milestones |
| Priority Grant Funder | ED + BD Director | Per application cycle | Reporting schedule |

### Who Attends Meetings at MIR

| Meeting Type | MIR Attendees |
|-------------|--------------|
| First meeting with Tier 1 provider | BD Director + ED |
| Technical demo for any provider | BD Director + Technical Lead |
| Legal / contract review call | BD Director + ED + outside counsel if needed |
| Enterprise trial kickoff | BD Director (or self-serve) |
| Enterprise quarterly review | BD Director |
| Research partnership conversation | BD Director |
| Grant site visit or presentation | ED + BD Director |

---

## 7. Provider Org Chart: Who to Target

This is a general map. Research the specific org before outreach.

```
CEO
├── CTO
│   ├── VP Engineering (deployment, reliability, infrastructure)
│   │   └── AI Platform Lead ← good for technical demo
│   └── VP Research
│       └── Head of Research Engineering
├── Chief Safety Officer / VP Safety and Alignment ← primary target at Anthropic
│   ├── Safety Research Lead
│   └── Red Team Lead ← they understand incident taxonomy
├── VP Product
│   └── Head of Enterprise Product ← secondary at OpenAI / Google
├── Chief Legal Officer
│   └── Head of AI Policy ← regulatory angle, EU AI Act
└── VP Marketing / Comms (not your target, but they influence perception)
```

**At Anthropic:** Start with Safety / Alignment team. They're the most mission-aligned and have the most internal credibility to champion a registry partnership.

**At OpenAI:** Start with a deployment or reliability-focused VP. Sam Altman is not your first call. Neither is the policy team (they're focused on Washington, not data licensing).

**At Google DeepMind:** The EU AI Act angle is strong here. The policy and legal teams are already engaged with regulatory compliance. Use that to open a conversation with the technical team about incident documentation.

**At Mistral:** It's a small company. Arthur Mensch (CEO) may be approachable directly. The GDPR / EU AI Act angle is their most immediate regulatory concern.

**At Cohere:** Aidan Gomez (CEO) and Nick Frosst (co-founder) are both active on LinkedIn and at conferences. The enterprise reliability angle is directly relevant to their positioning.

---

## 8. Account Strategy Execution

### Monthly Account Review Process

First Monday of every month, BD Director reviews:
1. All Tier 1 accounts: status, last touchpoint, next action, blockers
2. All active deals (any tier) in Stage 3+: what's needed to move to next stage?
3. Tier 2 accounts not yet in pipeline: should any of these get a fresh outreach?
4. Enterprise churned or trial-expired in past 30 days: any patterns?

This takes 90 minutes. It's not optional. Without this, accounts drift.

### New Account Introduction Process

When a new organization is identified as a target:
1. Create company record in HubSpot with all available fields
2. Research: find the right person, read their recent work, note any mutual contacts
3. Check MIR registry: do we already have incidents from their users? (If yes, that's a strong opener)
4. Write a personalized outreach email (not a template, though templates from `03_Sales_Playbook.md` are starting points)
5. Log outreach in CRM and set a follow-up reminder for 10 days

### Account Strategy Review (Quarterly)

Every quarter, BD Director and ED review the tier assignments:
- Should any Tier 3 account be promoted to Tier 2 based on growth or activity?
- Have any Tier 1 targets shifted priorities (leadership change, regulatory shift)?
- Are there new providers or enterprises entering the space that should be added?

---

## 9. Cross-References

- **Priority account deep-dives for top 8 accounts:** `10_Key_Accounts_Strategy.md`
- **Sales pipeline stages for each account tier:** `02_Sales_Process_and_Pipeline.md`
- **Persona-specific playbooks:** `03_Sales_Playbook.md`
- **Proposal templates by tier:** `05_Proposal_and_Quote_Templates.md`
- **Revenue forecast by account tier:** `09_Sales_Forecasting_Model.md`
- **EU expansion legal requirements:** `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`
