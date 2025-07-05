# MIR — Model Incident Registry
## Funder FAQ Document

**Document:** 14_Funder_FAQ_Document.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [About MIR](#1-about-mir)
2. [The Data](#2-the-data)
3. [Independence and Conflicts](#3-independence-and-conflicts)
4. [Financials](#4-financials)
5. [Team and Governance](#5-team-and-governance)
6. [Impact](#6-impact)
7. [Technical](#7-technical)
8. [Hard Questions](#8-hard-questions)

---

## 1. About MIR

**What is MIR, in one sentence?**
MIR is an independent non-profit that operates the public registry for AI model behavior failures — essentially what CVE is for cybersecurity vulnerabilities, applied to AI models.

**Why does this need to exist?**
When an AI model ignores explicit instructions, degrades in quality between versions, or behaves in harmful ways, there's currently nowhere to report it. No standard way to describe it. No database anyone can query to see if others have seen the same thing. Regulators are writing AI incident reporting requirements for infrastructure that doesn't exist. MIR builds that infrastructure.

**Is MIR trying to stop AI development?**
No. MIR is measuring and documenting what's already happening. Good measurement makes AI development better, not worse. Providers who use MIR data to fix failure modes in their models are the right response to a registry entry — not adversarial, just accountability.

**Why a 501(c)(3)?**
MIR's value depends entirely on trust. If any AI provider owns or significantly funds MIR, the registry data gets questioned. The non-profit structure gives MIR legal protection from provider pressure, access to research grants unavailable to for-profits, and a governance structure that keeps the community accountable rather than commercial investors. The structure is part of the product.

**How is MIR different from existing AI safety organizations?**
Existing AI safety organizations (AI Safety Institute, Center for AI Safety, Alignment Research Center) focus on long-term existential risk research. MIR focuses on near-term, real-world model behavior data from production systems. Our incident taxonomy covers directive violations and capability degradation in real deployments — the problems developers are hitting today. The populations we serve are different and the data we produce is different.

**Is MIR affiliated with MITRE?**
No. MIR is independently founded and has no affiliation with MITRE. The CVE comparison refers to the structure and function of CVE (run by MITRE under CISA contract), not to any organizational relationship.

---

## 2. The Data

**What counts as an incident?**
An incident is any case where an AI model failed to perform as expected in a way that had measurable consequences. MIR's taxonomy covers: directive violations (model ignored explicit instructions), capability degradation (model performing significantly worse than documented), hallucinations that caused production problems, refusal cascades (model refusing appropriate tasks), behavioral drift between model versions, context loss, and tool misuse.

**Who submits incident reports?**
Primarily AI developers and engineers using MIR's CLI tool. The tool integrates with AI coding agents (Claude Code, Cursor, Aider, GitHub Copilot) and prompts users to submit structured reports when they encounter failures. Anyone can also submit directly through the web interface.

**How do you prevent false reports?**
MIR validates incident reports through a multi-step process: automated consistency checks (does the reported model exist, is the failure type consistent with the domain), manual review by MIR staff for plausible reports above P2 severity, and community flagging for reports that appear suspicious. We don't claim 100% accuracy — we apply the same statistical rigor any scientific database uses. Obvious false reports get rejected. Ambiguous ones are classified at lower confidence.

**Can companies submit reports about competitors?**
Anyone can submit an incident report. MIR's validation process is designed to catch bad-faith submissions. However, we can't prevent competitive intelligence use of the public registry. The same issue applies to CVE — security researchers sometimes report competitors' vulnerabilities. The answer is rigorous validation, not restricting submissions.

**Is incident data anonymized?**
Yes. Reporter identity is never published. Incident reports contain: model name, provider, failure type, severity, domain, context metadata (prompt structure, deployment type), and the incident description. We strip or generalize information that would identify the specific reporter or their employer.

**Do providers get to see incident data about their models before publication?**
No. Providers who have a data licensing agreement get structured read access to the same data that's already published. They don't get advance notice or an opportunity to review before publication. The data licensing agreement makes this explicit.

---

## 3. Independence and Conflicts

**What if a major LLM provider offers MIR significant funding?**
Provider money is accepted only under MIR's standard data licensing agreement: providers pay for access to structured incident data about their own models, at published rates, with no conditions attached to editorial decisions. We don't accept grants or sponsorships from providers in any form that creates a conflict. The board's conflict of interest policy makes this enforceable, not just stated intent.

**What if a provider threatens to sue over incident data?**
Published incident data that's accurate and factual is protected speech. We maintain data accuracy through our validation process precisely to ensure what we publish is defensible. Our non-profit attorney reviews our data publication practices. MIR is not in the business of publishing defamatory claims — we're publishing structured data with documented methodology.

**What if a board member works for an AI company?**
We prohibit current employees of major LLM providers from serving on the board. This is in the bylaws. A board member who joins an LLM provider mid-term is required to resign. Former provider employees are eligible after a 2-year gap.

**What if your largest funder asks you to soften coverage of their portfolio?**
This has already been addressed in the standard grant agreement, which every funder signs. The editorial independence clause explicitly prohibits funders from conditioning their grant on editorial decisions. If a funder makes that request, it's a breach of the grant agreement. We decline to comply and, if necessary, we return the grant.

**How do you handle it if the founder has their own opinions about specific AI providers?**
Jason founded MIR after a specific incident with an AI model. That experience is documented and public. It creates a potential perception of bias toward the provider involved. MIR addresses this through process: the validation pipeline, the taxonomy's objective classification criteria, and the separation of editorial decisions from any individual's opinions. The data is what it is.

**Isn't MIR inherently adversarial to AI providers?**
Not structurally. MIR's relationship with providers is similar to the NTSB's relationship with airlines: we investigate incidents and publish findings, which creates accountability. Good airlines use NTSB findings to improve safety. Good AI providers will use MIR data to improve their models. The adversarial framing assumes providers have no interest in improving — we don't believe that's true.

---

## 4. Financials

**What's MIR's total Year 1 budget?**
$230,000. See the detailed breakdown in the operating budget (available on request). The short version: $90K in personnel, $18K infrastructure, $15K legal, $20K research, $15K marketing and community, $12K grant writing, $10K operations, and $50K held as operating reserve.

**How long can MIR operate without external funding?**
With the founder's initial $20,000 investment and no external funding, MIR can operate for approximately 3-4 months in minimal mode (hosting, legal compliance, part-time contractor work). With $50,000 in founding donor support, that extends to 6-7 months. The goal is to secure first grant funding within Month 6.

**What happens if MIR doesn't get the grant?**
We don't shut down. We have a minimum viable budget of $120,000/year that keeps the registry live, the CLI maintained, and the mission active. The founder is prepared to extend the bootstrapping period and apply to additional grant programs. The organization doesn't fail because one grant cycle doesn't come through.

**What's the earned revenue projection?**
Year 1: $57,000. Year 2: $235,000. Year 3: $515,000. By Year 3, earned revenue covers 64% of operating costs. Full projections and methodology in 10_Earned_Revenue_Strategy.md.

**How do you handle the UBIT question on earned revenue?**
All earned revenue streams are structured as substantially related to MIR's exempt purpose: the enterprise API disseminates MIR's public benefit data, provider licensing returns data to providers who use it to improve their models (advancing AI reliability), regulatory reports help organizations comply with accountability frameworks. We've had this reviewed by our non-profit attorney and will seek a formal UBIT opinion before launching commercial products.

**What's the indirect cost rate?**
15% of direct costs. We document this in a written cost allocation policy. This is at the lower end of what's typical for technology non-profits (which often run 20-30%), and is deliberately conservative to maximize the portion of grant funds going to direct mission work.

**Do board members get paid?**
No. Board service is volunteer in Years 1-3. Directors are reimbursed for reasonable travel expenses for in-person meetings.

---

## 5. Team and Governance

**Who is running MIR?**
Jason [LAST NAME] is the founding Executive Director. Jason has [X] years of experience building and maintaining production AI infrastructure. He encountered the problem MIR solves directly — an AI model failed in a production system with documented consequences, and there was no place to report it. His technical background includes [SPECIFIC RELEVANT EXPERIENCE].

**What's the board composition?**
At founding: 3 members, including Jason and 2 independent directors. Expanding to 5 members by September 2026. Full board details including bios are provided in the Board Overview document. We deliberately exclude current employees of major LLM providers from board service.

**What happens if Jason leaves?**
The board has authority to hire and compensate an Executive Director independent of the founder. MIR's governance structure doesn't depend on any single person. The board maintains control of the organization, and succession planning is addressed in the bylaws.

**Does MIR have staff?**
In Year 1, MIR operates with the founder and contractors. No full-time employees beyond the ED until there's sustainable funding for benefits and payroll. We're transparent about this in grant applications.

**How is the incident taxonomy governed?**
Major taxonomy changes go through a 30-day public comment period before adoption. A volunteer taxonomy working group of 5-7 community members reviews proposed changes. The advisory council provides input. MIR's editorial team makes the final decision and publishes a rationale. This prevents any single entity — including MIR leadership — from unilaterally rewriting the definitions.

---

## 6. Impact

**How do you measure success?**
Three categories: registry growth (incidents, reporters, models covered), community adoption (CLI downloads, API queries, research publications citing MIR data), and organizational health (revenue, expense ratio, grant pipeline). All metrics are published publicly in the quarterly impact dashboard and annual report.

**What's the theory of change?**
Reliable information about AI model failures in production leads to three things: (1) developers make better model selection decisions, (2) providers identify and fix failure modes faster, and (3) regulators have structured data to write and enforce accountability standards. Each link in the chain is measurable. Registry incidents feed developer decisions via the CLI and API. Provider data licensing feeds improvement cycles. Regulatory data products feed compliance frameworks.

**How do you know MIR is actually making AI systems better?**
This is hard to attribute directly in Year 1. In Year 2-3, we'll be tracking: whether providers with data licensing agreements show declining incident rates over time, whether enterprise customers report improved model selection outcomes, and whether regulatory bodies reference MIR data in published guidance. Attribution in public health and safety is always hard — the NTSB doesn't claim direct causation for every safety improvement either.

**Who are you trying to reach?**
Primary: AI developers and engineers using coding agents and production LLMs. Secondary: Enterprise AI governance teams. Tertiary: AI safety researchers, regulators, and journalists covering AI accountability.

---

## 7. Technical

**What does the CLI actually do?**
It's a command-line tool that integrates with AI coding agents. When a developer encounters a model failure, they run `mir report` and a 30-second interactive form collects: which model and provider, what was expected vs. what happened, severity level, and context. The report is submitted to the MIR registry API. The tool can also run in passive monitoring mode, collecting session metadata and flagging anomalies.

**What integrations are supported at launch?**
Claude Code, Cursor, Aider, and GitHub Copilot through their respective plugin/hook systems. Direct CLI use works with any AI tool.

**How is reporter privacy protected?**
Reporter identity is not stored in the public registry. The CLI collects a pseudonymous identifier for de-duplication purposes (to prevent the same incident being submitted multiple times). IP addresses are not stored beyond 24 hours. We follow GDPR and CCPA requirements by design.

**Is the CLI open source?**
Yes. MIT license. The source code is on GitHub and contributions are welcome. The registry database and API are MIR-operated — the data is public but the infrastructure is MIR-maintained.

**What's the registry's data format?**
Each incident is stored as structured JSON with a schema that maps to the MIR taxonomy. The public API returns incidents in JSON with full documentation. We're working toward OpenAPI 3.0 specification publication.

**How does MIR ensure the taxonomy is stable enough to compare incidents over time?**
Taxonomy versions are numbered and archived. Historical incidents retain their original classification under the taxonomy version in effect at submission. When the taxonomy updates, we publish migration notes documenting how old categories map to new ones. Researchers can query incidents by taxonomy version for longitudinal consistency.

---

## 8. Hard Questions

**Couldn't a well-funded LLM provider build this themselves and make it look independent?**
Yes. But they'd have no credibility doing it. The whole value of this kind of registry comes from structural independence. If OpenAI ran the AI incident registry, every score would be questioned. The same way you wouldn't trust a pharmaceutical company's independent drug safety database. The institutional structure matters as much as the data.

**What stops MIR from becoming what it's trying to prevent — a capture-prone institution?**
Three things: (1) The bylaws explicitly prohibit provider board membership, (2) Every grant agreement has an editorial independence clause that funders sign, (3) MIR publishes its conflict of interest policies and annual board disclosures publicly. If MIR starts acting compromised, the developer community will notice and stop submitting incidents. The community accountability is structural.

**Your incident volume in Year 1 will be small. Isn't that too limited to be scientifically meaningful?**
CVE had 321 entries in its first year. The question isn't whether initial data is statistically representative — it's whether the taxonomy is correct, the methodology is sound, and the infrastructure scales. Year 1 validates the approach. Year 3 produces statistically meaningful trend data. We're explicit about confidence levels on all published analysis.

**How do you prevent gaming? Competitors submitting false incidents about each other's models?**
Same way CVE does: a validation process, community review for flagged submissions, and methodological transparency. We don't pretend our validation is perfect. We invest in making it good enough that gaming has a higher cost than benefit. False report patterns are also detectable and we publish our detection methodology.

**What if the EU AI Act changes in ways that make MIR's regulatory framing obsolete?**
The regulatory angle is one reason to care about MIR, not the only reason. If the regulatory environment changes, the underlying problem (AI model failures in production with no accountability infrastructure) doesn't change. The registry's value to developers and researchers doesn't depend on EU AI Act enforcement.

**If MIR succeeds, won't one of the major AI companies or MITRE just build their own version and make MIR irrelevant?**
That's a real risk. The answer is first-mover advantage and community governance. CVE has been around since 1999. A dozen companies have built CVE-adjacent products. None has replaced CVE. The standard and the community around it is the defensible position. MIR's goal is to become the reference standard before an alternative has critical mass.

**What if you can't raise enough money?**
We operate lean. The minimum viable budget is $120,000 — less than a single senior engineer's fully-loaded cost at a Bay Area company. If we can't raise $120K in Year 1 through a combination of founder investment, donors, and grants, we're solving a problem nobody wants solved. But we don't think that's the case. The regulatory pressure, the developer frustration, and the moment are all real.

---

*Related: 01_Funding_Strategy_Overview.md | 11_Governance_Structure.md | 12_Impact_Valuation_Methodology.md*
