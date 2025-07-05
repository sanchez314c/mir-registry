# MIR — Model Incident Registry
## Growth Strategy Overview

**Document Type:** Strategic Planning
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Executive Team
**Status:** Active

---

## Table of Contents

1. [Introduction: What Growth Means for MIR](#1-introduction-what-growth-means-for-mir)
2. [Community-Led Growth Philosophy](#2-community-led-growth-philosophy)
3. [Network Effects of Incident Data](#3-network-effects-of-incident-data)
4. [The MIR Flywheel](#4-the-mir-flywheel)
5. [Key Growth Levers](#5-key-growth-levers)
6. [Growth vs. Mission Alignment](#6-growth-vs-mission-alignment)
7. [Competitive Moat](#7-competitive-moat)
8. [Summary: The Long Game](#8-summary-the-long-game)

---

## 1. Introduction: What Growth Means for MIR

MIR is not a startup optimizing for exit multiples. It's a 501(c)(3) with a specific, narrow mission: be the authoritative public record of AI model behavior failures. That mission only works at scale. A registry with 50 submissions is a curiosity. A registry with 1 million submissions is infrastructure for the AI industry.

Growth, for MIR, is the mechanism by which the mission becomes real. Every developer who installs the CLI is another sensor. Every submitted incident is another data point that makes the aggregate picture more accurate. Every intelligence report published is another reason a regulator picks up the phone. Growth here isn't vanity. It's operational necessity.

This document covers MIR's overall philosophy on growth: why we grow the way we grow, what mechanisms drive that growth, and why building it this way creates something that's genuinely hard to replicate. It's the strategic frame that every phase-specific plan (see Phase 1, Phase 2, and beyond) operates within.

---

## 2. Community-Led Growth Philosophy

MIR doesn't buy growth. There's no advertising budget, no growth hacker running paid acquisition campaigns, no referral bounties. The registry grows because developers find it useful and tell other developers about it. That's the only kind of growth that works long-term for a credibility-dependent institution.

The CVE program is the clearest analog here. When MITRE launched the Common Vulnerabilities and Exposures list in 1999, they didn't run ads. They built something that security researchers needed, made the data free and open, and let the community do the rest. Today, CVE IDs appear in patch notes, security advisories, regulatory filings, and news articles. Every vendor references them. Every CISO tracks them. That happened because the data was good, the access was free, and the community adopted it as the shared language for talking about vulnerabilities.

MIR is trying to build the same thing for AI model behavior. And the same logic applies: you earn that status, you don't buy it.

Community-led growth works for MIR for three specific reasons. First, the people who experience AI model failures are developers and researchers, and they trust peer recommendations far more than marketing. When a developer sees a colleague mention MIR in a pull request comment or a Slack channel, that carries weight that a banner ad never will. Second, community growth produces better data. Developers who choose to participate are more likely to submit thoughtful, well-labeled incidents than developers who were incentivized to submit anything. Data quality is existential for MIR's credibility. Third, community trust is the foundation of MIR's independence. A non-profit that funds itself through community trust and neutral data is fundamentally different, and more trustworthy, than one that grows through corporate partnerships or paid acquisition.

This doesn't mean MIR is passive about growth. Community-led doesn't mean sitting back and hoping. It means investing in everything that makes the community experience better: documentation, tooling, onboarding, feedback loops, public recognition of contributors. It means showing up where developers actually are, on GitHub, Hacker News, conference hallways, X and Bluesky threads, and being genuinely helpful. It means publishing data that developers find useful even if they never submit an incident themselves. The community grows when MIR earns it, and earning it requires active work.

The specific growth activities in Phase 1 and Phase 2 all flow from this philosophy. Every decision about how to acquire users gets filtered through the question: does this attract developers who will contribute quality data over time, or does it inflate numbers that don't serve the mission?

---

## 3. Network Effects of Incident Data

The core insight behind MIR's growth model is that incident data has network effects. More submissions make the registry more valuable, which attracts more users, who submit more incidents, which makes the registry more valuable again. This is the same dynamic that makes social networks or marketplaces hard to displace, except the underlying asset here is structured public data rather than user relationships.

Here's how this plays out concretely. In month one, MIR might have 200 incidents. A developer can browse them, find a few relevant to their work, and get some value. It's interesting but not essential. By month twelve, with 50,000 incidents properly categorized and searchable, that same developer can run a query like "show me all hallucination events in code generation tasks involving Python, submitted against Claude 3.5 Sonnet in the last 90 days" and get back a meaningful dataset. They can see whether the issues they're experiencing are isolated or systemic. They can benchmark what they're seeing against community data. That's genuinely useful in a way that 200 incidents never could be.

The network effect compounds across several dimensions. More submissions mean better pattern detection, because statistical significance requires volume. A single incident of a model ignoring a system prompt could be user error. Five hundred incidents with the same category tag, submitted by different users across different tools and contexts, is a pattern worth reporting. Better pattern detection means more useful intelligence reports. More useful intelligence reports mean more developers trust and rely on MIR data. More developers using MIR data means more of them install the CLI and contribute incidents. The loop tightens over time.

This is why the CVE comparison is so apt, and also where the analogy gets even more interesting. CVE/NVD became essential not just because it was first, but because being first in a network-effects business means you accumulate data that latecomers can't replicate. If a competitor tried to launch a rival AI incident registry in 2028, after MIR has two years of structured incident data, they'd be starting from zero. They couldn't replicate MIR's historical dataset, and they couldn't immediately offer the same pattern detection and intelligence that MIR can. The data moat compounds annually.

The specific schema design for MIR incidents is built to maximize this effect. Every incident captures not just what went wrong, but the context: which model, which version, which tool, what task type, what the user expected vs. what happened. That structured context is what enables aggregate analysis. Raw error logs don't have network effects. Structured, consistent, searchable incident records do.

---

## 4. The MIR Flywheel

Every growth strategy benefits from identifying the core flywheel: the self-reinforcing cycle that, once spinning, accelerates on its own momentum. For MIR, the flywheel has six stages.

**Stage 1: Install.** A developer installs the MIR CLI. This happens because they saw it mentioned in a blog post, a colleague recommended it, or they found it while searching for solutions to AI tool issues. Installation friction must be as low as possible. One command, works with the tools they already use, no account required to start.

**Stage 2: Encounter.** The developer has an AI model failure while working with Claude Code, Cursor, Aider, or another supported tool. This is inevitable. Every developer using AI coding tools encounters hallucinations, instruction failures, unexpected regressions, and other issues regularly. The CLI is sitting in their environment, waiting.

**Stage 3: Submit.** The CLI intercepts or detects the incident and prompts the developer to submit. The submission experience is fast and low-friction: confirm the pre-captured context, add a brief description, assign a category, and submit. The developer gets a MIR ID back. The whole process takes under a minute.

**Stage 4: Registry grows.** The submission joins the public registry. The incident is indexed, categorized, and contributes to aggregate patterns. The registry is more complete and more useful than it was 60 seconds ago.

**Stage 5: Patterns emerge.** As volume accumulates, MIR's analysis layer identifies patterns. A model version shows elevated rates of context loss in long conversations. A specific tool integration produces systematically different results than direct API access. Instruction-following failures cluster around certain prompt structures. These patterns get surfaced in the public registry and in published intelligence summaries.

**Stage 6: Trust and reach expand.** Developers read the intelligence summaries. Tech journalists cite MIR data. Researchers reference MIR IDs in papers. AI lab engineering teams follow pattern reports to catch regressions. New developers discover MIR through all of these channels and go back to Stage 1. Each turn of the flywheel brings in more developers, who contribute more data, which produces better patterns, which attracts more attention, which brings in more developers.

The flywheel is self-reinforcing, but it doesn't spin at the same speed throughout. The first few thousand submissions are the hardest to acquire because the value of the registry is still nascent. Once the registry hits critical mass (roughly 50,000 well-categorized incidents based on comparable data products), the flywheel accelerates significantly because the value proposition becomes obvious and demonstrable. Phase 1 and Phase 2 are about getting the flywheel spinning fast enough to sustain itself.

---

## 5. Key Growth Levers

MIR has seven primary growth levers. Some operate immediately, some build over time. Understanding which lever to pull at which phase is central to the growth strategy.

**Lever 1: CLI Integration Friction Reduction**

The single biggest barrier to incident submission is the cost of reporting. If submitting an incident takes 5 minutes of manual form-filling, most developers won't bother. If the CLI captures context automatically, pre-fills the incident form, and submits in 30 seconds, most developers will. Every engineering investment in reducing submission friction directly increases submission volume. This lever is most important in Phase 1, when the core tool experience is being established.

The specific friction points to eliminate: installing the CLI (one-command install via npm/pip/brew), activating it in an existing environment (should auto-detect Claude Code, Cursor, Aider), capturing incident context (automatic where possible, prompted for required fields), and confirming and submitting (single confirmation, no account required for initial submissions). Phase 1 success depends heavily on getting all four of these right.

**Lever 2: Public Data Creating Discovery**

Every incident in the public registry, and every intelligence summary MIR publishes, is indexable content. Developers search for specific model behaviors all the time: "Claude hallucinates function signatures," "Copilot suggesting deprecated APIs," "Cursor losing context in long sessions." When MIR's registry has documented incidents covering these searches, MIR shows up in the results. This is organic SEO driven by the value of the data itself, not by content marketing campaigns.

This lever builds slowly and compounds over time. At 1,000 incidents, MIR might rank for a handful of specific searches. At 100,000 incidents, well-categorized and publicly searchable, MIR becomes a go-to resource for developers researching AI tool behavior. The registry's public accessibility is therefore a growth investment, not just a transparency commitment.

**Lever 3: Intelligence Reports Generating Press**

MIR's quarterly and annual intelligence reports are the mechanism by which incident data gets translated into broader public understanding. A report that shows, with specific data, that a particular model version introduced a measurable regression in code generation accuracy is news. Tech journalists cover it. AI lab engineering teams respond to it. Regulators reference it. Enterprise AI buyers use it to inform procurement decisions.

Each intelligence report is a media moment that expands MIR's reach to audiences who might not have found the CLI directly. The report gets covered, the coverage links to MIR, readers who find themselves interested install the CLI, and the flywheel turns faster. The reports must be genuinely data-driven and editorially independent. A report that reads like a press release for or against any particular AI provider will destroy the credibility that makes this lever work.

**Lever 4: Provider Partnerships Creating Legitimacy**

When an AI lab formally partners with MIR, it signals to the developer community that MIR is a credible institution worth engaging with. This is especially important in Phase 2, when MIR is trying to expand beyond its early-adopter base to a broader developer audience. Developers who are skeptical of a new organization take note when established AI providers treat it as a legitimate counterpart.

Provider partnerships also create practical growth opportunities: joint announcements, mutual audiences, API access for validation that improves data quality. The key constraint is that partnerships must not compromise independence. MIR data must remain editorially separate from any provider relationship. The Phase 2 partnership playbook details how to structure these relationships to preserve independence while still benefiting from the legitimacy signal.

**Lever 5: Regulatory References Creating Mandate**

Regulatory agencies are increasingly attentive to AI model behavior. As they develop frameworks and requirements around AI system documentation and accountability, MIR's registry becomes a natural reference point. When a regulator cites MIR data in a guidance document, or when a compliance framework recommends using MIR IDs to track model behavior issues, it creates a soft mandate for AI-deploying organizations to participate in MIR.

This lever operates on a longer timeline. Regulatory adoption of any new standard moves slowly. But the groundwork for it starts in Phase 1 and Phase 2 through proactive engagement: briefing relevant regulatory staff, submitting public comments on AI regulation that reference MIR data, and ensuring MIR's public data is accessible in formats that regulatory researchers can use. By Phase 3 and 4, regulatory references can become a significant driver of enterprise adoption.

**Lever 6: Academic Citations Building Credibility**

Researchers studying AI model behavior, AI safety, and AI policy need data. MIR's public incident registry, with its structured schema and open access, is a natural source for academic work. When researchers cite MIR data in papers, those citations spread MIR's name through academic and research communities that feed into industry and policy circles.

Academic credibility also acts as a counter to any attempts by AI providers to dismiss MIR findings. A non-profit registry that's been cited in peer-reviewed research is much harder to dismiss as biased or unscholarly. This lever operates slowly but the citations accumulate permanently. MIR should actively make it easy for researchers to access and cite data: clear data export formats, DOI-style persistent identifiers for incidents, and a formal research data request process.

**Lever 7: Open-Source Community Contributions**

The CLI tool itself is open source. Developers who care about AI safety and model behavior are exactly the kind of developers who contribute to open-source projects. As the MIR CLI gains a contributor community, those contributors build features (new IDE integrations, better incident categorization, plugin systems), fix bugs, and advocate for MIR within their own networks.

Open-source contributions also reduce MIR's development costs, which matters for a non-profit with limited engineering headcount. A plugin system that lets the community build integrations for new AI tools means MIR's coverage can expand faster than a small team could build internally. Phase 2 includes launching a formal contributor program with recognition, not monetary incentives, which preserves both the budget and the integrity of the program.

---

## 6. Growth vs. Mission Alignment

MIR's mission is to be the independent, authoritative public record of AI model behavior failures. Growth serves this mission when it increases the quality and coverage of the registry. Growth undermines the mission when it compromises editorial independence, dilutes data quality, or creates incentives that bias the registry toward any particular outcome.

The clearest test for any growth decision is: does this bring in more high-quality incident data from real developers experiencing real AI failures? If yes, pursue it. If it brings in inflated submission numbers from bots, incentivized low-effort reports, or politically motivated submissions, it's harmful regardless of how it looks in a dashboard.

This has specific implications for how MIR approaches certain growth tactics that other organizations might consider normal. MIR won't pay for incident submissions. Monetary incentives corrupt data quality and create selection effects. MIR won't partner with AI providers in ways that give them editorial input on what gets published. MIR won't suppress incident categories that are unflattering to major providers, even if those providers are funders or partners. Independence is the asset. Compromising it for growth is trading the mission for metrics.

Where growth and mission align perfectly: better tooling that makes honest incident reporting easier for developers who actually experienced the issue. More integrations that capture incidents automatically where consent is given. More accessible data formats that let researchers and journalists find and use MIR data. Better intelligence analysis that makes the registry's aggregate patterns visible and useful. These all grow MIR and serve its mission at the same time.

Where tension exists: provider partnerships (managed by keeping editorial independence explicit and contractual), revenue generation (constrained to sources that don't create conflicts), and any gamification of the submission process (which might inflate numbers while degrading quality). The governance structure, detailed in the non-profit governance documents, is designed to protect against these tensions by ensuring no single funder or partner can influence what MIR publishes.

The framing to keep in mind: MIR is building a public good. The growth of a public good is justified by the value it creates for the public, not by the metrics it generates for internal stakeholders. Every growth decision should pass the test of whether a skeptical developer who cares deeply about AI safety would look at it and say "yes, that makes sense for what MIR is trying to do."

---

## 7. Competitive Moat

MIR has a real and defensible competitive position. Understanding why matters for strategic decisions about where to invest.

The first and most important element of the moat is the historical incident dataset. Every quarter that MIR operates and accumulates well-categorized incidents, the dataset becomes harder to replicate. A competitor starting in 2028 can't recreate two years of structured incident data. They can start capturing new incidents, but they can't offer the historical trend analysis, the version-over-version regression tracking, or the longitudinal patterns that MIR will have built. Historical data doesn't just age well, it compounds in value as more data is added to contextualize it.

The second element is the schema and taxonomy. MIR's incident categories, severity levels, tool tags, and model identifiers are a structured vocabulary for talking about AI model behavior. If this vocabulary gets adopted by developers, tools, research papers, and eventually regulatory frameworks, it becomes a standard. Standards are sticky. Once developers are labeling incidents with MIR taxonomy categories, and once those categories appear in research papers and compliance frameworks, the schema itself becomes an industry fixture that would cost a lot to displace.

The third element is the integration network. Every IDE plugin, CI/CD integration, and tool connector that MIR builds or that the community builds creates switching costs. A development team that has MIR integrated into their Claude Code environment, their GitHub Actions workflow, and their internal incident tracking system has built real dependencies. Switching to a hypothetical competitor means rebuilding all of those integrations and migrating or abandoning historical incident data. These switching costs don't exist on day one, but they grow with every integration deployed.

The fourth element is legitimacy through independence. This is MIR's most fragile but also most valuable competitive asset. A corporate entity trying to build a competing incident registry would immediately face questions about who controls the data and whether the registry would ever show their own models in an unflattering light. A competitor funded by AI providers would face similar credibility problems. MIR's 501(c)(3) structure, editorial independence, and community governance are genuine differentiators that a corporate competitor can't easily replicate by changing a business model document. Trust like this is built over years and destroyed quickly. Competitors would have to spend years establishing comparable credibility before they could offer the same authoritative position.

The fifth element is first-mover advantage in regulatory conversations. Regulations tend to designate specific standards bodies and reference databases once. Once MIR is cited in a regulatory framework, that creates a durable reference point. Regulators don't regularly swap out the data sources they reference. Getting there first is part of the moat.

None of this means MIR is unassailable. A well-funded competitor with a long time horizon could build something credible. The defense is to grow fast enough in Phase 1 and Phase 2 that the data volume and legitimacy gap becomes very hard to close by the time serious competition emerges.

---

## 8. Summary: The Long Game

MIR is playing a multi-year game. The goal is to become as essential to AI model accountability as CVE is to software vulnerability disclosure. That doesn't happen in a product launch. It happens through consistent execution of a clear strategy over years.

The strategy, in brief: grow through community trust by making excellent tools that developers genuinely want to use. Let the data compound. Publish intelligence that matters. Protect independence at all costs. Be present in regulatory conversations early. Build the integrations and partnerships that increase switching costs. Show up every year with better data, better analysis, and stronger credibility than the year before.

Phase 1 is about proving the concept and getting the flywheel spinning. Phase 2 is about scaling submissions and establishing MIR as a recognized institution in AI safety circles. Phase 3 is about reaching regulatory and enterprise relevance. Phase 4 is about being the standard.

Each phase builds on the last. The investments made in community trust in Phase 1 pay dividends in Phase 3 when a regulator asks who they should be talking to about AI model behavior. The data accumulated in Phase 2 makes the intelligence reports in Phase 3 authoritative. The moat built across all phases is what makes MIR sustainable as an institution rather than a project.

The work is long. The model is sound. Growth that serves the mission is the only kind worth having.

---

## Cross-References

- **02_Phase_1_Launch_Plan_Months_1_6.md** — Detailed execution plan for the first 24 weeks
- **07_Product_Line_Expansion_Roadmap.md** — Tool and integration expansion beyond the initial CLI
- **08_Strategic_Partnerships_Pipeline.md** — Provider and institutional partnership strategy and pipeline

---

*MIR — Model Incident Registry | 501(c)(3) Independent Non-Profit*
*The CVE for AI model behavior.*
