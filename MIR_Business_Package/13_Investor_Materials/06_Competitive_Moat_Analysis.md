# MIR | Model Incident Registry
### Competitive Moat Analysis
**Classification:** Donor-Facing | Confidential
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

## Table of Contents

1. [The Landscape Today](#1-the-landscape-today)
2. [MIR's Competitive Position](#2-mirs-competitive-position)
3. [The Data Flywheel](#3-the-data-flywheel)
4. [Barriers to Entry for Competitors](#4-barriers-to-entry-for-competitors)
5. [Why an AI Lab Can't Do This](#5-why-an-ai-lab-cant-do-this)
6. [Comparison Matrix](#6-comparison-matrix)
7. [Risks and Mitigations](#7-risks-and-mitigations)

---

*Cross-reference: 01_Pitch_Deck_Content.md, 02_Executive_Summary_One_Pager.md*

---

## 1. The Landscape Today

The question "is this AI model safe and reliable?" doesn't have a good answer right now. Not a structured, sourced, reproducible answer. What exists is a patchwork of efforts that each solve a piece of the problem, none of them solving it well enough to matter at scale.

**AIAAIC (AI, Algorithmic, and Automation Incidents and Controversies)** is probably the closest thing to a prior art comparison. It's a spreadsheet. A well-maintained, earnest spreadsheet maintained by a single researcher, but a spreadsheet nonetheless. It captures news events and media reports about AI failures. It doesn't capture developer-reported behavioral bugs. It has no severity scoring, no structured format for reproduction steps, no model versioning, no API. It's a reference archive, not an operational tool.

**OECD AI Incidents** is a policy-facing index designed to inform government regulators. It's useful for policy research. Developers don't use it. It doesn't integrate with any development workflow, and it's not designed to. The incidents are documented at a high level and the data isn't structured in a way that lets you query "show me all GPT-4o incidents involving code generation with severity 7 or above from the last 90 days." That query is table stakes for what MIR will do.

**Individual lab bug bounties and feedback channels** exist but they're private, they disappear into internal queues, and the reporting developer gets nothing back in terms of community visibility or public acknowledgment of the issue. Anthropic's feedback form, OpenAI's ChatGPT feedback button, they're black holes. No IDs. No resolution timelines. No public data.

**Social media** is where most real-world AI behavior problems actually get documented right now. A developer posts on Twitter/X: "Claude just hallucinated a nonexistent function three times in a row, here's the prompt." It gets 400 likes. Then it disappears. No structure. No history. Not searchable six months later. Not comparable to any other incident. Not actionable for anyone except the people who happened to see it.

The net result is that AI model quality is basically untracked at an industry level. That's the gap MIR fills. It's not a crowded space. It's an empty one.

---

## 2. MIR's Competitive Position

MIR is the first structured, developer-focused incident registry for AI model behavior. That framing matters because it defines both the audience (developers, not policymakers or journalists) and the format (structured, reproducible, queryable, not narrative).

**Independence.** This is probably MIR's single most important differentiator and the hardest to replicate. MIR is a 501(c)(3) non-profit. It doesn't sell models. It has no financial relationship with any AI lab. When MIR publishes a severity-8 incident for a specific model version, that rating is credible in a way that no lab-affiliated source can be. The security industry learned this lesson decades ago. CVE/NVD works because MITRE isn't selling firewalls.

**Open source and public data.** The CLI tool is open source. The registry data is public and queryable. Nothing about how MIR works is hidden from the community, which builds trust over time. Any developer can inspect the taxonomy, the severity rubric, the submission pipeline. That's how you earn trust from a technically sophisticated audience.

**Developer workflow integration.** This is the distribution channel that nothing else has. MIR hooks into Claude Code, Cursor, Aider, and GitHub Copilot, the tools developers already use every day. When a model does something strange, the developer doesn't have to navigate to a website, fill out a form, and hope for the best. They run `mir report` or they get a prompt in their IDE. The friction to report is near zero. No other incident tracking effort for AI has this.

**Structured data.** Every incident gets a MIR ID, a severity score, affected model and version, reproduction steps, environment context, and categorization tags. The data is machine-readable and queryable from day one. This is what makes MIR actually useful for enterprise procurement, regulatory filings, and research. A table of "incidents by model by quarter" becomes a real deliverable instead of a manual research project.

**Following the CVE playbook.** MITRE's CVE system took years to build trust in the security industry, but the playbook is proven. Standardized IDs, public disclosure policies, severity scoring (CVSS-equivalent for AI), independent authority. MIR isn't reinventing the wheel, it's applying a known-working model to a new domain. That's a credibility argument with policymakers and enterprises who already understand how CVE works.

---

## 3. The Data Flywheel

MIR's most durable advantage isn't the technology, it's the data network effect. The mechanism works like this:

More developers using the CLI means more incidents reported. More incidents reported means a more complete and credible registry. A more complete registry means more value for enterprise customers (procurement, compliance, auditing). More enterprise customers means more revenue. More revenue means more investment in the tool. A better tool attracts more developers. And the cycle compounds.

This is hard to replicate once MIR has a meaningful head start because the data itself becomes the moat. A competitor who builds an equivalent tool in 18 months faces a registry that already has 10,000 structured incidents with 2 years of history. They start at zero. Developers and enterprises will go where the data already exists.

The flywheel also reinforces trust. Every incident that gets resolved, acknowledged, or cross-referenced adds to MIR's credibility as the authoritative source. Every enterprise customer who cites MIR data in a procurement decision makes MIR harder to ignore. Every policy brief that references a MIR ID increases the cost of switching to an alternative registry.

Data network effects are particularly durable because the value isn't just in having the data, it's in having the history. "How has this model's hallucination rate changed over six versions?" is only answerable if someone was tracking it consistently for two years. MIR starts building that history now.

---

## 4. Barriers to Entry for Competitors

**Community trust takes years to build.** The developer community is skeptical by default, especially about any system claiming to be an authoritative source on something. CVE took years to become the default reference for security vulnerabilities. MIR won't build that overnight either, but every year of consistent, credible, independent operation compounds the trust advantage. A competitor starting today starts from zero trust and has to earn it the same way.

**Non-profit independence is hard to fake.** If a well-funded startup decides to build a competing registry, they have investors with financial interests. If an AI lab funds one, they have obvious conflicts. The non-profit structure is a genuine signal of independence, not a marketing claim. It's also a legal structure, not just a brand choice. This matters to regulators, to enterprise legal and compliance teams, and to the developer community.

**Developer adoption has network effects.** When Claude Code surfaces a MIR prompt natively, that's a distribution channel that took negotiation with Anthropic to establish. Building those integrations across multiple tools is not a small lift. A competitor needs to establish relationships with the same tool vendors, get their own integrations approved, and then convince developers to switch to a less populated registry. Each integration MIR adds makes this harder.

**Regulatory relationships are first-mover.** Governments and standards bodies are actively looking for reference points on AI safety and quality right now. The EU AI Act, NIST's AI Risk Management Framework, the UK AI Safety Institute, they all need credible, independent sources of incident data. MIR is positioning to be that source. The first organization to become the default reference in regulatory documents creates a durable advantage because those citations create institutional inertia.

---

## 5. Why an AI Lab Can't Do This

This point is simple but worth stating clearly because it explains why the field is still empty despite billions of dollars invested in AI safety at the lab level.

Anthropic can't credibly rate Anthropic models. If Anthropic publishes a severity-3 incident for Claude Opus and a severity-8 incident for GPT-4o, that rating is not credible. Not because Anthropic's researchers are dishonest, but because the conflict of interest is structural. Even if the rating is completely accurate, no enterprise legal team or regulator will treat it as a neutral source.

OpenAI can't credibly rate OpenAI. Google can't credibly rate Gemini. Meta can't credibly rate Llama. They can and do publish their own safety research, red team results, and model cards. That work is valuable. But it's not independent incident tracking in the way a CVE-style registry needs to be.

The only organizations that could plausibly build an independent registry are academic institutions, government agencies, or independent non-profits. Academic institutions move slowly and don't have the developer workflow integration. Government agencies have political constraints and procurement timelines measured in years. That leaves the non-profit path, which is exactly what MIR is.

Labs actually benefit from MIR existing because it gives them a credible external source for incidents, which they can use in their own safety processes without the credibility problem of self-reporting. The incentive structure works in MIR's favor once the registry reaches critical mass.

---

## 6. Comparison Matrix

| Capability | MIR | AIAAIC | OECD AI Incidents | Lab Bug Bounties | Social Media |
|---|---|---|---|---|---|
| Structured data format | Yes | No | Partial | No | No |
| Developer workflow integration | Yes | No | No | No | No |
| Independent of AI labs | Yes | Yes | Yes | No | N/A |
| Public access | Yes | Yes | Yes | No | Yes |
| Actionable incident format | Yes | No | No | No | No |
| Standardized IDs (MIR/CVE-style) | Yes | No | No | No | No |
| API access | Yes | No | No | No | No |
| Severity scoring | Yes | No | No | Varies | No |
| Model version tracking | Yes | No | No | Varies | Inconsistent |
| Reproducibility steps | Yes | No | No | Sometimes | Sometimes |
| Historical trend data | Yes | Limited | Limited | No | No |
| Regulatory-cited source | In progress | No | Yes | No | No |

---

## 7. Risks and Mitigations

**Risk: AI labs refuse to engage or actively discourage reporting.**

This is the most credible near-term risk. A major lab could discourage developers from reporting to MIR, flag MIR submissions as violations of their terms of service, or simply ignore MIR incidents entirely.

Mitigation: MIR doesn't need lab cooperation to operate. The data comes from developers, not from labs. Incident reports describe observed behavior, which is factual and can't be suppressed. The more a lab discourages reporting, the more that behavior itself becomes a story, which increases MIR's visibility. Long-term, regulatory pressure will push labs toward engaging with independent registries rather than fighting them. The EU AI Act's incident reporting requirements are an example of this direction.

**Risk: Developer adoption is slow.**

Building developer habits is hard. If the registry has few incidents, it's not useful. If it's not useful, developers don't report. The cold-start problem is real.

Mitigation: IDE integrations reduce friction to near zero. Seeding the registry with historical incidents from public sources (Twitter, GitHub issues, research papers) builds initial density. Targeted outreach to developer communities (r/LocalLLaMA, Hacker News, AI Discord servers) where model behavior problems are already being discussed informally. The first 500 incidents are the hardest. After that, the data value starts to be visible.

**Risk: A well-funded competitor emerges.**

A VC-backed startup or a well-resourced non-profit could attempt to build a similar registry with more resources than MIR has in its early stages.

Mitigation: First-mover advantage in community trust is real and takes time to overcome. MIR's non-profit structure and independence are not just positioning claims, they're legal and structural facts that a startup can't simply match. The data flywheel, once spinning, makes the registry itself the asset. Speed to community adoption and regulatory engagement is MIR's best response to this risk. The goal is to become the default reference before a well-funded competitor can establish credibility.

**Risk: AI model quality improves to the point where incident tracking is less relevant.**

If frontier models become dramatically more reliable, the volume and severity of incidents could decrease to the point where a dedicated registry seems like overkill.

Mitigation: Model proliferation is going the other direction. More models, more providers, more fine-tunes, more deployment contexts. Even if frontier model quality improves, the long tail of smaller models, open-source deployments, and enterprise fine-tunes creates more surface area for behavioral incidents, not less. The registry becomes more valuable, not less, as the number of distinct models in production grows.

---

*End of document. For questions about this analysis or to discuss MIR's competitive positioning in more detail, contact founders@modelincidentregistry.org.*

*Cross-reference: 01_Pitch_Deck_Content.md, 02_Executive_Summary_One_Pager.md*
