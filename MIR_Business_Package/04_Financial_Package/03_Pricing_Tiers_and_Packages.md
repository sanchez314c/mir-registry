# Pricing Tiers and Packages
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Pricing Philosophy

MIR's pricing structure is designed around a simple principle: **the public registry is a free public good; commercial tools and data access are paid services**. This approach ensures the mission (making AI model incidents transparent and actionable) remains accessible to everyone while generating sustainable revenue from organizations that extract commercial value from the data.

We follow the proven playbook of critical infrastructure non-profits: build the commons with grants, monetize value-added services for those who can afford to pay, and subsidize access for researchers and public-interest users.

## CLI Tool and Public Registry Access

| Feature | Free Forever |
|---------|--------------|
| **CLI installation** | ✓ Unlimited |
| **Incident submission** | ✓ Unlimited |
| **Public registry search** | ✓ Unlimited |
| **Community support** | ✓ GitHub discussions, Discord |
| **API access (read-only)** | ✓ 1,000 calls/month |
| **Export public incidents** | ✓ JSON/CSV download |

**Who this is for**: Individual developers, open-source projects, researchers, students, and anyone who wants to contribute to or learn from the public registry.

**No credit card required. No account required (optional for tracking your own submissions).** This is the foundation of the MIR mission and will never be paywalled.

## Enterprise API Subscriptions

### Team Tier: $200/month ($2,400/year)

**Target customer**: Small DevOps teams (5-20 engineers), startups using AI coding agents, indie AI projects.

| Feature | Limit/Detail |
|---------|--------------|
| **API calls** | 25,000/month |
| **Private incident tracking** | Up to 50 incidents/month (internal only) |
| **Users** | Up to 5 team members |
| **Dashboards** | Shared team dashboard |
| **Exports** | CSV/JSON, monthly reports |
| **Support** | Community Slack (best-effort) |
| **SLA** | None (best-effort uptime) |
| **Integrations** | Webhooks (basic) |
| **Retention** | 90 days of private incident history |

**Typical use case**: A 10-person startup using Claude Code for internal tools. They want to track when the AI writes buggy code, correlate it with public MIR incidents, and get alerts when a model they're using shows elevated failure rates.

**Conversion trigger**: Free tier user hits 1,000 API calls/month repeatedly and needs more headroom, or wants to track internal incidents privately.

---

### Professional Tier: $750/month ($9,000/year, or $7,500/year paid annually)

**Target customer**: Mid-size engineering teams (20-100 engineers), scale-ups, established AI-powered products.

| Feature | Limit/Detail |
|---------|--------------|
| **API calls** | 100,000/month |
| **Private incident tracking** | Up to 500 incidents/month |
| **Users** | Up to 25 team members |
| **Dashboards** | Custom dashboards, role-based access |
| **Exports** | CSV/JSON/Parquet, weekly automated reports |
| **Support** | Email support, 24-hour response SLA |
| **SLA** | 99.5% uptime guarantee |
| **Integrations** | Webhooks, Slack/Teams notifications, Datadog/PagerDuty |
| **Retention** | 1 year of private incident history |
| **Analytics** | Trend analysis, model version comparisons |
| **Custom queries** | 5 hours/year of analyst time included |

**Typical use case**: A 50-person company building an AI-powered code review tool. They use MIR to monitor failure rates across Claude, GPT-4, and Gemini, route incidents to the right internal teams, and generate monthly reports for their AI governance committee.

**Conversion trigger**: Team tier customer grows past 5 users, needs more API headroom, or requires email support and SLA guarantees for production use.

**Annual discount**: $1,500 (17%) for paying upfront.

---

### Enterprise Tier: $2,500/month ($30,000/year, or $25,000/year paid annually)

**Target customer**: Large enterprises (100+ engineers), public companies, heavily regulated industries (finance, healthcare, government contractors).

| Feature | Limit/Detail |
|---------|--------------|
| **API calls** | Unlimited |
| **Private incident tracking** | Unlimited |
| **Users** | Unlimited |
| **Dashboards** | Custom dashboards, SSO (SAML/OKTA), audit logging |
| **Exports** | All formats, real-time data pipelines |
| **Support** | Dedicated Slack channel, 4-hour response SLA, quarterly business reviews |
| **SLA** | 99.9% uptime guarantee, priority incident response |
| **Integrations** | Full API access, custom integrations, on-prem connectors available |
| **Retention** | Unlimited private incident history |
| **Analytics** | Advanced ML-powered anomaly detection, root cause analysis |
| **Custom queries** | 20 hours/year of analyst time included |
| **Onboarding** | Dedicated onboarding, custom training for team |
| **Contract** | Annual contract, custom terms available |

**Typical use case**: A Fortune 500 bank using AI coding agents across 500 developers. They need SOC 2 compliance, SSO integration, unlimited API access for real-time monitoring, and dedicated support for incident escalations. They track 5,000+ internal incidents/month and correlate them with public MIR data to inform model selection and risk management policies.

**Conversion trigger**: Professional tier customer scales beyond 100 users, requires SSO/audit logging for compliance, or needs dedicated support for mission-critical workflows.

**Annual discount**: $5,000 (17%) for paying upfront.

**Custom enterprise**: For organizations with unique requirements (on-prem deployment, air-gapped environments, multi-year contracts, volume discounts for 10+ divisions), contact sales for custom pricing.

---

## Data Licensing (AI Model Providers)

These licenses are for AI model providers (Anthropic, OpenAI, Google, etc.) who want access to aggregated incident datasets to improve model quality and safety.

### Tier 3: Specialized/Open-Source Models — $25,000/year

**Target customer**: Specialized AI providers (code-only models, domain-specific models), open-source model developers (Mistral, Together AI, OSS foundations).

| Feature | Detail |
|---------|--------|
| **Dataset access** | Quarterly anonymized incident exports (JSON/Parquet) |
| **Aggregate metrics** | API access to incident rates by model family (not specific versions) |
| **Custom queries** | 5 hours/year of analyst support |
| **Incident volume** | Access to incidents from models in your category (e.g., "code generation models") |
| **Refresh frequency** | Quarterly |
| **Research reports** | Annual trend analysis report |
| **Attribution** | Public acknowledgment as MIR data partner (optional) |

**What's NOT included**: Real-time incident streams, individual incident details with PII, competitive intelligence on specific model versions.

**Typical use case**: An open-source code model (e.g., StarCoder) wants to understand common failure modes across all code generation models to inform the next training run.

---

### Tier 2: Mid-Size Providers — $75,000/year

**Target customer**: Mid-size AI providers (Cohere, Perplexity, Mistral, regional cloud providers, enterprise AI platforms).

| Feature | Detail |
|---------|--------|
| **Dataset access** | Monthly anonymized incident exports |
| **Aggregate metrics** | API access to incident rates by specific model version |
| **Custom queries** | 10 hours/year of analyst support |
| **Incident volume** | Access to all code generation incidents across providers |
| **Refresh frequency** | Monthly |
| **Research reports** | Quarterly trend analysis, early access to MIR research |
| **Attribution** | Public acknowledgment + case study opportunity |
| **Benchmarking** | Anonymous competitive benchmarking (your model vs. market average) |

**What's NOT included**: Real-time incident streams, customer-specific attribution.

**Typical use case**: A mid-size provider wants to monitor how their model's failure rates compare to industry averages, identify emerging failure patterns before they become widespread, and inform model improvement priorities.

---

### Tier 1: Frontier Labs — $200,000/year

**Target customer**: Frontier AI labs (Anthropic, OpenAI, Google DeepMind, Meta AI, xAI, etc.).

| Feature | Detail |
|---------|--------|
| **Dataset access** | Weekly anonymized incident exports, near-real-time aggregate feeds |
| **Aggregate metrics** | Full API access to all incident dimensions (model, version, task type, failure mode, etc.) |
| **Custom queries** | 20 hours/year of analyst support + on-demand ad-hoc analysis |
| **Incident volume** | Access to full incident corpus across all models and providers |
| **Refresh frequency** | Weekly exports, daily aggregate metrics |
| **Research reports** | Monthly trend briefs, quarterly deep dives, early access to all MIR research |
| **Attribution** | Public acknowledgment + joint research publication opportunities |
| **Benchmarking** | Detailed competitive benchmarking, model-specific failure pattern analysis |
| **Advisory access** | Quarterly strategic advisory sessions with MIR research team |
| **Custom integrations** | API access for automated model monitoring and CI/CD integration |

**What's NOT included**: Individual incident PII, customer-specific attribution (who reported what).

**Typical use case**: A frontier lab runs 5 production models across 10 major versions. They integrate MIR data into their continuous evaluation pipeline, automatically flag when a new model version shows elevated failure rates compared to the previous version, and use incident pattern analysis to inform safety testing before major releases.

**ROI justification**: A single production incident (e.g., Claude 3.5 Sonnet writing systematically buggy code in a specific edge case) can cost millions in user trust and emergency patches. $200K/year for early warning signals and systematic failure pattern data is a rounding error compared to a single major incident.

---

## Research Partnerships

### University Research Groups — $50,000/year

**Target customer**: Academic research groups studying AI safety, software engineering, human-AI collaboration.

| Feature | Detail |
|---------|--------|
| **Dataset access** | Anonymized full-text incident reports (vs. aggregated data only for commercial) |
| **Research use license** | Publishable, non-commercial use only |
| **Support** | Dedicated research liaison, quarterly check-ins |
| **Co-authorship** | Co-authorship opportunities on joint MIR research |
| **Early access** | Beta access to experimental analysis tools |
| **Attribution** | Public acknowledgment in MIR research reports |

**Restrictions**: No commercial use of data. Published research must be open access. MIR reserves right to co-publish findings using the same dataset.

**Typical use case**: Stanford HAI wants to study how incident patterns correlate with model architecture choices. They get access to full incident text (anonymized) and collaborate with MIR on a peer-reviewed paper.

---

### Independent Research Labs — $100,000/year

**Target customer**: Independent AI safety research orgs (Apollo Research, METR, Redwood Research, etc.).

Same as university tier, plus:
- **Faster data access**: Monthly vs. quarterly updates
- **Custom analysis**: 10 hours/year of MIR data science support for custom analyses
- **Priority support**: Dedicated Slack channel for research questions

**Typical use case**: An independent AI safety org is studying deceptive alignment in code generation models. They get full incident history, MIR helps them build custom queries to identify potential deception patterns, and they publish open research that informs industry best practices.

---

## Add-Ons and Custom Services

Available for Enterprise API or Data Licensing customers:

| Service | Price | Description |
|---------|-------|-------------|
| **On-premise deployment** | $50,000 setup + $15,000/year support | Air-gapped MIR instance for classified or highly sensitive environments |
| **Custom integration development** | $15,000 | Build custom connectors for proprietary tools (e.g., internal observability platforms) |
| **Dedicated analyst support** | $200/hour | Ad-hoc data analysis beyond included hours |
| **Training workshops** | $5,000/day | On-site or virtual training for teams on incident reporting best practices |
| **White-label incident reporting** | Custom pricing | Embed MIR incident reporting into your own product with your branding |

---

## Pricing Comparison: What You Get at Each Level

| Feature | Free | Team | Professional | Enterprise | Data License (Tier 1) |
|---------|------|------|--------------|------------|------------------------|
| **Monthly cost** | $0 | $200 | $750 | $2,500 | $16,667 |
| **API calls/month** | 1,000 | 25,000 | 100,000 | Unlimited | Unlimited |
| **Private incidents** | 0 | 50 | 500 | Unlimited | N/A |
| **Users** | 1 | 5 | 25 | Unlimited | N/A |
| **Support** | Community | Community | Email (24h SLA) | Dedicated Slack (4h SLA) | Strategic advisory |
| **SLA** | None | None | 99.5% | 99.9% | 99.9% |
| **Data access** | Public only | Public + private | Public + private + trends | Public + private + advanced analytics | Full incident corpus |
| **Custom queries** | No | No | 5 hrs/year | 20 hrs/year | 20 hrs/year + on-demand |

---

## Volume Discounts and Non-Profit Pricing

**Volume discounts** (Enterprise tier only):
- 3-year contract: 10% discount
- 5+ divisions/subsidiaries: 15% discount per additional division after the first
- 500+ user seats: Custom pricing (typically 20-30% discount)

**Non-profit and academic pricing**:
- **Qualified non-profits**: 50% discount on Team/Professional tiers
- **Accredited universities**: Free Professional tier for research/teaching use (not commercial consulting)
- **Open-source projects**: Free Professional tier for core maintainers

**Government pricing**: Custom pricing available for federal/state/local government agencies. Compliant with GSA schedules.

---

## Payment Terms and Billing

- **Monthly plans**: Pay by credit card, auto-renew monthly
- **Annual plans**: Pay by credit card or invoice (NET 30 for Enterprise), 17% discount
- **Data licensing**: Annual invoices, NET 30 terms
- **Custom contracts**: Flexible payment terms available (quarterly, multi-year prepay, etc.)

**Refund policy**: 30-day money-back guarantee on first purchase. Annual plans prorated for cancellations after 30 days.

**Overages**:
- API calls beyond plan limit: $0.01 per call
- Private incidents beyond plan limit: $1 per incident
- Overages billed monthly, 7-day grace period before rate limiting kicks in

---

## How to Choose the Right Tier

**Start with Free if**:
- You're an individual developer or small open-source project
- You want to explore the public registry and understand incident patterns
- You're submitting incidents but don't need private tracking

**Upgrade to Team if**:
- You have 2-5 engineers using AI coding agents regularly
- You want to track internal incidents privately (not just submit to public registry)
- You're hitting the 1,000 API call/month free tier limit

**Upgrade to Professional if**:
- You have 10+ engineers and need role-based access
- You need email support and SLA guarantees for production workflows
- You want automated reports and integrations with Slack/Datadog/etc.

**Upgrade to Enterprise if**:
- You have 50+ engineers or operate in a regulated industry
- You require SSO, audit logging, and compliance features
- You need dedicated support and custom integrations

**Choose Data Licensing if**:
- You're building or operating an AI model
- You want to use incident data to improve model quality/safety
- You need aggregated incident metrics across the industry, not just your own users

---

**Document prepared by**: Jason (Founder/CTO)
**Pricing review cycle**: Annual (or when market conditions change significantly)
**Competitive positioning**: Pricing is 30-50% below comparable developer tools (Sentry, LaunchDarkly) due to non-profit structure and mission focus
