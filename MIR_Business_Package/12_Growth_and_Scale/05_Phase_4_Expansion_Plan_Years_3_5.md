# Model Incident Registry (MIR)
## Phase 4 Expansion Plan: Years 3-5
### Becoming the Standard

---

**Document Classification:** Internal Strategic Planning
**Version:** 1.0
**Status:** Active
**Maintained By:** Executive Team

---

## Table of Contents

1. [Phase 4 Vision](#1-phase-4-vision)
2. [Scale to 10M+ Submissions](#2-scale-to-10m-submissions)
3. [Global Presence](#3-global-presence)
4. [Government and Regulatory Integration](#4-government-and-regulatory-integration)
5. [Standards Body Leadership](#5-standards-body-leadership)
6. [Enterprise Product Maturity](#6-enterprise-product-maturity)
7. [Research Program](#7-research-program)
8. [Financial Independence](#8-financial-independence)
9. [Organizational Maturity](#9-organizational-maturity)
10. [Success Metrics at Year 5](#10-success-metrics-at-year-5)

---

## 1. Phase 4 Vision

The CVE/NVD comparison gets used a lot in MIR's early pitch materials, and it's worth thinking carefully about what that comparison actually implies.

The National Vulnerability Database took about seven years from its 1999 launch as a NIST pilot to become genuinely foundational infrastructure for the security industry. By 2006, no serious enterprise security program operated without CVE integration. It was cited in regulatory guidance, embedded in procurement requirements, and used as the default reference in security research. Today, decades later, its role is so entrenched that the security industry couldn't function without it.

The same trajectory is what Phase 4 is building toward for AI model behavior. By year 5, the question should not be "why should we check MIR?" but "why haven't you checked MIR?" That shift, from something you consult proactively to something you'd need to justify not consulting, is what becoming the standard actually means.

Concretely, by year 5:

Every major AI provider actively monitors their MIR incident count as a product quality metric, the same way they monitor user retention or API latency. A spike in MIR incidents triggers an internal investigation. A declining incident rate is a metric they publicize.

Regulatory bodies in multiple jurisdictions reference MIR data in published guidance, enforcement actions, and rulemaking. EU AI Act conformity assessments for high-risk systems include MIR incident history as a required disclosure. NIST references MIR's taxonomy in the AI Risk Management Framework.

Enterprise procurement teams include MIR scores and incident histories in AI vendor RFPs. Vendors provide MIR data as part of their security and trust documentation, alongside SOC 2 reports and penetration test results.

10M+ submissions in the registry, spanning text, code, image, audio, and multimodal incidents, from individual developers and automated enterprise pipelines across 30+ countries.

A self-sustaining financial model that doesn't depend on any grant, any provider, or any donor. Endowment fund started. Annual operating budget of $5-8M funded primarily through earned revenue.

Getting there requires executing across several dimensions simultaneously. This document covers each.

---

## 2. Scale to 10M+ Submissions

The jump from 1M to 10M submissions requires a fundamentally different collection model than what drove growth from 0 to 1M. At 1M, the primary sources are individual developers and enterprise pipelines. At 10M, you need additional sources: provider-submitted data, academic research outputs, and automated frameworks that generate structured incident data as a byproduct of normal development.

### Provider-Submitted Data

The most significant new submission source in Phase 4 is AI providers submitting their own data. This sounds counterintuitive; why would a provider voluntarily submit incidents about their own models?

The answer is that voluntary submission is in their interest, for several reasons. Providers who submit their own test results can control the narrative around known issues (we know about this, here's how we're addressing it). Providers who submit get access to comparative data (how does our incident rate compare to the category average?). And as MIR becomes embedded in enterprise procurement, providers who don't participate are at a disadvantage.

The model for provider submission: providers run their own internal evaluations and red-teaming exercises, then submit structured incident data from those exercises to MIR. MIR validates the submissions against its taxonomy, publishes them, and credits the provider as the submitter. This is not the same as MIR vouching for the provider's safety claims. It's MIR publishing what the provider found in its own testing.

Provider submissions require a specific variant of the incident schema (one that captures whether the incident was found in testing or production, and includes the model version and internal identifier). The technical work for this schema extension happens in Phase 3, with the first provider partnerships launching in Phase 4.

By year 5, the goal is data submission agreements with at least five major AI providers. These agreements are not exclusive or commercial. They're data contribution agreements similar to what open-source projects use for code contributions.

### Academic Research as a Submission Source

A significant volume of AI safety and alignment research produces structured data about model failures. Currently, that data lives in research papers, GitHub repositories, and evaluation benchmark datasets. None of it flows into MIR automatically.

The academic integration program works in two directions. First, MIR provides a submission API that research teams can use to submit incidents from their evaluations directly, with proper attribution to the originating research. Second, MIR's research team actively works with published papers to extract and structure incidents from their findings, with the original authors' involvement.

By year 5, the goal is partnerships with the major AI evaluation teams at academic institutions: Stanford CRFM, MIT CSAIL AI groups, Carnegie Mellon, Oxford's Future of Humanity Institute (now reorganized as Centre for the Governance of AI), and their equivalents. Each of these groups produces substantial incident data annually.

The benefit to academic teams: their research findings become part of the permanent, searchable incident record, increasing the reach and citation value of their work. MIR is credited as the venue for structured publication of incident data.

### Coverage Expansion Across Modalities

At 1M submissions (end of Phase 3), coding and text incidents dominate the registry. Phase 4 brings all modalities to meaningful representation:

**Audio generation incidents.** Speech synthesis failures (wrong phoneme rendering, prosody failures, speaker leakage between runs), voice cloning detection failures, audio deepfakes that passed integrity checks. The schema for audio incidents includes the prompt, the model and version, the output audio file hash, and the failure classification.

**Video generation incidents.** Temporal consistency failures, prompt adherence failures across frames, safety violations in generated video. Video incidents have significant storage implications (addressed in the infrastructure section), but they're increasingly important as video generation becomes a significant commercial use case.

**Multimodal incidents.** Failures that span modalities: vision-language models that misinterpret images, text-to-image models where the generated image contradicts the prompt in subtle ways, multimodal reasoning failures. These incidents require a richer schema because the input and output are not the same type.

**Agentic system incidents at scale.** By Phase 4, AI agents handling multi-step tasks are common in enterprise settings. Incidents involving agents are structurally complex: they involve sequences of actions, intermediate states, and failures that only manifest after several steps. MIR's agentic incident schema (developed in Phase 3) matures in Phase 4 to capture the full complexity of these failures.

### Automated Framework Integration

The highest-volume submission source in Phase 4 is automated framework integration. This means the tools and frameworks that developers use to build AI-powered systems include MIR submission as a native capability.

Specific integration targets:
- **LangChain and LangGraph**: native MIR middleware for agentic pipelines
- **LlamaIndex**: incident capture for RAG systems
- **Vercel AI SDK**: incident reporting built into the streaming UI layer
- **Modal and similar serverless ML platforms**: incident capture at the infrastructure layer
- **Major cloud provider AI SDKs**: AWS Bedrock, Google Vertex AI, Azure OpenAI Service

At this level of integration, a developer who builds an AI feature using any of these frameworks automatically gets incident capture without configuring anything separately. The first incident from their application is submitted to MIR the moment there's a failure meeting the submission criteria.

This is the model that makes 10M submissions achievable: not more developers consciously filing reports, but more incidents captured automatically from a larger installed base.

### Data Quality at 10M Scale

At 10M submissions, the automated quality pipeline must handle 25,000-40,000 new submissions per day without human review being the bottleneck. The quality controls from Phase 3 scale through:

A more sophisticated ML-based classifier that's been trained on three years of human-validated incident data. The false positive rate (accepting low-quality submissions) and false negative rate (rejecting legitimate incidents) are both below 2% based on continuous validation against the human-reviewed sample.

A tiered publication pipeline: submissions from high-reputation sources (established enterprises with track records, academic institutions with formal data agreements, providers with submission agreements) are published faster with minimal queue time. New submitters go through a slightly longer automated review before publication.

Batch deduplication runs hourly, identifying duplicate or near-duplicate submissions and clustering them rather than publishing them as separate incidents.

---

## 3. Global Presence

MIR's global expansion strategy is covered in full in the Geographic Expansion Strategy document (06_Geographic_Expansion_Strategy.md). This section focuses on what global presence means for the overall Phase 4 strategy.

### The Chapter Model

By year 5, MIR operates through semi-autonomous regional chapters. Each chapter handles:
- Local regulatory engagement in their jurisdiction
- Regional language support for submissions and documentation
- Local community building and developer outreach
- Regional advisory board maintenance
- Local fundraising and grant applications

Chapters are not separate non-profits; they're operational units of MIR with their own identifiable leadership and regional budgets. They operate under the MIR brand and follow global standards for data quality and methodology. They have their own governance (regional board of advisors) with oversight from the MIR parent board.

Target chapter launches:
- **EU/Brussels**: month 15-18 (early; EU regulatory environment demands it)
- **UK**: month 18-24
- **Canada**: month 24-30
- **Singapore (APAC hub)**: month 28-36
- **Japan**: month 36-48
- **Australia**: month 36-48

### What Each Chapter Needs to Operate

A chapter isn't just a person in a region. It needs:
- A local executive or director (full-time, employed by or contracted to MIR)
- A local advisory board (5-8 people, volunteer)
- A legal entity or formal registration where required for local operations
- Data residency compliance for locally-submitted incidents
- Localized CLI tool documentation
- Local financial accounts and reporting

The parent org provides: technology infrastructure, brand standards, training, methodological guidance, and financial support during the startup period for each chapter.

### Why Global Coverage Makes the Registry More Valuable

This isn't just about geographic reach. Models behave differently across languages and cultural contexts. A model trained heavily on English data may have systematically different error rates in Japanese or Arabic. These differences only show up in the incident data if MIR has significant submission volume in those languages.

A registry that's 95% English-language incident data is a registry that tells a partial story. A truly global registry surfaces model behavior patterns that no single-market registry could catch. That's a research contribution, not just a growth metric.

---

## 4. Government and Regulatory Integration

By year 5, MIR should be cited in regulatory documents, used in enforcement analysis, and formally engaged with at multiple levels of government in multiple jurisdictions. This section describes what that looks like specifically.

### EU AI Act Integration

The EU AI Act creates mandatory incident reporting for serious incidents involving high-risk AI systems. As of phase 4, the implementing regulations define the format and process for those reports. MIR's goal: become the structured format that organizations use to meet this requirement.

The specific integration scenario: an organization deploying a high-risk AI system experiences a serious incident. Under the EU AI Act, they must report it to the relevant national competent authority within 72 hours. They also submit a structured version to MIR (which is the de facto standard format). The national authority and MIR receive consistent, structured data. The organization has met both their regulatory obligation and contributed to the public record.

This integration doesn't require a regulatory mandate. It works if MIR's format is good enough that regulators voluntarily recommend it, and if organizations find it easier to use one structured format for both purposes. The regulatory engagement work in Phase 3 is designed to create exactly this situation.

By year 5, MIR has formal data-sharing relationships with at least three EU national competent authorities (the national bodies responsible for AI oversight in their countries). These relationships are structured as research data-sharing agreements, not regulatory arrangements.

### US Federal Government Engagement

The US regulatory picture for AI is more fragmented than the EU's. No single piece of comprehensive AI legislation has passed as of early 2026, and the enforcement landscape involves NIST, FTC, CISA, and various sector-specific regulators (OCC for banking, FDA for medical devices, FAA for aviation).

MIR's US government strategy targets three levels:

**NIST.** Formal recognition of MIR's taxonomy as a community resource in NIST's AI Risk Management Framework documentation. Active contribution to NIST's AI incident taxonomy standards work. Briefings for NIST staff on MIR's data. This is achievable by year 4.

**FTC.** The Federal Trade Commission has authority over unfair or deceptive AI practices. When an AI provider's model failures constitute consumer harm, that's FTC territory. MIR incident data is potentially relevant to FTC enforcement investigations. The goal: when the FTC opens an AI enforcement investigation, MIR is a resource they consult. This is built through relationships (policy staff at the FTC, not commissioners) and by making MIR's data useful for the specific questions FTC enforcement asks.

**CISA.** The Cybersecurity and Infrastructure Security Agency is increasingly involved in AI security. AI model behavior that creates security risks (prompt injection enabling system access, agent failures that expose data) is in CISA's purview. MIR's security-categorized incidents are relevant to CISA's threat landscape work.

**Congress.** By year 5, MIR should have testified before at least one relevant committee (written testimony is the minimum; in-person testimony is better). The goal is being the go-to resource for congressional staff when they need data on AI model behavior for hearings, briefings, and legislation drafting.

### Government Contracts

By year 5, MIR should be generating some revenue through government contracts for analysis. These are not classified projects. They're contracts for specific analytical work using MIR's incident data: "analyze incidents involving AI systems used in healthcare settings" or "produce a report on the incident profile of coding assistants used in government contractor environments."

Government contracts are slow to develop and heavily administrative. They require registration in SAM.gov, compliance with various federal procurement requirements, and patience with long contracting cycles. The Phase 4 budget includes staff time and legal fees for government contracting setup.

Revenue expectation from government contracts: $200-500K annually by year 5. Not a major revenue source, but valuable for the relationship-building it enables.

### Advisory Role in AI Safety Policy

By year 5, MIR's executive director and policy lead should be sought-after voices in AI safety policy discussions. Not as advocates for specific positions, but as people who know what AI models actually do in production at scale.

This advisory role is built through consistent, high-quality publication, through being present at the right venues (NIST workshops, AI safety conferences, congressional briefings), and through MIR's track record of getting things right. Every time MIR's data predicts a problem that later becomes a news story, MIR's reputation for analytical rigor grows.

---

## 5. Standards Body Leadership

Phase 3 is where MIR starts participating in standards bodies. Phase 4 is where MIR becomes a leader in those processes.

### From Contributor to Author

The shift from contributor to author in standards work is significant. A contributor submits comments and proposed text. An author is a named participant whose draft text forms the basis of the standard. Standards body leadership means MIR staff hold working group roles: chair, vice-chair, or editor of specific sections.

These roles don't come from political maneuvering. They come from sustained technical contribution and reputation. By the time Phase 4 is underway, MIR's three-plus years of active contribution to IEEE P3119 and ISO/IEC JTC 1/SC 42 should have established the organization's technical credibility well enough to support these roles.

### The Incident Taxonomy Standard

The specific standard MIR is working toward: an ISO or IEEE standard that formalizes AI incident taxonomy and reporting requirements. If MIR's taxonomy becomes the basis of this standard, it becomes the international reference for what an AI incident is, how it's classified, and how it's reported.

This doesn't mean the MIR taxonomy gets adopted unchanged. Standards work involves compromise. The realistic outcome: MIR's categories, severity levels, and key schema fields are recognizable in the final standard, even if the specific definitions and requirements are modified through the standards process.

By year 5, the goal is at least one published standard (or draft standard at final ballot stage) that incorporates MIR's taxonomy as its foundation.

### Certification Programs

Once a standard exists, certification programs follow. An AI provider or an AI-powered product can be assessed against the standard and receive a certification indicating conformance.

MIR is not a certification body. Running certifications requires accreditation, auditing infrastructure, and conflict-of-interest management that goes beyond MIR's core mission. But MIR can:

- Develop the assessment criteria based on the standard
- Partner with an accredited conformity assessment body (Bureau Veritas, BSI Group, or similar) to run actual certifications
- License the MIR methodology to the certification partner
- Publish certification results in the MIR registry

The certification program creates a revenue stream (licensing fees from the certification partner) without putting MIR in the business of auditing individual providers.

---

## 6. Enterprise Product Maturity

The enterprise API launched commercially in Phase 3. Phase 4 is where it matures into a full platform.

### On-Premises Deployment

Large enterprises and government contractors often can't use cloud-based SaaS for sensitive incident data. A deployment model where the enterprise runs MIR infrastructure within their own environment, against a private copy of the incident database (updated regularly from the public registry), addresses this.

On-prem deployment is technically complex and support-intensive. It's only viable as a product at Phase 4 scale, when the team has the engineering capacity to maintain multiple deployment models. The on-prem offering serves the highest-value enterprise accounts and government contractors.

Pricing for on-prem: $100,000-300,000/year depending on organization size and support level. This is a small number of accounts (10-20 by year 5) but significant revenue.

### GRC Tool Integration

Governance, risk, and compliance (GRC) tools are the systems large enterprises use to manage their risk and compliance programs. ServiceNow GRC, Archer, MetricStream, and OpenPages are the major platforms. By year 5, MIR has native integrations with at least two of these platforms, allowing enterprise risk teams to pull MIR incident data directly into their existing GRC workflows.

This integration makes MIR data actionable within enterprise risk management processes. An enterprise that uses ServiceNow GRC to manage its AI risk program can see MIR incident counts for the models they use as a risk metric alongside their other risk data.

### White-Label Version for AI Providers

An AI provider wants to give their enterprise customers visibility into incidents involving their models. They could send customers to MIR directly, but they might prefer a branded experience within their own product.

MIR offers a white-label version of the incident dashboard: the provider licenses MIR's data and display components, presents it within their own product UI, and credits MIR as the data source. The provider gets a compelling transparency feature. MIR gets data distribution, brand exposure to enterprise customers who might not have otherwise encountered MIR, and licensing revenue.

White-label licensing: $50,000-150,000/year per provider, depending on the scope of data licensed. By year 5, 3-5 providers on white-label agreements.

### Enterprise Revenue at Year 5

| Product | Accounts | Average ARR | Total ARR |
|---------|----------|-------------|-----------|
| Enterprise tier (cloud) | 500+ | $40,000 | $20,000,000 |
| Professional tier (cloud) | 2,000+ | $3,600 | $7,200,000 |
| On-premises deployment | 15 | $175,000 | $2,625,000 |
| White-label licensing | 4 | $100,000 | $400,000 |
| Government contracts | varies | varies | $400,000 |
| **Total Enterprise Revenue** | | | **~$30,625,000** |

These projections are for the high end of the range and assume continued strong growth in AI adoption and in MIR's market penetration. More conservative estimates have total enterprise revenue at $8-12M by year 5. Even the conservative estimate supports a fully self-sustaining organization.

---

## 7. Research Program

By year 5, MIR has an in-house research program that produces peer-reviewed academic publications, hosts visiting researchers, and runs an annual conference.

### In-House Research Team

The research team at year 5 consists of:
- Head of Research (PhD-level, 10+ years experience in ML or AI safety)
- Two to three Research Scientists (PhD or equivalent)
- Two Research Analysts (data analysis, statistical methods)

The research team's output:
- 4-6 peer-reviewed papers per year in top-tier venues (NeurIPS, ICML, FAccT, ACL)
- The annual "State of AI Model Behavior" report
- Quarterly incident data reports
- Ad-hoc research on emerging incident types

The research must be methodologically rigorous and independent. No paper should appear to advocate for specific providers or against specific models. The value is in the analysis of the data, not in the conclusions about what the data implies for policy or market share.

### Visiting Researcher Program

Academic researchers who study AI safety, alignment, or evaluation can apply for a visiting researcher position at MIR. The visiting period is 3-12 months. Visitors get access to MIR's full incident data (with appropriate IRB review and data sharing agreements), office space (for researchers near MIR's primary location), and MIR staff collaboration.

In exchange, MIR gets fresh research perspectives and publications that increase the organization's academic credibility. Visitors are expected to produce at least one publication or public research report during their time at MIR.

The visiting researcher program costs approximately $150,000-250,000/year (stipends, travel, facilities) and should produce 3-5 publications per year from visiting researchers.

### MIR Summit: Annual Conference

Starting in year 4, MIR hosts an annual conference: the MIR Summit. This is an in-person event focused on AI model behavior, incident analysis, and accountability. Not a general AI conference. Specifically focused on measurement, evaluation, and incident data.

Format: one full day, 400-600 attendees, single track with optional workshops. Speakers are researchers, practitioners, and policymakers working directly on AI accountability. No keynotes from AI provider executives unless they're presenting research data.

Revenue: conference ticket sales ($500-1,000 per attendee), sponsorships from organizations aligned with the mission (academic publishers, GRC tool vendors, AI safety organizations). The goal is cost-neutral, not a profit center.

Value: the Summit becomes a must-attend event for the AI accountability community. It's where MIR's annual report is released, where visiting researchers present their work, and where the community gathers to discuss what the incident data means.

### Research Grants

By year 5, MIR's endowment fund generates enough return to offer small research grants ($10,000-50,000) to academic teams working on AI incident taxonomy, evaluation methodology, or related topics. This is modest initially, but it creates relationships with academic researchers and positions MIR as a supporter of the broader research community, not just a recipient of academic goodwill.

---

## 8. Financial Independence

Year 5's financial model looks fundamentally different from the grant-dependent model of years 1-2.

### Revenue at Year 5

Conservative estimates (the actual year 5 run rate):

| Source | Annual Revenue |
|--------|---------------|
| Enterprise API (all tiers) | $8,000,000-12,000,000 |
| Foundation grants | $1,000,000-1,500,000 |
| Government contracts | $400,000-600,000 |
| Research consulting | $500,000-800,000 |
| White-label licensing | $400,000-600,000 |
| Conference and events | $200,000-400,000 |
| **Total** | **$10,500,000-15,900,000** |

This is the revenue range, not the spending authority. MIR is a non-profit. Surplus revenue goes into reserves and the endowment fund, not into distributions or executive compensation growth.

### Endowment Fund

Starting in year 3 (when reserves are sufficient to begin building an endowment), MIR deposits 10-15% of annual surplus into an endowment fund. By year 5, with 2-3 years of contributions and investment returns, the endowment should hold $2-5M.

The endowment is not for operations. It's insurance. It means that if enterprise API revenue dropped 50% in a bad year (a major market disruption, a competitor copying the model, a policy crisis), MIR could draw down endowment funds to maintain operations while adapting. An organization with a meaningful endowment is not dependent on any single revenue source.

Target endowment at year 5: $3-5M (providing roughly 6-9 months of operating expenses at the year 5 cost structure).

### Not Dependent on Any Single Source

The financial independence principle has a specific meaning: no single revenue source should exceed 30% of total revenue. If one source falls away (a major funder stops supporting, a key enterprise customer leaves), the organization survives without cutting core operations.

At year 5 revenue targets, enterprise API is the largest single source and should be approaching 60-75% of revenue. That exceeds the 30% principle. The mitigation: the enterprise API is many accounts, not a single customer. The largest single enterprise account should not exceed 5% of total revenue. Diversification is by account, not just by revenue category.

### Annual Budget at Year 5

Projected annual operating costs:

| Category | Annual Cost |
|----------|-------------|
| Personnel (30-50 people) | $5,000,000-7,000,000 |
| Infrastructure | $1,200,000-1,800,000 |
| Research program (visiting researchers, grants) | $500,000-800,000 |
| Annual Summit conference | $300,000-500,000 |
| Legal, compliance, IP | $300,000-500,000 |
| Travel and international engagement | $200,000-400,000 |
| Office and operations | $200,000-300,000 |
| Reserve contribution | $500,000-1,000,000 |
| **Total** | **$8,200,000-12,300,000** |

At the conservative revenue estimate of $10.5M and the high-end cost estimate of $12.3M, there's a potential shortfall. The scenario where this happens: enterprise API grows slower than projected (perhaps due to AI market disruption or competitive pressure from a provider-funded alternative). The mitigation is maintaining a 12-18 month operating reserve throughout Phase 4.

---

## 9. Organizational Maturity

A 30-50 person organization is qualitatively different from a 15-20 person one. Processes, governance, and culture all need to evolve.

### Org Structure at Year 5

```
Board of Directors (9-11 members)
│
Executive Director
│
├── COO
│   ├── Operations Manager
│   ├── Finance Manager
│   └── HR / People Operations
│
├── CTO
│   ├── Engineering (8-12 engineers)
│   ├── Data Engineering (3-4 engineers)
│   └── Infrastructure / DevOps (2-3 engineers)
│
├── Chief Research Officer
│   ├── Research Scientists (2-3)
│   ├── Research Analysts (2-3)
│   └── Visiting Researchers (variable)
│
├── VP of Policy and Regulatory Affairs
│   ├── Policy Lead (US)
│   ├── Policy Lead (EU)
│   └── Standards Engagement
│
├── VP of Product and Growth
│   ├── Product Management (2-3)
│   ├── Developer Relations (2)
│   └── Design (1-2)
│
├── VP of Enterprise
│   ├── Enterprise Success (3-4)
│   └── Partnerships (2)
│
└── Regional Chapter Directors (EU, UK, APAC, etc.)
```

### Board Composition

The board at year 5 should include:
- Independent directors with backgrounds in AI safety, technology policy, information security, and non-profit governance
- No board seats reserved for funders (this is a conflict of interest)
- No board seats for AI providers (a more serious conflict of interest)
- Geographic diversity reflecting MIR's global presence
- At least one director with financial/audit expertise
- At least two directors with deep technical AI expertise

Notable figures who would add credibility and substantive expertise: researchers from major AI safety organizations, former government officials with AI policy experience, senior technologists with credibility in the developer community. These are not names to drop; they're people who can actively contribute to governance decisions.

### Advisory Board

Separate from the board of directors, MIR maintains an advisory board of 15-20 individuals who provide expert input without governance responsibility. Advisory board members:
- Attend two meetings per year
- Are available for consultation on specific questions
- Can represent MIR at conferences and events
- Receive expenses but no compensation (consistent with non-profit norms)

The advisory board includes voices from academia, government, civil society, and the developer community. It's deliberately broader than the board of directors.

### Transparency and Reporting

A non-profit of MIR's scale and influence must be more transparent than a typical organization. By year 5:

- Annual report includes detailed financial statements (audited by an independent CPA firm)
- Conflict of interest policy published and strictly enforced
- Board meeting minutes published (with appropriate redactions for sensitive personnel or legal matters)
- Methodological decisions that affect what gets published or how it's classified are documented and disclosed
- Funding sources disclosed in full, including the amount from each major funder

This level of transparency is not just good governance. It's the foundation of the credibility that makes MIR's data trustworthy.

---

## 10. Success Metrics at Year 5

What does winning actually look like?

### The Metrics That Matter

**Submissions:** 10M+ total in the registry, with 30,000-50,000 new submissions per day. At least 30% of submissions are from automated pipelines (not manual individual submissions).

**Coverage:** All five modalities active (text, code, image, audio, video). Meaningful submission volume in at least 10 languages. Incidents from at least 30 countries.

**Registry quality:** Automated quality classifier achieves less than 2% false positive rate on a held-out human-validated sample. Provider validation rate (incidents where the relevant provider has confirmed, disputed, or marked resolved) above 40% for incidents involving major providers.

**Regulatory integration:** MIR data cited in at least 5 published regulatory documents across 3+ jurisdictions. Data-sharing agreements with at least 3 regulatory bodies. At least 1 standard incorporating MIR taxonomy in final or near-final draft.

**Enterprise adoption:** 500+ paying enterprise accounts. At least one Fortune 500 company using MIR incident data as an official input to their AI governance program. Demonstrated in an independently verifiable way (customer case study or public disclosure, not just internal claim).

**Provider engagement:** At least 5 major AI providers have formal data-sharing or submission agreements with MIR. Provider incident rates are being actively monitored by the providers themselves.

**Financial:** Total revenue above $10M annually. Enterprise API accounts for the majority of revenue. 18+ month operating reserve. Endowment fund at $3M+. No single revenue source above 30% of total.

**Organizational:** 30-50 person team. Executive Director recognized as a leading voice in AI accountability (measured by: invited to testify before legislative bodies, cited in major press coverage, invited to speak at relevant conferences). MIR Summit attendance at 400+ with waitlist.

### What "Standard" Actually Means

The hardest metric to define is the most important one: has MIR become the standard?

Here's the test: when a major AI provider ships a model update that causes a significant increase in incidents of a particular type, and a reporter or regulator is investigating it, do they go to MIR to look at the data? Not because someone told them to, but because that's the obvious place to check?

If the answer is yes for the majority of AI accountability questions that arise in public discourse, research, and regulatory proceedings, MIR has become the standard. That's the year 5 definition of success.

---

*Cross-references:*
- *04_Phase_3_Scale_Plan_Months_19_36.md - Phase 3 foundation this plan builds on*
- *06_Geographic_Expansion_Strategy.md - Full international chapter and expansion plan*
- *12_Long_Term_Vision.md - Beyond year 5*

---

*MIR is an independent 501(c)(3) non-profit. The Model Incident Registry operates without commercial interest in AI model performance outcomes.*
