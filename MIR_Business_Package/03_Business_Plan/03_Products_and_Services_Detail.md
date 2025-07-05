# Products and Services Detail
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
- [Core Product: MIR CLI](#core-product-mir-cli)
- [Public Registry](#public-registry)
- [Enterprise API](#enterprise-api)
- [Data Licensing for Providers](#data-licensing-for-providers)
- [Research Partnerships](#research-partnerships)
- [Compliance and Audit Services](#compliance-and-audit-services)
- [Product Roadmap](#product-roadmap)

---

## Core Product: MIR CLI

The MIR CLI is an open-source command-line tool that hooks into AI coding agents and captures structured incident reports. It's designed to be invisible until you need it.

### Installation

```bash
npm install -g @mir-foundation/cli
# or
pip install mir-cli
```

The CLI auto-detects your coding agent (Claude Code, Cursor, Copilot, etc.) and adds a `/report-incident` command. No configuration required.

### Workflow

1. Developer encounters a model failure (broken code, hallucination, task refusal, etc.)
2. They type `/report-incident` in their agent
3. The CLI presents a guided form:
   - Task description (what did you ask the model to do?)
   - Expected behavior (what should have happened?)
   - Actual behavior (what did happen?)
   - Code samples and logs (auto-captured from context)
   - Severity (critical, high, medium, low)
4. Report is submitted to the public registry
5. Developer receives a unique incident ID (MIR-2026-00123)

### Key Features

**Auto-capture context**: The CLI reads the agent's conversation history and error logs. You don't have to manually copy/paste code samples.

**Anonymization by default**: We strip API keys, file paths, company names, and other PII before submission. You can opt in to sharing more context if it's relevant.

**Offline mode**: If you're working in a secure environment, you can file reports locally and submit them later (or never, if it's sensitive).

**Plugin architecture**: The CLI is extensible. You can write custom plugins to capture domain-specific context (e.g., database schema, API responses, test results).

**Zero performance overhead**: The hook is passive. It doesn't intercept model calls or add latency. It only activates when you invoke `/report-incident`.

### Supported Agents

- Claude Code (native integration)
- Cursor (via extension API)
- GitHub Copilot (via VS Code extension)
- Windsurf (via API hook)
- Cline (via MCP server)
- Aider (via plugin)
- Any agent that exposes a plugin/extension API

We prioritize agents with the largest user bases, but the CLI is designed to be agent-agnostic. If your agent can run shell commands, it can use MIR.

## Public Registry

The MIR registry is a searchable database of all submitted incidents. It's hosted at `registry.mir.foundation` and exposed via web UI, REST API, and GraphQL.

### Data Model

Each incident includes:

- **MIR ID**: Unique identifier (MIR-2026-00001, etc.)
- **Model**: Name and version (e.g., "Claude 3.5 Sonnet v2024-12-20")
- **Provider**: Company (Anthropic, OpenAI, Google, etc.)
- **Task type**: Code generation, debugging, refactoring, explanation, etc.
- **Language/framework**: TypeScript, Python, Rust, React, Django, etc.
- **Severity**: Critical, high, medium, low
- **Status**: Open, acknowledged, fixed, wontfix
- **Date reported**: Timestamp
- **Reproduction steps**: How to trigger the failure
- **Code samples**: Redacted code snippets
- **Community votes**: Upvotes/downvotes for "I've seen this too"

### Search and Filtering

- Search by model name: "Claude 3.5 Sonnet"
- Filter by severity: "Critical incidents in GPT-4 Turbo"
- Filter by task type: "SQL generation failures"
- Filter by date range: "Incidents reported in January 2026"
- Filter by status: "Unresolved incidents in Gemini 2.0"

### Community Features

- **Upvote/downvote incidents**: If you've seen the same failure, upvote to signal prevalence
- **Add comments**: Share additional context or workarounds
- **Link related incidents**: "This is a duplicate of MIR-2026-00045"
- **Subscribe to incidents**: Get notified when status changes

### Public API

Free tier: 1,000 requests/month, rate-limited to 10 req/min
Developer tier: $50/month, 50,000 requests/month
Enterprise tier: Custom pricing, no rate limits

Example query:
```bash
curl https://api.mir.foundation/v1/incidents?model=claude-3.5-sonnet&severity=critical
```

Response:
```json
{
  "incidents": [
    {
      "id": "MIR-2026-00123",
      "model": "Claude 3.5 Sonnet",
      "version": "v2024-12-20",
      "provider": "Anthropic",
      "severity": "critical",
      "task_type": "code_generation",
      "language": "TypeScript",
      "description": "Model produces SQL injection vulnerability in ORM query builder",
      "upvotes": 47,
      "status": "acknowledged"
    }
  ]
}
```

## Enterprise API

Large companies want private incident tracking, custom dashboards, and integration with their internal systems. We offer MIR-as-a-service.

### Features

**Private incident tracking**: File incidents that stay within your organization. Not published to the public registry.

**Custom dashboards**: Track failure rates by team, project, or model. Set up alerts when critical incidents spike.

**Integration with existing tools**: Push incidents to Jira, Slack, PagerDuty, or your internal observability platform.

**Bulk export**: Download your full incident history as CSV, JSON, or Parquet for internal analysis.

**Role-based access control**: Admins, developers, and viewers with different permission levels.

**SLA guarantees**: 99.9% uptime, dedicated support, priority bug fixes.

### Pricing

- **Starter**: $500/month (up to 10 users, 1,000 incidents/month)
- **Growth**: $2,000/month (up to 50 users, 10,000 incidents/month)
- **Enterprise**: Custom pricing (unlimited users, unlimited incidents, dedicated infrastructure)

By Year 3, we project 60 enterprise customers at an average of $1,667/month ($1.2M annual revenue).

## Data Licensing for Providers

AI model providers (OpenAI, Anthropic, Google, etc.) pay for access to aggregated incident data. This helps them:

- Identify failure patterns before they scale
- Benchmark their models against competitors
- Prioritize bug fixes based on real-world impact
- Track regression trends across version updates

### What They Get

**Aggregated statistics**: "15% of Claude 3.5 Sonnet incidents involve Rust async trait bounds" or "GPT-4 Turbo has a 3x higher failure rate in SQL generation compared to GPT-4o."

**Trend analysis**: Weekly/monthly reports on incident volume, severity distribution, and task-type breakdowns.

**Competitor benchmarking**: "Your model has 2x more critical incidents than the industry average for code generation."

**API access**: Programmatic queries to pull incident data into internal dashboards.

### What They Don't Get

- Raw incident reports with identifiable user data
- The ability to suppress or remove incidents
- Editorial control over the registry
- Exclusive access (we sell the same data to all providers)

### Pricing

- **Basic**: $50K/year (read-only API, monthly reports)
- **Professional**: $200K/year (full API access, weekly reports, custom analytics)
- **Enterprise**: $500K/year (real-time data feeds, dedicated analyst support, white-glove service)

By Year 3, we project 10+ providers at an average of $150K/year ($1.5M annual revenue).

## Research Partnerships

Universities and independent researchers pay for access to anonymized datasets and collaboration on safety studies.

### Use Cases

- **Academic research**: Study failure patterns across models, languages, and task types
- **Benchmark development**: Use real-world incident data to design better evals
- **Safety research**: Analyze correlations between model architecture and failure modes
- **Policy research**: Inform AI regulation with evidence from production incidents

### What We Provide

- Full dataset exports (anonymized)
- Collaboration on research papers (co-authorship if appropriate)
- Access to our engineering team for technical questions
- Public attribution in published research

### Pricing

$50K-$200K per partnership, depending on scope. By Year 3, we project $400K from research partnerships.

## Compliance and Audit Services

As AI regulation increases (EU AI Act, US executive orders, etc.), companies need to demonstrate their models are safe and reliable. MIR provides independent audits using our incident data.

### Services

**Model safety audits**: We analyze a company's model against our incident database and produce a report on known failure patterns, severity trends, and risk areas.

**Compliance reports**: Pre-formatted reports for regulators showing incident history, response times, and remediation efforts.

**Pre-deployment checks**: Before deploying a new model version, companies can query MIR for any known regressions or critical incidents.

### Pricing

$25K-$100K per audit, depending on scope. This is a secondary revenue stream (not included in core projections), but it grows as regulation increases.

## Product Roadmap

**Q2 2026**: Launch CLI beta, onboard first 100 users
**Q3 2026**: Public registry goes live, first provider contracts signed
**Q4 2026**: Enterprise API launched, 5 customers onboarded

**2027**: Add support for non-code AI tasks (customer support, medical AI, legal AI)
**2028**: Integrate with regulatory reporting systems (EU AI Act compliance)
**2029**: Expand to real-time incident detection (proactive monitoring, not just manual reports)
**2030**: MIR is the industry-standard incident registry across all AI applications

We're starting with code generation because that's where the tooling is mature and the failure modes are well-understood. But the long-term vision is to track incidents across all AI use cases.

**END OF LINE.**
