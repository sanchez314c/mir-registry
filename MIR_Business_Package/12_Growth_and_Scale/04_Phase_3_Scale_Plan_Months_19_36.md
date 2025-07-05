# Model Incident Registry (MIR)
## Phase 3 Scale Plan: Months 19-36
### Scaling to 1M Submissions and Institutional Credibility

---

**Document Classification:** Internal Strategic Planning
**Version:** 1.0
**Status:** Active
**Maintained By:** Executive Team

---

## Table of Contents

1. [Phase 3 Overview](#1-phase-3-overview)
2. [Submission Scale Strategy: 100K to 1M](#2-submission-scale-strategy-100k-to-1m)
3. [Regulatory Engagement Strategy](#3-regulatory-engagement-strategy)
4. [Enterprise API Commercial Launch](#4-enterprise-api-commercial-launch)
5. [Infrastructure at Scale](#5-infrastructure-at-scale)
6. [Second Annual Report and Ongoing Publications](#6-second-annual-report-and-ongoing-publications)
7. [Standards Body Participation](#7-standards-body-participation)
8. [Team Scaling](#8-team-scaling)
9. [Financial Sustainability](#9-financial-sustainability)

---

## 1. Phase 3 Overview

By month 36, MIR should be a different organization than it was at month 18. Not just bigger, but more embedded in the infrastructure of how AI accountability works.

The month 36 target state:

- **1 million+ total submissions** in the registry, spanning coding agents, content generation, reasoning failures, and image generation
- **Regulatory bodies citing MIR data** in published guidance, rulemaking proceedings, and enforcement actions. At minimum, referenced by the EU AI Office and NIST
- **Enterprise API generating revenue** sufficient to cover 40% or more of operating costs
- **15-20 person team** with dedicated roles in policy, data engineering, partnerships, and research
- **Recognized authority** status: when a major AI model ships a bad update, journalists, policymakers, and developers all check MIR first

The jump from Phase 2 to Phase 3 is qualitative, not just quantitative. At 100K submissions you're a useful tool. At 1M submissions you're infrastructure. The work in months 19-36 is about crossing that threshold deliberately.

### What Phase 3 Is Not

Phase 3 is not about becoming a lobbying organization. MIR's credibility depends entirely on its independence. Taking positions on specific AI legislation, campaigning for or against particular providers, or accepting funding from sources that create conflicts of interest would undermine everything the registry has built.

Phase 3 is also not about chasing growth for its own sake. 1M submissions matters because it provides statistical confidence in the analysis, not because the number looks impressive in press releases. Every submission strategy should be evaluated by data quality, not volume alone.

### Key Risks in Phase 3

The risks in this phase are different from Phase 1 and 2. The existential risks (nobody uses it, nobody trusts it) are mostly behind us by month 19. The Phase 3 risks are:

- **Regulatory capture**: a government relationship that compromises editorial independence
- **Provider capture**: enterprise revenue from AI providers creating conflict of interest
- **Technical debt accumulation**: scaling a system that wasn't designed for 1M submissions
- **Mission drift**: expanding into adjacent areas that dilute focus

Each of these gets a specific mitigation in the sections below.

---

## 2. Submission Scale Strategy: 100K to 1M

Getting from 100K to 1M submissions requires a different approach than getting from 0 to 100K. The first 100K came primarily from individual developers who consciously chose to report incidents. That model doesn't scale to 1M.

### Automated Collection as the Primary Channel

By month 19, MIR needs automated collection to be the dominant submission pathway. This means incidents are captured and submitted without requiring a developer to stop what they're doing and manually file a report. The manual pathway remains, but it's no longer the growth engine.

Automated collection happens at several levels:

**CI/CD pipeline integration.** When a test fails in a way that implicates AI-generated code, the CI system captures the incident and submits it to MIR automatically. The developer consents at the repository level (typically at tool setup), not per-incident. The MIR GitHub Action handles this. By month 19, this action should be in the top 1,000 most-used GitHub Actions.

**IDE and editor plugins.** Claude Code, Cursor, and Copilot plugins capture incidents in-context, during the coding session itself. When a model produces incorrect code that the developer has to fix, the plugin offers to submit the incident. Conversion rates on these offers are typically 40-60% based on analogous UX research. The goal by month 30 is plugins in all four major AI coding tools covering an estimated 8-12 million active developer seats.

**Enterprise agent instrumentation.** Large engineering organizations run AI coding agents at scale, often through internal platforms. MIR provides an SDK that enterprises can drop into their agent infrastructure to capture incidents across the entire org automatically. Every developer in the org becomes a submission source without any individual action required.

**Framework-level hooks.** As AI agents are increasingly called through frameworks like LangChain, LlamaIndex, and proprietary orchestration systems, MIR SDKs available for those frameworks create another automated capture layer. A developer building a RAG pipeline includes the MIR middleware, and any hallucinations or failures get captured as structured incidents.

### New Incident Types Beyond Coding

The first 100K submissions are overwhelmingly coding incidents because MIR launched through coding tool integrations. Phase 3 expands the registry to cover:

**Content generation failures.** Factual errors, policy violations, unexpected refusals, and quality regressions in text generation. These incidents are structured differently from coding incidents (there's no "correct output" to compare against), so new schema fields are needed. The measurement approach shifts to categories: factual accuracy (verifiable claims), instruction following (did it do what was asked), consistency (same prompt, different outputs).

**Image generation incidents.** Prompt adherence failures, safety filter inconsistencies, quality regressions across model versions. Image incidents require artifact storage in the registry, which has cost and architecture implications addressed in Section 5.

**Reasoning failures.** Multi-step reasoning tasks where models arrive at wrong conclusions through plausible-sounding chains of logic. These are among the most dangerous incidents because they're hardest to catch. Structured incident data includes the prompt, the reasoning chain, the incorrect conclusion, and the correct answer.

**Agentic task failures.** As AI agents take multi-step actions (browsing, writing, executing code), failures become more complex. An agentic incident might involve 15 steps, a wrong decision at step 7, and consequences that only become visible at step 12. The incident schema needs to capture sequences, not just single prompt-response pairs.

### Data Quality Controls at Scale

Volume without quality destroys the registry's value. At 1M submissions, the signal-to-noise problem is serious. Several controls:

The **automated classifier** runs on every incoming submission and scores it on four dimensions: specificity (does it contain enough detail to be reproducible?), novelty (is it substantially similar to existing incidents?), validity (does the claimed behavior match the provided artifact?), and completeness (are required fields populated with real content?). Submissions scoring below threshold are held for human review rather than auto-published.

**Reputation scoring** assigns each submitter a track record. Organizations and individual accounts that consistently submit high-quality, validated incidents get their submissions auto-published faster. New submitters go through a shorter manual review queue. This creates incentive for quality without making submission too onerous.

**Provider validation.** AI providers can flag incidents as validated (they've reproduced the behavior), disputed (they contest the claim), or fixed (addressed in a subsequent model version). This meta-layer from providers adds signal without giving providers editorial control.

### Submission Milestones and Checkpoints

- **Month 20:** 150,000 total submissions, automated collection accounting for 60% of volume
- **Month 24:** 300,000 total submissions, image generation incidents live, enterprise SDK in beta
- **Month 28:** 500,000 total submissions, enterprise SDK generally available, content generation incidents at 15% of volume
- **Month 32:** 750,000 total submissions, agentic incident schema live
- **Month 36:** 1,000,000 total submissions, all four incident categories active

---

## 3. Regulatory Engagement Strategy

The EU AI Act and parallel regulatory developments in the US and UK create a specific window for MIR to establish itself as infrastructure in AI governance. This window is open now. In 18-24 months it may be more crowded.

### The Regulatory Opportunity

The EU AI Act's provisions on high-risk AI systems include requirements for incident reporting to competent national authorities. As of its implementing regulations being finalized, the specific format and process for those reports is not fully defined. MIR's incident schema is designed to meet exactly this need. The opportunity: become the de facto standard for structured AI incident reporting before regulators specify a competing format.

NIST's AI Risk Management Framework is already a reference document for organizations building AI governance programs. NIST is actively working on AI incident taxonomies and measurement frameworks. MIR's classification system and incident data can directly inform this work.

The UK AI Safety Institute is building its own evaluation infrastructure. MIR's real-world incident data is a complement to their controlled evaluation approach. The case for a data-sharing relationship is strong.

### EU Engagement Plan

**Months 19-21: Comment Filing**

The EU AI Office is publishing implementing regulations and technical standards under the AI Act. MIR submits formal written comments on at least three proceedings:

- The technical standards for high-risk AI system documentation (arguing for structured incident reporting as a documentation requirement)
- The incident reporting format for serious incidents (proposing MIR's schema as the basis)
- The conformity assessment procedures for foundation models (proposing that incident data from public registries like MIR be considered in assessments)

Comments need to be drafted by policy staff, reviewed by legal counsel familiar with EU administrative procedure, and submitted through the official consultation portals. They should be substantive, not promotional, and focus on technical arguments for why structured incident data improves regulatory outcomes.

**Months 21-24: Stakeholder Engagement**

The EU AI Office runs a network of stakeholder organizations for ongoing consultation. MIR applies for accredited stakeholder status. This provides access to working group meetings and draft text before public comment periods.

In parallel, engage with national competent authorities (the German BNetzA, the French CNIL, and the Dutch AP are the most active in AI oversight as of early 2026). These relationships are built through policy conferences, direct outreach from MIR's policy lead, and offering briefings on MIR's data.

Key conferences for EU engagement:
- AI for Good (Geneva, annual)
- FAccT (ACM Conference on Fairness, Accountability, and Transparency)
- CPDP (Computers, Privacy and Data Protection, Brussels, annual)
- EU AI Office stakeholder events (invitations, not open registration)

**Month 24+: Data Sharing Agreement**

The goal of the EU engagement is a formal arrangement where MIR data is available to the EU AI Office as part of their ongoing oversight activities. This is not a contract or a regulatory mandate. It's a data-sharing agreement under which MIR provides anonymized incident data and the EU AI Office provides access to their regulatory analysis and early sight of relevant policy developments.

This relationship must be structured carefully to protect MIR's independence. The EU AI Office cannot have editorial control over what MIR publishes. The data sharing goes one way (MIR to EU AI Office) for purposes of regulatory analysis, not the other way around.

### NIST Engagement Plan

NIST runs a series of workshops on AI measurement and evaluation. The AI 100 series (AI 100-1 is the NIST AI Risk Management Framework, AI 100-4 covers model evaluations) is the most relevant body of work.

**Months 19-22:** Submit to NIST AI 100 series proceedings. The specific ask: MIR's incident classification taxonomy should be referenced as a community resource in NIST's AI governance documentation. This is achievable. NIST regularly references community tools and databases.

**Months 22-26:** Request a meeting with the NIST AI Safety Institute (AISI) contacts. The goal is a briefing on MIR's data, followed by discussion of whether MIR's schema can inform NIST's own taxonomy work. The specific contact within NIST is the Applied Cybersecurity Division staff working on AI risk management.

**Months 26-36:** Active participation in NIST workshops as a presenter. By month 28, MIR should have enough data (500K+ submissions) to present meaningful statistical findings at these venues.

NIST relationships are built slowly and through substance, not networking. The key is showing up with real data and specific technical contributions, not with a pitch for MIR.

### UK AI Safety Institute Engagement

The UK AISI runs model evaluations but lacks the volume of real-world incident data that MIR will have by month 24. This is a natural complement.

**Months 20-24:** Establish contact with the AISI research team. The pitch is simple: their evaluations capture what models do in controlled settings; MIR captures what models do in production across millions of real interactions. Combined, these are more valuable than either alone.

**Month 24+:** Explore a formal data-sharing or research partnership. The AISI's work on dangerous capabilities evaluations could be enriched by MIR incident data on agentic failures. Conversely, AISI's evaluation methodology can inform MIR's classification of novel incident types.

### US Congressional Engagement

Congressional staff are the right audience for MIR's US legislative engagement, not members themselves. Staff do the substantive policy work, and briefings with relevant committee staff are the most efficient use of time.

Target committees:
- Senate Commerce, Science, and Transportation Committee (primary jurisdiction over AI)
- House Science, Space, and Technology Committee (AI research and NIST oversight)
- Senate Homeland Security and Governmental Affairs Committee (AI in government procurement)

The engagement approach: brief key staff on MIR's mission and data, position MIR as a non-partisan technical resource, offer to provide data analysis when AI incidents come up in news cycles or hearings.

MIR should not advocate for specific legislation. The moment MIR publicly supports or opposes a bill, it loses its status as an independent technical resource and becomes another advocacy organization. The value is in the data, not the advocacy.

By month 30, MIR should have testified (in written form if not in person) before at least one relevant committee.

---

## 4. Enterprise API Commercial Launch

The enterprise API transitions from beta (Phase 2) to full commercial availability in month 19. This is when MIR starts generating meaningful earned revenue.

### Product Tiers

**Free Tier (Open Source and Academic)**

Any individual developer, open-source project, or academic researcher can use the MIR API at no cost, with rate limits. This tier covers:

- Read access to the full incident registry
- Query by model, category, severity, date range
- Basic statistical summaries
- Up to 10,000 API calls per month

The free tier is not a lead generation tactic. It's core to the mission. Academic researchers and independent developers need access to this data. The restriction is rate limiting and the absence of real-time feeds, not data access.

**Professional Tier ($299/month)**

For individual developers and small teams at commercial organizations:

- No rate limits on read access
- Real-time incident feed via webhook
- Model comparison dashboards (current performance across tracked models)
- CSV/JSON export for custom analysis
- Up to 5 seats

**Enterprise Tier ($2,500-$15,000/month, based on seat count)**

For engineering organizations running AI agents at scale:

- All Professional features
- Custom incident policies (set thresholds for alerting based on model, category, severity)
- Incident data for models used in your organization, automatically surfaced
- Integration with existing monitoring tools (PagerDuty, Datadog, Slack, etc.)
- Dedicated API endpoint with SLA-backed uptime (99.9%)
- Quarterly briefings with MIR data analysts
- Access to pre-release incident intelligence (before public publication, for models you use)
- Unlimited seats

**Research and Government Tier (custom pricing)**

For academic institutions, research labs, and government agencies:

- Full data access including anonymized raw submissions
- Custom data extracts for specific research questions
- Collaboration on MIR's published research
- Participation in the MIR advisory council

Pricing for research and government is on a cost-recovery basis, not profit. The goal is covering MIR's costs for providing dedicated support, not revenue extraction from mission-aligned organizations.

### Sales Motion

MIR does not run a traditional enterprise sales process. No outbound sales team, no cold calling, no enterprise RFP cycles as a primary motion. The model is product-led growth:

1. Developers discover MIR through the CLI tool, through the public registry, or through press coverage of an incident
2. Individual developers use the free tier and find value
3. They bring it to their teams and engineering managers
4. Team adoption triggers the Professional tier
5. Enterprise-wide rollout triggers the Enterprise tier

The sales team (one person in Phase 3) handles inbound inquiries, runs demos for organizations that have already decided they want to buy, and manages existing enterprise accounts. They are not generating demand; they're converting demand that already exists.

### Revenue Projections

Based on comparable open-source infrastructure companies at similar stages:

- **Month 19:** Enterprise API in commercial launch, 10-15 paying organizations, $30-50K/month ARR
- **Month 24:** 50-80 paying organizations, mix of Professional and Enterprise tiers, $150-250K/month ARR
- **Month 30:** 150-200 paying organizations, $400-600K/month ARR
- **Month 36:** 300+ paying organizations, $700K-1M/month ARR ($8-12M annual run rate)

These projections assume continued growth in the developer community and that the core product continues to improve. They're conservative relative to comparable companies (Snyk, Socket.dev) at similar submission volumes, because MIR is a non-profit and will price below market rate.

### Conflict of Interest Management

The enterprise API creates a potential conflict: AI providers could become paying customers, which might influence what MIR publishes about them. This is managed through structural controls:

AI providers cannot purchase access to their own incident data before it's published. The "pre-release access" feature of the Enterprise tier is for organizations using models, not for model providers themselves.

Provider accounts are flagged in the system, and any queries they run are logged and auditable. This log is available to the MIR board.

Revenue from any single provider is capped at 10% of total API revenue. If a provider grows to approach that cap, pricing is adjusted or usage is limited. No single provider can become financially meaningful to MIR.

---

## 5. Infrastructure at Scale

Getting from 100K to 1M submissions requires rebuilding parts of the technical stack. The architecture that works at 100K will not work at 1M.

### Current State Assessment (Month 18 Baseline)

By month 18, MIR's infrastructure handles approximately 5,000-8,000 new submissions per day, a read-heavy API serving the public registry, and batch processing for the nightly incident analysis pipeline. The database is PostgreSQL on a managed cloud service. The API layer is a Node.js service behind a CDN. Total infrastructure cost is approximately $8,000-12,000/month.

At 1M total submissions with 10,000+ new submissions per day and enterprise API SLA requirements, this architecture needs several modifications.

### Data Engineering at 1M+ Submissions

**Write path.** At 10,000+ submissions per day, the write path needs to be decoupled from the read path. Submissions flow through a message queue (Kafka or equivalent) before hitting the database. This prevents write spikes from impacting read performance, and it allows the automated classification pipeline to process submissions asynchronously before they're committed to the primary store.

**Time-series analysis.** A significant share of MIR's value comes from tracking how models change over time. Did a provider's last model update cause an increase in reasoning failures? Is a specific category of incidents trending up? This requires time-series data structures that PostgreSQL handles poorly at scale. A dedicated time-series database (ClickHouse is the leading choice for this use case as of 2026) runs alongside the primary PostgreSQL store, handling analytical queries without impacting transactional performance.

**Incident clustering.** When you have 1M incidents, many of them are substantially similar. A model with a known bug in handling Python type annotations will generate thousands of similar incidents. Surfacing clusters (groups of incidents that represent the same underlying model behavior) requires ML-based embedding and clustering. This runs as a nightly batch job, grouping new submissions against existing clusters and creating new clusters when needed. The output is a cluster_id field on each incident that makes it trivially easy to find related reports.

**Real-time alerting.** The Enterprise API tier includes alerting for model regressions. This requires near-real-time incident processing: new submissions are analyzed for severity and model attribution within minutes, and alerts fire when incident rates for a given model exceed configured thresholds. The alert pipeline is separate from the batch analysis pipeline, optimized for latency rather than throughput.

### Image and Multimodal Artifact Storage

Text incidents are cheap to store. Image and video incidents require artifact storage at a different cost profile. A single image generation incident might include the prompt, the output image, and a reference image, totaling 2-5MB. At 50K image incidents per month, that's 100-250GB of artifact storage per month.

The architecture: incident artifacts (images, code files, generated text that's too long for the primary store) live in object storage (S3 or equivalent), with the primary database holding a reference. CDN caching serves the artifacts for public read access. Encryption at rest for all artifacts.

Cost modeling for artifact storage at scale:
- 100K image incidents/month at 3MB average: $300-600/month in storage, plus transfer costs
- 500K image incidents/month: $1,500-3,000/month
- These costs are manageable and included in financial projections in Section 9

### Cost Modeling at Scale

Projected monthly infrastructure costs at key milestones:

| Milestone | Submissions/Day | Infrastructure Cost/Month |
|-----------|----------------|--------------------------|
| Month 18 (baseline) | 5,000-8,000 | $8,000-12,000 |
| Month 24 (300K total) | 10,000-15,000 | $20,000-30,000 |
| Month 30 (600K total) | 20,000-25,000 | $40,000-60,000 |
| Month 36 (1M total) | 30,000-35,000 | $70,000-90,000 |

These costs are covered by the enterprise API revenue well before month 36.

### Cloud vs. Self-Hosted

The question of whether to self-host comes up at this scale because the cost savings look attractive on paper. The recommendation: do not self-host in Phase 3.

The fully-loaded cost of self-hosting (hardware, operations staff, power, facilities) exceeds cloud costs until you're spending several hundred thousand dollars per month on cloud infrastructure. MIR won't reach that threshold in Phase 3. More importantly, the reliability and security risk of self-hosting with a 15-20 person team is not worth the cost savings. The one person who understands the Kubernetes cluster becoming unavailable cannot take down the registry.

Revisit the self-hosting question in Phase 4 if cloud costs approach $200K/month.

---

## 6. Second Annual Report and Ongoing Publications

MIR's first annual report (published at end of Phase 2, around month 18) establishes the format and baseline. The second annual report, published at month 36, is the one that gets cited.

### "State of AI Model Behavior 2027": The Industry Reference

The second annual report needs to be the document that journalists and policymakers cite when they write about AI quality and accountability. That means it needs to be both substantively excellent and strategically timed and promoted.

Content outline for the Year 2 annual report:

**Executive summary (3-5 pages).** Written for a non-technical reader. The three or four most significant findings. Year-over-year comparison. What it means for organizations deploying AI.

**Methodology section.** Detailed enough that academic reviewers can evaluate the analysis. This section is more important in Year 2 than Year 1 because credibility challenges will be more serious once MIR is more influential.

**Model category analysis.** How coding models, content generation models, and reasoning models each performed over the past year. For each category: incident rate per 1,000 interactions (normalized), severity distribution, most common incident types, notable improvements and regressions.

**Provider performance section.** This is the sensitive one. Each major provider gets a section covering their tracked models. Presented factually, with data, without editorial commentary. The facts speak. MIR does not editorialize. If a provider's incident rate improved 40% year-over-year, that's in the data. If another provider's serious incident rate doubled, that's also in the data.

**Emerging incident types.** New categories of incidents that appeared or grew significantly in the past year. Early warning signals for categories that are likely to grow in Year 3.

**Regulatory and policy context.** How MIR's data relates to ongoing regulatory developments. This section is factual (what regulations exist, what they require) rather than advocacy (what regulations should exist).

**Technical appendix.** Full taxonomy, classification methodology, schema documentation, reproducibility information.

### Quarterly Update Reports

Between annual reports, MIR publishes quarterly incident summary reports. These are shorter (20-30 pages) and focused on the data for the quarter. Format:

- Quarter-over-quarter incident volume by category and severity
- Notable incidents (anonymized, with provider consent for identified incidents)
- Model version changes and their impact on incident rates
- Methodology updates

Quarterly reports are free and publicly available. They drive awareness, media coverage, and enterprise API trials.

### Sector-Specific Reports

By month 28, MIR has enough data to produce sector-specific analysis. The first sector reports:

**AI in Software Development.** Coding assistant performance across models and use cases. Incident rates by language, task type, and complexity. Specifically useful for CTOs and engineering managers evaluating coding tool purchases.

**AI in Content Operations.** Performance of content generation models for marketing, documentation, and customer-facing copy. Factual accuracy rates, consistency across runs, instruction following performance.

**Enterprise AI Deployment.** Aggregated incident data from enterprise API customers (with consent, at aggregate level). How incident rates differ between enterprise deployments and individual developer usage. Implications for enterprise AI governance.

### Methodology Documentation

MIR's credibility depends on its methodology being transparent and scrutinizable. A detailed methodology document should be published and updated whenever classification or analysis approaches change. This document covers:

- How incidents are classified and scored
- How automated classifiers work and their known limitations
- How provider validation works
- Statistical methods used in analysis
- How edge cases are handled
- What MIR does not claim (this is as important as what it does claim)

---

## 7. Standards Body Participation

Standards work is slow. It takes years. Starting in Phase 3 positions MIR to contribute to standards that get finalized in years 4-5. This is the right time to start.

### Target Bodies

**IEEE.** The IEEE P3119 working group is the most active IEEE effort on AI testing and evaluation as of early 2026. MIR's incident taxonomy is directly relevant. The path to participation: join the working group (open to members), attend working group meetings, contribute draft text for the incident reporting section of the standard.

**ISO/IEC JTC 1/SC 42.** This is the ISO committee responsible for artificial intelligence standards. SC 42 produces standards like ISO/IEC 42001 (AI management systems) and is working on AI incident reporting frameworks. Participation requires national body membership (in the US, through ANSI). ANSI membership costs approximately $1,500-5,000/year for a non-profit. The investment is worth it.

**NIST.** NIST is not a traditional standards body, but its AI RMF and the associated AI RMF Playbook function as de facto standards in the US market. Contributing to NIST's ongoing AI taxonomy work positions MIR's classification system as the reference for NIST documents, which in turn get referenced in government procurement and enterprise AI governance programs.

### The Goal: MIR Schema as Foundation

The specific outcome MIR is working toward: the incident schema and classification taxonomy that MIR has developed becomes the basis for a formal ISO or IEEE standard on AI incident reporting.

This doesn't mean MIR writes the standard and it gets rubber-stamped. Standards work is collaborative and often contentious. It means MIR's work is the starting point that other participants react to, modify, and ultimately adopt in some form.

The argument for MIR's taxonomy: it's the only one that's been validated against millions of real incidents. Every other taxonomy in development is theoretical. Real-world testing at scale is MIR's unique contribution to these processes.

### Timeline and Process

- **Month 19-21:** Join IEEE P3119 working group and ISO/IEC JTC 1/SC 42 via ANSI. Attend first meetings as observers.
- **Month 21-24:** Submit MIR's incident taxonomy as a contribution to both working groups. The submission is a formal document following standards body conventions, not a promotional document.
- **Month 24-30:** Active participation in working group discussions. Revise MIR's contributions based on feedback. Build relationships with key participants.
- **Month 30-36:** If the standards process is moving (standards move slowly), MIR should be a named contributor to at least one draft standard by month 36.

Standards participation requires dedicated staff time. The policy/regulatory lead should allocate approximately 20% of their time to standards work.

---

## 8. Team Scaling

Phase 3 takes the team from approximately 8-10 people at month 18 to 15-20 people at month 36.

### Current State at Month 18 (Baseline)

Assumed Phase 2 team:
- Executive Director (1)
- CTO (1)
- Head of Product (1)
- Engineering (3)
- Data Science (1)
- Developer Relations / Partnerships (1)
- Operations (1)

Total: approximately 9 people

### Phase 3 Hires

**Policy and Regulatory Lead (hire month 19-20).** The regulatory engagement strategy in Section 3 requires a dedicated policy professional. This person needs experience with technology policy specifically, ideally with direct experience working in or with regulatory bodies (EU, NIST, or similar). They write comment letters, attend standards meetings, brief congressional staff, and build relationships with government counterparts. This is not a lobbyist role. It's a policy research and engagement role.

Compensation: $130,000-160,000 salary. The best candidates for this role have government or policy organization backgrounds and take a pay cut to join a mission-driven organization.

**Data Engineer (hire month 20-22).** The infrastructure buildout in Section 5 requires dedicated data engineering expertise. This person owns the time-series pipeline, the incident clustering system, and the data architecture that makes the analysis pipeline possible. Skills: distributed systems, SQL and NoSQL databases, Python data engineering, experience with ClickHouse or similar column-store databases.

Compensation: $140,000-170,000 salary.

**Second Data Engineer (hire month 24-26).** As submission volume grows and the enterprise API adds real-time requirements, a second data engineer is needed. Can be hired at a more junior level ($110,000-130,000) if the first data engineer is senior.

**Enterprise Success Manager (hire month 20-22).** As enterprise API customers arrive, someone needs to own those relationships. This person runs onboarding, answers technical questions, runs quarterly briefings, and identifies expansion opportunities. They're not a sales person; they're a technical account manager. They succeed when enterprise customers get value and renew.

Compensation: $100,000-120,000 salary.

**Second Engineer (hire month 22-24).** General software engineering to support product growth, API development, and CLI tool maintenance.

**Research Analyst (hire month 24-27).** Supports the annual report, quarterly updates, and sector-specific reports. Strong quantitative analysis skills, experience communicating technical findings to non-technical audiences. This role can be filled by a research-focused data scientist or by someone with a policy research background and strong quantitative skills.

**Partnerships Manager (hire month 26-30).** As the integration partner list grows (IDE plugins, CI/CD systems, framework integrations), a dedicated partnerships manager handles new integration discussions, maintains partner relationships, and drives the certified integration program.

**Additional Engineering (month 28-36).** One to two more engineers depending on product roadmap and API scale requirements.

### Org Structure at Month 36

```
Executive Director
├── CTO
│   ├── Engineering (4-5 people)
│   └── Data Engineering (2 people)
├── Head of Policy and Research
│   ├── Policy and Regulatory Lead
│   └── Research Analyst
├── Head of Product
│   ├── Data Science
│   └── Developer Relations
├── Enterprise and Partnerships
│   ├── Enterprise Success Manager
│   └── Partnerships Manager
└── Operations
```

### Remote vs. In-Person

MIR operates fully remote with two mandatory in-person gatherings per year. Policy and regulatory engagement benefits from a presence in Washington DC and Brussels, but those don't need to be headquarters. The policy lead should be DC-based. Everyone else can be anywhere.

---

## 9. Financial Sustainability

Phase 3 is where MIR transitions from grant-dependent to a sustainable revenue mix. The goal by month 36 is that earned revenue covers at least 60% of operating costs.

### Revenue Mix Target (Month 36)

| Source | Target % | Month 36 Estimate |
|--------|----------|------------------|
| Enterprise API | 40% | $1.1-1.4M |
| Foundation grants | 30% | $800K-1M |
| Research consulting | 20% | $550-700K |
| Sponsorships | 10% | $275-350K |
| **Total** | **100%** | **$2.7-3.5M** |

### Enterprise API Revenue Trajectory

Covered in Section 4. The path from $30-50K/month ARR at month 19 to $700K-1M/month ARR at month 36 requires continued investment in the enterprise product and a functioning product-led growth motion. This projection assumes:

- Developer community continues growing (driven by CLI tool adoption)
- Enterprise API product improves meaningfully every quarter
- At least one major press moment (incident that gets significant coverage, driving enterprise interest)

### Grant Strategy

By Phase 3, MIR should have established relationships with the major funders in AI safety and technology policy:

- Omidyar Network's Responsible Technology initiative
- Mozilla Foundation
- Ford Foundation's technology and society program
- Open Technology Fund (for open-source infrastructure)
- Hewlett Foundation's cybersecurity and tech program
- MacArthur Foundation (newer AI safety interest)

The grant strategy in Phase 3 shifts from general support grants to project-specific grants. Funders at this stage prefer to fund specific initiatives (the regulatory engagement program, the second annual report, the EU chapter launch) rather than general operations. The grant writer works with program leads to package specific Phase 3 initiatives as fundable projects.

Target: $800K-1M in foundation grants annually. This requires 4-6 active grants at any given time, with a rolling pipeline of new applications.

### Research Consulting Revenue

MIR has data and expertise that AI providers, large enterprises, and policy organizations will pay for analysis of. Research consulting is structured carefully to protect independence:

- MIR accepts consulting engagements that are purely analytical (we analyze the data and tell you what it says)
- MIR does not accept consulting engagements that are advocacy (help us argue that our model is better than competitor X)
- All consulting engagements and their findings are disclosed publicly, even if the client is private
- No consulting engagement covers incidents involving the client's own models without a specific conflict policy in place

At $20,000-75,000 per engagement and 8-12 engagements per year, this reaches $550-700K annually by month 36.

### Path to $2-3M Annual Operating Costs

Projected annual operating costs at month 36:

| Category | Annual Cost |
|----------|-------------|
| Personnel (15-20 people) | $2,000,000-2,500,000 |
| Infrastructure | $700,000-900,000 |
| Legal and compliance | $150,000-200,000 |
| Travel and events | $100,000-150,000 |
| Office and operations | $75,000-100,000 |
| **Total** | **$3,025,000-3,850,000** |

The revenue projections above cover $2.7-3.5M. This leaves a gap in some scenarios. The gap is covered by Phase 2 reserves (any surplus from Phase 2 carried forward) and by conservative financial management: hiring slightly behind revenue growth rather than ahead of it, maintaining a 6-month operating reserve.

---

*Cross-references:*
- *03_Phase_2_Traction_Plan_Months_7_18.md - Phase 2 context and handoff state*
- *05_Phase_4_Expansion_Plan_Years_3_5.md - What Phase 3 is building toward*
- *11_International_Expansion_Considerations.md - EU and international context*

---

*MIR is an independent 501(c)(3) non-profit. The Model Incident Registry operates without commercial interest in AI model performance outcomes.*
