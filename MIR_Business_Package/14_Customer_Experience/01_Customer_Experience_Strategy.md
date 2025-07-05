# Model Incident Registry (MIR)
## Customer Experience Strategy
### Document 14.01 | Customer Experience Package

**Classification:** Internal Strategy
**Version:** 1.0
**Date:** March 2026
**Owner:** Customer Experience Lead

---

## Table of Contents

1. [CX Philosophy](#1-cx-philosophy)
2. [The Three Segments](#2-the-three-segments)
3. [Developer Experience](#3-developer-experience)
4. [Enterprise Experience](#4-enterprise-experience)
5. [AI Provider Experience](#5-ai-provider-experience)
6. [The Authority-Partner Tension](#6-the-authority-partner-tension)
7. [Channel Strategy](#7-channel-strategy)
8. [How CX Reinforces Credibility](#8-how-cx-reinforces-credibility)
9. [Design Principles by Segment](#9-design-principles-by-segment)
10. [Team Structure](#10-team-structure)
11. [Cross-References](#11-cross-references)

---

## 1. CX Philosophy

MIR's position in the AI quality space depends entirely on trust. Not trust in the "we have great branding" sense, but the harder kind: the kind where a developer submits an incident report without wondering if MIR is going to bury it because the model vendor is a paying customer. The kind where Anthropic buys an intelligence report and knows MIR didn't cherry-pick data to keep them happy.

That's the foundation. Every CX decision flows from it.

Most organizations build customer experience around satisfaction, loyalty, and retention. MIR has to build it around something more specific: credibility. A satisfied user who doesn't trust MIR's independence is worth nothing. A mildly inconvenienced user who believes MIR is genuinely independent is an asset.

This creates some unusual constraints. MIR can't optimize purely for "ease of use" if that ease comes at the cost of rigor. It can't optimize purely for revenue if that revenue creates conflicts of interest. Every experience design choice has to survive this test: does it reinforce or undermine MIR's standing as an independent authority?

The answer to that test shapes how MIR treats its three segments differently. Developers get frictionless tooling because friction kills open-source adoption and reduces the data quality of the registry. Enterprise teams get structured service because they need reliability and accountability at scale. AI providers get a carefully managed relationship because they're simultaneously subjects of MIR's reporting and buyers of MIR's intelligence products. Each of these experiences is distinct. They share the same underlying values, but the implementation looks nothing alike.

MIR is a non-profit, which means the CX function isn't there to extract maximum revenue per customer. It's there to sustain the organization's mission. That distinction matters because it changes what "good" looks like. Good for developers means they trust MIR enough to keep submitting reports. Good for enterprise means they trust MIR enough to build internal workflows on top of MIR's API. Good for AI providers means they trust MIR enough to accept its methodology even when the findings aren't flattering.

---

## 2. The Three Segments

MIR serves three distinct groups, and they want completely different things.

**Developers** are the engine of the registry. Without incident submissions, there's no data, and without data, MIR has no product. They're individual engineers who hit a problem with Claude Code, Cursor, Aider, or Copilot and want to document it quickly and move on. They're not thinking about MIR's business model. They're thinking about whether this is worth five minutes of their time. Most of the time it isn't, unless reporting is genuinely easy.

**Enterprise teams** are the revenue base. They're engineering organizations at mid-to-large companies that need systematic visibility into AI coding agent behavior across their engineering org. They care about SLAs, API contracts, data export, and compliance documentation. Their procurement process is real, their legal team will have questions, and they expect account management. This is a B2B relationship with B2B expectations.

**AI providers** are the most complicated group. Anthropic, OpenAI, Google, Mistral, and others sit in an unusual position: they are the subjects of MIR's incident reports and also potential buyers of MIR's intelligence products. They can't be treated like normal customers because the commercial relationship can't be allowed to influence the registry's findings. But they also can't be treated like adversaries, because MIR's long-term value depends on providers taking its findings seriously and eventually participating in the ecosystem voluntarily.

The segments don't overlap much in practice. A developer using the CLI and an enterprise team using the API are solving different problems at different scales. AI providers are in a category entirely their own. MIR's CX function has to maintain three distinct tracks without letting any one of them contaminate the others.

---

## 3. Developer Experience

### The Core Problem

Developers submit incident reports. If the submission process has any friction, they don't. It's that simple. Every additional step, every login prompt, every required field is a drop-off point. MIR's registry is only as good as the volume and quality of submissions it receives, which means developer CX is mission-critical in a way that's easy to underestimate.

The mental model for developer CX is: this should work like `npm install` or `pip install`. One command. Clear output. It does the thing. Nobody writes blog posts about how amazing `pip install` is. They just use it. That's the target.

### Zero Friction to First Submission

The path from "I want to report this" to "report submitted" has to be achievable in under two minutes. Realistically, for a developer who's already frustrated with a model behavior, the window is even shorter. If it takes longer than that, they'll close the terminal and move on.

`pip install mir-cli` followed by `mir report` should be the entire onboarding experience. No account creation required for basic submissions. No email verification. No dashboard setup. The CLI should handle everything locally, sign submissions with a local key pair, and push to the registry without any ceremony.

Optional account creation is fine for developers who want to track their submissions, build a contribution history, or participate in the open-source community. But it's optional. Anonymous or pseudonymous submissions should be accepted at the basic tier.

### Tone and Touchpoints

MIR communicates with developers like a good open-source project does: through documentation, GitHub issues, a changelog, and the CLI's own output. Not through marketing emails. Not through in-app notifications about premium features. Developers will opt out of that noise immediately and associate MIR with spam.

The CLI's output messages, error messages, and help text are the primary CX touchpoints for this segment. They should read like they were written by a developer who actually uses the tool, not by a marketing department. Specific, honest, occasionally dry. If a submission fails because the registry is down, the error should say that clearly, not hide it behind a generic "something went wrong."

GitHub is the developer community hub. Issues, discussions, pull requests, and release notes happen there. MIR's responsiveness on GitHub directly affects how much developers trust the project. A two-week-old issue with no response signals abandonment. A substantive response within 48 hours signals that someone is paying attention.

The documentation has to be genuinely good. Not just "good for a non-profit." Actually good. Clear, current, example-heavy. The incident schema documentation especially, because that's what determines whether submissions are useful to the registry or noise.

### What Developers Don't Want

They don't want to be sold to. They don't want their open-source CLI experience to feel like a funnel into an enterprise plan. They definitely don't want to feel like their free contributions are subsidizing a product they can't afford.

MIR's upgrade path from developer to enterprise should be transparent and honest about what changes. Enterprise features are features teams need, not paywalled versions of what individuals already have. That distinction matters to developers, and getting it wrong generates bad-faith Reddit posts and Hacker News threads that are very hard to recover from.

### Contributor Experience

Some developers will want to contribute to the registry's code, schemas, or taxonomy. This is valuable and should be actively supported. The contributor experience needs its own documentation: how to add tool definitions, how to propose schema changes, how the incident taxonomy is maintained, and how decisions get made.

See **[02_Developer_Journey_Mapping.md]** for the detailed journey maps covering first submission, repeat submission, and contributor paths.

---

## 4. Enterprise Experience

### What Enterprise Actually Needs

Enterprise teams aren't one person submitting a report because their AI agent hallucinated. They're engineering organizations trying to answer questions like: which AI coding tools have the highest incident rate across our stack? What categories of failure are most common in our language ecosystem? How do we document AI-related incidents for our SOC 2 audit?

Those questions require an API, not a CLI. They require data export, not a web dashboard. They require SLA guarantees, not best-effort availability. And they require a human account manager who can answer procurement questions and route support tickets, not a Discord server.

The enterprise experience is fundamentally a B2B service relationship. MIR needs to show up to that relationship with the right infrastructure: contracts, SLAs, defined support tiers, and genuine account management. Not a lot of it, this is a non-profit, but enough that a VP of Engineering can point to it in an internal review.

### Onboarding

Enterprise onboarding starts with a sales conversation, not a self-serve flow. The contract is small enough that it doesn't need a 6-month procurement cycle, but it does need a signed agreement and a defined billing contact. Legal review is common at this tier, and MIR should have clean, plain-language agreements ready. No hidden auto-renewal clauses, no buried data sharing provisions.

After signing, technical onboarding should move fast. The API keys should be provisioned within 24 hours. The integration documentation should be clear enough that a developer can get data flowing without scheduling a call. The account manager checks in at 30 days to ensure the integration is working and answer any questions.

### Tone and Touchpoints

Enterprise communication is professional and responsive. Account managers handle the relationship. Support tickets get SLA-backed response times. Quarterly business reviews are available for larger accounts, not mandatory for everyone.

Email is the primary channel here, not GitHub, not Discord. Enterprise teams don't want to dig through open-source community channels to get answers. They want to send an email and get a response from a named person within a defined timeframe.

MIR's reporting to enterprise customers should be clear about methodology. When an enterprise team asks "how does MIR determine incident severity," the answer should be documented and defensible, not vague. Enterprise customers are often preparing internal reports, and they need to be able to explain and defend the data sources they're using.

### Compliance and Data

Enterprise teams often need documentation for compliance purposes. MIR should be prepared to provide: data processing agreements, documentation of data retention policies, answers to security questionnaires, and incident classification methodology documentation.

This isn't glamorous work, but it's the difference between being integrated into an enterprise workflow and being excluded from it at the legal review stage.

See **[03_Enterprise_Onboarding_Playbook.md]** for the full onboarding sequence, contract templates, and support tier definitions.
See **[04_Enterprise_Support_Tiers.md]** for SLA specifications and escalation paths.

---

## 5. AI Provider Experience

### The Unusual Position

No segment requires more careful handling than AI providers. They are the subjects of MIR's incident reports, which means MIR is, in effect, documenting and publishing information about deficiencies in their products. They're also potential buyers of MIR's intelligence reports and certification products, which means they have a commercial relationship with MIR.

This is not a comfortable position for anyone. Anthropic has a financial incentive to want MIR's reports to reflect well on Claude. MIR has a financial incentive to maintain Anthropic as a customer. Both of those incentives are real, and pretending they don't exist is naive. The question isn't whether these tensions exist, it's whether MIR has the structural safeguards to prevent them from influencing the registry's findings.

### The Firewall

The editorial and research function at MIR must be structurally separated from the commercial function. Not just in principle, but in practice. The team that produces incident reports and quality assessments should have no visibility into which providers are paying customers, and the commercial team should have no authority to influence what gets published.

This firewall has to be real enough that MIR can explain it clearly to a skeptical journalist or a developer who's wondering whether the glowing certification report on a provider's website was bought. The explanation has to include: who makes editorial decisions, what criteria they use, and what safeguards prevent commercial relationships from influencing those decisions.

See **[05_Provider_Relations_and_Editorial_Firewall.md]** for the full governance structure and conflict-of-interest protocols.

### Tone and Relationship Management

The relationship with AI providers is managed at the executive or senior level at MIR, not by an account manager. These conversations are substantive, politically sensitive, and often involve responding to providers who disagree with MIR's findings.

The tone is collegial but firm. MIR respects that providers are building difficult, novel technology. MIR also documents what it observes, regardless of who the provider is. When a provider pushes back on a finding, MIR engages with the substance: if there's a methodological error, it corrects it and says so publicly. If the finding is sound, it stands.

MIR doesn't go looking for conflict with providers, but it doesn't avoid it either. The credibility of the registry depends on providers knowing that MIR's process is fair, not that MIR's findings are always favorable.

### What Providers Get as Customers

Providers who purchase MIR intelligence products get: aggregate incident trend data for their models, benchmarking against the field, early access to emerging incident categories (before public reporting), and the ability to participate in MIR's certification process.

They don't get: influence over incident report publication, advance review of reports before publication, or any channel to challenge registry findings outside of MIR's public correction process.

The certification product is structured so that providers apply for certification, meet documented criteria, and receive a time-limited certification. MIR revokes or downgrades certification if incident data warrants it. This structure gives providers a reason to engage constructively with MIR's quality framework without giving them leverage over the registry's findings.

### Trust-Building Over Time

The provider relationship is a long game. Early on, some providers will be skeptical of MIR's independence or methodology. The way MIR builds trust with them is the same way it builds trust with everyone else: by being consistent, transparent about methods, responsive to legitimate methodological challenges, and willing to issue corrections when warranted.

MIR should actively invite providers to review and comment on its incident taxonomy and classification methodology. Not to change findings, but to improve the technical accuracy of how incidents are categorized. A provider who has participated in shaping the taxonomy is more likely to accept findings as legitimate.

See **[06_Provider_Certification_Program.md]** for the certification criteria, process, and revocation policy.

---

## 6. The Authority-Partner Tension

This is the most honest part of the document, so it's worth spending some time on it.

MIR is asking AI providers to do something uncomfortable: pay for a service from an organization that also publishes unflattering data about their products. That tension doesn't go away. It has to be managed, not solved.

The management strategy has a few components.

First, MIR needs to be right more often than it's wrong. If MIR's incident classifications are sloppy, methodologically indefensible, or cherry-picked, providers will eventually stop engaging and start attacking MIR's credibility publicly. MIR's authority depends on the actual quality of its work, not just its independence claims.

Second, MIR's correction process has to be visible and used. When MIR makes a mistake and a provider identifies it, MIR corrects the record publicly. This isn't weakness, it's the opposite. An organization that never issues corrections either never makes mistakes (implausible) or never acknowledges them (alarming). Visible corrections build trust in the process.

Third, the commercial and editorial functions can never appear to be in the same room. MIR's intelligence products and certification offerings should be managed entirely separately from the incident registry, with different staff, different decision-making processes, and clear documentation of how they're isolated from each other.

Fourth, MIR's pricing for provider intelligence products should never be so large that losing a provider customer would create budget pressure that could influence editorial decisions. This is a structural constraint on the commercial model, not just a policy. If MIR is financially dependent on any one provider, the independence claim becomes implausible.

The developers who submit incident reports are the ultimate check on this tension. If they stop trusting MIR's independence, they stop submitting reports. If submissions drop, MIR's registry degrades. If the registry degrades, MIR's intelligence products and certifications lose value. The whole system depends on developers believing MIR is independent. That's both the ethical foundation and the business logic.

---

## 7. Channel Strategy

MIR's channels are segment-specific because the segments need different things and interact in different ways.

**Developers** interact with MIR through:
- The CLI (primary, the actual product)
- GitHub (issues, discussions, contributions, release notes)
- Public documentation site (incident schema, API reference, taxonomy)
- A minimal developer-facing website that doesn't try to sell them anything

MIR does not market to developers through email campaigns, social ads, or conference booths. It builds a good tool, maintains good documentation, and lets word of mouth and organic discovery do the work. Developer trust is fragile and doesn't respond well to being sold to.

**Enterprise teams** interact with MIR through:
- Direct sales conversations (email, video calls)
- A named account manager post-contract
- A support ticketing system with SLA-backed response times
- Quarterly business reviews for active accounts
- An enterprise documentation portal separate from the public docs

Enterprise marketing is similarly low-key: case studies (with customer permission), presence at relevant engineering conferences, and outbound from the sales function to target accounts. No spray-and-pray email campaigns.

**AI providers** interact with MIR through:
- Senior/executive-level relationship management
- A dedicated provider portal for purchasing intelligence products and tracking certification status
- MIR's public correction and challenge process (formal, documented)
- Participation in taxonomy working groups (open to any provider, structured process)

Providers don't have a general support channel because they're not customers in the traditional sense. They have a relationship managed at the appropriate level.

See **[07_Channel_Operations_Playbook.md]** for the operational detail on each channel: tooling, staffing, escalation paths, and SLAs.

---

## 8. How CX Reinforces Credibility

Every CX decision is also a credibility decision. This is the part that's easy to lose sight of when you're deep in support ticket queues or debugging an API integration.

The developer CLI's transparency about what data is submitted and how it's used isn't just good privacy practice. It's a credibility signal: MIR isn't hiding anything about how the registry works. The open-source nature of the CLI itself is a credibility signal: anyone can audit what's being collected.

The enterprise SLA agreement being plain-language and straightforward is a credibility signal: MIR isn't trying to trap enterprise customers with gotcha clauses. The fact that MIR can say "we have X enterprise customers" without naming them (unless they've consented) is a credibility signal: MIR respects confidentiality.

The provider firewall documentation being public is a credibility signal: MIR isn't just claiming independence, it's showing the structure that enforces it. The correction process being visible and used is a credibility signal: MIR's commitment to accuracy is real, not a talking point.

The CX team should think of every touchpoint as an opportunity to either reinforce or undermine MIR's core credibility claim. A developer who gets a dismissive response to a GitHub issue will tell people. An enterprise customer who gets a runaround on a billing question will tell their network. A provider who feels MIR's response to a methodological challenge was defensive and unconvincing will say so publicly.

These aren't just customer satisfaction problems. They're credibility problems. The CX function's job is to make sure MIR's behavior matches its claims.

See **[08_CX_Metrics_and_Quality_Framework.md]** for the specific metrics MIR tracks to measure credibility-reinforcing CX performance, separate from traditional satisfaction metrics.

---

## 9. Design Principles by Segment

### Developer Experience Principles

**Invisible infrastructure.** The best developer experience is the one developers don't think about. The CLI works, the submissions go through, the confirmation comes back, they move on. MIR doesn't need developers to be impressed. It needs them to submit.

**Honest output.** Every CLI response should be accurate about what happened. If a submission was queued because the registry is busy, say that. If a field was rejected because it didn't match the schema, say which field and why. Vague success messages and cryptic errors are both forms of dishonesty.

**Community over company.** MIR should feel like a project the developer community maintains, not a company that's asking developers for free labor. The GitHub repo, the contributor guidelines, the public RFC process for schema changes, all of these should feel community-owned. Because they are.

**No dark patterns.** No upsell prompts in the CLI. No email capture required for documentation access. No "freemium" friction designed to push developers toward a paid plan they don't need.

### Enterprise Experience Principles

**Reliability over features.** Enterprise teams would rather have fewer features that work consistently than more features with unpredictable availability. The API uptime commitment matters more than the feature list.

**Clarity over personality.** Enterprise communication should be clear and professional. Not cold, but not casual either. These are professional relationships and should be treated as such.

**Proactive communication.** Don't make enterprise customers ask about incidents, outages, or changes that affect them. Tell them first. Account managers should be on top of anything that affects their accounts before the customer notices.

**Respect the procurement reality.** Enterprise procurement takes time. MIR should make that process as smooth as possible: clean contracts, security documentation ready to go, a clear answer to "can you fill out our vendor questionnaire." Fighting the procurement process is a waste of everyone's time.

### AI Provider Experience Principles

**Substance over relationships.** The relationship with providers is managed at a level where substantive conversations happen. MIR isn't trying to be friends with providers. It's trying to be credible to them.

**Transparency about process.** Providers should always be able to understand how MIR makes decisions, even if they can't influence those decisions. The methodology is documented. The criteria for certification are documented. The correction process is documented. Opacity creates suspicion.

**Firm but fair.** When providers challenge MIR's findings, MIR engages with the substance. If they're right, MIR says so and makes it visible. If they're not, MIR explains why and stands behind the finding. Neither defensive dismissal nor reflexive capitulation builds trust.

**Separate the roles clearly.** Providers should always know whether they're interacting with MIR in their capacity as a subject of the registry, a buyer of intelligence products, or a participant in taxonomy working groups. These roles should never be blurred in a single conversation.

---

## 10. Team Structure

MIR is a non-profit, which means the CX function needs to be lean. The goal is appropriate coverage, not a full customer success organization.

**Year 1 structure:**

A Developer Relations Lead owns the developer experience: GitHub responsiveness, documentation quality, CLI feedback, and community health. This person is technical, ideally a former developer who has used AI coding agents themselves. They're not managing support tickets. They're maintaining the quality of the developer-facing product experience.

A Customer Success Manager owns the enterprise segment: account management, onboarding, support escalation, and quarterly business reviews. One person can handle 10-20 enterprise accounts at the scale MIR will be operating in year one. This scales to a second person around 25+ accounts.

Provider relations are handled by the executive team, not a dedicated CX role. The relationships are too politically sensitive and too few in number to delegate to a junior account manager. The CEO or a designated senior person maintains these relationships directly.

A shared support function handles inbound support across all segments, routes to the appropriate owner, and maintains the help documentation. In year one, this is a part-time or fractional role.

**What this structure doesn't include:**

No dedicated community manager. Developer community management is part of the Developer Relations Lead role, not a separate function. MIR's community is small enough in year one that this is manageable.

No traditional customer success function. MIR doesn't need to run playbooks designed to expand revenue from existing accounts. Its goal is to maintain the relationships it has and ensure those customers are getting what they need.

No marketing CX overlap. MIR's CX function is explicitly not a marketing function. It doesn't run referral programs, customer advocacy campaigns, or case study initiatives without explicit customer consent and a clear explanation of what's being asked.

**Year 2-3 additions:**

As enterprise accounts grow, the Customer Success function expands. A second CSM is justified when the first is carrying more than 25 accounts. If the developer community scales significantly, a dedicated community moderator role makes sense. If provider relationships multiply, a dedicated Provider Relations Manager (reporting to the executive team, never to the commercial function) may be warranted.

The key constraint throughout: the editorial and research function never reports to or through the CX function. The firewall is structural, not just a policy.

---

## 11. Cross-References

The documents in this folder work as a system. Each one handles a different layer of the customer experience function.

**[02_Developer_Journey_Mapping.md]** maps the developer experience in detail: the emotional journey, decision points, friction analysis, and the specific moments where MIR can win or lose a developer's trust.

**[03_Enterprise_Onboarding_Playbook.md]** covers the full enterprise onboarding sequence from first contact through 90-day check-in, including contract templates, integration support protocols, and escalation paths.

**[04_Enterprise_Support_Tiers.md]** defines the specific support tier commitments: response time SLAs by tier, escalation paths, incident communication protocols, and what's included at each tier.

**[05_Provider_Relations_and_Editorial_Firewall.md]** documents the governance structure that keeps the commercial provider relationship separated from editorial decisions, including the firewall architecture, conflict-of-interest protocols, and the formal challenge and correction process.

**[06_Provider_Certification_Program.md]** covers the certification product in detail: criteria, application process, audit methodology, certification lifecycle, and revocation policy.

**[07_Channel_Operations_Playbook.md]** handles the operational layer of each channel: tooling choices, staffing requirements, handoff protocols between channels, and the SLAs that govern each.

**[08_CX_Metrics_and_Quality_Framework.md]** defines how MIR measures CX quality, with a specific focus on credibility-reinforcing metrics rather than traditional satisfaction scores. Includes reporting cadence and escalation thresholds.

---

*Model Incident Registry (MIR) | 14_Customer_Experience | Document 01 of 08*
*This document is internal strategy. Do not distribute externally without review.*
