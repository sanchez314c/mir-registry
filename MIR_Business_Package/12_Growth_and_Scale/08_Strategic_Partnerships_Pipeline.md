# MIR | Model Incident Registry
## Strategic Partnerships Pipeline

**Document:** 08 of 12_Growth_and_Scale series
**Organization:** MIR (Model Incident Registry), a 501(c)(3) non-profit
**Version:** 1.0
**Status:** Internal Planning Document

**Related Documents:**
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md)
- [03_Phase_2_Traction_Plan](03_Phase_2_Traction_Plan.md)
- [07_Product_Line_Expansion_Roadmap](07_Product_Line_Expansion_Roadmap.md)
- [09_MA_Opportunity_Assessment](09_MA_Opportunity_Assessment.md)

---

## Table of Contents

1. [Partnership Philosophy](#1-partnership-philosophy)
2. [Tier 1: AI Lab Partnerships](#2-tier-1-ai-lab-partnerships)
3. [Tier 2: Tool Maker Partnerships](#3-tier-2-tool-maker-partnerships)
4. [Tier 3: Foundation and Standards Bodies](#4-tier-3-foundation-and-standards-bodies)
5. [Tier 4: Academic Institutions](#5-tier-4-academic-institutions)
6. [Tier 5: Regulatory Body Relationships](#6-tier-5-regulatory-body-relationships)
7. [Partnership Stages and Pipeline Tracking](#7-partnership-stages-and-pipeline-tracking)
8. [Partnership Terms Framework](#8-partnership-terms-framework)
9. [Red Lines: Partnerships MIR Won't Pursue](#9-red-lines-partnerships-mir-wont-pursue)
10. [Internal Governance for Partnerships](#10-internal-governance-for-partnerships)
11. [Communication and Outreach Playbook](#11-communication-and-outreach-playbook)

---

## 1. Partnership Philosophy

MIR's partnerships serve one purpose: making the incident registry more complete and more trusted. Not building revenue. Not building brand recognition for its own sake. Not collecting impressive logos for the website. The question asked of every potential partnership is the same: does this relationship increase the volume of quality data flowing into the registry, increase the credibility of that data in the eyes of people who use it, or increase the number of people who use the data to make decisions?

Partnerships that don't serve at least one of those three goals are distractions. In Phase 1 and 2, MIR can't afford to spend time on partnership development that doesn't move the mission. A flattering outreach from a large company that wants to "explore alignment" but doesn't have a concrete path to any of those three outcomes gets a polite, short response and a note to revisit in Phase 3.

This document is organized by partner tier. Tier 1 is the most important and the most difficult. Tier 5 is relationship-building without formal agreements. Each tier has specific target organizations, a realistic assessment of the partnership opportunity, a concrete approach strategy, and a clear view of what MIR offers and what MIR needs.

One more framing note before getting into specifics: MIR's independence is its most valuable asset. It's what makes the registry data credible. It's what makes providers nervous about ignoring MIR and motivated to engage. Any partnership that compromises independence doesn't just hurt the specific relationship. It undermines every other relationship MIR has. This is not a theoretical concern. It will be tested. The response must be consistent and unambiguous.

---

## 2. Tier 1: AI Lab Partnerships

### Why These Are the Most Important and Most Delicate

The AI labs are the most important partnership targets because their models generate the incidents. Their cooperation could mean formal data-sharing agreements, structured feedback channels, joint research, and resources. Their opposition could mean legal challenges, attempts to discredit MIR's data, or pressure on the developer community to not participate.

The delicacy is obvious. MIR is, in effect, grading their models in public. The pitch needs to be honest about this reality: "We're collecting this data whether you participate or not. Incidents involving your models will appear in the registry. The question is whether you want to be engaged with that data, provide context on known issues, and demonstrate to your users that you take quality seriously. Participation doesn't give you editorial control. It gives you visibility and a structured feedback channel you don't currently have."

That pitch is true and defensible. MIR doesn't need the labs to like it. It needs the labs to find it more useful to engage than to ignore or oppose.

### Anthropic

**Assessment:** The most natural first partner. Anthropic's public safety mission, Constitutional AI research, and visible investment in responsible AI development create genuine alignment with MIR's goals. The pitch doesn't require convincing them to care about model quality. They already do. The pitch is about whether MIR's structured incident data is useful to their safety and quality work.

**Approach:** Through the AI safety and alignment team, not through business development or communications. The relevant stakeholders are technical researchers, not BD executives. MIR's executive director or a board member with Anthropic connections makes the first contact. Initial conversation should be framed as: "We're building the CVE for AI model behavior. We thought you'd want to know, and we wanted to hear your perspective on the taxonomy we're developing."

**What MIR offers:** Early access to incident data for Claude models before it goes fully public. Opportunity to provide context on known issues (published alongside incidents as "Provider Context," clearly labeled). Co-research on incident classification methodology. First look at patterns in Claude-related incidents so Anthropic can address them before they become widespread.

**What MIR needs from Anthropic:** No editorial control over incidents. What MIR wants: public acknowledgment that Anthropic engages with MIR data, potential funding (program-related investment or grant), and technical collaboration on taxonomy development.

**Timeline:** Outreach in Phase 1, Month 3 or 4. Formal partnership structure targeting Phase 2.

**Risk:** Anthropic's legal and communications teams may be cautious about any formal affiliation with a registry that publishes negative data about their products. Manage by keeping early conversations at the technical level and framing as research collaboration before raising formal partnership language.

### OpenAI

**Assessment:** The largest user base in the developer community means more potential incidents than any other model provider. OpenAI's relationship with transparency is more complicated than Anthropic's, but their safety team has genuine interest in real-world failure data. The structured feedback channel argument is particularly strong here: OpenAI gets enormous volumes of unstructured user feedback but has limited ability to classify and act on it systematically.

**Approach:** Through the safety and policy team, specifically avoiding the business development track in early conversations. The developer relations team is a secondary option if the safety team isn't responsive. Initial framing: MIR as a structured complement to their existing safety reporting, not a critic. OpenAI's public commitments to safety make it awkward for them to actively oppose a legitimate incident registry.

**What MIR offers:** Structured incident data that's more useful than raw user feedback. Potential for OpenAI to respond to incidents with official context. Research collaboration on GPT model failure patterns.

**What MIR needs:** Same as Anthropic. No editorial control. Public acknowledgment useful for MIR's credibility. Possible funding.

**Timeline:** Outreach in Phase 2 after MIR has demonstrated scale (at least 50,000 submissions). OpenAI is less likely to engage before MIR is clearly established.

**Risk:** OpenAI's communications posture can be defensive. The conversation needs to stay at the technical level until trust is established.

### Google DeepMind

**Assessment:** Gemini's adoption is growing and incident volume will grow with it. Google DeepMind has a serious responsible AI team and published research on AI evaluation. The competitive benchmarking angle is useful: MIR data shows real-world behavior, not curated benchmark performance, and that distinction matters to a lab that wants to prove its models perform well in practice.

**Approach:** Through Google DeepMind's responsible AI and safety teams. Google's size means more stakeholders and a longer decision process. The right contact is a senior researcher in the responsible AI group, ideally someone with published work on AI evaluation or safety.

**What MIR offers:** Real-world incident data that complements controlled evaluation. Comparative data showing how Gemini performs relative to other models in real developer workflows. Research collaboration opportunities.

**What MIR needs:** Engagement acknowledgment and ideally formal partnership at the research level.

**Timeline:** Phase 2 outreach after Gemini incident volume in the registry is meaningful enough to make the pitch concrete.

### Meta AI

**Assessment:** Meta's open-weight models (Llama series) present a different dynamic. The incidents are distributed across countless fine-tuned derivatives and deployment configurations, not just a single product. Meta's public commitment to open AI development creates an interesting alignment with MIR's open-source approach. The pitch here isn't about a single Meta product but about understanding how open-weight models behave differently in the wild than their benchmarks suggest.

**Approach:** Through Meta's Fundamental AI Research (FAIR) group. The academic and research framing is more appropriate than a business partnership pitch. Initial conversation: joint research on how open-weight models' real-world behavior diverges from benchmark evaluation. This is genuinely interesting research that MIR's incident data could support.

**What MIR offers:** Incident data specifically tagged to Llama-based models, showing how the base model's failure modes propagate (or don't) through fine-tuning and deployment variations.

**What MIR needs:** Meta's support for developers contributing incidents related to Llama deployments. Potential co-authorship on research. No funding expectation in Phase 2.

**Timeline:** Phase 2 or Phase 3, after MIR has meaningful Llama-related incident volume.

### Mistral

**Assessment:** European lab with genuine alignment on transparency and safety, and the EU AI Act creates specific regulatory pressure that MIR's compliance tools directly address. Mistral is smaller and more agile than the US labs. They're more likely to engage quickly and less likely to require lengthy internal review processes.

**Approach:** Through the policy and research team. The EU AI Act framing is the opener: "MIR's incident data can help you demonstrate EU AI Act compliance. Here's how the data maps to the Act's documentation requirements." This is a practical, near-term value proposition.

**What MIR offers:** EU AI Act compliance report templates pre-populated with incident data. Research collaboration. European credibility through a visible partnership.

**What MIR needs:** Endorsement and ideally funding from the European AI ecosystem angle. Mistral's engagement would help MIR establish credibility in European regulatory circles.

**Timeline:** Phase 2, Month 10-12.

### Cohere

**Assessment:** Cohere is enterprise-focused, and enterprise customers care deeply about model reliability and quality. Their customers are running AI in production workflows where failures have real business consequences. MIR's data is directly relevant to what Cohere's customers worry about.

**Approach:** Through Cohere's product and developer relations team. The pitch is about giving their enterprise customers confidence: "Companies using Cohere models can point to independent incident data showing Cohere's quality trajectory." This is a sales enablement argument, not just a safety argument.

**What MIR offers:** Cohere-specific model reliability data that their enterprise sales team can use. Potential white-label partnership for internal incident monitoring.

**What MIR needs:** Cohere's developer community participating in MIR, potential funding through enterprise partnership.

**Timeline:** Phase 2 or Phase 3.

---

## 3. Tier 2: Tool Maker Partnerships

### Why Tool Makers Matter

The incidents happen inside the tools. Cursor, GitHub Copilot, Aider — these are where developers actually experience model failures. Tool maker partnerships serve a different function than lab partnerships. Labs provide credibility and potential data context. Tool makers provide distribution and native integration.

An integration built into Cursor means every Cursor user sees MIR. A native "Report to MIR" button in VS Code eliminates the friction of running the CLI separately. Tool maker integrations are the fastest path to scale in data collection volume.

### Cursor

**Assessment:** Cursor is the fastest-growing AI coding IDE, with a strong developer community that's already self-selected for caring about AI coding quality. The users experiencing the most AI-related friction are exactly the users most likely to contribute incidents. Cursor's team is small, moves fast, and has publicly stated values around developer experience quality.

**Approach:** Direct outreach to the engineering team via GitHub, Twitter/X, and developer community channels. MIR should show up in Cursor's community (Discord, forums) as a genuine participant first, not just as an organization pitching a partnership. When the outreach happens, frame it as: "We're building infrastructure your users clearly want. Here's what native integration would look like. We built a prototype."

**What MIR offers:** A native integration spec (MIR provides the spec, Cursor implements or MIR contributes a PR). MIR's registry data enriched with Cursor-specific metadata that helps Cursor understand their users' pain points. Co-marketing: "Cursor partners with MIR for AI quality monitoring."

**What MIR needs:** A native "Report to MIR" button or menu option in Cursor. Cursor's mention of MIR to their user base.

**Timeline:** Phase 1, Month 4-6. Cursor integration is a top priority for early scale.

**Risk:** Cursor may be building their own quality feedback mechanism. If so, the pitch becomes: "Share that data with MIR (anonymized) and MIR's public registry gives your users comparative context."

### GitHub / GitHub Copilot

**Assessment:** The largest installed base of any AI coding tool. GitHub has 100 million developers. GitHub Copilot is in millions of developer environments. The GitHub Actions integration (a MIR-built action in the GitHub Marketplace) doesn't require GitHub's approval to ship, which is a meaningful advantage. A native Copilot integration would require GitHub's partnership, but the GitHub Actions path gives MIR distribution without waiting for a formal partnership.

**Approach:** Two parallel tracks. Track 1: ship the MIR GitHub Action to the Marketplace (no partnership required). Track 2: outreach to GitHub's developer relations team with data showing MIR GitHub Action adoption, and the pitch for a native Copilot integration.

**What MIR offers:** Structured incident data that GitHub can use to understand Copilot's real-world quality. MIR's external validation strengthens GitHub's "we care about quality" narrative. The GitHub Action as a distribution channel for MIR that drives GitHub users to the registry.

**What MIR needs:** Ideally, an official GitHub partnership acknowledgment and co-promotion of the Action. Practically, GitHub Copilot API access for deeper integration.

**Timeline:** GitHub Action ships in Phase 2 (unilateral). Partnership conversation in Phase 2-3 based on Action adoption numbers.

### Sourcegraph / Cody

**Assessment:** Sourcegraph has strong developer tools DNA and Cody is their AI coding assistant. They're known for caring about developer experience quality and have an engineering culture that aligns with MIR's values. They're smaller than GitHub, which means faster decisions and more flexibility.

**Approach:** Through the product and engineering team. Sourcegraph's developer community is engaged and technical. MIR should participate in their community forums before making a formal pitch.

**What MIR offers:** Cody-specific incident data, integration spec, and registry data enriched with Cody context.

**What MIR needs:** Native integration in Cody or at minimum a blog post and co-promotion.

**Timeline:** Phase 2.

### Replit

**Assessment:** Replit's user base is younger and includes a lot of beginner and intermediate developers learning to code with AI assistance. These users experience model failures differently than experienced developers. The incidents they report capture a different kind of failure: the model confidently generating code that appears correct to a beginner but isn't. This is a dataset that has real value for understanding how AI models mislead less experienced users.

The educational angle is also useful for MIR's nonprofit positioning: "We're studying AI model failures to protect developers at all experience levels."

**Approach:** Through Replit's community and developer relations team. The educational mission framing is the opener.

**What MIR needs from this partnership:** Replit user community awareness and ideally a native report option in the Replit interface.

**Timeline:** Phase 2-3.

### Windsurf (Codeium)

**Assessment:** Codeium's Windsurf is growing as a Cursor competitor. They're actively looking for differentiation. MIR partnership is a quality signal: "Windsurf partners with MIR, the independent AI model quality registry." For a product competing on quality, that association has marketing value.

**Approach:** Through product and developer relations. The differentiation angle is explicit: "This is a way to signal your quality commitment that Cursor and GitHub can't match without similar partnerships."

**Timeline:** Phase 2.

### JetBrains

**Assessment:** JetBrains IDEs have massive enterprise market share, especially in Java/Kotlin, Python, and Go. Their AI Assistant product is newer and less established than GitHub Copilot or Cursor. The JetBrains plugin MIR builds (see product roadmap) doesn't require JetBrains' partnership to publish. But a formal JetBrains partnership accelerates distribution significantly: featured placement in their plugin marketplace, mention in their developer communications, and potential native integration in JetBrains AI Assistant.

**Approach:** Through JetBrains' plugin ecosystem team and the AI Assistant product team. JetBrains is a Czech company with a thoughtful engineering culture. They respond well to technical quality arguments.

**Timeline:** Phase 2 for the plugin (unilateral). Partnership conversation in Phase 2-3.

### Aider

**Assessment:** Aider is open-source and community-driven, which makes it both the easiest integration and the most influential in certain developer communities. Open-source AI coding tools attract the developers most likely to contribute to MIR and most likely to write about it. Aider's maintainers are reachable directly. A GitHub PR with a MIR integration is a reasonable first step.

**Approach:** Contribute an integration PR directly. Engage with Aider's maintainers and community on GitHub and their Discord. This is a peer-to-peer open-source collaboration, not a business partnership.

**Timeline:** Phase 1. This is one of the first integrations to ship, because it's achievable quickly and builds open-source credibility.

---

## 4. Tier 3: Foundation and Standards Bodies

### Why These Matter

MIR needs institutional credibility that goes beyond "a bunch of developers think our data is good." Foundation partnerships and standards body relationships provide the kind of credibility that regulators, enterprises, and academic institutions recognize. They also provide governance options if MIR's organizational structure needs to evolve.

These relationships develop slowly. The value compounds over Phase 3 and 4, not Phase 1.

### Linux Foundation

The Linux Foundation hosts hundreds of open-source projects and has a well-understood governance model for neutral, vendor-independent technical projects. There are two relevant models:

**Full project under LF:** MIR becomes an LF project. LF provides governance structure, fiscal sponsorship infrastructure, and the LF brand. This is relevant if MIR's board determines that a more federated governance structure serves the mission better than a standalone nonprofit. The LF model requires giving up some organizational control in exchange for the institutional backing.

**Joint project with LF:** MIR partners with LF on a specific initiative (incident taxonomy standardization, for example) without becoming an LF project. This gets some of the credibility without the governance trade-offs.

**Approach:** Through LF's technical program management. Initial conversation should be exploratory: "We're aware of the LF model and want to understand what, if any, relationship makes sense for MIR's mission."

**Timeline:** Phase 3 conversation. Phase 4 decision if relevant.

### Apache Software Foundation

Similar to LF but with a different project culture. Apache's meritocracy model and the Apache License are both relevant if MIR wants to contribute core infrastructure (the classification schema, for example) to a foundation-hosted project.

**Timeline:** Phase 3-4, if relevant.

### OWASP (Open Worldwide Application Security Project)

OWASP is the closest existing model to what MIR is doing: a nonprofit organization that maintains authoritative, vendor-independent security intelligence (the OWASP Top 10 is the clearest analog). OWASP's model, governance, and community are all directly relevant to MIR.

This is less about formal partnership and more about organizational learning. MIR should study OWASP's history carefully: how they established authority, how they handled vendor relationships, how they managed the tension between accessibility and rigor.

If MIR and OWASP find genuine project overlap (AI security failures in coding tools, for example), a joint project is worth exploring. OWASP already has an AI Security project; MIR's incident data could feed it.

**Approach:** Engage with OWASP's AI Security project leaders. Explore data-sharing and joint research first.

**Timeline:** Phase 2 for initial engagement. Phase 3 for any formal collaboration.

### Partnership on AI (PAI)

PAI is a multi-stakeholder organization that includes AI labs, civil society organizations, and academic institutions. It's explicitly designed to bridge between the technical AI community and broader societal stakeholders. MIR's incident taxonomy work could contribute to PAI's broader frameworks for classifying AI harms and failures.

**Approach:** Through PAI's research team. MIR's contribution would be structured incident data that informs PAI's more qualitative work on AI impact. This is a peer research relationship, not a dependency.

**Timeline:** Phase 2.

### IEEE

IEEE is the primary standards body for technology engineering. An IEEE standard for AI incident classification and reporting would be a significant legitimizing event for MIR's taxonomy. MIR should position its taxonomy as a candidate for IEEE standardization rather than waiting for IEEE to develop a competing taxonomy.

**Approach:** Through IEEE's AI standards working groups. MIR's executive director or a board member with IEEE involvement should make the initial contact. The pitch: "We've developed a practical, validated taxonomy through real incident data collection. We'd like to contribute this as the foundation for an IEEE standard."

**Timeline:** Phase 3 for initial engagement. Phase 4 for any actual standards process (these take years).

### NIST

NIST's AI Risk Management Framework (AI RMF) is the US government's primary framework for AI risk governance. MIR's incident data is exactly the kind of real-world evidence that should inform AI RMF updates. Building a relationship with NIST's AI program now, while the AI RMF is still being refined, is more valuable than trying to influence a finished standard later.

**Approach:** Through NIST's Information Technology Laboratory. Offer to contribute incident data to NIST's AI research. Participate in public comment processes. Submit responses to NIST AI-related RFIs. These are public processes and MIR can participate without a formal partnership agreement.

**Timeline:** Phase 1 and 2 (public comment participation is available now). Formal collaboration in Phase 3.

---

## 5. Tier 4: Academic Institutions

### The Role of Academic Partnerships

Academic partnerships serve three purposes. First, research credibility: papers co-authored with MIR researchers, or papers that cite MIR data, establish MIR's data as scientifically valid. Second, talent pipeline: graduate students and postdocs who work with MIR data become advocates and eventually practitioners who carry MIR into the industry. Third, independent validation: when academic researchers publish findings based on MIR data and those findings hold up to peer review, it's the strongest possible validation of the registry's quality.

The model for each academic partnership is: visiting researcher program (researchers spend time embedded with MIR), shared datasets (MIR provides data for published research with appropriate attribution and privacy protections), co-authored papers, and student internships or capstone projects.

### Stanford HAI (Human-Centered AI Institute)

Stanford HAI produces policy-relevant AI research that reaches the audiences MIR most needs to influence: government, enterprise leadership, and major media. A co-authored paper on AI model failure patterns from MIR data, published by HAI, is a very different signal than MIR publishing the same analysis on its own.

**Research angle:** Systematic analysis of how AI model failure patterns correlate with downstream software quality metrics. This requires combining MIR incident data with post-deployment code quality data, which is a genuinely interesting research question.

**Approach:** Through HAI faculty with interests in AI evaluation, AI safety, or software engineering. The initial conversation offers MIR's dataset as a research resource.

**Timeline:** Phase 2.

### MIT CSAIL (Computer Science and Artificial Intelligence Laboratory)

MIT CSAIL has world-class research programs in both computer systems and AI. The most relevant research angle is the technical analysis of model failure modes: why do certain failure patterns appear, what structural features of model training or architecture predict which failures occur, and how do failures propagate through software systems.

**Research angle:** Technical characterization of AI coding model failures. What structural patterns in model behavior explain the incidents in MIR's registry? This is deep technical research that requires serious ML expertise.

**Approach:** Through CSAIL faculty in machine learning, software engineering, or AI safety.

**Timeline:** Phase 2-3.

### CMU AI Safety

Carnegie Mellon's AI safety research program is one of the most practically-oriented in the US. Their research often bridges technical AI safety (model internals) and applied safety (what actually goes wrong in deployed systems). MIR's incident data is applied safety evidence.

**Research angle:** Using real incident data to validate or challenge theoretical AI safety frameworks. Do the failure modes that appear most frequently in MIR's registry match the failure modes that safety researchers predicted? Where are the gaps?

**Approach:** Through the Software and Societal Systems Department and the Heinz College's Public Policy programs. CMU has particularly strong connections between technical and policy research.

**Timeline:** Phase 2.

### Oxford (Centre for the Governance of AI or successor institutions)

Oxford's AI governance research reaches European regulators and policymakers in ways that US institutions don't. A relationship with Oxford's AI governance research community connects MIR to EU policy discussions and adds European credibility that's valuable for the EU AI Act engagement.

**Research angle:** How does real-world AI incident data should inform AI governance frameworks? What would evidence-based AI regulation look like if it drew on systematic incident registries like MIR?

**Approach:** Through governance and policy-focused AI researchers. This relationship is explicitly about policy impact, not technical research.

**Timeline:** Phase 2-3.

### UC Berkeley CHAI (Center for Human-Compatible AI)

CHAI is Stuart Russell's center and focuses on AI alignment from a long-term safety perspective. The connection to MIR is at a higher level: CHAI cares about understanding AI system behavior in ways that remain legible to humans. MIR's incident taxonomy is, among other things, an attempt to make AI model failures legible and structured.

**Research angle:** Is MIR's incident taxonomy a useful lens for understanding AI alignment failures in the near term? Can structured incident data from developer tools illuminate questions about AI system corrigibility or value alignment?

**Approach:** Through CHAI's research staff and postdocs. This is a longer-term, more conceptual research relationship.

**Timeline:** Phase 3.

### Georgetown CSET (Center for Security and Emerging Technology)

CSET is explicitly focused on national security implications of emerging technology, including AI. They have direct relationships with US government officials and congressional staff. For MIR's regulatory engagement goals, CSET is a high-value partner.

**Research angle:** AI model failure data as a national security and critical infrastructure concern. If AI coding tools are producing systematic failures in security-sensitive code, that's a CSET research question.

**Approach:** Through CSET's research staff. Offer MIR's dataset for research on AI system reliability in sensitive domains.

**Timeline:** Phase 2-3.

---

## 6. Tier 5: Regulatory Body Relationships

These are relationships, not formal partnerships. MIR doesn't enter contractual agreements with government bodies. MIR builds relationships, participates in public processes, provides expert input, and makes data available for policy purposes.

### EU AI Office

The EU AI Office is the newly established body responsible for implementing the EU AI Act, particularly for general-purpose AI models. MIR's incident data is directly relevant to the AI Office's work: they need to know how AI models actually fail in practice, not just how they perform on curated benchmarks.

**How MIR engages:** Submit comments on implementing regulations. Respond to public consultations. Offer MIR's data as a resource for the AI Office's own analysis. Seek invitations to participate in AI Office workshops and expert panels. The goal is to become a recognized source of real-world incident data in EU policy circles.

**Who at MIR:** The executive director or a policy-focused board member leads EU regulatory engagement. MIR may eventually need a European policy director.

**Timeline:** Start in Phase 2. EU AI Act implementation is happening now and MIR should be present in those conversations.

### UK AI Safety Institute

The UK AISI conducts AI model evaluations and is building a body of knowledge about AI model behavior. MIR's incident data complements their structured evaluation approach: MIR captures what happens in real developer workflows, while AISI's evaluations capture controlled test scenarios.

**How MIR engages:** Reach out directly to share MIR's incident data relevant to models AISI is evaluating. Offer to collaborate on research that combines AISI's controlled evaluation data with MIR's real-world incident data. Participate in AISI's public consultations.

**Timeline:** Phase 2.

### NIST

(See also Tier 3 section.) NIST's relationship is both a standards body relationship and a regulatory relationship, since NIST guidance increasingly shapes US federal AI procurement requirements.

**How MIR engages:** Participate in public comment on AI-related NIST publications. Respond to NIST's AI-related RFIs. Contribute incident data to NIST's AI research programs. Seek inclusion of MIR data in NIST AI evaluation frameworks.

**Timeline:** Active from Phase 1 (public comments available now).

### US Congressional Staff

Congressional offices working on AI policy (House Science and Technology Committee, Senate Commerce Committee, and relevant caucuses) are shaping federal AI legislation. MIR's incident data is the kind of concrete, real-world evidence that's useful in policy briefings.

**How MIR engages:** Brief interested congressional staff on MIR's findings. Prepare concise briefing documents that translate incident data into policy-relevant language. Be available to testify if relevant hearings occur. This isn't lobbying. It's providing expert information to policymakers who request it.

**Timeline:** Phase 2-3. Congressional engagement requires credible data first.

### Singapore IMDA (Infocomm Media Development Authority)

Singapore is a leader in AI governance in the Asia-Pacific region and has developed frameworks (AI Governance Framework, AI Verify) that other Asian jurisdictions look to. Building a relationship with IMDA opens MIR's presence in Asia-Pacific regulatory circles.

**How MIR engages:** Participate in IMDA's AI governance consultation processes. Explore whether MIR's incident data can contribute to Singapore's AI Verify framework.

**Timeline:** Phase 3-4.

---

## 7. Partnership Stages and Pipeline Tracking

Every partnership target moves through the same stages. MIR tracks all targets in a single pipeline document, updated monthly by the executive director.

### Stage Definitions

**Stage 1: Identified.** We know who they are and why they matter. We've researched the relevant stakeholders, the right entry point, and the most relevant pitch angle. No contact made yet.

**Stage 2: Outreach.** Initial contact made. Email sent, community engagement happening, or mutual connection made an introduction. Waiting for response or setting up first conversation.

**Stage 3: Conversation.** Active dialogue. At least one substantive meeting has happened. Both sides understand what the relationship could look like. Assessing fit.

**Stage 4: Pilot.** A specific, time-bounded collaboration is underway. This could be a data-sharing trial, a joint research project, a co-authored blog post, or a prototype integration. The goal of a pilot is to demonstrate value before committing to a formal partnership.

**Stage 5: Formal Partnership.** A written agreement (MOU, partnership agreement, research collaboration agreement, or integration agreement) is signed. Terms are clear and documented. Relationship has defined deliverables and review cadence.

**Stage 6: Active and Maintained.** The partnership is producing value for both parties. Regular check-ins. Clear metrics. Annual review.

### Pipeline Tracker Format

| Partner | Tier | Stage | Last Contact | Next Action | Owner | Priority |
|---------|------|-------|-------------|-------------|-------|---------|
| Anthropic | 1 | Identified | — | Find intro contact | ED | High |
| Cursor | 2 | Identified | — | Submit integration PR | Engineering | High |
| Aider | 2 | Identified | — | Open GitHub issue | Engineering | High |
| GitHub | 2 | Identified | — | Ship GH Action, then pitch | Engineering | High |
| OWASP | 3 | Identified | — | Join AI Security project | ED | Medium |
| NIST | 5 | Identified | — | Submit RFI comment | Policy | Medium |
| Stanford HAI | 4 | Identified | — | Identify faculty contact | Research | Medium |

This tracker is reviewed in monthly leadership meetings. Stalled conversations get a 60-day timeout and then either a different approach or a re-categorization to a lower priority.

### Timeline Expectations by Tier

- **Tier 1 (AI Labs):** 6-18 months from first outreach to formal partnership. These organizations have extensive internal review processes.
- **Tier 2 (Tool Makers):** 1-6 months. Smaller organizations, faster decisions. Technical integrations can happen in parallel with partnership conversations.
- **Tier 3 (Foundations/Standards):** 12-36 months for formal relationships. These organizations move slowly. Start early.
- **Tier 4 (Academic):** 3-12 months for research collaboration agreements. Individual faculty move faster than institutional agreements.
- **Tier 5 (Regulatory):** No formal timeline. These are ongoing relationship-building activities, not milestone-based.

---

## 8. Partnership Terms Framework

### What MIR Offers (by tier)

Every partnership conversation starts with what MIR can provide, because MIR has genuinely valuable things to offer.

**To AI Labs:**
- Early access to incident data for their models before it's fully public
- Structured feedback channel for real-world failure patterns
- Opportunity to submit "Provider Context" alongside incidents (published transparently, clearly labeled as provider-supplied)
- Research collaboration on incident classification and failure characterization
- Co-authored publications and white papers

**To Tool Makers:**
- Integration spec and API access for native MIR reporting
- Registry data enriched with tool-specific metadata
- Co-marketing and partnership acknowledgment
- Early access to new API features
- Featured placement in MIR's tool compatibility list

**To Foundations and Standards Bodies:**
- MIR's incident taxonomy as a starting point for standardization
- Real-world incident data for standards development
- Public contribution to foundation-hosted projects
- MIR's open-source tooling under an appropriate license

**To Academic Partners:**
- Dataset access (with appropriate privacy protections)
- Visiting researcher program (embedded researchers work within MIR)
- Co-authorship on published research
- Student internship placements (unpaid, but substantive work)
- Attribution and citation in MIR publications

### Non-Negotiables

These terms apply to every partnership, regardless of tier. There are no exceptions:

**1. MIR's editorial independence is absolute.** No partner has any input into how incidents are classified, which incidents are published, or what MIR's analysis concludes. No partner can request the removal or modification of published incidents. No partner can see unpublished incidents before they enter MIR's review queue.

**2. Incident data remains public.** Any data collected through partner channels is subject to the same public transparency as directly collected data, unless there's a specific, documented reason for an exception (and those exceptions are published). MIR doesn't create private archives of incidents for partners.

**3. Attribution is accurate.** When a provider contributes context on an incident, it's labeled as "Provider Context: [Provider Name]" and clearly separated from the incident record. MIR doesn't present provider context as MIR's own analysis.

**4. Partnership terms are public.** The existence of formal partnerships and their general structure is disclosed on MIR's website. MIR doesn't have secret partnership agreements.

### What's Negotiable

**Timing of data access.** Early-access partners can see incident data for their models a defined period before it goes fully public. This can be 24 hours, 48 hours, or one week. Not longer. The purpose is to allow providers to prepare a response, not to suppress disclosure.

**Co-branding and joint announcements.** MIR is flexible on how partnerships are announced and what branding appears on joint materials.

**Research scope.** The specific questions addressed in joint research are negotiated. MIR's research agenda is not fixed.

**Data format and delivery.** API access, flat file delivery, database access — the technical format for data sharing is flexible.

**Financial terms.** For white-label and enterprise partnerships, pricing is negotiable within published ranges. For research partnerships, cost-sharing for data infrastructure is negotiable.

---

## 9. Red Lines: Partnerships MIR Won't Pursue

These aren't judgment calls. They're bright lines that apply without exception.

**No exclusive data deals.** MIR won't give any partner exclusive access to any incident data. The entire value of the registry is its public nature. Exclusivity arrangements destroy that value.

**No partnerships where a provider can suppress or modify incident reports.** This includes indirect suppression (financial arrangements that create incentives for MIR to quietly deprioritize certain incidents). If it's in the registry, it's in the registry.

**No pay-for-favorable-classification.** MIR won't sell upgraded incident classifications, featured positions in search results, or any other mechanism that allows partners to appear better in MIR data than their actual incident record warrants.

**No partnership with organizations whose primary mission conflicts with MIR's independence.** This includes organizations whose business model depends on AI model failures remaining hidden, organizations actively lobbying against AI transparency requirements, and organizations that have publicly attempted to suppress or discredit legitimate AI incident data.

**No partnerships contingent on MIR changing its governance structure in ways that reduce independence.** If a large funder conditions funding on joining their board or adopting their incident policies, MIR declines.

**No consulting or advisory relationships with AI providers for compensation.** MIR staff and board members don't take paid consulting roles with organizations whose models are in the registry. This is a conflict of interest policy that applies to the organization, not just formal partnerships.

Maintaining these red lines will cost MIR opportunities. Specific partnerships and funding sources will be declined because of them. That's the cost of independence. The alternative, a registry that's financially dependent on the organizations it monitors, is not a registry. It's a PR operation.

---

## 10. Internal Governance for Partnerships

### Partnership Authority

The executive director has authority to pursue partnership conversations up through Stage 3 (active conversation) and to execute Stage 4 pilots without board approval, provided the pilot doesn't create any financial obligations or exclusivity arrangements.

Formal partnerships (Stage 5) require board approval. The board reviews the proposed partnership terms, confirms no red lines are implicated, and approves. This process should take no more than two weeks for straightforward partnerships.

Financial agreements that exceed $50,000 in total value (received or committed) require board approval regardless of stage. Agreements below $50,000 can be approved by the executive director with notification to the board within 30 days.

### Conflict of Interest Checks

Before approving any formal partnership, MIR's executive director conducts a conflict of interest check:
- Do any MIR board members have financial relationships with the partner?
- Does the partner's leadership have any financial relationships with MIR board members?
- Has the partner previously engaged in behavior that conflicts with MIR's values (suppressing incident data, misrepresenting model performance, lobbying against AI transparency)?

Conflicts are disclosed to the board and the affected board member recuses from the vote.

### Partnership Review Cadence

All active formal partnerships are reviewed annually. The review asks: is this partnership still serving MIR's mission? Has the partner's behavior been consistent with the partnership terms? Do the terms need updating given how MIR has evolved?

Partnerships that aren't adding value are dissolved. A partnership that looks good on the website but creates no data, no credibility, and no resources is not worth the relationship maintenance cost.

---

## 11. Communication and Outreach Playbook

### First Contact

Every first outreach is personalized. No template emails. The person receiving MIR's outreach has usually been researching AI quality issues for years. They can spot a canned pitch immediately and it's an automatic credibility hit.

The first message does three things: establishes why MIR is reaching out to this specific person (not "dear AI safety team"), explains what MIR is in two to three sentences, and makes a concrete ask (a 30-minute conversation, not "to explore synergies"). It's short. One page maximum.

### What to Send Before the First Meeting

A first meeting packet. Not a 50-page deck. Three things:
1. A one-page MIR overview with links to the registry, the CLI GitHub repo, and one example of MIR data in action
2. A one-page tailored to this specific partner: why their participation matters, what MIR offers them specifically, what a first step would look like
3. A sample dataset of incidents relevant to their domain or their models

### After the Meeting

A follow-up within 24 hours with the specific next steps discussed. If no next steps were agreed on, a gentle prompt: "Based on our conversation, I thought a good next step might be X. Does that seem right to you?"

Conversations that don't progress to Stage 3 within 60 days get a single follow-up and then get moved to "dormant." MIR doesn't chase. If a partnership is valuable, the other party will respond when the time is right.

### Announcing Partnerships

Partnership announcements are factual and specific. They say what the partnership actually is (an integration, a research collaboration, a data-sharing agreement) and what it means concretely. They don't say "we're thrilled to partner with..." or "this exciting collaboration will transform..."

Every partnership announcement links to the specific terms of the partnership as published on MIR's website. Transparency in how we describe partnerships is part of how MIR demonstrates its general commitment to transparency.

---

*This document is a living planning document. The partnership pipeline is updated monthly. Strategy-level guidance is reviewed quarterly. Red lines are reviewed annually and require board action to change.*

**Related Documents:**
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md) — overall growth context
- [03_Phase_2_Traction_Plan](03_Phase_2_Traction_Plan.md) — Phase 2 execution, including partnership milestones
- [07_Product_Line_Expansion_Roadmap](07_Product_Line_Expansion_Roadmap.md) — product context for tool maker integrations
- [09_MA_Opportunity_Assessment](09_MA_Opportunity_Assessment.md) — when partnerships become absorptions

---
*MIR (Model Incident Registry) | 501(c)(3) Non-Profit*
*Making AI model behavior visible, structured, and public.*
