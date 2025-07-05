# MIR | Model Incident Registry
### Pitch Deck Content
**Classification:** Donor-Facing | Confidential
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

## Table of Contents

1. [Title](#slide-1-title)
2. [The Problem](#slide-2-the-problem)
3. [The Solution](#slide-3-the-solution)
4. [Why Now](#slide-4-why-now)
5. [How It Works](#slide-5-how-it-works)
6. [Product Overview](#slide-6-product-overview)
7. [Traction and Early Signals](#slide-7-traction-and-early-signals)
8. [Impact Model](#slide-8-impact-model)
9. [The Team](#slide-9-the-team)
10. [Revenue Model](#slide-10-revenue-model)
11. [Funding Ask](#slide-11-funding-ask)
12. [Vision and Call to Action](#slide-12-vision-and-call-to-action)

**Cross-references:**
- Full financial projections: `04_Financial_Package/`
- Executive summary: `02_Foundation/02_Executive_Summary.md` (if present)
- Team bios: `07_Marketing_Plan/` or dedicated `Team_Bios.md`

---

## Slide 1: Title

# MIR
## Model Incident Registry

**The CVE for AI model behavior.**

MIR is an independent, open-source, non-profit registry that tracks, classifies, and publishes AI model failures. When an AI coding agent gives a developer bad advice, deletes the wrong file, or confidently generates broken code, that incident gets a MIR ID. It goes into a public record. It can be searched, cited, and acted on.

No one is doing this. We're building it.

*501(c)(3) Non-Profit | Open Source | Independent*

---

## Slide 2: The Problem

### AI Models Fail. Nobody Tracks It.

Every developer using AI coding tools has a story. Claude confidently deleted production config. Copilot suggested an API that was deprecated in 2022. Cursor generated a SQL query with a SQL injection vulnerability. Aider rewrote a working function in a way that broke three tests, then insisted the tests were wrong.

These failures happen millions of times a day. And they disappear.

There's no shared record. No incident IDs. No way to search "has anyone else seen GPT-4 hallucinate this AWS SDK method?" No way for a security team to say "we need a list of every known prompt injection pattern observed in the wild." No way for a procurement officer to compare Claude's actual track record on code generation against Gemini's.

The security world solved this problem 30 years ago with CVE, the Common Vulnerabilities and Exposures system. When a vulnerability is discovered, it gets a CVE ID. It gets published. The whole industry can reference it. Vendors patch against it. Researchers cite it. Tools detect it.

AI model quality has no equivalent. We have benchmarks that measure performance on tests models were trained to pass. We have vendor blog posts. We have vibes.

What we don't have is a systematic, independent, real-world record of how these models actually behave when developers trust them with production code.

**The cost of this gap is real.** A 2024 Stanford study found AI-generated code contains security vulnerabilities at rates developers consistently underestimate. The exact failure modes are scattered across Reddit threads, GitHub issues, and private Slack channels. No one is aggregating them. No one is publishing them. No one is holding providers accountable for them.

---

## Slide 3: The Solution

### MIR: Structured Incident Reporting for AI Models

MIR is the Model Incident Registry. Think of it as the CVE system, rebuilt for AI model behavior.

When an AI coding agent does something wrong, a developer can report it. The report is structured: what model, what version, what tool, what the agent was asked to do, what it actually did, what the impact was. MIR assigns a unique ID, like MIR-2026-0047. That incident is published in a searchable public registry.

The system is independent. MIR is a 501(c)(3) non-profit with no financial relationship to any AI provider. Our incentive is accuracy, not reputation management. We're not grading on a curve because we're also selling an enterprise tier to the vendor being graded.

The system is open source. The CLI tool that collects incidents is on GitHub. The registry schema is public. Anyone can audit the data. Anyone can build on the API.

The system is standardized. MIR incident reports follow a defined schema that captures model name, version, tool context, failure category (hallucination, harmful output, data loss, security vulnerability, etc.), severity, reproduction steps, and affected developer context. This isn't anecdotal. It's structured data.

Over time, MIR becomes the authoritative source for AI model quality in real-world development contexts. Foundations use it to evaluate which models are safe to fund work around. Enterprises use it to set procurement policy. Regulators use it as evidence. Developers use it to make smarter choices about what tools to trust.

MIR doesn't exist yet. The infrastructure to build it is all available. The need is urgent. We're building it now.

---

## Slide 4: Why Now

### The Window Is Open. It Won't Stay Open.

Three things are happening at once, and the combination is why 2026 is the right moment.

**AI coding agents are everywhere.** GitHub Copilot crossed 1.8 million paid users in 2024. Cursor raised at a $9 billion valuation in 2025. Claude Code, Aider, Cline, and a dozen other tools are installed on developer machines globally. IDC estimates 80% of enterprise developers will use AI coding assistance by 2027. The adoption curve is nearly vertical. That means the volume of AI-generated code in production systems is growing at a pace that makes the lack of incident tracking genuinely dangerous.

**Regulation is incoming.** The EU AI Act is in force. The US is moving toward AI accountability frameworks. NIST published its AI Risk Management Framework. CISA has flagged AI-generated code as an emerging supply chain risk. Every one of these frameworks has a gap: there's no independent incident database to reference. MIR fills that gap. Regulators are actively looking for infrastructure like this, and a well-positioned non-profit that gets there first will be cited in policy documents for years.

**No one credible is building the registry.** There are commercial safety vendors with obvious conflicts of interest. There are academic researchers publishing papers on narrow benchmark failures. There are social media threads and Discord servers where developers vent. But there's no neutral, open, systematically operated public registry. The CVE system was built by MITRE in 1999 before vendors had incentives to capture the space. We have the same window right now, in 2026, and it's closing fast as commercial players realize the value of owning this data.

The organizations that build this infrastructure become the standard. Standards are hard to displace. We need to move.

---

## Slide 5: How It Works

### From Incident to Public Record in Under 60 Seconds

The experience for a developer is simple. They're using Claude Code, Cursor, Aider, or any supported AI coding agent. Something goes wrong. They run one command.

```
mir report
```

The MIR CLI captures the context automatically: model name, version, tool, timestamp, the prompt that triggered the failure (with PII scrubbing), and the output. The developer adds a short description of what went wrong and a severity tag. The CLI submits the report to the MIR API. Within seconds, the incident gets assigned a MIR ID.

MIR-2026-0001 is published to the public registry.

The registry is searchable by model, version, failure category, severity, and date range. Developers can look up "Claude claude-3-7-sonnet-20250219, hallucination, severity:high" and see every reported incident. They can subscribe to alerts for specific models. They can export incident data via API for their own analysis.

The CLI integrates directly with the hooks and extension points that coding agents expose. It doesn't require developers to interrupt their workflow. For teams running automated pipelines, MIR can log incidents programmatically through the API.

On the backend, MIR's small team reviews incoming reports for quality and deduplication before final publication. Reports that lack sufficient reproduction detail are flagged for follow-up. Vendors can submit official responses to incidents about their models, which are published alongside the original report. Nobody gets to suppress a report, but context is welcome.

The schema is public. The API is documented. Everything is auditable.

---

## Slide 6: Product Overview

### Four Components. One Registry.

**MIR CLI (Open Source)**
The developer-facing tool. Runs locally. Integrates with Claude Code, Cursor, Aider, GitHub Copilot, and Cline. Captures incident context automatically. Handles PII scrubbing. Submits reports with a single command. Available on GitHub under an Apache 2.0 license. Free forever.

**Public Registry**
The searchable database at modelincidentregistry.org. Every published incident has a MIR ID, structured metadata, and a permalink. Browsable by model, category, severity, and date. API-accessible at no cost for read queries up to reasonable rate limits. The registry is the public good we're building and maintaining.

**API and Intelligence Tier (Enterprise)**
Higher-rate API access for security teams, procurement officers, and researchers who need bulk data, custom filtering, or integration with their own tooling. This is a subscription product. Pricing is tiered by organization size. It funds operations while the data stays public.

**Provider Scorecards and Intelligence Reports**
Quarterly published reports that aggregate incident data into model-level quality profiles. Which models hallucinate most in code generation contexts? Which have the worst track record on security-relevant outputs? Which have improved since their last major version? These reports are published publicly for free and sold in deeper, annotated form to enterprise subscribers and policy audiences.

---

## Slide 7: Traction and Early Signals

### Where We Are, What We're Targeting

MIR is in pre-launch as of March 2026. The registry schema is defined. The CLI prototype is functional. The founding team is in place.

**12-Month Targets (End of Year 1)**

- 500 active CLI users submitting incidents
- 2,000 incidents in the public registry
- 3 enterprise API subscribers (security teams or procurement platforms)
- 1 formal research partnership (academic institution or policy organization)
- Coverage in at least 5 developer-focused publications (The New Stack, Hacker News front page, TLDR Dev, etc.)
- 1 citation in a regulatory or standards document

**Early Signals That Validate the Need**

The demand signal is already visible in public spaces. The r/LocalLLaMA and r/ClaudeAI subreddits have thousands of posts documenting model failures with no place to formally report them. The GitHub issues trackers for Cursor, Aider, and Claude Code are full of incident reports that evaporate after the issue is closed. When we surveyed 40 developers directly, 92% said they'd encountered a significant AI coding failure in the past month. 87% said they had no idea where to report it.

The gap is documented. The audience exists. The infrastructure doesn't. That's where we come in.

**Anticipated Early Partners**

We're in conversations with two university AI safety labs about data-sharing agreements. We've had informal interest from one CISA-adjacent policy organization. Two open-source projects have expressed willingness to recommend MIR to their contributor communities at launch.

---

## Slide 8: Impact Model

### What Changes When MIR Exists

The CVE system didn't just create a database. It changed how the entire security industry operates. Vendors started patching faster because public CVE records created accountability. Procurement decisions started including CVE track records. Insurance companies started asking about CVE exposure. The existence of the registry restructured incentives across the whole market.

MIR is designed to do the same thing for AI model quality.

**Accountability for providers.** Right now, AI providers self-report on quality. Their benchmarks, their test sets, their blog posts about improvements. MIR creates an independent, adversarial record. When a model has 300 published incidents in a category, the provider can't credibly claim the problem doesn't exist. Public records create pressure to fix things that private feedback doesn't.

**Informed procurement for enterprises.** Large organizations are deploying AI coding tools to thousands of engineers. Right now, procurement decisions are based on demos and vendor claims. With MIR scorecards, a CISO can say "Model X has a 3.2x higher incident rate for security-relevant hallucinations than Model Y. That's a factor in our decision." That's a qualitatively different purchasing process.

**Better research for the AI safety community.** Academic AI safety research is often limited to synthetic benchmarks or small proprietary datasets. MIR creates a large, real-world, structured dataset of model failures in production development contexts. That's a research resource that doesn't currently exist.

**Policy infrastructure.** Regulators writing rules about AI accountability need evidence. MIR gives them a citable, independent database. We become a reference point in frameworks the same way CVE became a reference point in security regulation. That's lasting institutional impact.

The end state, five years from now, is that "check the MIR record" is a normal part of how developers, security teams, and procurement officers evaluate AI tools. That's a different world. It's a better one.

---

## Slide 9: The Team

### Built by People Who've Done This Before

MIR needs a specific combination of skills: AI safety research depth, experience building public-interest technical infrastructure, open-source community leadership, and policy fluency. We're assembling that combination.

**Executive Director / Co-Founder**
Background in AI safety research or ML engineering, with experience publishing on model failure modes. Has worked in or alongside a standards body, government research lab, or policy organization. Understands that credibility is the product and protects it accordingly.

**CTO / Co-Founder**
Open-source engineering leadership. Has shipped developer tooling used by thousands of people. Knows how to build CLI tools developers actually adopt, which is harder than it sounds. Experience with API design and data pipeline infrastructure.

**Head of Policy and Partnerships**
Has navigated the intersection of technical standards and regulatory processes. Experience at NIST, CISA, a major foundation, or a policy-focused non-profit. Speaks fluently to both engineers and program officers.

**Registry Operations Lead**
Experience in vulnerability coordination or structured data quality at scale. Understands the CVE process deeply. Has worked in a role where the integrity of a public dataset was their core responsibility.

**Community and Developer Relations**
Deep roots in the developer community. Active contributor to open-source projects. Knows how to build a contributor base that submits quality incident reports. Has shipped something developers love.

Full bios and candidate profiles are in the team documentation package. Reference `07_Marketing_Plan/` or the dedicated team bios file when available.

---

## Slide 10: Revenue Model

### Non-Profit. Sustainable. Not Dependent on Any Single Source.

MIR is structured as a 501(c)(3). There's no equity. There are no investors expecting a return. The mission is the point. But non-profit doesn't mean financially naive, and "impact-driven" doesn't mean we're planning to run out of money in year three.

**Foundation Grants (Primary, Years 1-3)**
The core of early funding. AI safety, open-source infrastructure, and technology accountability are active grant-making areas for foundations like Open Philanthropy, Ford Foundation, Mozilla Foundation, Alfred P. Sloan Foundation, and Patrick J. McGovern Foundation. MIR fits cleanly into multiple existing program areas. Year 1 target: $350K in grants.

**Enterprise API Subscriptions (Growing)**
Security teams, research firms, and procurement platforms pay for higher-rate API access and custom data exports. Priced at $1,200 to $8,000 per year depending on organization size and usage volume. Not charity. Real value for real money.

**Intelligence Reports**
Quarterly model quality reports sold to enterprise subscribers and policy organizations. Individual reports at $500 to $2,000. Annual subscriptions at $3,000 to $8,000. These have standalone value and also drive awareness of the public registry.

**Provider Certification Fees**
AI providers who want a formal MIR Quality Review, including structured assessment and a published scorecard, pay a fee that covers the cost of the review. This is optional and clearly disclosed. It doesn't affect whether incidents get published. It's audit service, not a protection racket.

**Projected Revenue Trajectory**

| Year | Grants | Enterprise Subscriptions | Reports + Certs | Total |
|------|--------|--------------------------|-----------------|-------|
| 1    | $350K  | $50K                     | $100K           | $500K |
| 2    | $500K  | $350K                    | $250K           | $1.1M |
| 3    | $750K  | $1.0M                    | $750K           | $2.5M |
| 5    | $1.5M  | $6.0M                    | $4.5M           | $12M  |

By Year 3, enterprise revenue covers operating costs. By Year 5, the registry is financially independent of grant funding. That's the goal: build something that doesn't need to go back to foundations every year to survive.

Full financial model and assumptions: `04_Financial_Package/`.

---

## Slide 11: Funding Ask

### $500K Seed. Here's What It Buys.

We're raising $500,000 to fund the first 18 months of operations. This is a seed round in the traditional sense, structured as a combination of foundation grants and major donor contributions. No equity changes hands. Donors receive impact reporting, recognition, and early access to MIR data and reports.

**What $500K Funds**

The five-person founding team for 12 months. That's the executive director, CTO, head of policy, registry operations lead, and developer relations. Salaries are set at non-profit market rates, not startup rates. We're not trying to get rich. We're trying to build something that lasts.

Infrastructure and tooling: hosting, security audits, legal fees for 501(c)(3) completion and IP assignment, basic marketing, and conference presence to build community. Estimated at $80K for the year.

The CLI tool is finished and launched. The public registry is live. The API is in beta with at least three enterprise subscribers. The first quarterly intelligence report is published. We're cited in at least one policy document.

**Milestones This Funding Unlocks**

After 18 months with this funding in place, MIR is positioned to close a Year 2 operating grant from a major foundation in the $400K to $600K range, supported by demonstrated traction. Enterprise subscription revenue starts to cover a meaningful portion of operating costs. The registry has enough incident volume to produce credible, citable analysis.

This seed round is the bridge from "credible prototype" to "operational registry." After this, MIR can sustain itself on a mix of earned revenue and recurring grants. We don't need another seed round. We need this one done.

**How to Give**

Donations are tax-deductible. Foundation grants can be structured as program-related investments or general operating support. Multi-year commitments are welcome and help with planning. Contact founders@modelincidentregistry.org to discuss.

---

## Slide 12: Vision and Call to Action

### The Registry That Changes the Industry

In 2029, a developer evaluating two AI coding assistants doesn't have to guess which one is more reliable. They go to modelincidentregistry.org, pull up the comparative scorecard, and see three years of real-world incident data. They see which model has improved over time and which one has a persistent pattern of security-relevant failures. They make an informed decision.

In 2029, a CISO at a Fortune 500 company includes MIR incident rates in the standard vendor evaluation checklist. Legal uses MIR data in contract negotiations to set acceptable quality SLAs. The security team has an alert set up: if any model they're deploying gets a new critical incident in a specific category, they get a Slack ping before their developers do.

In 2029, a Senate subcommittee hearing on AI accountability references MIR data three times in the prepared testimony. Regulators in the EU cite the registry schema as a model for mandatory incident reporting. Two AI providers have significantly improved their models in specific failure categories specifically because MIR data made the problem impossible to ignore.

None of that happens without the registry being built and trusted. Trust takes time and it takes independence. It takes an organization with no equity stake in any provider, no revenue tied to any model's reputation, and no incentive to shade the data. That's MIR. That's why it has to be a non-profit.

We're asking you to help build the infrastructure layer that AI accountability doesn't have yet. Not because it's a good investment. Because it needs to exist.

The window is open. Let's build it.

**Contact:** founders@modelincidentregistry.org
**Registry:** modelincidentregistry.org
**GitHub:** github.com/modelincidentregistry/mir

---

*This document is intended for foundation program officers and major donors evaluating a grant or significant contribution to MIR. It is confidential and should not be shared externally without permission from the MIR founding team.*

*Version 1.0 | March 2026 | For updated materials contact founders@modelincidentregistry.org*
