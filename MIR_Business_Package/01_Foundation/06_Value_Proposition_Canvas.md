# MIR — Model Incident Registry
## Value Proposition Canvas

**Document:** 06_Value_Proposition_Canvas.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Framework Overview](#1-framework-overview)
2. [Segment A: Individual AI Developers](#2-segment-a-individual-ai-developers)
3. [Segment B: Enterprise AI Teams](#3-segment-b-enterprise-ai-teams)
4. [Segment C: LLM Providers](#4-segment-c-llm-providers)
5. [Segment D: AI Safety Researchers](#5-segment-d-ai-safety-researchers)
6. [Segment E: Regulators](#6-segment-e-regulators)
7. [Value Fit Summary](#7-value-fit-summary)

---

## 1. Framework Overview

The Value Proposition Canvas maps the relationship between what MIR offers (the value map) and what each customer segment actually experiences (the customer profile). Strong product-market fit happens when the value map directly addresses the jobs, pains, and gains in the customer profile.

For each segment, this document identifies:
- **Jobs to be done** — What the customer is trying to accomplish
- **Pains** — Frustrations, obstacles, and risks they face doing those jobs
- **Gains** — Outcomes and benefits they want
- **Pain Relievers** — How MIR eliminates or reduces their pains
- **Gain Creators** — How MIR helps them achieve desired outcomes
- **Products and Services** — The specific MIR features that create this value

---

## 2. Segment A: Individual AI Developers

### Customer Profile

**Jobs to be done:**
- Build working software using AI coding agents (Claude Code, Cursor, Aider, etc.)
- Understand whether a model failure they experienced is isolated or widespread
- Choose which AI models and tools to use for their projects
- Debug AI-related failures and find workarounds
- Stay informed about model quality changes between versions

**Pains:**
- When AI agents ignore explicit instructions, there's no structured way to report it or know if it's a known issue
- Model quality regressions between versions are invisible — the model just starts working worse with no warning
- Debugging AI failures is hard when you can't tell if the problem is your prompt, your setup, or the model itself
- No institutional memory exists for AI model failures — every developer re-discovers the same issues independently
- The knowledge about AI model problems is scattered across Reddit, Discord, Twitter, and GitHub issues with no structure or persistence
- Feeling powerless when a major AI provider ships a worse model — no accountability mechanism

**Gains:**
- Quickly determine if a model failure is known (saves hours of debugging)
- Report an incident and get something back (a MIR-ID, public validation)
- Use aggregate data to make better model selection decisions
- Feel like there's a real accountability mechanism when AI tools break things
- Be part of a community that's improving AI reliability through collective action

### Value Map

**Pain Relievers:**
- `mir report` — submits a structured incident in 30 seconds with no account required. Turns a private frustration into a public record.
- MIR-ID — every incident gets a permanent reference number. "I submitted MIR-2026-00247" is something real.
- Registry search — before spending hours debugging, check if the behavior is a known issue with a MIR record.
- Anonymous submission — no risk of professional consequences for reporting a problem with a tool your team uses.
- Passive monitoring mode — the tool can flag potential incidents automatically without requiring manual submission.

**Gain Creators:**
- Model quality scores derived from aggregate community data — know which models are currently reliable in production before deploying them.
- "Incident history" for any model — see how reliability has changed between versions.
- Community knowledge base — benefit from what other developers have documented.
- Contribution recognition — submitted incidents become part of a public good. Your report contributes to MIR's scorecards and potentially to model improvement.

**Products and Services:**
- CLI tool (free, MIT license) with integrations for all major AI coding agents
- Public registry with search and filter by model, provider, failure type, severity, date range
- MIR Model Scorecards (public, free)
- Incident feed (RSS/webhook) for models you're monitoring

---

## 3. Segment B: Enterprise AI Teams

### Customer Profile

**Jobs to be done:**
- Select AI models for production deployment (procurement decisions worth $50K-$5M/year)
- Monitor deployed LLMs for quality regressions and unexpected behavior
- Maintain compliance documentation as AI regulations come into effect
- Brief internal stakeholders (legal, risk, executive) on AI system reliability
- Manage vendor relationships with AI providers from an informed position

**Pains:**
- Only quality data available for model selection comes from the vendors being evaluated — obvious conflict of interest
- No early warning system when a model they're running in production starts failing in new ways
- EU AI Act compliance requirements are real and the infrastructure to meet them doesn't exist yet
- Legal and risk teams don't trust AI deployments without third-party validation
- Hard to push back on provider pricing or contract terms without independent performance data
- Internal AI failures create liability exposure if there's no documentation of due diligence in model selection

**Gains:**
- Third-party, independent validation of model quality for procurement decisions
- Early warning of regressions in production before they become customer-facing incidents
- Ready-made compliance documentation that satisfies legal review
- Defensible, documented reasoning for model selection decisions
- Negotiating leverage with AI providers based on independent performance data

### Value Map

**Pain Relievers:**
- MIR API with real-time incident feeds for specific models — get alerted when new incidents are reported for the model you're running in production.
- Independent model quality scores — cite MIR scorecard in procurement documentation, not just vendor benchmarks.
- Structured compliance reports formatted for EU AI Act requirements — eliminate months of compliance infrastructure buildout.
- Third-party validation layer — legal and risk teams can reference an independent registry, not just provider documentation.

**Gain Creators:**
- Custom model monitoring dashboards — track the specific models in your stack with tailored alerting thresholds.
- Quarterly model quality trend reports — see reliability trajectories over time, not just point-in-time snapshots.
- API access to full incident dataset for internal risk modeling.
- Formal MIR relationship — enterprise customers can co-author incident reports with MIR attribution for internal documentation.

**Products and Services:**
- MIR Enterprise API — real-time incident feeds, model quality scores, bulk data export
- MIR Compliance Package — structured EU AI Act incident reporting documentation
- Custom model monitoring — tracking specific models in a customer's production stack
- Enterprise support SLA — 4-hour response time, dedicated technical contact

**Pricing:** $500–$10,000/month depending on tier

---

## 4. Segment C: LLM Providers

### Customer Profile

**Jobs to be done:**
- Improve model quality between releases
- Understand how their models fail in real-world production environments (vs. benchmark environments)
- Demonstrate commitment to safety and transparency (market and regulatory positioning)
- Respond to regulatory requirements for incident reporting and transparency

**Pains:**
- Internal feedback is unstructured (support tickets, flagging buttons) and doesn't provide systematic failure patterns
- Red team evaluations don't capture the diversity of real-world production deployments
- Benchmark performance doesn't predict operational failure rates
- Regulatory requirements for transparency are unclear and growing
- Negative press about model quality issues is hard to counter without structured data
- No systematic way to compare their model's failure profile against competitors' to prioritize improvement areas

**Gains:**
- Structured failure telemetry from thousands of independent deployments — the data they can't collect themselves
- Pattern recognition for failure categories to prioritize model improvement work
- Ability to demonstrate responsiveness to community-reported failures
- Data to inform internal red team and evaluation priorities
- Proactive compliance positioning ahead of regulatory requirements

### Value Map

**Pain Relievers:**
- Structured incident feeds specific to their models — de-identified, taxonomy-classified reports from real-world deployments, not synthetic evaluations.
- Pattern analysis — MIR aggregates incidents by failure type, so providers can see "directive violation incidents are 40% of our reports, concentrated in agentic deployments" rather than sifting through unstructured feedback.
- Version-comparative data — compare incident rates between model versions to validate that a new release is actually better in production.

**Gain Creators:**
- Failure pattern reports — quarterly structured analysis of their model's incident profile.
- Taxonomy consultation — participate in developing the language used to describe failures in their models (without controlling what gets published).
- Transparency signal — providers who engage with MIR data can note this publicly. "We use community incident reports from MIR to improve model reliability" is a credible statement.
- Regulatory compliance data — structured incident data in formats compatible with emerging requirements.

**Products and Services:**
- Provider Data License — structured incident feed for their models, updated in near-real-time
- Provider quarterly reports — taxonomy-classified analysis of their incident profile
- Taxonomy working group participation — advisory (non-governance) input on incident classification standards

**Pricing:** $50,000–$250,000/year

---

## 5. Segment D: AI Safety Researchers

### Customer Profile

**Jobs to be done:**
- Study how AI models fail in real-world conditions
- Publish research that advances understanding of AI reliability and safety
- Build evaluation frameworks that go beyond standard benchmarks
- Influence policy and standards development with empirical evidence

**Pains:**
- Benchmark datasets are designed by providers to show their models favorably
- Real-world failure data from production deployments is proprietary and not shared
- Research on AI safety tends to focus on theoretical alignment problems rather than operational failures
- No standardized taxonomy exists for describing AI model failures — every research group invents their own vocabulary
- Hard to get large-scale, reproducible datasets of AI model failures
- Disconnect between academic AI safety research and the practitioner experience of AI tools

**Gains:**
- A large, structured, real-world dataset of AI model operational failures
- Standardized taxonomy that enables cross-study comparisons
- Connection to the practitioner community experiencing and reporting failures
- Citeable, persistent incident records (not ephemeral forum posts)
- Data for evaluating whether AI safety interventions actually improve real-world reliability

### Value Map

**Pain Relievers:**
- Full dataset access via research license — the complete registry available for download and analysis.
- Standardized taxonomy — a common vocabulary for describing failures that enables comparison across time, models, and deployment contexts.
- Persistent, citable incidents — every incident has a MIR-ID and a stable URL. Research papers can cite specific incidents.
- Practitioner community access — MIR's developer community is a natural population for survey research and qualitative follow-up.

**Gain Creators:**
- First-of-its-kind operational failure dataset — research using this data addresses a genuine gap in the field.
- Longitudinal analysis capability — track how model failure rates change over time as new versions are released.
- Cross-provider comparison — compare failure profiles across Anthropic, OpenAI, Google, and others using consistent taxonomy.
- Co-publication opportunities — MIR welcomes co-authored research that uses registry data.

**Products and Services:**
- Research Data License — full dataset access for academic and non-commercial research
- Academic partnership program — institutional agreements with universities
- Data export API — bulk downloads in JSON and CSV formats
- Community forum — connection to developer reporters for research follow-up

**Pricing:** $0 for individual researchers; $500/year for institutional access

---

## 6. Segment E: Regulators

### Customer Profile

**Jobs to be done:**
- Enforce AI accountability requirements (EU AI Act, US executive orders, UK CMA oversight)
- Build evidence base for further AI regulation
- Understand systemic AI failure patterns across industries and providers
- Establish reporting infrastructure before enforcement deadlines
- Respond to public incidents involving AI systems with credible investigation data

**Pains:**
- Writing incident reporting requirements without the infrastructure to receive reports
- Relying on self-reporting by AI providers for safety incidents — obvious conflict of interest
- No independent data source for understanding AI system failure rates and patterns
- International coordination on AI standards is slow and fragmented
- Technical complexity of AI systems creates information asymmetry with the companies being regulated

**Gains:**
- Ready-made incident reporting infrastructure that satisfies their requirements
- Independent, community-validated data that doesn't rely on provider self-reporting
- Structured data in standard formats for regulatory analysis
- Credible reference standard they can point to in policy documents

### Value Map

**Pain Relievers:**
- MIR as reference standard — regulators can reference MIR taxonomy and MIR-IDs in AI Act compliance requirements, rather than building taxonomy from scratch.
- Government/regulatory access tier — structured access to aggregate incident data for enforcement analysis.
- Formal relationship — MIR can enter into MOUs with regulatory bodies for data sharing and collaboration.

**Gain Creators:**
- Independent validation layer — MIR incident data comes from the developer community, not the providers being regulated.
- Taxonomy as regulation input — MIR's classification framework can inform how regulators define "incident" in their requirements.
- Infrastructure head start — rather than building reporting infrastructure from zero, regulators can work with existing MIR infrastructure.

**Products and Services:**
- Government/regulatory access — formal data sharing agreements
- Structured export formats compatible with regulatory requirements
- Advisory relationship — MIR participates in relevant working groups and standard-setting bodies

**Pricing:** Government access is typically negotiated via MOU or intergovernmental agreements. Possible federal grant relationship in Year 2+.

---

## 7. Value Fit Summary

| Segment | Top Pain Addressed | Top Gain Created | Revenue Tier | Fit Strength |
|---|---|---|---|---|
| Individual Developers | No place to report failures; failures are invisible | Community knowledge base; accountability mechanism | Free | Very Strong |
| Enterprise Teams | No independent quality data for decisions | Third-party validation; compliance documentation | $500-$10K/mo | Strong |
| LLM Providers | No real-world failure telemetry | Structured failure patterns for model improvement | $50K-$250K/yr | Strong |
| Researchers | No structured real-world failure dataset | First operational failure dataset; standard taxonomy | $0-$500/yr | Very Strong |
| Regulators | No infrastructure for incident reporting requirements | Ready-made reporting infrastructure; independent data | MOU/Grant | Medium (Long-term) |

The strongest value fits are with individual developers (who generate the data) and researchers (who validate the method). Enterprise and provider value is high but depends on registry scale — the data becomes more valuable as the incident volume grows. Regulatory value is real but requires time to develop relationships and integrate into policy processes.

---

*Related documents: 04_Problem_Solution_Framework.md | 05_Business_Model_Canvas.md | 09_Unique_Selling_Proposition.md | ../02_Market_Research/04_Customer_Personas.md*
