# Company Description
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
- [Legal Structure](#legal-structure)
- [Founding Vision](#founding-vision)
- [What We Do](#what-we-do)
- [What We Don't Do](#what-we-dont-do)
- [Organizational Values](#organizational-values)
- [Competitive Positioning](#competitive-positioning)
- [Long-Term Vision](#long-term-vision)

---

## Legal Structure

MIR Foundation is a 501(c)(3) tax-exempt nonprofit organization incorporated in Delaware. We chose nonprofit status because our mission requires public trust. A for-profit incident registry creates perverse incentives — do we suppress embarrassing data to protect paying customers? Do we sell incident data to the highest bidder?

No. We operate like MITRE (CVE operator), Mozilla Foundation (browser safety), or the Linux Foundation (open-source infrastructure). Donations and grants are tax-deductible. All financial data is public record. We're governed by a board of directors with representation from AI safety research, industry practitioners, and policy experts.

We don't have shareholders. We can't be acquired. We can't pivot to selling ads or monetizing user data. The mission is permanent.

## Founding Vision

Jason founded MIR after years of frustration working with production AI systems. He'd encounter a model failure — Claude would hallucinate a function signature, GPT-4 would produce broken SQL, Gemini would ignore context limits — and there was nowhere to report it publicly.

You could file a bug with the vendor, but that disappears into a private ticket system. You could post on Twitter, but that's not structured or searchable. You could write a blog post, but who's aggregating those into a database?

The software industry solved this in 1999 with CVE. Every security vulnerability gets a public identifier and a permanent record. Developers can search "CVE-2024-1234" and immediately understand the risk. That doesn't exist for AI model behavior.

So Jason built it. MIR started as a weekend project — a CLI tool that hooked into Claude Code and collected structured failure reports. Within weeks, the prototype had logged 200+ incidents. Patterns emerged: certain models consistently failed at specific tasks. Version updates introduced regressions. The data was valuable.

That's when it became clear this needed to be a nonprofit. The industry needs a trusted registry, and trust requires independence. MIR can't be owned by an AI vendor, a VC fund, or a for-profit company. It has to be a public institution.

## What We Do

**We collect structured incident reports** when AI models fail in production. Our CLI tool hooks into any AI coding agent (Claude Code, Cursor, GitHub Copilot, Windsurf, Cline, etc.) and presents a lightweight incident reporting interface when the developer encounters a failure.

The report includes:
- Model name, version, and provider
- Task description (what the user asked for)
- Expected behavior vs. actual behavior
- Code samples, error logs, context
- Severity classification (critical, high, medium, low)
- Reproduction steps

**We maintain a public registry** of these incidents. Every report gets a unique identifier (MIR-2026-00001, etc.) and becomes searchable by model, task type, severity, date range, and affected versions. Think of it as CVE for AI behavior.

**We provide APIs and dashboards** for developers, enterprises, and researchers to query incident data. Want to know if Claude 3.5 Sonnet has a history of producing insecure SQL? Search the registry. Want to compare failure rates between GPT-4 and Gemini 2.0 for TypeScript code generation? Pull the aggregated stats.

**We publish incident summaries and trend reports** to keep the community informed. Monthly roundups of "top 10 failure patterns," quarterly reports on model reliability trends, annual state-of-AI-safety reports.

**We don't identify individual users or companies** unless they opt in. Reports are anonymized by default. We collect enough context to reproduce the issue, but we strip personally identifiable information and proprietary code.

## What We Don't Do

**We don't replace vendor bug trackers.** If you find a critical security issue in a model, report it directly to the vendor first. MIR is for transparency and community knowledge, not coordinated disclosure of zero-days.

**We don't rate or rank models.** We provide data. Developers can draw their own conclusions about which models are reliable for their use cases. We're not Consumer Reports for AI.

**We don't take vendor funding that creates conflicts of interest.** AI providers can pay for access to aggregated data, but they don't get editorial control over the registry. They can't suppress reports or demand incidents be removed.

**We don't sell user data.** Incident reports are contributed by developers who trust us to handle them responsibly. We anonymize, we aggregate, and we license the dataset to paying customers — but we never sell raw reports that identify users or companies.

**We don't build proprietary tools.** The CLI is open-source (MIT license). The registry backend is open-source (AGPL). The data format is documented and public. Anyone can fork the project, host their own instance, or contribute improvements.

## Organizational Values

**Transparency**: All incident data is public by default. Our financials are public. Our governance is public. If we make a mistake, we document it in the registry (yes, we'll file MIR incidents for MIR bugs).

**Independence**: We don't take money that compromises our mission. No equity investors. No corporate board seats. No vendor veto power over incident reports.

**Developer-first**: We build tools developers actually want to use. No bloated dashboards. No mandatory accounts. No "request a demo" forms. Install the CLI, file a report, done.

**Open-source by default**: Everything we build is MIT or AGPL licensed. The data is CC BY 4.0. If we shut down tomorrow, the community can pick up where we left off.

**Evidence-based**: We track real-world failures, not theoretical risks. We care about what breaks in production, not what might break in a research paper.

## Competitive Positioning

There's no direct competitor. No one else is building a public AI incident registry. But there are adjacent players:

**Vendor bug trackers** (Anthropic support, OpenAI forums, etc.): Private, siloed, not searchable across providers. MIR complements these by creating a public cross-vendor record.

**AI observability platforms** (LangSmith, Helicone, etc.): Focus on performance metrics (latency, cost, token usage). They track "how fast" and "how much," not "what broke and why." MIR focuses on failure patterns and safety incidents.

**Model benchmarks** (MMLU, HumanEval, etc.): Academic benchmarks test synthetic tasks. MIR tracks real-world production failures. Benchmarks tell you how a model should perform. MIR tells you how it actually performs in the wild.

**AI safety research orgs** (Anthropic alignment team, OpenAI safety, etc.): They study theoretical risks and run internal evals. MIR gives them a dataset of real-world incidents to validate their research.

We're not competing with any of these. We're filling a gap they don't address: public, structured, cross-vendor incident tracking.

## Long-Term Vision

**Year 1-2**: Build the registry, sign the first 10 provider contracts, establish trust with the developer community.

**Year 3-5**: Become the industry-standard incident database. When a regulator asks "how do we know if this model is safe?", the answer is "check MIR." When a CTO asks "should we deploy this model version?", their team pulls the MIR incident report.

**Year 5-10**: Expand beyond code generation. Track incidents in customer support agents, medical AI, legal AI, financial AI. Become the CVE equivalent across all AI applications.

**Year 10+**: Operate as a permanent public institution with $15M+ annual revenue, 40+ staff, and partnerships with governments, universities, and industry. The go-to source of truth for AI model reliability.

We're not building a startup. We're building an institution. CVE has operated for 25+ years. MIR will operate for 50.

**END OF LINE.**
