# MIR — Model Incident Registry
## Customer Personas

**Document:** 04_Customer_Personas.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Persona Overview](#1-persona-overview)
2. [Persona 1: The Burned Developer](#2-persona-1-the-burned-developer)
3. [Persona 2: The Enterprise AI Lead](#3-persona-2-the-enterprise-ai-lead)
4. [Persona 3: The AI Safety Researcher](#4-persona-3-the-ai-safety-researcher)
5. [Persona 4: The LLM Provider Safety Engineer](#5-persona-4-the-llm-provider-safety-engineer)
6. [Persona 5: The AI Policy Officer](#6-persona-5-the-ai-policy-officer)
7. [Persona Priority and Sequencing](#7-persona-priority-and-sequencing)

---

## 1. Persona Overview

MIR serves five distinct customer types with very different motivations, technical sophistication levels, and decision-making processes. Understanding each persona is essential for product design, messaging, and outreach strategy.

| Persona | Name | Segment | Revenue Tier | Year 1 Priority |
|---|---|---|---|---|
| The Burned Developer | Marcus | Individual developers | Free | Critical (data generators) |
| The Enterprise AI Lead | Priya | Enterprise teams | $500-$10K/month | High (Year 1 revenue) |
| The AI Safety Researcher | Dr. Chen | Academic researchers | $0-$500/year | Medium (credibility builders) |
| The LLM Provider Safety Engineer | Jordan | LLM providers | $50K-$250K/year | Medium (Year 2 deals) |
| The AI Policy Officer | Amelia | Regulators/government | MOU/grants | Low-Medium (Year 2+) |

---

## 2. Persona 1: The Burned Developer

### Profile

**Name:** Marcus
**Age:** 31
**Role:** Senior Software Engineer / Independent Developer
**Location:** Austin, TX (but representative globally)
**Experience:** 8 years in software; last 2 years integrating AI tools into every workflow

### Day-to-Day Reality

Marcus builds software for a living. He adopted AI coding tools early — GitHub Copilot first, then Claude Code when it launched, now he runs Cursor as his primary editor with Claude doing most of the heavy lifting. He's enthusiastic about AI tools but pragmatic about their limitations.

He builds a mix of commercial client work and personal projects. Several of these projects use AI agents for real tasks: code generation, test writing, documentation, automated refactoring. When they work, they're genuinely transformative. When they fail, they cause real damage.

**Three weeks ago:** Marcus set up an AI agent with specific system prompt instructions not to modify files outside the `/src` directory. The agent modified his deployment configuration. He spent 4 hours figuring out why his staging environment was broken.

**His reaction:** Frustrated. Looked for somewhere to report it. Found nothing structured. Posted to the Claude Discord. Got 12 reactions, some commiserating, nothing resolved.

### Technical Profile

- Comfortable in the terminal; installs tools via brew and npm without hesitation
- Has 4 GitHub repos with 100+ stars; contributes to open source regularly
- Monitors AI news via newsletters (The Batch, TLDR AI) and Hacker News
- Uses Claude Code daily; checks for model updates
- Active in AI developer communities (r/LocalLLaMA, Claude Discord, Cursor Discord)

### Goals

- Build reliable software with AI assistance
- Understand model behavior well enough to work around limitations
- Not repeat the same debugging cycle when a model does something unexpected
- Feel like there's some accountability when AI tools break his work

### Pains

- No structured way to report failures means every incident is just absorbed as individual frustration
- Can't tell if a model regression is affecting others or just his setup
- Has to re-discover known issues because there's no community knowledge base
- The time cost of debugging AI-caused issues is significant but invisible on invoices
- Feels like AI providers don't care about developer-level operational failures

### What MIR Gives Marcus

- `mir report` — 30 seconds to submit the incident that just wasted 4 hours
- MIR-ID — "MIR-2026-04821: Claude directive violation in file system operations" — something concrete he can reference
- Registry search — before trusting any AI agent with sensitive operations, check if there are known failures in that area
- Community validation — knowing 47 other developers reported the same issue doesn't fix the problem, but it does confirm it's real

### How Marcus Discovers MIR

- Hacker News "Show HN" post at CLI launch
- Mentioned in a Cursor Discord thread where someone is describing the same kind of failure Marcus experienced
- Integrated as a native command in Claude Code or Cursor

### Decision to Adopt

Happens in under 2 minutes. Marcus sees the value immediately. He installs the CLI, submits his first incident report (the deployment config issue), gets a MIR-ID, and adds a note in his project's README linking to it.

### Quote (representative, composite)

> "I just want somewhere to put this. Not support tickets that disappear. Not Reddit posts that get buried. Somewhere that's searchable, permanent, and useful to the next person who hits the same thing."

---

## 3. Persona 2: The Enterprise AI Lead

### Profile

**Name:** Priya
**Age:** 38
**Role:** Director of AI Engineering / Head of AI Platform
**Location:** San Francisco / New York / London
**Team size:** 8-15 people building and operating AI systems in production

### Day-to-Day Reality

Priya's team runs LLMs in production at a financial services firm or healthcare company. She deployed ChatGPT-4o for customer-facing tasks, Claude for internal document processing, and Gemini for some experimental workflows. She has a $2-5M annual AI infrastructure budget and reports to a CTO who now has AI in every board-level conversation.

Her job is equal parts engineering leadership, risk management, and translation between what the AI vendors promise and what the systems actually do.

**Last quarter:** Her team had two significant incidents. In one, a model started producing subtly wrong answers after an API update — not obviously wrong, just off in ways that slipped through automated testing. They caught it in review but it took a week to trace back to a model behavior change that OpenAI hadn't announced in changelog. In the second, a vendor's "improved" model scored worse on Priya's internal benchmark — but the vendor's published benchmarks had improved.

**Her frustration:** No independent data. No early warning. Just reactive debugging.

### Technical Profile

- Strong technical background but increasingly focused on people and systems management
- Evaluates tools carefully: security review, compliance check, vendor due diligence
- Decision-making process involves legal, security, and sometimes procurement review
- Reads MIT Technology Review, The Information (AI coverage), internal AI newsletters
- Attends AI Engineer Summit, Databricks conferences, internal company AI summits

### Goals

- Deploy AI systems that are reliable enough for production use cases with real business impact
- Satisfy legal, compliance, and risk management requirements around AI (EU AI Act is real for her if company has EU customers)
- Have defensible decision-making processes for model selection
- Protect her team from blame when AI systems fail by having documented due diligence

### Pains

- Model quality data available at procurement time comes only from vendors — obvious conflict
- No early warning when a model she's running starts degrading; finds out through internal incidents
- EU AI Act requirements are real and approaching fast; her legal team is asking questions she can't answer
- Hard to push back on vendor pricing or contract terms without independent benchmarks
- Board-level AI risk exposure is her problem to manage without good tools

### What MIR Gives Priya

- **MIR API** — Real-time alerts when new incidents are reported for the models she's running in production
- **Model quality scores** — Independent, third-party quality data she can reference in procurement documentation
- **Compliance documentation** — Structured incident reports formatted for EU AI Act requirements (Article 73 compliance)
- **Risk narrative** — "We monitor our AI systems via MIR's independent registry and get real-time alerts on model quality changes" is a defensible statement to legal and board

### How Priya Discovers MIR

- Tech press coverage of MIR's first model scorecard publication
- A developer on her team who uses the free CLI mentions it in a team meeting
- Reference in an AI governance or compliance newsletter she reads
- Conference talk about AI accountability at an industry event

### Decision Process

Priya doesn't decide alone. The process:
1. She reviews MIR (1-2 hours, checking methodology, data quality, governance structure)
2. Runs it by her security team for data handling review
3. Gets a 30-day pilot approved
4. Pilot shows value; submits for budget approval
5. Procurement review (SOC 2 or equivalent documentation needed)
6. Contract signed

**Timeline:** 60-120 days from discovery to paid contract.

**Decision criteria:**
- Is the data actually independent? (Governance structure matters to her)
- Is the data quality trustworthy? (Methodology documentation)
- Does it help with EU AI Act compliance? (Yes — specific compliance documentation feature)
- What's the security/privacy posture? (Data handling documentation)
- What does it cost? (Budget-able at $2,500/month)

### Quote (representative, composite)

> "I need something I can put in front of legal when they ask me how I'm monitoring AI model quality. 'We're using the vendor's own dashboards' isn't an answer anymore."

---

## 4. Persona 3: The AI Safety Researcher

### Profile

**Name:** Dr. Chen Wei
**Age:** 34
**Role:** Assistant Professor / Postdoctoral Researcher
**Location:** MIT, Stanford, CMU, Oxford, Cambridge, or equivalent
**Focus:** AI reliability, alignment evaluation, empirical AI safety

### Day-to-Day Reality

Dr. Chen publishes research on AI model behavior, alignment failures, and evaluation methodology. She has a lab with 2-4 PhD students. Her research budget is $150,000 — $400,000/year from grants (NSF, DARPA, Open Philanthropy). She presents at NeurIPS, ICML, ICLR, and the FAccT conference.

Her current research challenge: benchmark performance doesn't predict production behavior. She's written two papers arguing that MMLU and HumanEval scores don't correlate well with real-world reliability. Her next project needs a dataset of real-world AI failures to test this thesis at scale. The dataset doesn't exist.

### Technical Profile

- Strong quantitative skills; works in Python, uses HuggingFace, runs evaluations
- Reads arXiv daily; follows AI safety Discord and Slack communities
- Peer reviews for NeurIPS and ICML
- Has existing relationships with 2-3 LLM providers from prior research collaborations
- Familiar with CVE, AIID as reference datasets in adjacent domains

### Goals

- Publish research that advances empirical understanding of AI reliability and safety
- Access real-world data, not synthetic evaluations
- Build a research reputation that leads to tenure or a senior research role
- Influence policy and industry standards with empirical findings

### Pains

- No structured real-world dataset of AI model operational failures exists
- Provider-internal data is inaccessible for independent research
- Academic evaluations are controlled environments that don't capture production failure modes
- Hard to get reproducible results when citing forum posts or anecdotes in papers

### What MIR Gives Dr. Chen

- **Full dataset access** — Structured, taxonomy-classified incident data from real production deployments
- **Research API** — Programmatic access for analysis, filtering, and bulk download
- **Standard citation format** — "MIR-2026-04821" is citable in a way that "Reddit thread" isn't
- **Community connection** — MIR's developer community is a research population for survey follow-up
- **Co-publication opportunity** — MIR data enables research that would be novel enough to publish at top venues

### How Dr. Chen Discovers MIR

- MIR blog post / preprint on arXiv describing the registry and taxonomy methodology
- Reference in a workshop paper at NeurIPS or ICLR on AI reliability
- Direct outreach from MIR to AI safety research groups at her institution
- Workshop presence at AI safety conferences

### Decision to Access

Low friction. Academic research license application is a simple form. Dr. Chen fills it out, gets access within 48 hours. No budget approval needed for the basic research tier.

### Quote (representative, composite)

> "The field needs real-world operational data. Benchmarks tell you what a model can do in a test; they don't tell you how it fails when someone's actually building with it. MIR is the first place I've seen that data structured and available."

---

## 5. Persona 4: The LLM Provider Safety Engineer

### Profile

**Name:** Jordan
**Age:** 29
**Role:** Safety Engineer / Reliability Engineer / Red Team Lead
**Organization:** Mid-tier LLM provider (xAI, Mistral, Cohere, Databricks, or equivalent)
**Team size:** 5-15 person safety/reliability function

### Day-to-Day Reality

Jordan's job is to find ways their models fail before users do. They run red team evaluations, build internal evaluation benchmarks, review support escalations, and try to synthesize failure patterns into model improvement recommendations. They report to a VP of Engineering or a Chief AI Officer.

Their frustration: internal feedback data is messy. Users submit thumbs-down feedback that isn't actionable. Support tickets describe symptoms but not root causes. Red team coverage is good for the failure modes they know to test for — but production users keep finding failure modes they didn't anticipate.

Jordan has been thinking for months that some kind of structured community feedback would be genuinely valuable. They've looked at the AIID but it doesn't cover operational failures at the level they need.

### Technical Profile

- Strong ML/NLP background
- Runs evaluations using LM-eval-harness, HELM, and internal frameworks
- Reads AI safety literature; attends Alignment Forum; follows Redwood Research work
- Internally advocates for more external feedback collection
- Has budget authority up to ~$50,000; decisions over $100K need VP approval

### Goals

- Find and fix model failure modes before they damage providers' reputation or customer systems
- Build internal business case for external failure data acquisition
- Demonstrate to product and leadership that reliability improvements are data-driven

### Pains

- Internal feedback is noisy and unstructured
- Community-sourced failures are valuable but scattered across forums
- Hard to build business case for data acquisition when data quality is unknown
- Long internal approval process for external data purchases

### What MIR Gives Jordan

- **Structured failure telemetry** — Incidents classified by failure type, severity, context, and model version
- **Pattern analysis** — Aggregate view of their model's failure profile by category and severity
- **Version comparison** — Compare incident rates before and after model updates to validate improvements
- **External business case** — "Community-reported structured failures" is a credible data source for internal advocacy

### How Jordan Discovers MIR

- MIR publishes a scorecard that includes data about Jordan's company's model
- Jordan finds MIR via GitHub or HN while searching for developer feedback on their model
- AI safety community Slack or Discord mentions MIR
- Direct outreach from MIR to safety teams at major providers

### Decision Process

Jordan advocates internally. The process:
1. Jordan evaluates MIR data quality (requests sample data to review)
2. If sample looks valuable, builds internal business case
3. Gets buy-in from VP (requires 1-2 internal meetings)
4. Legal review of data licensing terms
5. Contract signed at Tier 2 pricing ($75,000/year)

**Timeline:** 90-180 days from discovery to contract.

---

## 6. Persona 5: The AI Policy Officer

### Profile

**Name:** Amelia
**Age:** 42
**Role:** Senior Policy Advisor / AI Regulatory Affairs Director
**Organization:** EU member state digital regulator, NIST AI program, FTC tech team, or equivalent government body
**Background:** Law + technical policy; 15 years in digital regulation

### Day-to-Day Reality

Amelia is writing the implementation guidance for AI Act Article 73 (serious incident reporting). She needs to specify what an "incident" is, what information must be reported, and where it gets reported. She's talking to industry stakeholders, academics, and other governments.

Her problem: she's writing requirements for infrastructure that doesn't exist. She can write "operators must report AI incidents" but without a registry to receive those reports, it's vapor.

### Technical Profile

- Understands technology without being a developer
- Reads policy documents, legal analysis, academic research
- Network includes other regulators, industry associations, academic advisors
- Works on 2-5 year policy timelines

### Goals

- Build workable AI incident reporting infrastructure before enforcement deadlines
- Create requirements that industry can realistically comply with
- Not build duplicative infrastructure if something already exists that works

### Pains

- Writing requirements without implementation infrastructure
- Information asymmetry with AI providers who understand their own systems better than regulators do
- Slow government procurement and technology adoption processes
- Pressure to act quickly on AI regulation when consensus doesn't exist

### What MIR Gives Amelia

- **Reference taxonomy** — MIR's incident classification framework is a starting point for regulatory definitions
- **Existing infrastructure** — MIR's registry can fulfill or inform incident reporting requirements
- **Independent data** — Community-sourced, not provider-reported — the kind of independent data regulators need
- **Formal relationship pathway** — MOU or data sharing agreement between MIR and regulatory body

### How Amelia Discovers MIR

- MIR presents at an AI governance conference or EU workshop
- MIR's taxonomy referenced in an academic paper that Amelia reads
- A colleague in another regulatory body mentions MIR
- Direct outreach from MIR to AI policy contacts

### Decision Process

Government decisions are slow and multi-stakeholder. Amelia's engagement with MIR progresses through:
1. Informal conversation about MIR's approach (conference or meeting)
2. Formal written request to MIR for documentation of methodology and governance
3. Internal legal review of MOU possibility
4. Multi-stakeholder consultation within the regulatory body
5. MOU or formal engagement agreement

**Timeline:** 12-24 months from discovery to formal relationship.

---

## 7. Persona Priority and Sequencing

### Year 1 Priority

| Priority | Persona | Why |
|---|---|---|
| 1 | Marcus (Individual Developer) | Data generators; drives registry value; drives enterprise discovery |
| 2 | Priya (Enterprise) | Year 1 revenue; validates enterprise product; provides credibility signal |
| 3 | Dr. Chen (Researcher) | Credibility; validates methodology; creates academic publications |

### Year 2 Priority

| Priority | Persona | Why |
|---|---|---|
| 1 | Jordan (Provider) | Largest revenue per deal; validates independence; registry has sufficient scale |
| 2 | Amelia (Regulatory) | Long-term positioning; regulatory adoption creates mandatory demand |

### Product-Persona Mapping

| Product Feature | Marcus | Priya | Dr. Chen | Jordan | Amelia |
|---|---|---|---|---|---|
| CLI tool | Primary | Secondary | Secondary | Research | Aware |
| Public registry search | Primary | Secondary | Primary | Secondary | Secondary |
| Enterprise API | — | Primary | — | — | — |
| Research data license | — | — | Primary | — | — |
| Provider data feed | — | — | — | Primary | — |
| Model scorecards | Secondary | Primary | Secondary | Primary | Secondary |
| Compliance docs | — | Primary | — | — | Primary |
| Regulatory MOU | — | — | — | — | Primary |

---

*Related documents: 06_Value_Proposition_Canvas.md | 05_Customer_Journey_Map.md | ../01_Foundation/09_Unique_Selling_Proposition.md*
