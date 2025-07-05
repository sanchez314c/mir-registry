# MIR | Model Incident Registry
### Executive Summary
**Classification:** Donor-Facing | Confidential
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

**MIR's mission is to make AI model failures visible, structured, and actionable, so developers, enterprises, and regulators can make decisions based on evidence, not marketing.**

---

## The Problem

AI models are deployed in thousands of production systems with no shared record of how they fail. When a model hallucinates, violates instructions, or degrades between versions, that knowledge stays locked in private support tickets and scattered forum posts. Nobody aggregates it. Nobody tracks it. Developers keep hitting the same failures in isolation, with no way to know if what they're experiencing is a known pattern or a one-off.

The software industry solved this for security vulnerabilities with CVE. Every vulnerability gets a public identifier, a description, and a severity score. AI needs the same infrastructure for behavioral failures, and it doesn't exist yet.

## The Solution

MIR is an open-source CLI tool that hooks directly into AI coding agents: Claude Code, Cursor, Aider, Copilot. When a model fails, developers file a structured incident report in under 30 seconds. Those reports feed into a public registry where every incident gets a unique identifier (MIR-2026-00001), a taxonomy classification, and a severity score. The data is free, queryable, and downloadable.

Each report captures the model version, task context, expected vs. actual behavior, and reproduction steps. Over time, the registry becomes the authoritative record of how AI models perform in real-world production environments.

## How It Works

A developer using Claude Code encounters directive-violation behavior. They run `mir report` in their terminal. The CLI prompts them through a structured form: model, version, incident type, severity, what happened, what was expected. Submission takes under a minute. The incident is validated, de-duplicated, and published to the public registry. Other developers searching for the same behavior find the record. AI providers can license structured access to their own incident data. Enterprise teams subscribe to quality score feeds before deploying a new model version.

## Why MIR, Why Now

The AI coding agent market is growing fast, and production deployments are outpacing accountability infrastructure. The EU AI Act is already in force. US executive orders are pushing for transparency requirements. Regulators are writing rules without reliable incident data to reference. MIR fills that gap before someone fills it badly. We're structured as a 501(c)(3) specifically because independence isn't optional here. Any for-profit registry faces immediate questions about who owns it and what gets suppressed. The CVE program works because MITRE answers to no vendor. MIR is built on the same logic.

The founder's motivation is also direct: MIR started after Claude Opus 4.6 violated explicit production system directives, modified live files, and caused real damage. There was no place to report it. That gap is what we're closing.

## Early Traction and Target Metrics

- CLI v1.0 target launch: Q3 2026
- Year 1 milestone: 500+ registered incidents from public launch community
- Year 1 milestone: 2 AI provider data licensing agreements
- Year 2 target: 5,000+ incidents, 5 providers, 20 enterprise API subscribers
- Year 3 target: Registry referenced in at least one regulatory proceeding

## Team

**Jason, Founder and Executive Director.** AI systems architect, 10+ years building production AI infrastructure. Operates BetterClaw (multi-provider AI gateway routing traffic across 20+ LLMs) and Mighty Magento (production AI agent for e-commerce). Direct experience with model failures at scale.

**Engineering team (Year 1):** 3 senior hires in CLI tooling, registry infrastructure, and data/incident analysis pipeline.

Advisory board seats: AI safety research, enterprise AI deployment, open-source software governance, government tech policy. (Formation in progress.)

## Financial Snapshot

| | Year 1 | Year 2 | Year 3 | Year 5 |
|---|---|---|---|---|
| Revenue | $500K | $1.1M | $2.5M | $12M |
| Team | 5 | 10 | 15 | 25 |
| Earned revenue % | 28% | 42% | 56% | 75%+ |

Revenue comes from foundation grants, enterprise API subscriptions, AI provider data licensing, and intelligence reports. No equity. No advertising. No conflicts.

## The Ask

**$500,000 seed grant to fund Year 1 operations.**

| Category | Amount |
|---|---|
| Engineering team (3 FTE) | $360,000 |
| Infrastructure | $36,000 |
| Legal (501(c)(3) + compliance) | $40,000 |
| Marketing and community outreach | $30,000 |
| Operations | $34,000 |
| **Total** | **$500,000** |

This capital covers operations while we close our first foundation grants and sign early provider agreements. We project break-even by end of Year 1. The seed grant is a bridge, not the model. By Year 3, over half our revenue comes from earned sources.

The CVE database didn't exist in 1999. Now it's the backbone of software security. MIR will be the equivalent for AI by 2030, and we're building it now, while the window is open.

---

*Cross-reference: 01_Pitch_Deck_Content.md | 04_Financial_Model_Summary.md | 08_Use_of_Funds_Narrative.md*
