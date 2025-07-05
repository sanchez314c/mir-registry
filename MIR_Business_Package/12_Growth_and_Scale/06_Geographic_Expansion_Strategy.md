# Model Incident Registry (MIR)
## Geographic Expansion Strategy
### Building a Global Registry for a Global Problem

---

**Document Classification:** Internal Strategic Planning
**Version:** 1.0
**Status:** Active
**Maintained By:** Executive Team / VP of Policy and Regulatory Affairs

---

## Table of Contents

1. [Why Geographic Expansion Matters](#1-why-geographic-expansion-matters)
2. [EU First Strategy](#2-eu-first-strategy)
3. [UK and Commonwealth Expansion](#3-uk-and-commonwealth-expansion)
4. [Asia-Pacific Considerations](#4-asia-pacific-considerations)
5. [Local Chapter Model](#5-local-chapter-model)
6. [Data Residency Requirements](#6-data-residency-requirements)
7. [Language and Localization](#7-language-and-localization)
8. [Regional Advisory Boards](#8-regional-advisory-boards)
9. [Regulatory Mapping](#9-regulatory-mapping)

---

## 1. Why Geographic Expansion Matters

AI model behavior isn't a US-only problem. The models being built in San Francisco, London, Paris, Beijing, and Seoul are deployed globally. A coding assistant used by a developer in Germany behaves differently from the same model used by a developer in Japan, sometimes because of the training data, sometimes because of localization choices, and sometimes because of language-specific behaviors that only show up when you have enough incident data to see the pattern.

A registry that's 90% English-language incident data tells a systematically incomplete story. It captures what models do for English-speaking developers using English prompts in English-language coding contexts. That's a significant share of global AI usage, but not a majority. As AI adoption grows fastest in markets where English is not the primary language, a US-centric registry becomes progressively less representative of what's actually happening.

Geographic expansion addresses this in three ways. First, it generates incident data from non-English contexts, making the registry's analysis genuinely global. Second, it positions MIR as a legitimate participant in regulatory processes outside the US, which is where the most significant AI governance frameworks are being built. Third, it builds trust with developer communities who are understandably skeptical of US-based institutions claiming to speak for the global AI ecosystem.

There's also a data quality argument. A model that has dramatically different incident rates in German versus English is exhibiting a specific kind of failure that's only visible if you have robust data in both languages. Finding that pattern requires having a German-language developer community actively submitting incidents and a team capable of analyzing them. That's what geographic expansion enables.

### What Expansion Is Not

Geographic expansion is not planting a flag in a new market for market share purposes. MIR is not a commercial organization with competitive imperatives in each geography. Expansion happens where it serves the mission: better incident data, better regulatory engagement, better accountability for AI model behavior globally.

This means some markets get chapters before others based on where the regulatory tailwinds are strongest (EU first), where the developer communities are most active (UK second, given the tech sector density), and where the technical challenges of localization are most tractable (English-first Commonwealth markets before complex script languages).

It also means expansion timelines are driven by readiness, not ambition. Opening a chapter before MIR has the infrastructure, the data quality controls, and the right local leadership in place is worse than waiting. A bad chapter launch damages MIR's credibility in that region for years.

---

## 2. EU First Strategy

The EU AI Act is the most significant AI regulation in effect globally as of 2026, and it creates the strongest external reason to establish a formal EU presence early. This isn't primarily about compliance (MIR's operations as a non-profit registry have limited direct compliance exposure). It's about positioning.

The EU AI Act's incident reporting provisions create demand for a structured incident reporting format and registry. No EU institution is building that from scratch. The EU AI Office, national competent authorities, and the organizations subject to the Act's requirements all need a place to submit, find, and analyze AI incidents in a structured way. MIR is built for exactly this, and establishing a formal EU presence makes it far easier to be the organization that fills this role.

### Entity Formation

The choice of EU jurisdiction for entity formation is primarily practical:

**Ireland** is the most common choice for US technology organizations establishing EU entities because of English language, common law system, and established non-profit law. The Irish Charities Regulator maintains a public register of charities. An Irish subsidiary (a Company Limited by Guarantee, which is the standard Irish non-profit structure) would be recognized as a charitable organization under Irish law.

**Netherlands** is the second-strongest option. The Dutch Stichting (foundation) structure is well-suited to MIR's operational model. Amsterdam has strong tech sector density, and the Dutch Authority for the Financial Markets is experienced with financial non-profits. Dutch law also has a Recognised Public Interest (ANBI) status that provides tax advantages analogous to US 501(c)(3) recognition.

**Belgium** is worth considering specifically because of Brussels proximity to EU institutions. If the EU regulatory engagement work requires regular presence in Brussels, having a Belgian entity simplifies operations. The Belgian ASBL (Association Sans But Lucratif) is the standard non-profit structure.

Recommendation: Ireland for the primary EU entity (easiest to establish, English language, strong non-profit law), with a registered address or operational presence in Brussels for regulatory engagement.

**Timeline:** Entity formation months 12-15. Full operational chapter by month 18.

### GDPR Compliance

Any EU entity processing personal data (which incident submissions contain, since they include submitter information, model interaction logs, and potentially other identifiers) must comply with GDPR. MIR's EU entity needs:

- A Data Protection Officer (DPO), which can be a contracted external specialist rather than a full-time employee
- A Privacy Notice that accurately describes what data is collected and how it's used
- A lawful basis for processing. The strongest basis for MIR's purposes is Legitimate Interests (the public interest in AI accountability), documented through a Legitimate Interests Assessment
- Data subject rights procedures (right of access, rectification, erasure, and portability)
- A process for breach notification within 72 hours of discovery

The anonymization approach (stripping submitter identifiers before publication) significantly reduces GDPR exposure. Published incidents should contain no personal data. The raw submission data that's retained for quality review purposes must be handled under GDPR.

GDPR compliance for the EU entity requires approximately 60-80 hours of external legal counsel time for initial setup and 10-15 hours annually for ongoing review.

### Engaging with the EU AI Office

The EU AI Office is the central EU body responsible for implementing the AI Act. It's located in Brussels and operates under the European Commission's DG CNECT. The AI Office has several relevant functions: implementing rules for general-purpose AI models, maintaining a public database of GPAI models, and coordinating AI governance across member states.

Specific engagement points:

**The GPAI model database.** The EU AI Act requires providers of general-purpose AI models to register with the EU AI Office. MIR's incident data about those models is a natural complement to this registration database. The ask: link MIR's public incident data to the GPAI model database so that users of the registration database can see the incident history for any registered model.

**The AI Act's incident reporting provisions.** Articles 62 and 73 of the EU AI Act establish incident reporting requirements for serious incidents involving high-risk AI systems. The format for these reports is specified in implementing regulations. MIR's submission format should be aligned with these requirements. The ask: either adopt MIR's format directly, or ensure compatibility so that a MIR submission satisfies the regulatory reporting requirement.

**Stakeholder consultations.** The EU AI Office runs formal stakeholder consultation processes. MIR should apply for registered stakeholder status, which provides access to draft text before public consultation periods and the right to participate in working groups.

The relationship with the EU AI Office is built through substantive engagement, not through lobbying or promotional activity. Every interaction should bring data or analysis that's genuinely useful to the AI Office's work. Showing up with a pitch for MIR rather than with useful information will damage rather than build the relationship.

### Key EU AI Act Stakeholder Consultation Venues

Beyond the EU AI Office itself:

- **AI Act Expert Group**: a group of member state representatives and experts advising the Commission on implementing the AI Act. Meeting schedules are public; MIR should request observer status
- **European AI Alliance**: the Commission's multi-stakeholder forum on AI policy. Open to organizations; MIR should join and participate actively
- **Standardisation activities**: CEN-CENELEC (European standards bodies) is developing harmonized standards under the AI Act. ISO/IEC standards work (covered in the main Phase documents) feeds into this
- **CPDP Conference** (Brussels, January annually): the premier European conference on data protection and AI regulation. Must attend
- **AI for Good** (Geneva, annual): UN-hosted conference, strong EU presence

### Timeline

| Action | Month |
|--------|-------|
| Begin entity formation process (legal counsel engaged) | 12 |
| EU entity registered (Ireland) | 14-15 |
| DPO appointed, GDPR compliance framework in place | 15-16 |
| EU chapter director hired | 15-18 |
| Brussels operational presence established | 16-18 |
| Apply for EU AI Alliance membership | 16 |
| First formal submission to EU AI Office consultation | 18-20 |
| EU advisory board constituted | 18-21 |
| First EU-specific regulatory engagement report published | 24 |

---

## 3. UK and Commonwealth Expansion

The UK's departure from the EU means its AI governance framework is developing independently, though with significant substantive overlap with the EU approach. The UK AI Safety Institute (AISI) is the most relevant institution, and MIR's relationship with them (covered in the Phase 3 plan) is the foundation for the UK chapter.

### UK: Month 18-24

The UK chapter is simpler to establish than the EU chapter because:

- No translation requirement (English)
- Common law system similar to the US
- Established non-profit structure (Charitable Incorporated Organisation or Community Interest Company)
- Existing relationship with AISI from Phase 3 engagement

The UK AI SAFETY Institute's model evaluation work and MIR's real-world incident data are natural complements. The UK chapter focuses on:

- Formal data-sharing partnership with AISI
- Engagement with the Information Commissioner's Office (ICO) on AI and data governance
- Participation in the Centre for Data Ethics and Innovation's (CDEI) activities
- Engagement with the Digital Regulation Cooperation Forum (DRCF), which coordinates between Ofcom, CMA, FCA, and ICO on digital regulation

The UK developer community is substantial. Major technology companies have significant UK engineering teams. UK universities (Oxford, Cambridge, UCL, Edinburgh) have strong AI research programs. The chapter's developer outreach program works with these communities to drive submission volume.

UK AI policy is evolving. The current approach (as of early 2026) is sector-specific rather than horizontal, meaning different regulators apply AI governance principles within their own domains rather than through a single AI Act equivalent. This creates more fragmented engagement but also more entry points.

### Canada: Month 24-30

Canada's Artificial Intelligence and Data Act (AIDA) is progressing through Parliament. Its incident reporting provisions create similar opportunities to the EU AI Act, but at a later stage of implementation. The Canadian chapter establishes ahead of AIDA's full implementation to position MIR as the natural incident registry when those requirements take effect.

Key institutions for Canadian engagement:
- **Treasury Board Secretariat**: runs the Directive on Automated Decision-Making for federal AI use
- **Office of the Privacy Commissioner**: expanding involvement in AI-related privacy issues
- **Standards Council of Canada**: coordinates standards development, including AI standards
- **ISED (Innovation, Science and Economic Development Canada)**: lead on AIDA

Canadian developer community is concentrated in Toronto, Montreal, Vancouver, and Waterloo. The Waterloo tech corridor in particular has high AI startup density. Developer outreach should focus on these clusters.

The Canadian entity structure is a Canadian federal corporation under the Canada Not-for-Profit Corporations Act, or a provincial non-profit in Ontario (Ontario is simpler and sufficient for initial operations).

### Australia: Month 30-36

Australia's AI governance framework is less developed than the EU or UK equivalents, but it's accelerating. The Australian government's AI Ethics Framework is voluntary, and there's active discussion of moving toward mandatory requirements. The Digital Transformation Agency is leading a whole-of-government approach to AI.

The Australian chapter's primary value in Phase 3/early Phase 4 is data: Australian developers submitting incidents add geographic and linguistic diversity (Australian English has distinctive patterns in how developers write prompts and describe failures). The regulatory engagement opportunity grows as Australian AI governance matures.

Australian institutions for engagement:
- **Digital Transformation Agency**: government AI adoption and governance
- **Australian Information Commissioner**: privacy and AI
- **CSIRO's Data61**: Australia's national data and AI research organization, a natural research partner

Australian entity: an incorporated association in New South Wales or Victoria, or a company limited by guarantee registered with ASIC.

### New Zealand, India, and South Africa

These markets aren't in the formal chapter plan for Phase 3/4, but they represent significant Commonwealth developer communities. The approach for these markets: support community organizers who want to start local MIR user groups (informal, no formal entity), provide them with documentation and resources, and see where local interest develops into a case for a formal chapter.

India in particular deserves attention. India has a massive and growing developer community, significant AI development activity, and a regulatory framework (DPDP Act, and emerging AI governance policies) that's evolving rapidly. A formal India chapter is likely in Phase 5 if not late Phase 4.

---

## 4. Asia-Pacific Considerations

Asia-Pacific is the most complex geographic expansion, for reasons that go beyond just multiple regulatory frameworks. The developer culture, the attitude toward incident reporting, and the technical challenges of supporting non-Latin-script languages all require a different approach than the EU and Commonwealth expansions.

### Japan

Japan's AI governance approach is sector-specific and guidance-based rather than horizontal and mandatory. The Ministry of Economy, Trade and Industry (METI) and the Cabinet Office are the primary government actors. Japan's AI guidelines are voluntary, focused on principles, and updated frequently.

The Japanese developer community is large, sophisticated, and heavily engaged with AI coding tools. But incident reporting culture in Japan differs from Western norms: there's a stronger organizational disposition toward resolving issues internally before external disclosure. A registry of public incidents faces some cultural headwinds.

The pitch for the Japanese developer community needs to be framed around quality improvement and collective benefit, not around public accountability. The emphasis: submitting incidents helps the entire developer community by improving models for everyone. The framing of "holding AI providers accountable" resonates less well in this context.

Japan also requires Japanese-language support for the CLI tool, documentation, and ideally the registry interface itself. Japanese developers won't use a system that's English-only. The localization investment for Japanese is significant (Japanese is not a machine-translation-friendly language for technical content) but worth it given the market size.

Key Japanese institutions:
- **METI**: primary government AI actor
- **AIST (National Institute of Advanced Industrial Science and Technology)**: AI research and standards
- **IPA (Information-technology Promotion Agency)**: cybersecurity and software quality, has published AI security guidelines

Japan chapter target: month 36-48 (Phase 4, not Phase 3).

### Singapore

Singapore is the most pragmatic choice for an APAC hub. The government is actively AI-forward (National AI Strategy 2.0 published in 2023), the regulatory environment is stable and business-friendly, English is an official language and the language of business and technology, and Singapore's geographic position and reputation as a regional hub gives it credibility with ASEAN neighbors.

The Infocomm Media Development Authority (IMDA) and the AI Verify Foundation are the key Singapore institutions. Singapore's Model AI Governance Framework is voluntary but widely adopted regionally. The AI Verify Foundation runs an international AI governance testing initiative that's a natural partner for MIR.

A Singapore chapter serves as the APAC regional hub: the operational center for APAC activities, the location for APAC advisory board meetings, and the primary engagement point with regional regulatory bodies. A Singapore entity (a Company Limited by Guarantee under the Singapore Companies Act, registered as a charity with the Commissioner of Charities) can maintain the regional hub function effectively.

Singapore chapter target: month 28-36 (late Phase 3 / early Phase 4).

### South Korea

South Korea has significant AI development activity (Samsung, LG, Kakao, Naver, and a dense startup ecosystem). The government passed a Basic AI Act in 2024, making South Korea one of the first Asian countries with comprehensive AI legislation. The Act includes provisions for AI incident reporting and transparency that are directly relevant to MIR.

Korean (Hangul) localization is required for meaningful developer community engagement. The cultural attitudes toward incident reporting are somewhat more aligned with the Western model than Japan's, given South Korea's more confrontational consumer protection culture.

South Korea is a Phase 4 chapter target (year 3-4), after Singapore is established as the APAC hub.

### China

A China chapter is not in MIR's expansion plan. The combination of data sovereignty requirements (all incident data would need to be stored in China, under Chinese government access), the regulatory environment for foreign non-profits operating in China, and the fundamental conflict of interest (major Chinese AI providers' incident data would be subject to Chinese government oversight in ways that compromise registry integrity) makes a China chapter incompatible with MIR's mission and governance requirements.

MIR accepts submissions from Chinese developers using the public API. Chinese-developed models used outside China can be tracked in the global registry. But a formal China chapter or China data residency infrastructure is not viable.

### Southeast Asia (Beyond Singapore)

Indonesia, Vietnam, Thailand, and the Philippines have growing developer communities and increasing AI adoption. None have comprehensive AI regulation as of 2026. The approach: informal community support (documentation in major Southeast Asian languages, community forums, local meetup support) without formal chapters until regulatory frameworks develop further and local leadership emerges.

---

## 5. Local Chapter Model

Each local chapter is an operational unit of MIR, not an independent organization. This distinction matters for brand consistency, data quality standards, and governance.

### What a Chapter Is

A chapter has:
- A named Chapter Director or Regional Director (full-time, employed by or contracted to MIR)
- A regional advisory board (5-8 members, volunteer)
- A budget allocated from the MIR parent organization, supplemented by local fundraising
- A local legal entity in some cases (required in the EU, optional elsewhere)
- Responsibility for regional incident data quality review
- Responsibility for regional regulatory and community engagement

A chapter is not:
- An independent non-profit making its own governance decisions
- A franchise that can license the MIR brand to third parties
- A separate registry with its own standards
- A revenue-generating operation independent of the MIR parent

### Chapter Charter Requirements

Before a chapter is formally established, MIR requires:

1. **A qualified Chapter Director** hired or contracted. The Chapter Director must have relevant experience (policy, technology, or community) in the region and must demonstrate understanding of MIR's mission and methodology.

2. **A constituted advisory board** of at least 5 members with demonstrated expertise in AI, technology policy, or developer communities in the region.

3. **A chapter charter** approved by the MIR parent board that specifies: the chapter's geographic scope, operational responsibilities, governance structure, reporting requirements, data handling procedures, and financial arrangements.

4. **Compliance infrastructure** appropriate to the jurisdiction: data residency compliance, legal entity formation where required, applicable data protection frameworks.

5. **A launch plan** with specific targets for the first 12 months: submission volume, community events, regulatory engagement activities, and advisory board meetings.

### Relationship with Parent Organization

The Chapter Director reports to the MIR parent organization's VP of Policy and Regulatory Affairs (or equivalent role). The chapter's budget is set annually by the MIR parent board as part of the overall budget process.

The chapter has operational autonomy in how it runs its local activities, but it doesn't have autonomy over:
- Data quality standards and publication criteria
- Incident schema and taxonomy
- Pricing for enterprise API access
- Agreements with regulatory bodies or government agencies (these require parent org approval)
- Any statement that commits MIR to a policy position

Chapters report quarterly to the parent organization: submission volume, regulatory engagement activities, community events, financial status, and advisory board meeting notes.

### Financial Model

During the startup period (first 12-24 months after launch), chapters are primarily funded by the parent organization. The startup budget covers the Chapter Director's salary, operational costs, and regulatory engagement activities.

After the startup period, chapters are expected to generate some local revenue: local foundation grants, local conference sponsorships, and potentially government contracts in their jurisdiction. The goal is for mature chapters to cover 30-50% of their operating costs from local sources. The parent organization covers the remainder.

The Chapter Director is responsible for local fundraising. This is built into the role description and hiring criteria.

### Quality Standards

Every submission from a chapter region goes through the same automated quality pipeline as submissions from anywhere else. The chapter's data quality review team handles submissions in local languages that the automated classifier can't fully process.

Chapters are evaluated on data quality metrics, not just submission volume. A chapter that submits 10,000 incidents with 40% rejection rate from the quality pipeline is not performing well, even if the volume looks impressive.

---

## 6. Data Residency Requirements

Data residency is one of the most technically complex aspects of global expansion. Different jurisdictions have different requirements for where data about their residents can be stored and processed.

### EU Requirements

GDPR doesn't strictly prohibit cross-border data transfers, but it does require that transfers to countries outside the EU/EEA are made with appropriate safeguards. For MIR, the relevant safeguards:

**Standard Contractual Clauses (SCCs)**: when incident data from EU submissions is processed by the US parent organization, SCCs cover the transfer. These are boilerplate contractual terms approved by the European Commission.

**EU entity processing**: the cleanest approach is to process EU submissions within the EU entity before any transfer. The EU entity reviews and quality-scores submissions, then transfers only the anonymized, published incident data to the global registry. Raw submission data (containing potential personal data) stays in EU storage.

**Binding Corporate Rules (BCRs)**: for an organization of MIR's eventual size, BCRs provide an alternative to SCCs for intra-group transfers. BCRs require approval from a lead EU supervisory authority (which takes 12-18 months to obtain), but once in place they're more flexible. BCRs are a Phase 4 consideration, not Phase 3.

### Japan

Japan's Act on the Protection of Personal Information (APPI) requires that transfers of personal information to third-party countries include an agreement that the recipient provides protection equivalent to APPI. This is similar to the EU's adequacy framework. Japan's Personal Information Protection Commission maintains a list of countries considered adequate; the US is not on this list.

For the Japan chapter: process submissions within Japan, apply anonymization before any transfer, and document the cross-border transfer arrangement in a Privacy Notice and data processing agreement.

### China (Non-Chapter)

China's Personal Information Protection Law (PIPL) requires local storage for personal information about Chinese residents in some cases. Since MIR doesn't operate a formal chapter in China, this is less of a direct operational issue. Submissions from Chinese developers are handled through the standard international API; MIR's Privacy Notice discloses that data is processed in the US and EU.

### Technical Architecture for Distributed Data

The architecture for global data residency compliance:

**Regional API endpoints.** EU submissions go to `api.mir-eu.org`, UK submissions to `api.mir-uk.org`, APAC to `api.mir-apac.org`. These regional endpoints route to regional processing clusters.

**Regional processing clusters.** Each regional cluster runs the submission intake pipeline, automated quality classification, and anonymization. Personal data (submitter information, non-anonymized interaction logs) is processed and stored within the regional cluster.

**Central analytics layer.** After anonymization, incident data is replicated to the central analytics infrastructure (US-based). The central layer holds only anonymized, published incident data. It has no personal data from EU, Japanese, or other GDPR/APPI-equivalent submissions.

**Global read API.** The public incident registry serves data from the central analytics layer. Requests from EU IP ranges are served from EU infrastructure (for performance), but the data is the same global dataset.

Cost implications: running regional processing clusters increases infrastructure costs by approximately $5,000-15,000/month per region at moderate submission volumes. This is a material cost, but it's manageable within the Phase 4 infrastructure budget.

### Cross-Border Research Data Sharing

EU GDPR provides an exemption for research purposes that allows processing of personal data beyond its original purpose when research meets specific criteria: it's in the public interest, the research is conducted with appropriate safeguards, and the data is anonymized where possible.

MIR's research program, particularly the visiting researcher program and academic research partnerships, can use this research exemption to facilitate cross-border data sharing for analytical purposes. The requirements: IRB-equivalent ethical review, data sharing agreements with specific safeguards, anonymization of data provided to researchers, and documentation of the public interest justification.

The research exemption applies to data shared with researchers. It doesn't apply to operational data processing or enterprise API provision.

---

## 7. Language and Localization

The MIR CLI tool, documentation, and registry interface are English-first. Making the system genuinely useful for non-English-speaking developers requires more than running everything through a translation service.

### Incident Submission in Any Language

Developers should be able to submit incidents in their native language. The CLI tool accepts incident descriptions in any language. The registry stores submissions in their original language.

For analysis and publication, MIR maintains English as the primary language of the published record. Submissions in other languages go through a translation step before publication. The translation approach:

- Machine translation (high quality for most European languages, acceptable for Japanese and Korean, variable for other languages) provides an initial draft
- Native-speaking reviewers in each chapter region review and correct machine-translated incident descriptions before publication
- Technical terms, model names, and code snippets are preserved in their original form and not translated

The published incident record includes both the original-language submission and the English translation, with a clear indication of which is the original.

### CLI Tool Localization

The CLI tool interface (prompts, help text, error messages) should be available in:

**Phase 3 (by month 36):** English, German, French, Spanish, Portuguese, Japanese
**Phase 4 (by year 5):** Add Korean, Dutch, Italian, Simplified Chinese (for users outside China), Swedish

Localization is handled through a standard i18n framework with locale files. Community-driven translation (contributors submit translations through a localization platform like Crowdin) handles the bulk of the work. MIR staff review translations for technical accuracy before they're included in a release.

CLI localization doesn't require substantial engineering effort once the i18n framework is in place. The main investment is in creating and maintaining locale files and in the community coordination to get translations done correctly.

### Documentation Translation

The MIR documentation site (docs.mir.org or equivalent) requires translation of:
- Getting started guide
- Incident schema reference
- API documentation
- Submission guidelines
- FAQ

Documentation translation is more expensive than CLI string translation because it's longer and requires more technical accuracy. The approach: machine translation with human review for the core documentation pages, community translation for secondary documentation, and explicit labeling of pages that are machine-translated without human review.

### Registry Interface

The main registry interface (searching, browsing, filtering incidents) should be available in the same languages as the CLI tool. This is primarily a front-end localization task rather than a back-end one.

The incident display page for individual incidents shows the original-language submission and the English translation side by side, allowing reviewers to verify translation accuracy and allowing native speakers to read the incident in their language.

### Community-Driven Translation

MIR runs a localization community similar to what open-source projects like Mozilla use. Community members contribute translations through a localization platform. MIR provides:
- The English source strings
- Context notes explaining what each string is used for
- Style guides for each target language
- A review workflow where translations are checked by a second community member before being accepted

Community translators are credited in MIR's documentation and in release notes. Some MIR swag and recognition, but no monetary compensation (consistent with open-source contribution norms). This is an ongoing program, not a one-time translation effort.

---

## 8. Regional Advisory Boards

Regional advisory boards provide MIR with expert guidance on local regulatory, cultural, and technical contexts. They're not governance bodies (that role belongs to the parent board of directors). They're a structured source of expert input.

### Structure and Composition

Each regional advisory board has 5-8 members serving two-year terms (renewable once). Composition targets:

- 1-2 members with direct experience in the regional regulatory environment (former government officials, current academics studying AI policy, senior lawyers specializing in AI regulation)
- 1-2 members from the local developer community (senior engineers, developer relations leaders, open-source contributors)
- 1-2 members from the local AI research community (academics or research lab staff working on AI safety, evaluation, or fairness)
- 1 member from the local civil society or non-profit sector (consumer advocacy, digital rights, or similar)

Board members should be independent: no current employees of major AI providers, no current lobbyists, no one with a financial conflict of interest in MIR's work. Prior employees of AI providers who have moved to other roles are acceptable after appropriate review.

### How Advisory Boards Advise

Advisory boards meet formally twice a year, typically in-person (MIR covers travel and accommodation). Between formal meetings, individual board members are available for ad-hoc consultation when MIR staff need regional expertise.

Specific advisory board functions:
- Review and comment on MIR's regulatory engagement strategy in their region before major submissions or engagements
- Advise on regional developer community outreach approaches
- Review translations of key MIR materials for accuracy and cultural appropriateness
- Flag emerging regulatory developments that MIR should be aware of
- Make introductions to relevant regulatory officials, academic researchers, or community leaders
- Serve as MIR representatives at regional events when the Chapter Director needs support

Advisory board input is advisory, not binding. MIR staff make final decisions. But advisory board opinions carry significant weight, particularly on questions where regional expertise is the critical factor.

### Compensation

Advisory board members receive no monetary compensation beyond expense reimbursement. This is standard for non-profit advisory roles. Expenses covered: reasonable travel costs to in-person meetings, accommodation when travel is required, and incidental expenses for MIR-related activities (attending a conference as a MIR representative, for example).

The value proposition for advisory board members: the opportunity to shape how AI accountability works in their region, access to MIR's data for research, and association with an organization working on a genuinely important problem.

### Selecting and Onboarding Members

The Chapter Director, in consultation with the parent organization's VP of Policy and Regulatory Affairs, leads advisory board recruitment. Initial board members are often identified through the network-building that happens during the chapter setup process. Regulatory officials met during EU engagement consultations, researchers met at AI safety conferences, developers who are active contributors to the MIR community.

Onboarding includes a formal briefing on MIR's mission, methodology, and governance; a review of the conflict of interest policy; and a meeting with the MIR executive director.

---

## 9. Regulatory Mapping

A reference table of key AI regulations and governance frameworks by jurisdiction, their relevance to MIR's operations, and the specific opportunities they create.

### European Union

**EU AI Act (effective 2024, phased implementation through 2027)**

The most comprehensive horizontal AI legislation in effect globally. Key provisions relevant to MIR:

- **Article 62**: Serious incident reporting requirements for providers of high-risk AI systems. Incidents must be reported to national competent authorities. MIR's structured incident schema is designed to be compatible with these reporting requirements.
- **Article 73**: Market surveillance and enforcement. National competent authorities investigate serious incidents. MIR incident data is potentially relevant to these investigations.
- **Annex XI**: Documentation requirements for high-risk AI systems, including incident monitoring. MIR incident history could satisfy or supplement these documentation requirements.
- **GPAI model obligations** (Title VIII): Providers of general-purpose AI models must maintain technical documentation and cooperate with investigations. MIR's registry of incidents involving GPAI models is directly relevant.

Opportunities: MIR's incident schema adopted as standard format for Article 62 reporting. Data-sharing agreements with EU AI Office and national competent authorities.

Risks: if the EU specifies a mandatory competing incident reporting format that's incompatible with MIR's schema, MIR loses the regulatory alignment argument. Monitor implementing regulations closely.

### United Kingdom

**AI Regulation: A Pro-Innovation Approach (2023 White Paper, ongoing policy development)**

The UK has not passed comprehensive AI legislation as of early 2026. The approach is principles-based, with existing regulators applying their frameworks to AI within their domains. The Digital Regulation Cooperation Forum (DRCF) coordinates across regulators.

Key UK institutions:
- **AI Safety Institute (AISI)**: model evaluations, voluntary testing, international AI safety coordination
- **Information Commissioner's Office (ICO)**: data protection and AI privacy guidance
- **Competition and Markets Authority (CMA)**: AI market dynamics and competition
- **Ofcom**: AI in broadcasting and communications

Opportunities: formal research partnership with AISI. ICO engagement on AI incident data and privacy. CMA engagement on how incident data informs understanding of AI market concentration.

Risks: UK regulatory fragmentation means no single point of engagement for mandatory incident reporting. Opportunities are more relationship-based than in the EU.

### Canada

**Artificial Intelligence and Data Act (AIDA, C-27, in parliamentary progress)**

AIDA would establish requirements for high-impact AI systems, including incident reporting to the Minister and proactive disclosure of certain incidents. The specific incident reporting format is to be defined by regulation.

Key Canadian institutions:
- **ISED (Innovation, Science and Economic Development Canada)**: administers AIDA
- **Office of the AI and Data Commissioner**: the new regulatory body created by AIDA
- **Standards Council of Canada**: AI standards development
- **Treasury Board Secretariat**: government AI use governance

Opportunities: engage with the AI and Data Commissioner's office during its establishment to position MIR's schema as the standard format for AIDA incident reporting. Participate in Standards Council AI standards development.

Timeline: AIDA is not yet in force as of early 2026. Monitor parliamentary progress and engage during the regulations development phase.

### Singapore

**Model AI Governance Framework (2019, updated 2020) and AI Verify (2022)**

Singapore's approach is voluntary guidance supplemented by the AI Verify testing framework. The government is actively encouraging adoption but hasn't legislated mandatory requirements.

Key Singapore institutions:
- **Infocomm Media Development Authority (IMDA)**: AI governance and digital industry
- **AI Verify Foundation**: open-source AI governance testing framework
- **Personal Data Protection Commission (PDPC)**: data protection and AI privacy guidance

Opportunities: partnership with AI Verify Foundation (which already has international reach and a structured framework). IMDA engagement for regional credibility. Singapore as APAC hub for MIR's regulatory relationships.

The AI Verify Foundation's testing framework and MIR's incident registry are complementary: AI Verify tests what models are supposed to do, MIR captures what they actually do in production. A formal integration or partnership between the two is a natural fit.

### Japan

**AI Guidelines for Business (METI, 2024) and Cabinet AI Strategy**

Japan's approach is guidance-based and sector-specific. The government has published guidelines but not legislation. Financial services (FSA guidance), healthcare (MHLW), and telecommunications (MIC) have sector-specific guidance.

Key Japanese institutions:
- **METI (Ministry of Economy, Trade and Industry)**: primary AI policy
- **Cabinet Office AI Strategy**: cross-government coordination
- **AIST (National Institute of Advanced Industrial Science and Technology)**: AI research and technical standards
- **IPA (Information-technology Promotion Agency)**: software quality and AI security

Opportunities: METI's AI guidelines include incident management provisions. MIR's structured incident data aligns with METI's guidance. AIST partnership for research collaboration.

Challenges: no mandatory incident reporting framework creates less regulatory urgency. Cultural attitude toward external incident disclosure requires different framing. Japanese language localization is required for meaningful engagement.

### Australia

**AI Ethics Framework and Voluntary AI Safety Standard (ongoing development)**

Australia is developing mandatory AI governance requirements but hasn't passed comprehensive legislation as of early 2026. The government published a voluntary AI Safety Standard in 2024 and is exploring mandatory requirements for high-risk AI.

Key Australian institutions:
- **Department of Industry, Science and Resources**: AI policy lead
- **Digital Transformation Agency**: government AI adoption
- **Office of the Australian Information Commissioner (OAIC)**: privacy and AI
- **CSIRO Data61**: national AI research organization

Opportunities: engage with CSIRO Data61 as a research partner. Position MIR ahead of mandatory requirements that are likely in 2026-2027.

### United States

**Executive Orders and Sector-Specific Regulation (no comprehensive legislation as of early 2026)**

The US regulatory environment for AI is the most fragmented of the major jurisdictions. Executive orders have directed agencies to develop AI guidance within their mandates. No comprehensive federal AI legislation is in effect.

Key US institutions:
- **NIST**: AI Risk Management Framework, AI safety standards
- **FTC**: unfair or deceptive AI practices, consumer protection
- **CISA**: AI security and critical infrastructure
- **FDA**: AI in medical devices and software as a medical device
- **OCC and Federal Reserve**: AI in banking
- **SEC**: AI in financial services
- **State regulators**: Colorado, California, and Texas have enacted or are developing AI requirements

Opportunities: NIST's AI taxonomy work. FTC enforcement data on AI consumer harm. CISA's AI security work. The breadth of US regulation creates multiple engagement points.

Challenges: no mandatory horizontal incident reporting requirement means the regulatory urgency argument is weaker in the US than the EU. Sector-specific engagement requires more effort across more institutions.

---

### Summary Table

| Jurisdiction | Primary Regulation | Mandatory Incident Reporting | MIR Chapter Timeline | Key Institution |
|-------------|-------------------|------------------------------|---------------------|-----------------|
| European Union | EU AI Act | Yes (for high-risk AI systems) | Month 15-18 | EU AI Office |
| United Kingdom | Sector-specific guidance | No (voluntary) | Month 18-24 | UK AI Safety Institute |
| Canada | AIDA (pending) | Yes (when in force) | Month 24-30 | ISED / AI Commissioner |
| Singapore | AI Verify (voluntary) | No | Month 28-36 | IMDA / AI Verify Foundation |
| Japan | METI Guidelines | No | Year 4 | METI / AIST |
| Australia | Voluntary standard (mandatory likely) | Pending | Month 30-36 | CSIRO Data61 |
| United States | Sector-specific | Sector-specific | Headquarters | NIST / FTC / CISA |

---

*Cross-references:*
- *05_Phase_4_Expansion_Plan_Years_3_5.md - Global presence in the Phase 4 context*
- *10_Franchise_or_License_Model.md - Chapter model governance and IP considerations*
- *11_International_Expansion_Considerations.md - Additional detail on specific markets*

---

*MIR is an independent 501(c)(3) non-profit. The Model Incident Registry operates without commercial interest in AI model performance outcomes.*
