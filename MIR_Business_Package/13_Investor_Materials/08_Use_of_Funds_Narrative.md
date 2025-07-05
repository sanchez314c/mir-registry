# MIR | Model Incident Registry
### Use of Funds Narrative
**Classification:** Donor-Facing | Confidential
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

## Table of Contents

1. [Philosophy](#philosophy)
2. [Year 1: Build the Foundation ($500K)](#year-1-build-the-foundation-500k)
3. [Year 2: Grow and Prove ($1.1M)](#year-2-grow-and-prove-11m)
4. [Year 3: Scale Impact ($2.5M)](#year-3-scale-impact-25m)
5. [What We Won't Spend On](#what-we-wont-spend-on)
6. [Milestones Tied to Funding](#milestones-tied-to-funding)
7. [Restricted vs. Unrestricted Funds](#restricted-vs-unrestricted-funds)

---

## Philosophy

Every dollar MIR spends has a job. We don't spend on prestige. We don't spend to look bigger than we are. We spend to build the registry, grow the community that depends on it, and protect the independence that makes MIR worth anything in the first place.

We operate as a lean organization by design, not because we have to. Non-profit discipline means we treat donor capital the same way a founder treats their last runway check: carefully, strategically, and with full accountability. The founding team takes below-market compensation in Year 1. We buy infrastructure, not offices. We hire engineers who ship, not consultants who advise.

The allocation model is simple. Engineering gets the largest share because the product is everything. Without a working registry, a trustworthy CLI, and a reliable API, none of the rest matters. Operations gets what it needs to keep the organization legal, compliant, and functional. Community and legal each get enough to do the job right without overbuilding.

Every grant we receive is reported against specific milestones. Funders can see exactly what their money built. That's not just good governance. It's how MIR maintains the credibility to be an independent authority on anything.

---

## Year 1: Build the Foundation ($500K)

Year 1 is about shipping the core product and proving it works in the real world. The goal by the end of month 12: a public CLI tool, a live registry, at least 500 incidents in the database, and a developer community that's actively using and contributing to MIR.

### Engineering: $300K (60%)

Two full-time senior engineers join the founding team in Q1. Their combined fully-loaded cost (salary, benefits, equipment) is roughly $220K for the year. The remaining $80K covers infrastructure and tooling.

What those engineers build:

The CLI tool is the first priority. It's the hook into the developer workflow, the thing that makes incident submission frictionless. By month 3, the CLI supports Claude Code, Cursor, and Aider. By month 6, Copilot and any OpenAI-compatible agent. The CLI captures structured incident data: model ID, agent version, tool call, expected behavior, actual behavior, severity classification, and optional reproduction steps. Submission takes under 60 seconds.

The registry backend launches in parallel. This is the public-facing API and database that stores, indexes, and serves incident data. We build on AWS (RDS + Lambda + CloudFront) with a GCP fallback strategy. API v1 is read/write, rate-limited, and fully documented. The schema is versioned from day one because the data has to be trusted years from now.

CI/CD and testing infrastructure gets built properly in Q1, not bolted on later. Every commit is tested. Every API change is validated. We can't be the authority on AI model quality if our own tooling is flaky.

By month 12: CLI v1.0 public, registry API v1 live, 500+ incidents, 3+ AI agent integrations.

### Operations: $100K (20%)

The Executive Director (founding role) takes $65K in Year 1 salary. That's well below market for a comparable role at a funded organization. The gap is an in-kind contribution to the mission.

The remaining $35K covers: 501(c)(3) maintenance and annual filings (~$5K), trademark registration for the MIR name and mark (~$3K), accounting software and a part-time bookkeeper (~$8K), business insurance (~$4K), and remote work setup for the team (equipment stipends, software subscriptions) (~$15K). There's no office lease. The team works distributed.

### Community and DevRel: $50K (10%)

Developer trust is earned by showing up where developers are. In Year 1 that means 3-4 conference appearances: at least one security conference (DEF CON, Black Hat, or RSA), one AI-focused event (NeurIPS, AI Engineer World's Fair), and one developer-focused event (PyCon, GitHub Universe). Budget covers travel, booth or speaking fees, and materials. Estimated cost: $25K.

The other $25K goes to documentation (proper developer docs, not a wiki), a community platform (Discord or similar, plus a mailing list), a beta program with 20-50 active testers before public launch, and initial outreach to developer security researchers who can validate MIR's incident classification framework.

### Legal and Compliance: $50K (10%)

IP protection isn't optional for a registry that wants to be taken seriously. This covers: contributor license agreement (CLA) drafting and implementation ($5K), open-source license selection and review ($3K), privacy policy and data handling framework (GDPR, CCPA) ($8K), trademark counsel ($4K), and a compliance framework document that enterprise partners will eventually require ($10K).

The remaining $20K is reserved for anything unexpected in Year 1. New legal category. DMCA question. Data retention challenge. Non-profits face novel legal questions. We keep a buffer.

---

## Year 2: Grow and Prove ($1.1M)

Year 2 is validation year. By the end of month 24, MIR should have paying enterprise customers, a published intelligence report that gets cited in the press, and enough usage data to demonstrate that the registry is becoming the default place developers and organizations go when they need to understand AI model behavior in production.

### What Changes

The team grows from 5 to 8-10 people. New hires: a second DevRel/community manager (MIR's public voice, conference presence, developer relationships), a data analyst who owns the intelligence reports and public metrics, and 1-2 additional engineers focused on the enterprise API tier and the provider certification product (early-stage).

Engineering spend ($660K, 60%) goes toward the enterprise API tier (authentication, SLA guarantees, bulk data access, custom incident feeds), the intelligence report infrastructure (automated data analysis pipelines, visualization, publishing workflow), and the provider certification framework. Provider certification is MIR's second product: a formal process by which AI providers can submit models for behavioral testing against the incident registry. It's not a paid product yet in Year 2, but the architecture gets built.

Operations ($220K, 20%) scales with headcount. The Executive Director moves to market-rate compensation. HR and payroll administration gets formalized. The organization gets D&O insurance and an annual audit (required by most foundation grant programs at this funding level).

Community and DevRel ($110K, 10%) funds a full conference circuit (6-8 events), a published annual State of AI Model Incidents report (the first one), and a developer grant program that pays individual contributors who build integrations for new AI agent platforms.

Legal and Compliance ($110K, 10%) covers the first enterprise contract negotiations, data sharing agreements with research institutions, and expansion of the compliance framework to cover international data handling (EU specifically).

First enterprise revenue comes online in Year 2. Target: 3-5 paying customers at $15K-$50K/year for API access and intelligence reports. This is the start of MIR's path to financial self-sufficiency. Cross-reference: [04_Financial_Model_Summary.md](04_Financial_Model_Summary.md).

---

## Year 3: Scale Impact ($2.5M)

Year 3 is where MIR stops being a promising project and becomes an institution. The registry has 3+ years of incident data. The intelligence reports are cited by regulators. At least one government contract is in place. And earned revenue is on track to cover operating costs without full dependence on grants.

### What Changes

The team reaches 15 people. New additions include a policy and government affairs lead (manages federal and state agency relationships), a second data analyst, two more engineers, a full-time legal counsel (in-house, cheaper than outside counsel at this scale), and a grants/development associate who manages the funder pipeline so the Executive Director can focus outward.

Engineering ($1.5M, 60%) funds the second major product: provider certification. By Year 3, this is a structured process where AI providers pay MIR a certification fee to have their models formally evaluated against the incident registry. This is not a rubber stamp. It's a rigorous process with published criteria, independent review, and a revocation policy. The revenue model shifts: certification fees, enterprise API subscriptions, and government contracts together start to exceed grant income.

Operations ($500K, 20%) reflects the full team and the infrastructure of a mature organization: HR, finance, annual audit, insurance, and the operational overhead of running government contracts (reporting requirements, compliance reviews).

Community and DevRel ($250K, 10%) funds international expansion. MIR starts building relationships with EU AI governance bodies, UK DSIT, and equivalent agencies in Canada and Australia. The annual intelligence report becomes a global publication. Developer community investment deepens: a formal ambassador program, contributor stipends, and an annual MIR summit.

Legal and Compliance ($250K, 10%) covers international legal presence, government contract compliance, and the legal overhead of the certification program (appeals, disputes, formal criteria documentation).

By the end of Year 3, earned revenue should be tracking toward 40-50% of operating costs. The grant dependency curve is bending down. That's the goal. Cross-reference: [04_Financial_Model_Summary.md](04_Financial_Model_Summary.md) and [05_Traction_Metrics_Dashboard.md](05_Traction_Metrics_Dashboard.md).

---

## What We Won't Spend On

This section exists because funders deserve to know it explicitly.

We won't lease office space in Year 1 or Year 2. The team is distributed. Video calls work. Conference rooms can be rented when needed. A lease is a fixed cost that constrains flexibility and signals the wrong priorities.

We won't hire executive coaches, brand consultants, or PR firms in the early years. MIR's reputation gets built by the quality of the registry data, not a communications strategy.

We won't pay above-market salaries to attract names. We'll pay fair compensation to attract people who care about the mission. There's a difference, and it matters for culture and burn rate both.

We won't run marketing campaigns to drive awareness before the product is worth talking about. Word of mouth from developers who actually use the CLI is worth more than any paid acquisition channel for this audience.

We won't spend on swag, branded merchandise, or event sponsorships that don't generate real developer relationships. Conferences are for learning and connecting, not for signaling.

---

## Milestones Tied to Funding

Every grant disbursement is tied to a milestone. Funders can request a progress report against any item in this table at any time. That's not a formality. It's how we hold ourselves accountable.

| Milestone | Funding Required | Timeline | Measurable Outcome |
|---|---|---|---|
| CLI v0.1 alpha (Claude Code + Cursor integration) | $75K | Month 2 | 20 beta testers submitting incidents |
| Registry API v1 live (public, documented) | $150K | Month 4 | API responding with <200ms p95 latency |
| CLI v1.0 public release | $150K | Month 5 | 1,000+ downloads in first 30 days |
| 500 verified incidents in registry | $200K | Month 8 | Public dashboard shows live count |
| 3rd agent platform integrated (Copilot or Aider) | $250K | Month 9 | Integration documented, tested, merged |
| First external contributor CLA signed | $300K | Month 10 | GitHub repo shows non-founder commit |
| Year 1 close: 1,000+ community members | $500K | Month 12 | Discord/mailing list headcount verified |
| Enterprise API tier launched | $700K | Month 15 | First paid customer live on enterprise tier |
| Annual State of AI Model Incidents report published | $900K | Month 18 | Report downloaded 5,000+ times |
| First 3 enterprise customers signed | $1.1M | Month 24 | Combined ARR exceeding $75K |
| Provider certification program beta | $1.6M | Month 30 | 2 providers in pilot evaluation |
| First government contract executed | $2.0M | Month 33 | Contract value and agency published |
| Earned revenue covers 40% of operating costs | $2.5M | Month 36 | Audited financials confirm ratio |

---

## Restricted vs. Unrestricted Funds

MIR's preference is for unrestricted general operating support. Unrestricted funds let us respond to what's actually happening in the space, not just what a grant proposal described 18 months ago. AI model behavior is moving fast. Rigid restrictions slow us down at exactly the wrong moments.

That said, we accept restricted grants when the restriction aligns with a funded milestone in this document. A grant restricted to "CLI tool development and open-source tooling" maps cleanly to our engineering budget line. A grant restricted to "developer community building" maps to Community/DevRel. We don't accept restrictions that would require us to create new budget categories or divert engineering time from the core product.

How we track restricted funds: every restricted grant gets its own ledger code in our accounting system. Quarterly reports to restricted funders show exactly how funds were spent against the stated restriction. If a restricted project completes under budget, the surplus is applied to the nearest aligned budget line or returned to the funder at their discretion.

We report to all funders (restricted or not) on a quarterly basis. The report format is standardized and includes: spending summary, milestone progress, and one-page narrative update. The template is in [09_Investor_Update_Template.md](09_Investor_Update_Template.md).

Funders who want real-time visibility can request read access to our financial dashboard. We use open-book accounting with our major funders. Nothing to hide.

---

*MIR | Model Incident Registry is a 501(c)(3) non-profit organization. EIN on file. Audited financials available upon request for grants exceeding $50K.*

*For questions about this document, contact: founders@modelincidentregistry.org*
