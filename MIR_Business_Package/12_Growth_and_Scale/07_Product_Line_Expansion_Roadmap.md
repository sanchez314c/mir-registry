# MIR | Model Incident Registry
## Product Line Expansion Roadmap

**Document:** 07 of 12_Growth_and_Scale series
**Organization:** MIR (Model Incident Registry), a 501(c)(3) non-profit
**Version:** 1.0
**Status:** Internal Planning Document

**Related Documents:**
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md)
- [02_Phase_1_Launch_Plan](02_Phase_1_Launch_Plan.md)
- [08_Strategic_Partnerships_Pipeline](08_Strategic_Partnerships_Pipeline.md)

---

## Table of Contents

1. [Product Philosophy](#1-product-philosophy)
2. [Core Product: CLI Tool](#2-core-product-cli-tool)
3. [Registry API](#3-registry-api)
4. [Web Dashboard](#4-web-dashboard)
5. [IDE Plugins](#5-ide-plugins)
6. [GitHub Actions and CI/CD Integration](#6-github-actions-and-cicd-integration)
7. [Enterprise Platform](#7-enterprise-platform)
8. [White-Label for Providers](#8-white-label-for-providers)
9. [Compliance and Audit Reports](#9-compliance-and-audit-reports)
10. [Intelligence Products](#10-intelligence-products)
11. [Product Roadmap Timeline](#11-product-roadmap-timeline)
12. [Prioritization Framework](#12-prioritization-framework)
13. [What We Won't Build](#13-what-we-wont-build)

---

## 1. Product Philosophy

MIR starts with a CLI tool. That's intentional.

Developers don't trust dashboards they've never heard of. They don't trust browser extensions from nonprofits. They trust CLI tools, because CLI tools are transparent, inspectable, and fit into workflows they already control. The CLI is how MIR earns the right to exist in a developer's world. Every line of code is visible. Every API call is documented. If the tool is doing something the developer doesn't want, they can see it, audit it, and turn it off.

But the CLI is not the product. It's the data collection layer. The real product is the registry itself, and the intelligence that accumulates inside it over time. This distinction matters because it shapes every decision about what to build next. A feature that makes the CLI more pleasant to use is nice. A feature that makes the registry more complete, more trustworthy, or more useful is essential.

This document maps every planned expansion of MIR's product surface against one simple test: does this feature collect more incident data, or does it make the existing data more useful? Features that fail both tests get cut. MIR is not trying to build a developer tools company. It's trying to build the authoritative record of how AI models actually behave in practice, at scale, over time.

That framing has real consequences. It means MIR won't build features just because they're adjacent and interesting. It won't add analytics for the sake of a richer dashboard. It won't pursue enterprise deals that require compromising what data becomes public. The mission is the product. The product is the mission. Any expansion that blurs that line is a distraction.

With that framing in mind, here's how MIR's product surface area grows over time.

---

## 2. Core Product: CLI Tool

### What It Does Today

The MIR CLI is an open-source command-line tool that hooks into AI coding agents (Claude Code, Cursor, Aider, GitHub Copilot, and others) and gives developers a structured way to report incidents they observe. An "incident" in MIR's taxonomy is any case where an AI model's behavior deviated from what was expected, appropriate, or safe. That could be a code generation error, a hallucinated API, a refusal to perform a reasonable task, a security-relevant mistake, a confabulation presented as fact, or a systematic pattern that shows up repeatedly.

The v1 CLI flow is intentionally simple. A developer sees something wrong. They run `mir report`. The CLI prompts them through a structured form: which model, which tool, what task were you attempting, what happened, what did you expect, what's the severity. The report gets cryptographically signed with an anonymous contributor ID, submitted to the MIR registry API, and confirmed with a tracking ID. The whole process takes under two minutes.

Every field in that form is deliberate. MIR isn't collecting vague complaints. It's collecting structured incident data with enough metadata to enable analysis: model version, tool version, task category, failure mode, severity, reproducibility. The schema is public. The validation rules are public. Anyone can see exactly what MIR collects and why.

### v1 Scope (Phase 1, Months 1-6)

The v1 CLI covers manual incident reporting for the five most common AI coding tools. Installation is a single command via npm, pip, or homebrew. The tool is stateless by default. It doesn't run in the background, doesn't hook into your shell, doesn't track what you're doing. When you want to report, you invoke it. That's it.

The agent integrations in v1 are shallow but functional. For Claude Code, the CLI can read the current session's context to pre-populate fields. For Cursor, it reads the `.cursor/logs/` directory to extract relevant context. For Aider, it parses the session log. These aren't deep integrations, but they reduce friction enough to matter. Getting the report time from two minutes to thirty seconds roughly doubles submission rates, based on every analogous reporting tool ever studied.

v1 also ships with offline mode. Developers on air-gapped systems or slow connections can queue incidents locally. They sync when connectivity is available. This matters more than it sounds. Some of the most interesting incidents happen in enterprise environments where network restrictions are common. If those developers can't submit in real time, they don't submit at all.

### v2 Scope (Phase 2, Months 7-18)

The v2 CLI introduces semi-automatic incident detection. Instead of waiting for developers to manually invoke `mir report`, the CLI can run as a background observer that watches for known failure signatures.

This is technically straightforward but requires careful UX work. Developers need to understand exactly what the observer is watching for, what data it captures, and how to turn it off. The consent model needs to be explicit and granular. You can opt into automatic detection of code hallucination (where the model generates calls to functions that don't exist in the referenced library), without opting into automatic detection of task refusals, for example. Each detection category is independent.

The v2 detection library starts with the highest-signal, lowest-false-positive categories:

- **Hallucinated API calls.** The model references a method, class, or parameter that doesn't exist in the library version being used. This is detectable by comparing generated code against package manifests.
- **Version confusion.** The model gives advice appropriate for a different version of a library or language than the one in the project. Detectable by comparing model output against `package.json`, `pyproject.toml`, or similar.
- **Contradictory completions.** The model generates code that contradicts something it generated earlier in the same session. Requires session context tracking.
- **Repeated failures.** The model attempts the same subtask more than twice and fails each time. Indicates a systematic limitation worth recording.

v2 also ships with team and org features. Companies want to track AI model incidents across their engineering org, not just at the individual level. Org accounts allow companies to see aggregated incident reports from their teams (with individual contributor privacy intact), set policies for which categories to report automatically, and get digest reports on their model usage patterns.

### v3 Scope (Phase 3, Months 19-36)

v3 is full observability mode. The CLI becomes an optional always-on layer that can capture the full context of AI-assisted coding sessions, with developer consent, and automatically classify and submit incidents in near real time.

This requires a richer local agent: something that understands session context, can classify failure modes against MIR's taxonomy without a round trip to the registry, and submits incidents in batches to minimize noise. The local classification model will be open-source and ship with the CLI. Developers can inspect it, modify it, or replace it.

v3 also introduces configurable sensitivity. Some teams want to report everything. Others want high-confidence incidents only. The sensitivity dial controls what threshold of confidence the local classifier needs before auto-submitting. Teams that want to act as data collection partners can turn sensitivity to maximum. Teams that only want the clearest failures can set it conservative. The data is labeled with the sensitivity setting so analysis can account for selection bias.

By v3, the CLI should be invisible infrastructure for most teams. It runs, it watches, it reports when it finds something worth reporting. Developers don't have to think about it. That's the goal.

### Version Summary

| Version | Detection Mode | Team Features | Integrations |
|---------|---------------|---------------|--------------|
| v1 | Manual only | None | Claude Code, Cursor, Aider, Copilot, basic API |
| v2 | Semi-automatic (opt-in per category) | Org accounts, team dashboards, digests | All v1 plus Windsurf, JetBrains AI, Replit |
| v3 | Full observability (opt-in, configurable sensitivity) | Enterprise policies, GRC integration | All major AI coding tools + CI/CD pipelines |

---

## 3. Registry API

### Purpose and Design Principles

The registry API is what turns MIR's incident data into something the world can actually use. It's the interface through which researchers pull data for papers, developers query incidents before starting projects, enterprises check model reliability, and third-party tools build MIR integrations.

The API is public by default. MIR's mission is to make this data available, not to gate it. Paywalls on core registry data would undermine the independence and authority that make MIR valuable in the first place. The business model around the API is tiered access rates and value-added features, not pay-to-see.

The API follows REST conventions with a GraphQL endpoint for users who need flexible queries. All endpoints return JSON. Versioning follows semantic versioning with a clear deprecation policy. MIR commits to at least 12 months of backward compatibility after any breaking change is announced.

### Public Free Tier

The free tier gives any developer or researcher access to MIR's full incident dataset, with rate limiting designed to support reasonable use without enabling scrapers to drain the registry without contributing back.

Free tier limits:
- 1,000 requests per day per IP
- Burst up to 60 requests per minute
- Full access to all public incident fields
- Search and filtering across all indexed fields
- Aggregate queries (counts, averages, trend data)
- No authentication required for read-only access

The free tier is intentionally generous for legitimate research use. A researcher pulling incident data for a paper will comfortably fit within these limits. An automated scraper trying to mirror the database will hit them. That's the intended behavior.

### Authenticated Access

Registered users get higher rate limits and access to additional features. Registration is free. MIR asks for an email address and asks you to agree that you won't resell the raw data. That's it.

Authenticated tier limits:
- 10,000 requests per day
- Burst up to 300 requests per minute
- Access to all public incident fields plus contributor metadata (anonymized)
- Webhook subscriptions
- Batch export endpoints
- Historical data snapshots

### Webhook Subscriptions

Authenticated users can subscribe to webhooks that fire when new incidents matching specified criteria are submitted. This is useful for:

- Security researchers who want to know immediately when a new class of failure appears
- Enterprises who want real-time alerts when their active model shows new incident patterns
- Tool makers who want to display live incident data in their products
- Developers who want to monitor specific models or failure categories

Webhook subscriptions support filter expressions using a simple query language: `model:"claude-3-5-sonnet" AND category:"code-generation" AND severity:>=3`. Filters are validated at subscription time. Undeliverable webhooks get automatic retry with exponential backoff. Subscriptions with sustained delivery failures are paused and the subscriber notified.

### GraphQL Endpoint

The REST API covers common queries efficiently, but the incident schema has enough depth that some queries get awkward in REST. The GraphQL endpoint lets users construct exactly the query they need without multiple round trips.

```graphql
query IncidentTrend {
  incidents(
    filter: { model: "gpt-4o", category: "hallucination", since: "2025-01-01" }
    groupBy: WEEK
  ) {
    period
    count
    severityDistribution { level count }
    topTasks { task count }
  }
}
```

The GraphQL schema is fully public and queryable via introspection. MIR ships a GraphQL playground at `api.mir.org/graphql/playground` for experimentation.

### API Versioning and Stability

The API starts at v1. Breaking changes require a major version bump. Minor additions (new fields, new endpoints) happen within the current major version. Deprecated fields are marked in the schema with a removal date. Old major versions are maintained for at least 12 months after a new major version ships.

Every API change is announced in MIR's changelog, with migration guides for breaking changes. MIR won't pull the rug on integrations that developers have built on top of the registry.

### Rate Limit Philosophy

Rate limiting exists to protect the registry's infrastructure, not to extract money from users. The tiers are set so that any legitimate single-user or small-team use case fits within the free tier. Authenticated limits cover production integrations by tool makers and researchers. If a legitimate use case genuinely needs higher limits, MIR has a process for that, and it doesn't require payment.

What does require payment (or a formal partnership agreement) is building commercial products where MIR data is a core ingredient. The data is public. Building a business on top of it is fine. But if you're charging your customers for MIR data in a form they couldn't easily get themselves, MIR expects a partnership conversation.

---

## 4. Web Dashboard

### Phase 1: Public Browsing

The v1 web dashboard is a read-only interface for exploring the registry. It's not trying to be beautiful. It's trying to be fast, functional, and transparent. Developers who don't want to work with the API directly should be able to browse incidents, search, filter, and understand what the data shows.

Core views in the v1 dashboard:

**Incident Browser.** A paginated list of all public incidents, sortable and filterable by model, category, severity, date, tool, and task. Each incident has a permalink. Incident detail pages show all structured fields plus the contributor's narrative description (if provided).

**Model Overview Pages.** Each model in the registry gets a summary page: total incidents, breakdown by category and severity, trend over time, most common failure modes. These pages update daily. They're designed to be linkable, shareable, and citable in blog posts, forums, and issues.

**Search.** Full-text search across incident narratives and structured fields. Boolean operators, phrase matching, field-specific filters. Results ranked by relevance and recency.

**Trend Charts.** Simple time-series charts showing incident volume by model, by category, by severity. Weekly and monthly views. These are intentionally not fancy. A line chart that shows incident volume rising after a model update is powerful precisely because it's unambiguous.

### Phase 2: Community Features

The v2 dashboard adds community participation without compromising data integrity. The core challenge here is that incident reports should be immutable once submitted, but the community may have relevant context to add.

The solution is separating the structured incident record from community commentary:

**Incident Confirmation.** Registered users can mark an incident as "confirmed" if they've observed the same behavior. Confirmations are weighted by the contributor's track record (how many of their own incidents have been confirmed by others). High confirmation counts make an incident more prominent in search results.

**Context Threads.** Each incident gets a discussion thread where contributors can add context, workarounds, links to related issues, or correcting information. Threads are moderated. MIR staff review flagged content. The thread is clearly separate from the structured incident record.

**Dispute Process.** If a contributor or a model provider believes an incident is miscategorized or contains inaccurate information, they can file a formal dispute. Disputes are reviewed by MIR's classification committee. If the dispute is upheld, the incident is updated with an amendment record showing what changed and why. The original report is never deleted.

**User Profiles.** Contributors can have public profiles showing their incident history, confirmation rate, and areas of focus. This creates accountability without requiring real names. Pseudonyms are fine. Profiles are optional.

### Phase 3: Org Dashboards

Enterprise and team accounts get private dashboard views that aggregate incident data across their organization's CLI usage. These views show:

- Incidents reported by the org's contributors (private, not in the public registry unless explicitly submitted publicly)
- Models in use across the org with incident rates
- Trend data for their specific usage patterns
- Custom alert rules (e.g., "notify me if incident volume for Model X doubles week-over-week")
- Export tools for compliance and audit purposes

Org dashboards are the primary driver of enterprise subscription revenue. The public dashboard is free. The org dashboard, with its private incident tracking and organizational analytics, is a paid feature.

---

## 5. IDE Plugins

### Why IDE Plugins

The CLI works. But most developers spend their time in an IDE, not a terminal. Requiring them to switch contexts to report an incident is friction, and friction kills reporting rates. IDE plugins bring MIR into the environment where incidents actually happen.

The goal isn't just easier reporting. It's ambient awareness. Before a developer starts a task, they should be able to see: "There are 47 incidents logged for this model on TypeScript type inference. Here are the two most common failure patterns." That changes behavior before the incident happens, which is the highest-leverage place to add value.

### VS Code Extension

VS Code has the largest developer IDE market share and the most mature extension ecosystem. The MIR VS Code extension ships first, in Phase 2.

Extension features:

**Incident reporter sidebar.** A panel that opens with `Cmd/Ctrl+Shift+M`. Pre-populated with the active file's language, the AI tool in use (detected from installed extensions), and cursor position context. Submit an incident without leaving the IDE.

**Model awareness panel.** Shows the current model's incident summary, visible in the status bar and expandable in a side panel. Updated daily from the registry API. Shows: total incidents this month, most common failure categories, recent high-severity incidents.

**Inline incident hints.** When working with code that has patterns associated with known model failures (e.g., complex generic type definitions if TypeScript generics is a high-incident area for the active model), the extension can show a subtle indicator. This is opt-in and configurable. Some developers find it helpful. Others find it distracting.

**One-click reporting from error context.** When a compile error or test failure might be related to AI-generated code, the extension can detect this and offer a one-click path to submit an incident. The error context is pre-populated. The developer reviews and submits in under ten seconds.

### JetBrains Plugin

JetBrains IDEs (IntelliJ IDEA, PyCharm, WebStorm, GoLand, etc.) collectively have significant enterprise market share. The JetBrains plugin ships in Phase 2 alongside the VS Code extension, using JetBrains' plugin SDK.

The feature set mirrors VS Code, adapted to JetBrains conventions. JetBrains' plugin architecture handles multi-IDE deployment: one plugin works across all JetBrains IDEs.

### Neovim Plugin

Neovim is the terminal-native developer's IDE. The users who most prefer CLI tools are the ones most likely to be using Neovim. Building a Neovim plugin serves the same audience that will use the CLI most heavily.

The Neovim plugin is a Lua plugin that follows Neovim plugin conventions. It provides:
- A `<leader>mr` mapping to open the incident reporter
- A floating window for the report form
- Integration with nvim-cmp or similar for field completion
- A statusline component showing current model incident count

The Neovim plugin ships in Phase 2, likely as a community contribution rather than first-party development. MIR provides the API specs and contributes to the initial implementation, but the Neovim community maintains it.

### Broader Plugin Ecosystem

Phase 3 expands to additional editors: Emacs, Sublime Text, and any editor where MIR's community requests integration. MIR publishes a plugin development guide and API specification so community members can build and maintain plugins for editors MIR doesn't prioritize directly. Official plugins have a quality standard. Community plugins are listed separately.

---

## 6. GitHub Actions and CI/CD Integration

### The CI/CD Opportunity

Code review catches some AI-generated errors before they ship. But not all of them. And reviewers can't catch patterns they don't know to look for. The MIR GitHub Action brings registry intelligence into the PR review process: "This code pattern has appeared in 23 reported incidents for this model. Here's why it's a risk."

CI/CD integration also opens a new data collection channel. With developer consent, incidents can be detected and submitted automatically from pipeline runs, without requiring any manual action. This is where MIR's scale starts to compound.

### GitHub Action: `mir-scan`

The `mir-scan` GitHub Action runs in pull request workflows. It performs two functions:

**Pattern analysis.** Compares code in the PR against a database of patterns associated with known incidents. This isn't static analysis in the traditional sense. It's not looking for syntax errors or code smells. It's looking for structural patterns that MIR's incident data shows are failure-prone for specific models. A function signature style that confuses certain models with parameter ordering, for example, or a promise chain structure that consistently triggers incorrect async handling.

The pattern database is updated weekly from the registry. It's model-specific. A pattern that causes problems for Model X might be fine for Model Y. The Action knows which models the repo uses (from configuration or detection) and applies the appropriate pattern set.

**Incident submission from CI.** When a test failure or build error is detected in code that was AI-generated (determined by git metadata or explicit tagging), the Action can prepare a structured incident report and present it to the PR author for review and submission. The developer sees a PR comment: "MIR detected a potential incident. [Review and submit]." They click the link, review the pre-populated report, and submit if they agree. This is never automatic. Consent is always explicit.

The Action is configured via a `mir.yml` file in the repo:

```yaml
# .github/workflows/mir-scan.yml
name: MIR Incident Scan
on: [pull_request]
jobs:
  mir-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: mir-registry/mir-action@v1
        with:
          models: ["claude-3-5-sonnet", "gpt-4o"]
          sensitivity: medium
          auto-report: false
          token: ${{ secrets.MIR_TOKEN }}
```

### Badge Program

Repositories that have the MIR GitHub Action installed can display a badge: "MIR Monitored." This is a quality signal. It tells other developers that the repo's maintainers care enough about AI model quality to track it.

The badge links to the repo's public incident summary: how many incidents have been reported in AI-generated code merged to this repo, what categories, and the trend. This is opt-in. Some maintainers will want this transparency. Others won't. Both choices are valid.

### GitLab CI, Jenkins, CircleCI

The same capability exists as standalone scripts and containers that integrate with non-GitHub CI systems. GitLab ships as a GitLab CI component. Jenkins ships as a plugin. CircleCI ships as an orb. The technical implementation differs per platform but the user-facing behavior is the same.

Phase 2 ships the GitHub Action. Phase 3 ships the equivalents for the top three non-GitHub CI platforms by usage.

---

## 7. Enterprise Platform

### Why Enterprise

Enterprise organizations have specific needs that the public registry and standard CLI can't meet. They can't send incident data to an external service because of data residency requirements. They need to integrate with their existing compliance tooling. They need role-based access control and audit trails for everything. They want SLA-backed support.

MIR's enterprise platform serves these needs without compromising the public registry. Enterprise data can stay on-premises. But MIR's mission is to build the most complete public record of AI model behavior, so the enterprise platform is designed with pathways to contribute anonymized data to the public registry when organizations are willing.

### On-Premises Deployment

The enterprise platform is a containerized deployment of the full MIR stack: CLI hooks, registry API, dashboard, and management plane. Customers run it in their own infrastructure (Kubernetes, VMs, or cloud). MIR provides the images and deployment playbooks. The customer's data never leaves their environment unless they explicitly choose to contribute to the public registry.

Updates are delivered as image pulls on a schedule the customer controls. MIR provides a 12-month supported release cycle. Older releases remain supported for 24 months with security patches.

The on-premises version has feature parity with the cloud version for core functionality. Some features that depend on public registry data (like model comparison with public incident rates) show the customer's private data alongside anonymized aggregate data from the public registry.

### GRC and Compliance Tool Integration

Enterprise security and compliance teams live in ServiceNow, Jira, and similar platforms. MIR incidents need to flow into those systems automatically.

The enterprise platform ships with built-in connectors for:
- **ServiceNow:** Incidents can auto-create ServiceNow tickets with configurable field mapping. ServiceNow updates sync back to MIR status fields.
- **Jira:** Same pattern. Incidents become Jira issues. Jira resolution status syncs back.
- **Splunk:** Incident data streams to Splunk for SIEM integration. Splunk dashboards can query and alert on MIR incident patterns.
- **Custom webhooks:** Any system that accepts webhooks gets a configurable integration.

These integrations matter because they let MIR incidents participate in existing risk management workflows without requiring teams to adopt a new tool.

### Team Management and Role-Based Access

Enterprise accounts have multi-level access control:

- **Admin:** Full access to all incidents, settings, and team management
- **Manager:** Access to team-level incident data and reports, no admin settings
- **Contributor:** Can submit and view incidents, no admin or team management
- **Read-only:** Can view incidents and reports, cannot submit or modify

Custom roles are configurable. LDAP and SAML SSO are supported. Every access event is logged for audit purposes.

### Custom Incident Policies

Enterprise customers can define custom incident categories on top of MIR's standard taxonomy. If a company uses a proprietary AI tool or has domain-specific failure modes (a healthcare company tracking HIPAA-relevant AI failures, for example), they can define custom categories and capture that data in the same structured format as public registry data.

Custom categories stay private by default. Customers can choose to contribute anonymized custom-category incidents to MIR's research team if they want, to help MIR develop new taxonomy categories.

### SLA and Support

Enterprise subscriptions include SLA-backed support:
- **Standard Enterprise:** 8-hour response time for critical issues, 48-hour for others, business hours support
- **Enterprise Plus:** 2-hour response for critical, 24-hour for others, 24/7 on-call for outages

Pricing for enterprise is annual licensing, negotiated based on number of contributors and features. MIR's pricing is transparent: listed on the website, no "contact sales to get a quote" games.

---

## 8. White-Label for Providers

### The Provider Dilemma

AI labs have a complicated relationship with incident data about their models. They want it. Their safety and quality teams need real-world failure data that doesn't come from controlled benchmarks. But they can't use the public MIR registry as a primary signal because: (a) they can't control the quality of individual reports, (b) they don't have access to the contextual data that would make the incidents actionable, and (c) having a public feed of their model's failures makes their communications team nervous.

The white-label product is MIR's answer. It gives providers a private, provider-branded version of the MIR stack that they can embed in their own tools and developer communities, with data flowing back to MIR (in anonymized form) or staying fully private.

### What White-Label Includes

The white-label product is a licensed deployment of MIR's full incident collection and classification stack, with provider branding. From a provider's developer's perspective, they're using "Anthropic's AI Quality Tracker" or "OpenAI's Model Feedback Tool," not MIR directly. But under the hood, it's MIR's taxonomy, MIR's collection infrastructure, and MIR's classification system.

Data handling has three options:
1. **Fully private:** All data stays in the provider's infrastructure. MIR receives no data from this deployment. The provider gets MIR's tools and methodology but no access to the public registry's comparative data.
2. **Anonymized sharing:** Provider incident data, stripped of all identifying information (no model-specific attribution, no contributor IDs), flows to MIR for inclusion in aggregate research. The provider gets back access to MIR's comparative dataset.
3. **Full public contribution:** Provider incidents flow to the public registry, attributed to the model, on a voluntary per-incident basis (developer consent required). Provider gets MIR partnership status and co-branded research outputs.

Most providers will start at option 1 or 2. Option 3 is for providers who genuinely want to lead on transparency.

### Revenue Model

White-label licenses are annual contracts. Pricing is based on the scale of deployment (number of active users of the provider's tool) and the data sharing option chosen. Providers who choose full public contribution get a significant discount, because they're advancing MIR's mission directly.

White-label revenue is meaningful for MIR's sustainability, but it comes with a governance rule: no white-label customer has any influence over MIR's public incident classification decisions. The contracts say this explicitly. If a provider's model shows up in the public registry with high incident counts, MIR's white-label relationship with that provider creates no obligation to soften the data.

---

## 9. Compliance and Audit Reports

### The Regulatory Moment

The EU AI Act is in force. More regulation is coming. Compliance teams at companies using AI tools need to demonstrate that they're monitoring AI model behavior, identifying risks, and taking action. "We used Claude and it worked most of the time" is not a compliance posture. "We monitored AI model behavior using MIR's incident registry, tracked incidents by risk category, and have an audit trail of model-related issues and remediations" is a compliance posture.

MIR's compliance report suite serves this need. These are not general analytics. They're pre-built reports structured around specific regulatory frameworks, populated with MIR incident data, and designed to be dropped into compliance documentation with minimal editing.

### EU AI Act Alignment Report

The EU AI Act requires providers and deployers of high-risk AI systems to maintain records of system performance, including incidents. MIR's EU AI Act Alignment Report maps incident data to the specific documentation requirements in the Act's Annex IV.

The report covers:
- AI system identification (which models, versions, and tools are in scope)
- Intended use and actual observed use patterns (derived from incident task categories)
- Monitoring and logging coverage (percentage of AI interactions covered by MIR's CLI)
- Incident log for the compliance period, categorized by risk level per the Act's framework
- Corrective actions taken (linked to incident resolution records)
- Reference to relevant MIR public registry data for comparative context

The report is generated from the enterprise platform's data and exported as PDF and structured JSON. Compliance teams review and supplement it before submission to regulators or auditors.

### US AI RMF Alignment Report

NIST's AI Risk Management Framework is not a compliance mandate (yet), but it's the framework that US federal agencies and many large enterprises use to structure their AI governance. MIR's NIST AI RMF report maps incident data to the four core functions: Govern, Map, Measure, Manage.

- **Govern:** Evidence of AI model monitoring policies and oversight structures
- **Map:** Incident categorization mapped to AI risk categories from NIST's taxonomy
- **Measure:** Quantitative metrics on incident rates, severity distributions, resolution times
- **Manage:** Incident response records and remediation tracking

### SOC 2 AI Annex Support

SOC 2 auditors are increasingly asking about AI-specific controls. MIR's SOC 2 support package provides the evidence artifacts that auditors typically request for AI model risk management controls: incident logs, monitoring coverage, control effectiveness metrics, and change records.

### Audit Trail Export

Beyond pre-built reports, the enterprise platform supports full audit trail export: a complete, tamper-evident log of every AI incident, every status change, every comment, and every user action in the system. The export format is structured JSON with cryptographic signatures that allow auditors to verify the data hasn't been modified after the fact. This is the kind of evidence that holds up in court.

---

## 10. Intelligence Products

### What Intelligence Products Are

The registry accumulates data. Intelligence products turn that data into insight. These are publications, briefs, and research products that synthesize incident patterns into conclusions that developers, enterprises, researchers, and policymakers can act on.

Intelligence products are where MIR's value becomes most visible to people who aren't developers. A journalist covering AI reliability reads MIR's quarterly report. A policy analyst at a regulatory agency reads MIR's sector report on financial AI. A CISO reads MIR's enterprise model comparison brief before approving a new AI tool for their company. These products build MIR's authority in the broader AI conversation, not just the developer community.

### Monthly Intelligence Brief

A monthly publication covering the most significant incident patterns observed in the registry. Two to three pages. Dense with data but written for a technical-executive audience, not just developers. Covers:

- Volume trends by model and category for the month
- New incident categories or patterns that emerged
- Comparative month-over-month changes by model
- One deep dive on a specific failure mode or model behavior pattern
- Notable individual incidents (with identifying details removed)

The monthly brief is public and free. MIR distributes it via email (opt-in), the website, and Substack. It's the primary mechanism for keeping MIR top of mind with the broader community between major publications.

### Quarterly Intelligence Report

More substantial. Twenty to thirty pages. Covers a full quarter of incident data with trend analysis, model comparisons, and at least one original research section that goes beyond the raw data. The research section might be: "Systematic patterns in how different models handle security-sensitive code," or "Incident rates by programming language: what the data shows about model training gaps."

The quarterly report is free for individuals and academic researchers. Enterprise subscribers get it as part of their subscription. MIR may eventually offer a premium tier for the quarterly report, but in Phase 2 and 3, free distribution builds the audience and the citations.

### Annual "State of AI Model Behavior" Report

The flagship annual publication. Fifty to one hundred pages. Covers the full year of incident data across all models, tools, and categories. Includes longitudinal analysis (how have incident rates changed over the year for specific models), model comparison matrices, failure mode taxonomy updates, and forward-looking analysis based on trends.

The annual report is cited in academic papers, referenced in regulatory filings, and linked from vendor documentation. It takes twelve months of data to write. The first one ships at the end of Phase 2. By Phase 4, it's a major annual event in the AI industry calendar.

### Sector-Specific Reports

Generic incident data is useful. Sector-specific incident data is essential for regulated industries. MIR produces targeted reports for:

- **Finance:** AI incidents involving financial calculations, regulatory compliance tasks, trading-adjacent code
- **Healthcare:** AI incidents involving clinical decision support, medical coding, patient data handling
- **Legal:** AI incidents involving contract review, legal research, compliance analysis
- **Security:** AI incidents involving vulnerability research, code security review, penetration testing assistance

These reports require enough incident volume in each sector to be statistically meaningful. They're a Phase 3 product, when the registry has 1M+ submissions and sector segmentation becomes statistically valid.

### Custom Research

Enterprises and foundations can commission custom research from MIR's data team. A large bank wants to know: "For the three AI coding tools our developers use, what's the incident rate for security-relevant code generation?" MIR can answer that from registry data, with appropriate privacy protections.

Custom research is fee-based and generates revenue for MIR. The research outputs are typically confidential to the client, but MIR retains the right to publish aggregate insights from the research without attributing them to the specific client. Every engagement is governed by a research agreement that makes MIR's independence explicit.

---

## 11. Product Roadmap Timeline

This section maps each product to the growth phase where it launches.

### Phase 1 (Months 1-6): Foundation

The goal in Phase 1 is to prove that structured incident data collection works at scale and that the community will adopt it. Every product decision in this phase subordinates to that goal.

**Ships in Phase 1:**
- CLI v1 (manual reporting, five core integrations)
- Registry API v1 (public read, rate-limited, basic search)
- Web dashboard v1 (browsing, search, model pages, trend charts)
- Basic documentation site

**What's deliberately not shipped in Phase 1:** Enterprise platform, IDE plugins, GitHub Actions, intelligence reports. These are all good ideas that would distract from the core goal.

**Success criteria:** 10,000 incident submissions, validated schema, stable API, community adoption signal.

### Phase 2 (Months 7-18): Traction

Phase 2 is about expanding the data surface and building the institutional credibility that turns MIR from a project into an authority.

**Ships in Phase 2:**
- CLI v2 (semi-automatic detection, team/org features)
- Registry API v2 (webhooks, GraphQL, batch export)
- Web dashboard v2 (community features, confirming, context threads)
- VS Code extension v1
- JetBrains plugin v1
- GitHub Action v1
- Monthly intelligence brief (starts month 12)
- First quarterly report (month 18)

**Success criteria:** 100,000 submissions, first provider partnership, first formal research collaboration, MIR data cited in at least three published papers.

### Phase 3 (Months 19-36): Scale

Phase 3 is where MIR becomes infrastructure. Enterprises are using it. Regulators are aware of it. The data is big enough to be statistically authoritative across a wide range of questions.

**Ships in Phase 3:**
- CLI v3 (full observability mode)
- Enterprise platform v1
- Compliance report suite (EU AI Act, NIST AI RMF)
- GitLab CI, Jenkins, CircleCI integrations
- White-label v1 (first provider)
- First annual "State of AI Model Behavior" report
- First sector-specific reports (finance, healthcare)

**Success criteria:** 1M+ submissions, at least two enterprise customers, at least one provider partnership at white-label or deeper level, regulatory engagement in at least one jurisdiction.

### Phase 4 (Years 3-5): Standard

Phase 4 is not about shipping new products. It's about making MIR the default choice, the reference point, the thing everyone points to when they need to understand how AI models actually behave.

**Phase 4 priorities:**
- International presence (incident data in multiple languages, partnerships with non-English-speaking developer communities)
- Custom research program at scale
- Full intelligence suite
- Enterprise platform maturity
- Standards body relationships (contributing MIR taxonomy to IEEE or similar)

**Success criteria:** 10M+ submissions, MIR data cited in regulatory frameworks in at least two jurisdictions, annual report covered by major technology media.

---

## 12. Prioritization Framework

Not every feature in this document will get built. Not every product will launch on schedule. MIR needs a principled way to decide what to do when time, money, and people are limited, which they always are.

The prioritization test is three questions:

**Does this increase data collection volume or quality?** More structured incidents make the registry more valuable. Features that reduce friction in submission, expand the number of tools integrated, or improve classification accuracy are always high priority.

**Does this make the existing data more accessible or more useful?** Better API features, better search, better visualizations, better export tools all increase the registry's value without requiring more data. These are medium priority, subordinate to data collection but always worth doing eventually.

**Does this build institutional authority?** Intelligence reports, regulatory engagement, academic partnerships, and compliance tools build MIR's credibility in ways that directly support the mission. These are high priority when resources allow.

Features that don't clearly pass at least one of these tests get cut.

---

## 13. What We Won't Build

Knowing what not to build is as important as knowing what to build.

**A general AI monitoring platform.** There are companies building AI observability infrastructure. MIR is not that. MIR's CLI is specifically about incident reporting, not general telemetry. The moment MIR becomes a general AI monitoring tool, it loses the focused clarity that makes it trustworthy.

**An AI model ranking system.** MIR publishes incident data. It doesn't rank models. "Model X is better than Model Y" is a marketing claim, not a data statement. MIR's data will inform rankings that others build. MIR won't build the ranking.

**A certification or seal of approval.** "MIR Certified" would be commercially attractive and would undermine MIR's independence in ways that destroy its value. If providers can buy a certification, the certification means nothing. MIR doesn't certify. It records.

**Paid placement in incident search results.** This one is obvious but worth stating explicitly: if you can pay to have your model appear better in MIR data, MIR's data is worthless. There is no version of this that is acceptable.

**Consumer-facing products.** MIR is for developers, researchers, enterprises, and policymakers. It's not for end users of AI consumer products. A tool that helps someone understand if the AI that wrote their cover letter was hallucinating is a different product with a different mission. Maybe someone builds it. Not MIR.

---

*This document is reviewed quarterly by the MIR product and strategy team. Product scope and timelines evolve as the registry grows. The principles in sections 1 and 13 are stable. The specific roadmap in section 11 is updated as priorities shift.*

**Related Documents:**
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md) — overall growth strategy context
- [02_Phase_1_Launch_Plan](02_Phase_1_Launch_Plan.md) — Phase 1 execution detail
- [08_Strategic_Partnerships_Pipeline](08_Strategic_Partnerships_Pipeline.md) — partnership strategy for product integrations

---
*MIR (Model Incident Registry) | 501(c)(3) Non-Profit*
*Making AI model behavior visible, structured, and public.*
