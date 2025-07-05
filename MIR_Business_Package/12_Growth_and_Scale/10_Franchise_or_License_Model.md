# Model Incident Registry (MIR)
## Regional Chapter Model
### 12_Growth_and_Scale / 10_Franchise_or_License_Model.md

---

**Organization:** Model Incident Registry (MIR), a 501(c)(3) non-profit corporation
**Document Type:** Operational Policy and Governance Framework
**Status:** Draft v1.0
**Last Updated:** 2026-03
**Cross-References:** 06_Geographic_Expansion_Strategy, 09_MA_Opportunity_Assessment, 11_International_Expansion_Considerations

---

## Table of Contents

1. [Why Chapters Instead of Franchises](#1-why-chapters-instead-of-franchises)
2. [Chapter Charter Model](#2-chapter-charter-model)
3. [Chapter Operations](#3-chapter-operations)
4. [Data Sharing Architecture](#4-data-sharing-architecture)
5. [Quality Standards and Enforcement](#5-quality-standards-and-enforcement)
6. [Financial Model](#6-financial-model)
7. [Governance Relationship](#7-governance-relationship)
8. [Chapter Lifecycle](#8-chapter-lifecycle)
9. [Current Chapter Targets](#9-current-chapter-targets)
10. [Lessons from Other Non-Profit Chapter Models](#10-lessons-from-other-non-profit-chapter-models)

---

## 1. Why Chapters Instead of Franchises

MIR is a non-profit. That single fact changes almost everything about how it can grow.

Franchising is a commercial model: a franchisor licenses intellectual property and a proven business system in exchange for fees and a share of revenue. It works well for for-profit businesses because profit alignment keeps everyone honest. A McDonald's franchisee makes more money when they follow the system, so they follow it. The incentive structure does a lot of the governance work.

Non-profits don't have that. But they have something else: mission alignment. People who start or join MIR chapters aren't trying to profit from the arrangement. They're there because they care about AI accountability, open data, or the broader software quality question. That changes what governance mechanisms you need. You can rely on shared values to do some of what financial incentives do in a franchise. But you can't rely on them entirely, which is why the chapter model still needs clear rules, real accountability, and defined consequences.

The other reason to use chapters instead of some looser affiliation model is quality. The registry is only valuable if the data in it is consistent and trustworthy. A sprawling network of loosely connected groups, each collecting incident data in whatever format they like, produces noise rather than signal. Chapters have to operate under MIR's data standards. That's not optional. The quality of the global dataset depends on every contributor following the same schema, the same classification taxonomy, and the same submission process.

So the chapter model serves two purposes simultaneously: it lets MIR extend its geographic reach without trying to hire everywhere in the world, and it maintains the data quality that makes the registry worth anything in the first place.

The comparison to OWASP is instructive and we'll return to it in section 10. OWASP chapters extend security education globally with a relatively small central org. MIR can do the same for AI incident data. The goal isn't to replicate headquarters in every city. The goal is to embed a capable, motivated, locally accountable group in each region that can do the work MIR can't do remotely: run events, recruit contributors, engage local regulators, and translate not just documents but context.

---

## 2. Chapter Charter Model

### Who Can Apply

The chapter application process is open to a specific set of applicant types. This isn't gatekeeping for its own sake. It's because the first chapters will define what a chapter looks like, and early quality problems are hard to walk back.

Eligible applicants fall into four categories. First, existing AI safety or AI governance organizations that want to formalize their relationship with MIR. These are the easiest cases. They already have a community, probably some technical capability, and at least adjacent mission alignment. Second, developer communities with existing membership, like local meetup groups, developer collectives, or regional open-source communities. Third, academic groups, particularly those working in AI safety, ML systems, or software engineering research. A university AI safety group with faculty involvement and graduate student capacity is a strong foundation for a chapter. Fourth, motivated individuals who don't fit the above categories but can demonstrate they have the network and the commitment to build a chapter from scratch. These are the hardest cases to evaluate and the ones that need the most scrutiny.

One category that's explicitly excluded: entities with significant financial relationships to AI model providers. A consulting firm that derives most of its revenue from model provider contracts isn't a suitable chapter applicant, regardless of stated mission alignment. Independence is MIR's core asset. Chapters have to be genuinely independent.

### Minimum Requirements

Before an application can be approved, the applicant must demonstrate:

1. At least 3 founding members. One must have a technical background sufficient to understand and work with the CLI tool and data standards. One must have organizational or community leadership experience. These can overlap in the same person.
2. A legal entity or a fiscal sponsor. The chapter doesn't have to be its own incorporated entity, but it needs some legal home. A fiscal sponsor arrangement with an existing non-profit is acceptable for the first two years.
3. A signed commitment to MIR's data standards, code of conduct, and brand guidelines. These aren't aspirational documents. They're operational requirements.
4. A founding plan: what community they're targeting, how they'll recruit contributors, what their first year of activities looks like.

### Application Process

Applications are submitted through a standardized form on the MIR website. The application is reviewed by the Chapter Development Committee, which is a standing committee of the parent org board with at least one board member who has relevant regional knowledge. Review takes up to 60 days.

If the application looks strong, the committee schedules a video call with the founding members. The call covers the founding plan in detail, the technical capability of the team, and any red flags or gaps in the application. The committee may request additional materials.

The board makes the final approval decision. Simple majority vote. The chapter director is notified within 14 days of the board meeting.

### Probationary Period

All new chapters start with a 6-month probationary period. During probation, the chapter operates under all standard requirements but with additional oversight. The Chapter Development Committee conducts a check-in at month 3 and a formal review at month 6.

The month-6 review looks at: data submission quality and volume, community engagement (events run, contributors recruited), financial health, and any conduct issues. A chapter that passes the review becomes Active. A chapter that fails has two options: a 3-month remediation period with a specific improvement plan, or dissolution. The committee doesn't grant open-ended extensions. If a chapter isn't viable at 6 months, another 6 months usually doesn't fix it.

---

## 3. Chapter Operations

### What Chapters Do

Chapters are the operational edge of MIR's global network. Their primary function is expanding the registry's contributor base by bringing MIR's mission to local communities in ways the central org can't replicate.

The core activities are:

Running local community events. This includes meetups, workshops, hackathons, and presentations. The focus is usually one of three things: introducing MIR to developers who haven't heard of it, training existing contributors on using the CLI tool effectively, or exploring specific incident patterns that are prominent in the local developer community. Chapters are expected to run at least 4 substantive community events per year. A "substantive event" means something with a defined agenda, at least 15 attendees, and a clear connection to MIR's mission. A happy hour where someone mentions MIR doesn't count.

Recruiting contributors. Every chapter has a contributor growth target, set annually in coordination with the parent org. The target is based on the region's size, the existing developer community, and the chapter's maturity. New chapters typically target 50-100 active contributors in their first year. Mature chapters might be responsible for 500+ active regional contributors.

Localized CLI support. When developers in a chapter's region run into problems with the CLI tool, the chapter is the first line of support. This doesn't mean chapters maintain their own version of the tool. It means they have people who know the tool well enough to help contributors troubleshoot issues in the local language and context.

Regulatory engagement. AI governance regulation is developing fast in most major jurisdictions. Chapters engage with local regulators, policymakers, and standards bodies. This is advisory and relationship-building work. Chapters attend public comment periods, participate in government consultations on AI policy, and make sure regulators know MIR exists and understand what the registry offers. They do not speak for MIR on specific policy positions without authorization from the parent org.

Documentation translation and localization. The CLI tool and registry documentation needs to be accessible in local languages. Chapters coordinate translation efforts, review translations for accuracy, and flag when the English-first documentation creates barriers for local contributors. Translations go through a review process before publication.

Hosting regional data processing where legally required. In some jurisdictions, data residency laws require that certain data be processed locally before it can be aggregated into the global registry. Chapters in these regions operate approved regional processing infrastructure, maintained according to MIR's technical standards. See section 4 for more on the data architecture.

### What Chapters Don't Do

The list of things chapters can't do is as important as the list of things they do.

Chapters do not modify the CLI tool independently. If a chapter identifies a problem with the tool, they file an issue in the parent org's development repository. If they want to propose a feature, they propose it through the standard process. They don't fork the codebase and ship their own version.

Chapters do not create competing registries or alternative incident classification systems. The value of the registry comes from its consistency. A chapter that decides the MIR taxonomy doesn't apply to their local context and starts classifying incidents differently is actively damaging the global dataset.

Chapters do not speak for MIR on policy matters without explicit authorization. A chapter director can say "we think regulators should consider X" as a personal opinion. They can't say "MIR's position is X" without that position having been approved by the parent org.

Chapters do not fundraise using MIR's name or brand without approval for specific campaigns. This isn't about control for its own sake. It's about protecting MIR's donor relationships and its tax-exempt status. Unauthorized fundraising in MIR's name can create legal and reputational problems that are hard to untangle.

Chapters do not hire staff whose salaries create financial obligations that outstrip their funding. Overextending financially is the most common way small non-profit chapters fail. The parent org is not responsible for a chapter's financial obligations. Chapters that hire before they have sustainable funding are taking on risk that ultimately falls on the community they're supposed to serve.

---

## 4. Data Sharing Architecture

The data architecture for a global chapter network has to solve a real tension. The registry is only valuable if data from every region flows into a single, queryable, consistent dataset. But data privacy laws in many jurisdictions create restrictions on cross-border data transfer that can't be ignored.

MIR resolves this with a tiered data model.

### Tier 1: Raw Incident Data

Raw incident submissions, which include the developer's narrative description, the model interaction context, and any identifying metadata, stay in the region where they were submitted. Submissions from EU contributors are stored on EU infrastructure. Submissions from Japan stay on Japan infrastructure. The parent org's US infrastructure handles US submissions and serves as the fallback for regions without dedicated infrastructure.

Raw data retention is governed by the more restrictive of: MIR's data retention policy (3 years for identifiable data) or the local jurisdiction's requirements. Chapter operators are trained on applicable data handling requirements for their region.

### Tier 2: Structured Incident Records

After a submission passes quality review, it generates a structured incident record. This is the standardized, schema-compliant version of the incident with all required fields populated: model identifier, incident category, severity classification, replication steps (if provided), and the outcome. Structured records may or may not include contributor-identifying information, depending on the contributor's privacy election at submission time.

Structured records flow to the global registry after a 24-hour hold that allows for regional quality review. If a regional reviewer flags an issue, the record is held and the contributor is contacted for clarification.

### Tier 3: Aggregated and Anonymized Data

The global dashboard, public API, and intelligence reports run on aggregated data. Aggregation removes individual incident context and combines records into statistical summaries: incident rate by model, incident rate by category, trend data by region, provider response time distributions, and similar metrics.

Aggregated data has no data residency restrictions in any current jurisdiction. It flows freely across regions and is replicated globally for performance.

### Data Format Standards

The MIR incident schema is versioned. Chapters must submit data conforming to the current schema version. The parent org issues schema updates with at least 90 days of notice and provides migration tooling for any breaking changes. Chapters that fall behind on schema versions have their submissions held until they upgrade. There's no negotiating on format compatibility. The consistency of the data depends on everyone running the same schema.

The schema is maintained as an open standard, documented in the public GitHub repository. External contributors can propose schema changes through the standard pull request process. Schema changes require review from the Technical Standards Committee, which includes at least one chapter representative.

### Quality Assurance for Chapter-Submitted Data

Chapter-submitted data goes through the same automated quality checks as all other submissions: schema validation, duplicate detection, and basic consistency checks. But chapters also have a human review layer. Each chapter designates a Data Quality Lead, who is responsible for reviewing a sample of submissions before they're finalized.

The parent org runs monthly data quality audits across all regional data streams. Chapters whose submissions fail more than 5% of quality checks receive a report and a 30-day remediation window. Repeated quality failures are escalated to the Chapter Development Committee.

### Incident Classification Conflicts

Sometimes chapters disagree with the parent org's classification of an incident. This can happen when regional context changes how an incident should be categorized, or when the incident involves a model or use case that wasn't anticipated when the taxonomy was designed.

The process for resolving these conflicts: the chapter Data Quality Lead files a classification dispute through the internal issue tracker. The dispute goes to the Technical Standards Committee, which includes chapter representation. The committee makes a determination within 14 days. If the dispute reveals a genuine gap in the taxonomy, it becomes a taxonomy improvement proposal. If it's a genuine disagreement about how to apply existing taxonomy, the committee's interpretation governs.

Chapters don't get to simply override classifications they disagree with. The resolution process is the channel for influencing taxonomy decisions.

---

## 5. Quality Standards and Enforcement

Chapters are accountable to a set of measurable quality standards. These aren't aspirational guidelines. They're the minimum bars for maintaining Active status.

### Data Quality Standards

The primary metric is submission accuracy rate: the percentage of a chapter's submissions that pass quality review without requiring correction. The minimum acceptable rate is 92%. Chapters below this threshold for two consecutive quarters are placed on a data quality improvement plan. The plan specifies what the chapter needs to change and sets a 60-day improvement window.

Secondary metrics include submission volume (compared to the chapter's target), time-to-resolution for flagged submissions, and completeness rate (the percentage of optional fields that are populated). Optional field completion is tracked because more complete submissions produce more useful data. A chapter consistently submitting bare-minimum records when richer data is available is underperforming.

### Community Engagement Standards

Active chapters must run at least 4 substantive community events per year, recruit toward their contributor growth target, and maintain a functional communication presence (mailing list, forum, or equivalent). There's no rigid requirement on the form of community engagement. What matters is that the chapter is genuinely active in its region, not just nominally existing.

### Financial Transparency Standards

Chapters must submit an annual financial report to the parent org by March 31 of each year, covering the prior calendar year. The report must include: all sources of revenue, all significant expenses, current assets and liabilities, and any related-party transactions. Chapters with annual revenues above $50,000 must have their financials reviewed by an independent accountant. Chapters with revenues above $250,000 require a full audit.

Chapters cannot enter into financial commitments, including employment contracts, lease agreements, or significant service contracts, that exceed their available funds without board approval. The parent org is not liable for chapter financial obligations.

### Code of Conduct

MIR's code of conduct applies to all chapter activities and all chapter-affiliated community spaces. The code of conduct covers: respectful engagement standards, conflicts of interest, confidentiality of contributor data, and the independence requirements that prevent capture by model providers or other commercial interests.

Violations are reported to the parent org's Ethics Committee. The committee investigates and makes a recommendation to the board. Depending on severity, consequences range from a formal warning to suspension of an individual's chapter affiliation to chapter revocation.

### Annual Review Process

Every chapter goes through an annual review in Q4, covering data quality, community engagement, financial health, and conduct. The review is conducted by the Chapter Development Committee, with input from the chapter's self-assessment report.

Chapters receive a rating: Good Standing, Improvement Required, or Probation. Improvement Required means the chapter has 90 days to address identified issues. Probation means more serious problems that require a remediation plan with specific milestones. A chapter on Probation for two consecutive annual cycles without demonstrating improvement faces revocation.

### Revocation

The board revokes chapter status by a two-thirds majority vote. Before revocation, the Chapter Development Committee must: document the specific standards failures, give the chapter written notice with at least 60 days to respond, offer a remediation path (if one is credible), and present its recommendation to the full board.

After revocation, data collected by the chapter transfers to the parent org. The chapter must immediately cease using MIR's name and branding. Community members are welcome to join other chapters or the parent org's contributor programs directly. The chapter's legal entity, if separately incorporated, handles its own dissolution under local law.

Revocation decisions are made by the board, not by any single staff member or committee. This protection matters. It means no individual in the org can unilaterally shut down a chapter.

---

## 6. Financial Model

### How Chapters Fund Themselves

Chapters are operationally and financially independent. They raise their own funds and manage their own budgets. The parent org doesn't subsidize chapter operations beyond the initial seed grant.

The typical chapter revenue mix: local grants from foundations interested in AI governance or open-source technology. Corporate sponsorships from local tech companies that benefit from MIR's mission (AI companies that aren't model providers, cybersecurity firms, enterprise software companies). Event ticket revenue from paid workshops and training sessions. Donations from the local contributor community.

Chapters are encouraged to develop diversified revenue. Dependence on a single sponsor is a governance and sustainability risk. If a single sponsor accounts for more than 30% of a chapter's revenue, that's flagged in the annual review.

### What the Parent Org Provides

The parent org provides:

Brand and identity. Chapters have access to MIR's trademark, visual identity, and the credibility that comes with being part of the global registry. This has real value for fundraising. A local org presenting itself as "the German chapter of MIR" has more credibility with grant makers than an unnamed local project.

Technology and data infrastructure. The CLI tool, the registry API, the chapter operator dashboard, and the regional data processing infrastructure (where applicable) are all maintained and operated by the parent org. Chapters don't pay for infrastructure directly. The cost is absorbed into the parent org's budget.

Training and onboarding. The parent org provides a structured onboarding program for new chapter staff and data quality leads. Ongoing training materials are maintained centrally and updated as the tool and taxonomy evolve.

Initial seed funding. New chapters receive a one-time seed grant of $2,500 to $5,000 to cover startup costs: legal fees, initial event costs, and basic operational setup. This is not a continuing subsidy. It's seed capital.

### Revenue Sharing

Some chapters generate enterprise revenue, typically through local enterprise support contracts or custom training programs. If a chapter generates enterprise revenue using MIR's brand and technology, the split is 70/30, with 70% staying with the chapter and 30% going to the parent org.

This isn't punitive. It reflects the reality that enterprise revenue generation depends on the parent org's assets: the brand, the registry, the tool. The 70/30 split is favorable to the chapter precisely because MIR wants chapters to be financially sustainable. The 30% that flows to the parent org supports the central infrastructure that makes chapter revenue possible.

### Sustainability Requirements

Chapters cannot operate at a deficit for more than 2 consecutive years without a board-approved sustainability plan. A deficit in year 1 is normal. A second year of deficits with no plan is a structural problem.

The sustainability plan must demonstrate: a credible path to breakeven within 18 months, specific changes to revenue strategy or expense base, and quarterly check-ins with the Chapter Development Committee. If the sustainability plan fails, the chapter goes through the standard remediation process, which can lead to probation or dissolution.

### Financial Reporting

Annual financial reports are submitted by March 31 each year. The parent org publishes an aggregated financial report that includes chapter-level summaries, maintaining overall transparency about how MIR's network is funded without exposing sensitive chapter details.

---

## 7. Governance Relationship

### Chain of Authority

Chapters operate with significant autonomy within defined boundaries. The chapter board makes operational decisions for the chapter. The parent org board sets the boundaries within which those decisions operate.

The parent org board is the final authority on: the chapter charter standards, the data taxonomy and quality standards, MIR's brand and trademark usage, policy positions taken in MIR's name, and chapter approval and revocation. These are not areas where chapters have veto power.

Chapters have meaningful input on: taxonomy development (through the Technical Standards Committee), expansion strategy (through the regional advisory structure), and the standards by which they're evaluated (through the annual review process, which includes chapter feedback).

### Chapter Representation in Parent Org Governance

Each active chapter has an observer seat on the parent org board. The observer can attend board meetings, participate in discussion, and see board materials. They cannot vote. This is standard for non-profit observer seats. It maintains centralized decision-making authority while ensuring chapter perspectives are heard.

Active chapters collectively elect one voting board seat on the parent org board. The election is held annually, with each active chapter having one vote. The elected chapter representative serves a 2-year term. This ensures that as the chapter network grows, it has meaningful (not just advisory) representation in central governance.

The Chapter Director Council, a separate body, brings together all chapter directors for quarterly meetings. It serves as a coordination and communication forum, not a decision-making body. The Council can make formal recommendations to the parent org board, which the board is required to consider and respond to in writing.

### Dispute Resolution

Disputes between a chapter and the parent org follow a defined escalation path.

First: direct negotiation between the chapter director and the relevant parent org staff or committee. Most operational disputes should resolve here. Second: mediation by the Chapter Director Council, which can offer a perspective from peer chapters. Third: formal submission to the parent org board. The board's decision is final.

Disputes between chapters (over regional boundaries, contributor attribution, or similar) follow the same path but start with mediation by the parent org's Chapter Development Committee.

### Intellectual Property

All MIR intellectual property remains with the parent org. This includes: the MIR name and trademark, the incident taxonomy and schema, the CLI tool codebase, and the registry dataset. Chapters receive a perpetual, royalty-free license to use MIR's IP while they're in Good Standing. The license terminates automatically upon revocation or voluntary dissolution.

Chapters cannot sublicense MIR IP. They cannot use MIR IP for purposes that conflict with MIR's mission. If a chapter creates derivative works (translations, adapted training materials, localized documentation), those works are contributed back to MIR under the same open-source license that governs the parent project.

---

## 8. Chapter Lifecycle

### Stage 1: Founding (Months 1-6)

The founding stage covers the period from board approval through the end of the probationary period. The chapter is legal, named, and chartered, but it's still unproven.

During founding, the chapter should: complete the parent org's onboarding program, establish its legal entity or fiscal sponsor relationship, set up its data processing environment, hold its first community event, and submit its first 10 quality incidents to the registry. These are the minimum markers of real activity.

The founding stage ends with the 6-month probationary review described in section 2.

### Stage 2: Active (Annual Renewal, Years 1-3)

Active status is maintained through annual review. During the Active stage, the chapter is expected to be growing: contributor base, event volume, data quality, and community reach. The chapter operates with standard autonomy: it makes its own operational decisions, manages its own budget, and runs its own programs.

Annual renewal requires submitting the financial report and the self-assessment, passing the Chapter Development Committee's review, and not having unresolved conduct or data quality issues. Renewal is the norm. Failure to renew is what triggers the remediation process.

### Stage 3: Mature (Years 3 and Beyond)

A chapter reaches Mature status after three consecutive years of Good Standing ratings and demonstrated community impact. Mature chapters earn expanded autonomy in two areas.

First, they can run independent localization and translation projects without submitting each translation for pre-approval, as long as they follow the established style guide and flag any content that touches policy positions.

Second, they can pilot new community programs and report on outcomes before the parent org decides whether to adopt them globally. This makes mature chapters genuine contributors to MIR's program development, not just executors of centrally designed programs.

Mature chapters also get priority consideration for new enterprise revenue opportunities in their region.

### Dissolution

Chapters dissolve for two reasons: involuntary revocation or voluntary decision.

Voluntary dissolution happens when a chapter decides it can't continue. The chapter board votes to dissolve, notifies the parent org, and follows a wind-down process: completing any outstanding commitments, transferring data to the parent org, returning any unused parent org seed funds, and notifying community members. The parent org works with the chapter to transition active contributors to other pathways.

Involuntary revocation follows the process described in section 5. After revocation, the data architecture ensures that all chapter-collected data remains in the global registry. The community isn't penalized for the chapter's failure.

In both cases, the chapter's legal entity handles its own dissolution under the laws of its jurisdiction. The parent org provides guidance but isn't responsible for the local legal process.

---

## 9. Current Chapter Targets

MIR's first three years call for a specific geographic build-out. The priority regions aren't arbitrary. They reflect a combination of regulatory relevance, community density, and strategic value.

### Germany (Priority 1, Target: Month 18)

Germany is the EU hub for MIR's European expansion. The German developer community is large and technically sophisticated. German regulators are among the most active in the EU on AI governance questions, particularly around the EU AI Act implementation. A Munich or Berlin-based chapter with connections to the local tech scene and to policy bodies like the German Federal Office for Information Security provides MIR with a credible EU presence.

The German chapter also serves as a model for EU GDPR-compliant data handling. Getting the architecture right in Germany makes EU expansion significantly easier.

Target founding configuration: partnership with an existing German AI governance or open-source organization, three founding members including at least one with policy engagement experience, initial focus on developer communities in Berlin, Munich, and Hamburg.

### United Kingdom (Priority 2, Target: Month 20)

The UK's AI Safety Institute is one of the most relevant government bodies in the world for MIR's mission. A UK chapter creates a foundation for an institutional relationship with AISI. The UK also has a strong open-source and developer community, particularly in London.

Post-Brexit, the UK has flexibility to develop its own AI governance framework independent of the EU approach. MIR can be a useful resource for UK regulators precisely because it's independent and not tied to any specific national or commercial interest.

Target founding configuration: academic or civil society organization with existing relationships in the UK tech policy space, London-based with potential satellite presence in Edinburgh or Cambridge.

### Canada (Priority 3, Target: Month 22)

Canada has active AI safety research (Mila, Vector Institute) and is developing its own AI governance framework under the Artificial Intelligence and Data Act. Canadian developers are a significant contributor population for AI coding tools, and Canada's bilingual (English/French) requirement makes a Canadian chapter valuable for developing the localization infrastructure that will be needed across other regions.

Target founding configuration: partnership with a Canadian AI research or governance organization, English-French bilingual capacity from the start.

### Singapore (Priority 4, Target: Month 24)

Singapore is the APAC hub. The government's support for responsible AI development and the concentration of regional tech companies make it a strong base. The Singapore Model AI Governance Framework is influential across Southeast Asia. A Singapore chapter can engage that framework and extend MIR's reach into markets like Indonesia, Malaysia, and Vietnam, where independent chapter operations aren't immediately feasible.

Target founding configuration: partnership with a Singapore-based developer community or tech policy organization, founding team with existing government relationships.

### Japan (Priority 5, Target: Month 28)

Japan is a complex market. The AI developer community is large but has different reporting culture norms than Western markets. Japanese developers may be less comfortable with public incident reporting, particularly for incidents involving Japanese AI companies. The Japan chapter needs to approach this thoughtfully, emphasizing the value of the data to the global community and designing privacy-protective reporting pathways.

Japan's AI governance approach is sector-specific rather than horizontal. The chapter will need expertise in navigating those sector-specific frameworks.

Target founding configuration: academic partnership with a Japanese university AI research group, with industry connections to help bridge the reporting culture gap.

### Timeline Summary

Month 18: Germany chapter active.
Month 20: UK chapter active.
Month 22: Canada chapter active.
Month 24: Singapore chapter active.
Month 28: Japan chapter active.
Month 36: 8-10 total chapters, including at least one in Australia, Brazil, or India.

---

## 10. Lessons from Other Non-Profit Chapter Models

MIR isn't building this from scratch. Other non-profit networks have spent decades figuring out what works in chapter models. The lessons are worth taking seriously.

### OWASP

OWASP (Open Web Application Security Project) is the closest analog to MIR in mission type. OWASP chapters extend security education globally with a relatively small central organization. The chapter model is open: anyone can start an OWASP chapter with minimal barriers.

What works about OWASP: the low barrier to chapter formation means global reach that a centralized org could never achieve. Local chapters run events that introduce thousands of developers to security concepts every year. The brand is strong enough that "OWASP chapter" is meaningful to a local government or university that's considering hosting an event.

What's harder about OWASP: the low barrier also means chapter quality varies enormously. Some OWASP chapters are highly active, well-organized communities. Others are effectively dormant, with a chapter leader who hasn't run an event in two years but hasn't given up the chapter designation. The global brand suffers some dilution from the inconsistency.

MIR's approach: adopt the OWASP decentralization philosophy but with tighter quality enforcement. The chapter application process, probationary period, and annual review create barriers that filter out low-commitment applicants. The data quality requirements create ongoing accountability that OWASP's primarily event-focused model doesn't have.

### Creative Commons

Creative Commons national affiliates operate in 100+ countries and demonstrate that a relatively small US-based non-profit can maintain global brand coherence with a distributed chapter model. Creative Commons affiliates are more like ambassadors than operational extensions: they promote CC licenses, support local policy engagement, and contribute to the global community.

What works: Creative Commons affiliates have been successful at embedding CC licenses in local copyright and policy discussions without the central org needing to operate in each jurisdiction. The affiliate model works partly because the "product" (CC licenses) doesn't require local infrastructure.

What MIR learns: the data infrastructure creates a complexity that Creative Commons affiliates don't have. MIR chapters aren't just doing advocacy. They're actually collecting and processing data that flows into the global registry. That requires more rigorous operational standards than a traditional affiliate model.

### Wikimedia

Wikimedia chapters and user groups operate globally under the Wikimedia Foundation. The chapter model has evolved significantly over 20 years, with the Foundation periodically revising the relationship between central and local organizations.

What works: Wikimedia chapters have developed deep local expertise and community relationships that the Foundation couldn't replicate centrally. German Wikimedia, for example, has become an influential player in German open knowledge and copyright policy.

What doesn't: Wikimedia has repeatedly wrestled with IP ownership questions, with chapters sometimes claiming rights over locally-developed assets that the Foundation considers part of the global brand. The financial model has also been contested, with some chapters feeling the Foundation's fundraising practices disadvantaged local chapter fundraising.

MIR's approach: be explicit about IP from day one. The chapter charter makes clear that all MIR IP stays with the parent org. Don't let ambiguity accumulate. The Wikimedia experience shows that resolving these questions retroactively is much harder than getting them right upfront.

### The Unifying Lesson

Across all three models, the chapters that succeed are the ones where local leadership has genuine ownership of their community while operating within clear boundaries on the things that matter globally. The chapters that fail are usually victims of one of two failure modes: too much central control that kills local initiative, or too little accountability that lets quality drift and conflicts fester.

MIR's model is designed to find the space between those failure modes. The global standards that are non-negotiable (data format, quality requirements, IP, code of conduct) are ones where global consistency is essential. The things where chapters have real autonomy (program design, local partnerships, fundraising strategy, community culture) are ones where local knowledge genuinely produces better outcomes than central direction.

That balance is the core of the chapter model. Everything else is implementation detail.

---

*Cross-references: 06_Geographic_Expansion_Strategy | 09_MA_Opportunity_Assessment | 11_International_Expansion_Considerations*

---
*Model Incident Registry is a 501(c)(3) non-profit organization.*
