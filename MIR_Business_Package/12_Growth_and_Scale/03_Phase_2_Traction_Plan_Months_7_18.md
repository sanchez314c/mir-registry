# MIR — Model Incident Registry
## Phase 2 Traction Plan: Months 7-18

**Document Type:** Operational Scaling Plan
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Executive Team + Product Lead
**Status:** Active — Pending Phase 1 Completion

---

## Table of Contents

1. [Phase 2 Overview](#1-phase-2-overview)
2. [Submission Growth Strategy](#2-submission-growth-strategy)
3. [Provider Partnership Playbook](#3-provider-partnership-playbook)
4. [Annual Intelligence Report](#4-annual-intelligence-report)
5. [Developer Community Growth](#5-developer-community-growth)
6. [Infrastructure Scaling](#6-infrastructure-scaling)
7. [Revenue Diversification Preparation](#7-revenue-diversification-preparation)
8. [Team Growth](#8-team-growth)
9. [Key Metrics](#9-key-metrics)

---

## 1. Phase 2 Overview

Phase 2 starts where Phase 1 ends: a working CLI, a live registry, 10,000 cumulative submissions, and a small but real community of contributors. The goal over the next 12 months is to make MIR an institution, not just a tool.

At the end of month 18, MIR should be the following:

**By the numbers:** 100,000+ cumulative incident submissions. 5,000+ unique contributors who have submitted at least once. 2,000+ weekly active contributors. CLI installed in at least 50,000 developer environments. At least 3 independent third-party tools built on the MIR API. Three provider partnerships formally signed and operational.

**By reputation:** A recognized name in AI safety circles. Referenced in at least 5 pieces of regulatory or policy work. Cited in at least 10 peer-reviewed academic papers or preprints. Annual intelligence report covered by major tech press. Developer communities treat MIR IDs the way security communities treat CVE IDs.

**By organizational health:** A team of 8-10 people. A sustainable non-profit operating budget funded through grants, donations, and early enterprise API revenue. A community governance structure that makes editorial independence credible to outside observers. A board with genuine expertise in AI safety, open-source software, and non-profit governance.

Getting from 10,000 to 100,000 submissions is a 10x problem. 10x growth in 12 months sounds aggressive, but it's very achievable if the growth levers described in the Growth Strategy Overview are working correctly. The MIR flywheel, once spinning from Phase 1, should generate compounding momentum throughout Phase 2. The job in Phase 2 is to feed that flywheel: more integration surfaces, better tooling, more compelling intelligence outputs, and the legitimacy boost that comes from real provider partnerships.

Phase 2 is organized around five major workstreams: submission growth, provider partnerships, intelligence output, community development, and infrastructure. They run in parallel. Each one reinforces the others.

---

## 2. Submission Growth Strategy

Going from 10,000 to 100,000 submissions requires growing the rate of new incidents per week from roughly 500/week (end of Phase 1) to something like 5,000-8,000/week by month 18. That's a 10-16x increase in submission velocity. Here's where that growth comes from and how much each channel contributes.

### Channel Breakdown and Expected Contribution

**Existing integrations maturing (Claude Code, Cursor, Aider, Copilot):** Phase 1 launched all four integrations, but adoption within each tool's user base is still at a fraction of potential. As MIR becomes more established and more developers hear about it through community channels, installation within these existing integrations grows. Conservative estimate: 3x growth from existing integrations through Phase 2, from better community awareness, improved onboarding, and word-of-mouth from early adopters. Expected contribution to Phase 2 growth: 30% of incremental submissions.

**New IDE and tool integrations:** Phase 2 expands the integration surface significantly. Target integrations include JetBrains IDEs (IntelliJ, PyCharm, WebStorm) via plugin, Neovim via lua plugin, Windsurf, Continue.dev, and Cody (Sourcegraph). Each new integration opens a new developer population. Some of these (JetBrains) have very large installed bases. Expected contribution: 25% of incremental submissions.

**GitHub Actions and CI/CD pipelines:** The GitHub Actions integration launched in Phase 1, but Phase 2 includes a dedicated growth push. CI/CD integration is a high-leverage channel because it generates passive submissions: a developer sets up the action once and incidents get captured automatically whenever the CI pipeline runs AI-assisted code review or generation steps. Phase 2 targets: 500+ GitHub Actions installs, 5+ additional CI/CD platforms supported (GitLab CI, CircleCI, Jenkins plugin). Expected contribution: 20% of incremental submissions.

**Team and corporate deployments:** In Phase 1, MIR is used by individual developers. In Phase 2, MIR starts reaching development teams. A team of 10 developers all using AI coding tools generates 10x the incidents of one developer. Phase 2 introduces team accounts: a shared namespace where team submissions are grouped, aggregated stats visible to the team, and team-level incident patterns surfaced. No account is required for individual submissions, but teams that want shared reporting have an incentive to create a free team account. Expected contribution: 15% of incremental submissions.

**Automated submission with user consent:** Some incident categories can be detected automatically with high confidence. A model that returns malformed JSON when structured output was requested, an API timeout, a response that's clearly truncated. For users who opt in to automated detection, the CLI can submit these incidents with minimal user interaction: detect, capture context, show a 10-second notification with an easy dismiss, and submit if not dismissed. This is a consent-first, transparent system. Expected contribution: 10% of incremental submissions.

Total: these five channels, combined with the organic growth already present from Phase 1 community momentum, should produce the 10x growth needed.

### Quarterly Submission Targets

- Month 9 (end of Q1 of Phase 2): 25,000 cumulative
- Month 12 (end of Q2): 50,000 cumulative
- Month 15 (end of Q3): 75,000 cumulative
- Month 18 (end of Q4 / end of Phase 2): 100,000 cumulative

The growth rate should accelerate through Phase 2 as network effects kick in. The first quarter (months 7-9) is still building integrations and momentum. By months 16-18, the flywheel should be spinning fast enough that growth is largely organic.

### Data Quality at Scale

More submissions can mean more noise. Phase 2 introduces more sophisticated quality management without adding friction to legitimate submitters.

A machine learning classifier trained on Phase 1 data (which has been human-reviewed) evaluates new submissions for quality signals: description length, specificity of expected vs. actual behavior, category consistency with description content, and overlap with existing incidents (near-duplicate detection). High-confidence quality submissions are published immediately. Lower-confidence submissions are tagged for community review. Spam or clearly invalid submissions are rejected with an explanation.

The community review system (detailed in the community section) creates a pipeline where experienced contributors review flagged incidents. This distributes the quality control burden across the community rather than bottlenecking on a small staff team.

---

## 3. Provider Partnership Playbook

Provider partnerships are one of Phase 2's most important milestones, and also the most delicate. The goal is to formalize relationships with AI labs in ways that make MIR more useful and more credible, without compromising the editorial independence that makes MIR trustworthy in the first place.

### What MIR Offers Providers

**Structured feedback they can't get elsewhere.** AI labs collect a lot of feedback, but most of it is unstructured: user ratings, support tickets, vague thumbs-down signals. MIR offers something different: structured, categorized incident reports from developers who are using models for real work, with specific descriptions of what went wrong and what was expected. This is the kind of signal that engineering teams can actually act on.

**Regression detection.** When MIR has enough historical data, it can detect model regressions: cases where a behavior that worked correctly in version X is broken in version X+1. Providers benefit from knowing about regressions quickly. MIR can surface these patterns in near-real-time as submission data comes in, giving providers an early warning signal before regressions become widely known.

**Competitive benchmarking (anonymized).** MIR data can show how different models perform on the same incident categories. A provider can see that their model has a lower rate of instruction-following failures than the category average, or higher than expected rates of context loss in long sessions. This benchmarking is against anonymized aggregate data, not against named competitors. It's useful market intelligence that providers can't easily construct themselves.

**A legitimate channel for dispute.** Providers who disagree with specific MIR findings have a formal channel for submitting responses. These responses appear in the registry alongside the relevant incidents or intelligence reports. This is better than providers feeling they have no recourse and resorting to public criticism of MIR's credibility.

### What MIR Asks of Providers

**Public acknowledgment.** Formally listing the provider as a MIR partner on the MIR website and in intelligence reports. This creates a legitimacy signal for MIR and doesn't require the provider to endorse any specific findings.

**Technical access for validation.** In some cases, MIR may want to validate reported incidents against a provider's API to confirm reproducibility. This requires API access. Providers grant this on a limited basis for validation purposes only.

**Commitment not to interfere.** Partners explicitly agree that the partnership does not give them any editorial influence over what MIR publishes. This is documented in the partnership agreement. If a provider tries to suppress findings, that's a breach of agreement and MIR's response is to publish both the findings and the attempted suppression.

**Co-marketing opportunities (optional).** Some providers will want to highlight their participation in MIR to their own developer communities. MIR accommodates reasonable co-marketing that's accurate and doesn't misrepresent the relationship.

### Partner Tiers

**Tier 1: Major Labs (Anthropic, OpenAI, Google DeepMind)**

Timeline: initial conversations in month 9-10, formal proposal in month 12, target signed agreements by month 15.

Approach: the relationship starts at the technical level, not the executive or business development level. The right first contact at each of these organizations is the AI safety team or the responsible deployment team, not business development. MIR has real incident data to share. A meeting that starts with "here's what we're seeing in our data about your model" is more productive than a pitch about partnership value.

What to expect: these are large organizations with long partnership processes. Anthropic and OpenAI both have public commitments to AI safety research that MIR aligns with. Google DeepMind has similar commitments. None of them will sign a partnership agreement quickly, but all of them have good reasons to engage seriously. The initial goal is not a signed agreement but a working relationship with 1-3 key people at each organization.

Structure: Tier 1 partnerships are formal agreements with public acknowledgment, quarterly data sharing calls, and bilateral access for validation. No financial component in Phase 2. The partnership is about information sharing and legitimacy, not money.

**Tier 2: Mid-Size Labs (Mistral, Cohere, Meta AI)**

Timeline: initial conversations month 12-13, formal proposal month 15, target signed by month 18.

Approach: similar to Tier 1 but faster process. These organizations are smaller and more agile. They also have more to gain from MIR partnership in terms of legitimacy and visibility. Mistral and Cohere in particular are trying to establish credibility with enterprise buyers, and a MIR partnership signals commitment to transparency and accountability.

Structure: similar to Tier 1 but with lighter administrative overhead. Quarterly data calls, public acknowledgment, validation access.

**Tier 3: Smaller Labs and Research Organizations**

Timeline: open enrollment in month 16+, any qualifying organization can apply.

Approach: MIR publishes a partner application form. Organizations that want to be listed as MIR partners agree to the non-interference clause and commit to technical access. The barrier to entry for Tier 3 is lower, and the partnership benefits are also lighter: website listing and access to MIR's aggregate data API.

Structure: Tier 3 partnerships are standardized and handled primarily through self-service. No custom negotiation.

### Protecting Independence

Every partnership agreement includes the following non-negotiable language: "Provider acknowledges that partnership with MIR does not confer any editorial rights over MIR's published incident data, intelligence reports, or public registry. Provider agrees not to request, demand, or pressure MIR to suppress, modify, or delay publication of any incident or finding. Any such requests will be treated as a material breach of this agreement."

Additionally, MIR's board includes an editorial independence committee with authority to reject or terminate any partnership that threatens independence. The committee has real power, not advisory-only status.

If a provider attempts to misuse a partnership to influence MIR's output, the response is: terminate the partnership, publish a statement explaining why, and publish the incident data or findings that were subject to the suppression attempt. The cost of attempting to interfere with MIR must be higher than the cost of the unflattering incident data.

---

## 4. Annual Intelligence Report

"The State of AI Model Behavior: 2027" is MIR's flagship publication for Phase 2. It's the piece that gets referenced in regulatory filings, cited in academic papers, covered by tech journalists, and discussed in enterprise AI buyer committees. Getting it right is critical.

### What the Report Contains

The annual report is 8,000-12,000 words plus supporting data appendices. It covers the full calendar year's (or Phase 1+Phase 2 period's) incident data. The structure:

**Executive summary (500 words):** The 5 most important findings from the year. Written for readers who won't read the full report. Non-technical. Each finding states what MIR found and why it matters for anyone deploying AI tools.

**Data overview (1,000 words + charts):** Total submissions, contributor count, tool distribution, model distribution, category breakdown. Shows the scale and coverage of the registry. Key chart: category distribution over time (are instruction-following failures going up or down as a proportion of all incidents?).

**Model behavior trends (2,000 words + charts):** How model behavior changed across the year. This section requires careful handling because it could be read as ranking models. MIR's framing is trends, not rankings: a model that showed a significant regression in month 8 followed by improvement in month 10 gets documented as a regression and recovery event, not as "worse than X model." The goal is to describe what happened, not to produce a model leaderboard.

**Category deep dives (3,000 words):** Two or three specific incident categories get detailed treatment. Example deep dives: "Hallucination in code generation tasks: what the data shows" or "Instruction following failures: patterns, severity, and trends." Each deep dive includes: how many incidents in this category, what the distribution looks like across models and tools, what the most common subtypes are, and any notable patterns (e.g., this category spikes on Mondays, or this category is disproportionately associated with long conversation sessions).

**Notable events section (1,500 words):** Specific incidents or clusters that deserve individual attention. A model version that produced a measurable spike in safety filter inconsistencies for two weeks before being patched. A tool integration that generated systematically different behavior than direct API access. These are documented as case studies with timeline, data, and resolution (where known).

**Most improved section (500 words):** MIR should document improvement, not just problems. If a model version that generated high incident rates in Q1 showed measurable reduction by Q4, that's worth documenting. This section gives credit where it's due and makes clear that MIR's goal is improvement, not permanent criticism.

**What we still don't know (500 words):** Honest acknowledgment of limitations. MIR's data reflects who uses AI coding tools and who chooses to report incidents. It's not a representative sample of all AI model use. Certain categories are probably underreported. Certain tools or models are overrepresented in the contributor base. This section maintains the scientific integrity that makes MIR credible to researchers.

**Methodology appendix:** Full documentation of how incidents are collected, categorized, quality-scored, and analyzed. Enough detail that a researcher could replicate the analysis on MIR's public data.

### Production Process

Month 14-15: data analysis. The data analyst (new Phase 2 hire) runs the aggregate analysis on the full incident dataset. Pulls the charts, identifies the trends, flags the notable events, writes the data overview section.

Month 16: drafting. Product lead drafts the non-quantitative sections using the analysis as input. Engineering team reviews for technical accuracy. External review by 2-3 AI safety researchers for substantive feedback.

Month 17: editorial review and finalization. Any contested findings are reviewed by the editorial independence committee. Legal review (nothing that creates liability issues). Design and formatting.

Month 18: publication and distribution. Launch event (virtual, 30-60 minutes, product lead presents findings, live Q&A). Email distribution to full MIR list. Press embargo: 5-10 outlets get the report 48 hours before public release. Social distribution across all channels.

### Target Audience

**Primary:** developers who use AI coding tools and want to understand what they're dealing with. These people install CLI, read the report, and share it with colleagues.

**Secondary:** enterprise AI buyers. CTOs, engineering managers, and AI program leads at companies evaluating or already deploying AI coding assistants. They want independent data to inform procurement and deployment decisions.

**Tertiary:** regulators and policymakers. Staff at agencies developing AI governance frameworks need data sources. MIR's annual report is formatted to be useful in policy contexts: clear findings, documented methodology, no vendor affiliation.

**Quaternary:** academic researchers. The annual report is citable and MIR provides full data access for academic research. Citations compound over time.

### Press Strategy for the Report

The annual report is MIR's biggest media moment of the year. The strategy:

Identify 10 target outlets 6 weeks before publication: 3-4 major tech press (The Verge, Ars Technica, MIT Technology Review, WIRED), 2-3 AI-focused outlets (VentureBeat AI, The Information's AI coverage), 2-3 general business press (WSJ tech desk, Bloomberg Technology).

Offer embargoed access 48-72 hours before public release. Embargo gives journalists time to write thoughtful pieces rather than quick news items. MIR provides a briefing call with the product lead for any journalist who wants it.

Key angles to pitch: "first annual report from the independent AI incident registry" (novelty), "specific data on model regressions and improvements" (specific findings), "developers now have a CVE-style database for AI behavior" (framing). Different angles for different outlets.

Don't pitch all outlets simultaneously. Stagger over 3-4 days, starting with most important, to keep the story alive for longer.

---

## 5. Developer Community Growth

MIR's community is its data source and its distribution engine. A healthy, active community produces quality submissions and advocates for MIR within developer networks. Phase 2 builds the community infrastructure that makes this self-sustaining.

### Community Contributor Program

Phase 2 formalizes two contributor tracks, each with genuine recognition and responsibilities.

**Code Contributors:** Developers who contribute to the open-source CLI codebase. Contributions include new tool integrations, bug fixes, documentation improvements, and plugin development. Recognition: "MIR Code Contributor" badge on GitHub profile, named in release notes, listed on MIR website contributor page. Top contributors are invited to the contributor advisory board, which has input (not veto) on product decisions.

For Code Contributors to grow, the contributing experience must be excellent. This means: clear contribution guidelines, responsive code review (PR reviewed within 48 hours), an issue tracker that clearly labels "good first issues" and "help wanted" tasks, a Discord channel specifically for development discussion, and a public roadmap that shows contributors where the project is headed. Phase 2 engineering investment includes specifically making the codebase more contribution-friendly: better test coverage, cleaner architecture documentation, well-defined plugin interfaces.

**Data Contributors:** Developers who submit incidents to the registry, particularly high-quality incidents that require thought and effort. Recognition: "MIR Verified Contributor" status after submitting 10+ quality-reviewed incidents, named in the annual report's contributor acknowledgment, invitation to the annual summit, access to contributor-only channels in the community Discord.

Quality review is the gate for Data Contributor status: submissions must pass automated quality scoring and spot-check human review. This keeps the status meaningful. A contributor who submits 10 one-line incidents shouldn't get the same recognition as one who submits 5 detailed, well-documented incidents. The quality scoring system needs to be transparent so contributors understand what makes a submission good.

**Community Reviewers:** A third track that emerges in Phase 2. Experienced Data Contributors who want to help with quality review can apply to become Community Reviewers. They review flagged submissions (low quality score from automated system), making accept/flag/reject decisions. They also help maintain the incident taxonomy by flagging incidents that seem miscategorized. Community Reviewers are the distributed quality control layer that lets MIR scale without proportionally scaling staff.

### Community Governance

MIR's editorial independence is protected by its governance structure. Phase 2 formalizes this publicly.

The editorial independence committee (3 members, independent of MIR staff and funders) reviews any provider partnership agreement before signing, any request from a funder or partner to modify published data, and any significant changes to the incident taxonomy or quality scoring criteria that could affect how models are represented.

The contributor advisory board (5-7 members, elected by the contributor community annually) has input on product direction, community policies, and any decisions that significantly affect the contributor experience. The board doesn't have legal authority over MIR, but its recommendations are public and MIR's leadership must respond to them publicly.

These governance structures are documented on the MIR website, including the names of committee members and their affiliations. Transparency about governance is itself a credibility signal.

### Monthly Community Calls

Starting in month 7, MIR runs monthly community calls. 30 minutes, open to any contributor. Agenda: 10 minutes of product updates and data stats, 10 minutes on a specific topic (a new integration, a data finding, a community question), 10 minutes of open Q&A.

These calls are recorded and published. They serve three purposes: they keep the community informed, they give contributors a direct line to the MIR team, and they produce content (recordings, summaries) that demonstrates community health to potential partners and funders.

### Annual MIR Summit

Month 18 (end of Phase 2): first annual MIR Summit. Virtual in Year 1 due to cost and global contributor base. 3-4 hours, split into sessions: annual intelligence report presentation, deep dives on specific findings, panel on the future of AI model accountability, contributor spotlights.

Attendance is free. Target: 500+ attendees. Speakers include MIR team, invited researchers, and community contributors. The summit is a media moment and a community-building event simultaneously.

For subsequent years, the summit transitions to in-person (or hybrid). By Year 3, an in-person MIR Summit is a real venue for the AI safety and developer communities.

### Recognition Without Monetary Incentives

MIR deliberately avoids monetary incentives for incident submission or community participation. The reasons are practical: monetary incentives create perverse incentives that degrade data quality (submit anything to get paid), select for people who want money rather than people who care about AI safety, and create fiscal and tax complexity for a non-profit.

Instead, recognition is the currency: named acknowledgments, status badges, access to exclusive channels, early access to reports, invitation to governance bodies. For developers who care about AI safety, being recognized as a founding contributor to the primary AI incident registry is meaningful. This is how Wikipedia runs, how major open-source projects recognize contributors, and how CVE credits security researchers.

---

## 6. Infrastructure Scaling

Phase 1 ends with infrastructure that can handle the current load. Phase 2 needs infrastructure that can handle 10x the load by month 18. This isn't optional: a registry that goes down under submission load loses trust permanently.

### Architecture Evolution

Phase 1 architecture is a relatively simple setup: single-region AWS deployment, PostgreSQL database, Elasticsearch for search, CloudFront CDN for the web dashboard. This is fine for Phase 1 volume.

Phase 2 moves to a more distributed architecture:

**Database:** Move from a single PostgreSQL instance to a read-replica setup. One primary for writes, 2-3 read replicas load-balanced for registry queries. Incident table partitioned by submission date (monthly partitions). This is standard PostgreSQL scaling and doesn't require exotic tooling.

At 100,000 incidents, the database is not the scaling challenge. The submission pipeline is. If a major press event drives 10,000 submissions in an hour, the write path needs to handle the spike without dropping submissions. Phase 2 introduces a submission queue (SQS or equivalent): submissions land in the queue instantly, returning a pending MIR ID to the submitter, and a worker fleet processes them into the database asynchronously. The submitter's experience is instant (no waiting), and the database write path is protected from spike overload.

**Search:** Elasticsearch scaling is well-understood. Phase 2 moves to a managed ES cluster (AWS OpenSearch) sized for 100,000 incidents with full-text search and faceted filtering. Index refresh is near-real-time (every 30 seconds) rather than live, which is a reasonable trade-off at this scale.

**CDN and API:** CloudFront continues to serve the web dashboard. The registry API gets put behind a proper API gateway (AWS API Gateway) with request throttling per API key, rate limiting, and request/response logging. This infrastructure is also needed for the enterprise API in Phase 3.

**Multi-region consideration:** Phase 2 does not require multi-region deployment. Phase 3 might, if the contributor base becomes significantly international. For now, a single-region setup with global CDN is sufficient.

### Uptime Target and Monitoring

Phase 2 uptime target: 99.9% availability for the registry API and web dashboard. That's 8.7 hours of downtime per year maximum. Achieving this requires:

Automated failover for database replica failures. Health check endpoints monitored by PagerDuty or equivalent with 5-minute intervals. Deploy process that achieves zero-downtime deployments (blue/green or rolling deployment). Public status page (status.mir-registry.org) showing real-time uptime and historical availability.

Maintenance windows are scheduled and announced at least 48 hours in advance, during lowest-traffic periods (Saturday 2-4am PT based on expected US-heavy contributor base). Any unplanned downtime gets a public incident report within 24 hours.

### Cost Projections

Phase 2 infrastructure costs scale with submission volume and contributor activity. Projected monthly costs at Phase 2 peak (month 18, 100,000 cumulative submissions):

| Component | Monthly Cost |
|-----------|-------------|
| AWS (compute, database, search, CDN) | $3,500 |
| Monitoring and alerting (Datadog or equivalent) | $400 |
| Email platform (submissions, newsletters, summaries) | $200 |
| GitHub Actions (CI/CD) | $150 |
| Security tooling | $300 |
| Miscellaneous SaaS (Stripe for donations, Notion, etc.) | $200 |
| **Total** | **~$4,750/month** |

Total Phase 2 infrastructure cost across 12 months: approximately $45,000 (costs are lower early in Phase 2 and ramp up as volume grows). This is a manageable line item in the Phase 2 budget.

---

## 7. Revenue Diversification Preparation

MIR is a non-profit, which creates specific constraints on revenue. Revenue must serve the mission, not compromise it. No equity, no exit, no revenue streams that create conflicts of interest with editorial independence.

That said, MIR needs revenue to operate. Phase 2 is when the financial model gets built out, both by generating early revenue and by building the infrastructure for Phase 3 revenue streams.

### Phase 2 Revenue Sources

**Grants (primary):** Phase 2 funding continues to be primarily grant-driven. Targets for Phase 2:

Open Philanthropy is the most natural fit. They fund AI safety research extensively and MIR's mission aligns directly. Application requires demonstrating Phase 1 results (submission volume, community size, credibility established). Target: $500,000-$1,000,000 over Phase 2.

Mozilla Foundation funds open-source and internet health projects. MIR's open-source CLI and public data mission aligns well. Target: $100,000-$300,000.

NSF has grant programs for open scientific data infrastructure. MIR's public incident registry qualifies as research infrastructure. Application is more bureaucratic but awards can be substantial. Target: $200,000-$500,000.

Sloan Foundation and Simons Foundation both fund AI and technology research. Less certain fits, but worth application effort given the potential award size.

Collectively, Phase 2 grant revenue target: $1,000,000-$2,000,000.

**Individual major donors:** Phase 1 establishes credibility. Phase 2 uses that credibility to cultivate individual major donors from the AI safety and tech philanthropy communities. Target: 5-10 donors at $25,000-$100,000 each. Total: $250,000-$500,000.

**Enterprise API beta (preparation for Phase 3):** Phase 2 does not fully launch the enterprise API, but it begins the design and early customer development process. 2-3 enterprise beta customers in Phase 2 at nominal fees ($5,000-$20,000 annually). These relationships serve two purposes: they provide real product feedback for the enterprise API design, and they provide early validation of the revenue model for Phase 3.

**Corporate donations:** Some AI-deploying companies will donate to MIR as part of their AI safety commitments, particularly after the annual intelligence report demonstrates MIR's credibility. These donations must come with no strings attached (no editorial influence). Target: 3-5 corporate donors at $10,000-$50,000 each. Total: $50,000-$150,000.

### Revenue Principles

No revenue from providers who have active incidents in the registry creates an appearance of conflict. MIR addresses this by: making all donation sources public (full donor transparency), having an editorial independence committee with authority to flag conflicts, and maintaining clear written policies about what revenue MIR will and won't accept.

If a provider wants to donate to MIR while MIR is actively reporting incidents against their models, the donation is disclosed publicly. Donors explicitly acknowledge that donation does not affect editorial decisions. If any donor, ever, attempts to use a donation to influence editorial decisions, the donation is returned and the incident is published.

### Consulting (Limited)

MIR may take limited consulting engagements with AI labs or enterprises around incident taxonomy development, incident data interpretation, or AI model behavior assessment methodology. These engagements are disclosed publicly. No consulting engagement grants the client any access to non-public registry data or any editorial influence. Revenue target: $50,000-$100,000 in Phase 2. This is not a primary revenue stream but it's a legitimate way to generate income while serving the mission.

---

## 8. Team Growth

Phase 1 is three people. Phase 2 scales to 8-10. Each hire expands capacity in a specific area that's blocking growth.

### Phase 2 Hires

**Community Manager (Month 7-8):** This hire unblocks the community growth workstream. The community manager runs the monthly calls, manages the contributor program, runs the Discord, coordinates the annual summit, and manages relationships with community reviewers. The product lead in Phase 1 was stretched across product, community, and communications. Phase 2 separates these roles. The right person for community manager: has worked in open-source developer community management before, understands developers well enough to communicate authentically, is comfortable being the public face of MIR in community channels.

**Data Analyst (Month 7-9):** This hire makes the annual intelligence report possible. The data analyst owns quantitative analysis of the incident dataset: running aggregate queries, identifying patterns, producing charts, writing the data sections of intelligence summaries. They also build the internal analytics infrastructure: dashboards that track submission quality, contributor retention, taxonomy coverage. Background: data science or data engineering, comfortable with SQL and Python for analysis, ideally with domain knowledge in ML or AI.

**Partnerships Lead (Month 9-12):** This hire drives the provider partnership process. The partnerships lead manages the relationship pipeline with AI labs, prepares partnership proposals, negotiates agreement terms, and maintains ongoing partner relationships. Critically, this person must understand MIR's independence principles deeply and be prepared to walk away from deals that compromise them. Background: business development or partnerships experience in tech, ideally with AI or open-source companies, strong understanding of the AI industry landscape.

**Backend Engineer #2 (Month 9-11):** The Phase 1 backend engineer can't scale both the registry infrastructure and new feature development simultaneously. The second backend engineer focuses on infrastructure scaling: the submission queue, database optimization, API gateway, monitoring improvements. This hire has to be strong in distributed systems and AWS infrastructure.

**CLI Engineer #2 (Month 10-13):** The Phase 1 CLI engineer needs help scaling the integration surface. The second CLI engineer takes on JetBrains and Neovim integrations, the VS Code extension improvements, and GitHub Actions expansion. Should have experience with IntelliJ plugin development and familiarity with a variety of developer tool ecosystems.

**Communications Lead (Month 12-15):** This hire owns external communications: press relationships, annual report production, blog posts, social media strategy. In Phase 1, the product lead handles all communications. Phase 2 volume (quarterly reports, partnership announcements, community news, press outreach) requires a dedicated person. Background: tech journalism or developer relations communications, comfortable writing for both technical and non-technical audiences, ideally with existing relationships in tech press.

**Grants and Finance Manager (Month 12-16):** Non-profit finances and grant management are specialized work. This hire manages grant applications and reporting, donor relationships, bookkeeping, and compliance with 501(c)(3) requirements. Can be part-time initially if a full-time hire is cost-prohibitive. Background: non-profit financial management, experience with grant-making organizations.

### Compensation Philosophy

MIR pays market-competitive salaries for non-profit standards, which is somewhat below top-of-market commercial tech, but well above subsistence. The benchmark is: what would this person make at a mission-driven organization like a well-funded open-source foundation or a small AI safety non-profit?

For engineers, Phase 2 target range is $130,000-$160,000/year depending on seniority and location. For non-engineering roles, $90,000-$130,000 depending on role and experience. These are honest salary numbers. MIR doesn't ask people to take extreme discounts for mission, but it also can't compete dollar-for-dollar with FAANG.

Benefits: standard health, dental, vision. 20 days PTO minimum. Remote-first (no office). Equipment stipend. Conference and learning budget.

The pitch for talented people: MIR is building something that doesn't exist yet and matters. Early team members are building the institution from the ground up. The mission is real, not marketing. The work is interesting and the impact is concrete.

---

## 9. Key Metrics

Phase 2 success is measured across five dimensions. Each dimension has leading indicators (measured weekly or monthly, predict future outcomes) and lagging indicators (measured quarterly, confirm outcomes).

### Submission Growth

**Leading:** weekly new submissions, weekly new unique contributors, CLI install rate, submission-to-install conversion rate (what percentage of CLI installs result in at least one submission within 30 days).

**Lagging:** cumulative submissions by quarter (target: 25K at Q1, 50K at Q2, 75K at Q3, 100K at Q4), contributor retention (what percentage of contributors who submitted in month N also submit in month N+3?).

**Red flags:** submission growth rate declining for two consecutive months without an external explanation, contributor retention below 30%, submission quality score average declining below threshold.

### Contributor Community Health

**Leading:** Discord active members (weekly), GitHub Issues activity, community call attendance, community reviewer activity (how many flagged incidents reviewed per week).

**Lagging:** contributor NPS (quarterly survey asking how likely contributors are to recommend MIR), community growth rate, ratio of community-submitted GitHub Issues to staff-submitted Issues (higher community ratio = healthier community).

**Red flags:** Discord activity declining for two consecutive months, contributor NPS below 40, no community-submitted PRs for 30+ days.

### Provider Pipeline

**Leading:** number of provider contacts made, number of meetings held, number of providers at "active discussion" stage.

**Lagging:** number of formal partnerships signed, quality of partnerships signed (Tier 1 vs. Tier 2 vs. Tier 3).

**Red flags:** no progress in provider pipeline for 60 days, provider publicly criticizing MIR data (potential sign of broader pushback).

### Media and Academic Coverage

**Leading:** press inquiries received, research requests from academics, social media mention volume.

**Lagging:** press articles published referencing MIR data, academic papers citing MIR, regulatory documents referencing MIR (tracked via manual search and Google Alerts).

**Target at month 18:** 20+ press articles, 10+ academic citations, 1+ regulatory document reference.

### Organizational Health

**Leading:** grant applications submitted, donor meetings held, hiring pipeline activity.

**Lagging:** Phase 2 budget coverage (total revenue vs. total expenses), headcount at month 18, grant funding secured vs. target.

**Red flags:** Phase 2 budget runway below 6 months without identified gap-filling, key hire departure, grant rejection from primary funders without backup options.

---

## Cross-References

- **01_Growth_Strategy_Overview.md** — Strategic context for Phase 2 decisions, especially on community-led growth and moat building
- **04_Phase_3_Scale_Plan.md** — Where Phase 2 leads: regulatory engagement, enterprise API launch, and the path to 1M+ submissions
- **08_Strategic_Partnerships_Pipeline.md** — Detailed pipeline tracker for provider partnerships, complements Section 3 of this document

---

*MIR — Model Incident Registry | 501(c)(3) Independent Non-Profit*
*The CVE for AI model behavior.*
