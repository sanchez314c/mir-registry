# Operational Plan
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
- [Technology Infrastructure](#technology-infrastructure)
- [Product Development Roadmap](#product-development-roadmap)
- [Data Management and Privacy](#data-management-and-privacy)
- [Security and Compliance](#security-and-compliance)
- [Customer Support Operations](#customer-support-operations)
- [Financial Operations](#financial-operations)
- [Legal and Regulatory](#legal-and-regulatory)
- [Risk Management](#risk-management)
- [Key Performance Indicators](#key-performance-indicators)

---

## Technology Infrastructure

### Architecture Overview

**CLI Tool** (open-source, MIT license):
- TypeScript/Node.js for cross-platform support
- Plugin architecture for AI coding agents (Claude Code, Cursor, Copilot, etc.)
- Offline-first design (queue reports, sync when online)
- Auto-anonymization of PII and sensitive data

**Registry Backend** (open-source, AGPL license):
- FastAPI (Python) for API layer
- PostgreSQL for incident storage
- Elasticsearch for full-text search
- Redis for caching and rate limiting
- S3-compatible object storage for code samples and logs

**Web UI** (open-source, MIT license):
- Next.js (React + TypeScript)
- TailwindCSS for styling
- Server-side rendering for SEO
- Real-time updates via WebSocket

**Data Pipeline**:
- Apache Kafka for event streaming (incident submissions, upvotes, comments)
- Apache Airflow for batch jobs (trend analysis, report generation)
- dbt for data transformations
- Parquet files for historical data storage

### Hosting and Scalability

**Year 1**: Single region (US-East), modest scale
- 4 CPU, 16GB RAM application servers (2x for redundancy)
- PostgreSQL managed instance (256GB storage)
- Elasticsearch cluster (3 nodes, 512GB storage)
- CDN for static assets (Cloudflare)
- **Cost**: $3K/month

**Year 3**: Multi-region (US, EU), higher scale
- Auto-scaling application servers (10-20 instances)
- PostgreSQL read replicas (3 regions)
- Elasticsearch cluster (9 nodes, 2TB storage)
- CDN with edge caching
- **Cost**: $15K/month

**Year 5**: Global deployment, enterprise SLAs
- Kubernetes clusters (3 regions)
- Multi-master PostgreSQL with Patroni
- Dedicated Elasticsearch clusters for enterprise customers
- 99.99% uptime SLA
- **Cost**: $25K/month

### Infrastructure Partners

- **Hosting**: AWS or GCP (open to nonprofit credits)
- **CDN**: Cloudflare (free nonprofit plan)
- **Monitoring**: Datadog or Grafana Cloud
- **Error tracking**: Sentry (free nonprofit plan)
- **CI/CD**: GitHub Actions (free for open-source)

We prioritize open-source and nonprofit-friendly vendors.

## Product Development Roadmap

### Q2 2026: Private Beta

- [ ] CLI MVP (TypeScript, supports Claude Code and Cursor)
- [ ] Basic incident submission form (model, task, expected vs actual, severity)
- [ ] Registry backend (FastAPI, PostgreSQL)
- [ ] Web UI for browsing incidents
- [ ] Auto-anonymization (strip API keys, file paths, company names)
- [ ] Deploy to beta users (50 developers)

### Q3 2026: Public Launch

- [ ] Open-source CLI and backend on GitHub
- [ ] Support 5+ AI coding agents (add Copilot, Windsurf, Cline)
- [ ] Full-text search (Elasticsearch)
- [ ] Community features (upvotes, comments, subscriptions)
- [ ] REST API v1 (public, rate-limited)
- [ ] Public registry goes live

### Q4 2026: Enterprise Features

- [ ] Private incident tracking (enterprise-only incidents)
- [ ] Custom dashboards (filter by team, project, model)
- [ ] Integration with Jira, Slack, PagerDuty
- [ ] Bulk export (CSV, JSON, Parquet)
- [ ] Role-based access control (admin, developer, viewer)
- [ ] SLA guarantees (99.9% uptime)

### 2027: Advanced Analytics

- [ ] Incident trend analysis (automated reports)
- [ ] Failure pattern detection (ML-powered clustering)
- [ ] Severity prediction (auto-classify incidents based on historical data)
- [ ] Competitor benchmarking dashboards (compare models side-by-side)
- [ ] GraphQL API v2

### 2028: Regulatory Integration

- [ ] EU AI Act compliance reporting
- [ ] NIST incident reporting integration
- [ ] Automated compliance dashboards for enterprises
- [ ] Government partnership APIs

### 2029-2030: Expansion

- [ ] Support non-code AI tasks (customer support, medical, legal, etc.)
- [ ] Real-time incident detection (proactive monitoring, not just manual reports)
- [ ] Incident resolution tracking (link to provider fixes)
- [ ] Multi-language support (internationalization)

## Data Management and Privacy

### Data Collection

**What we collect**:
- Model name and version
- Provider (Anthropic, OpenAI, etc.)
- Task description (what the user asked for)
- Expected vs actual behavior
- Code samples and error logs (redacted)
- Severity classification
- Reproduction steps
- Timestamp and anonymized user ID

**What we don't collect**:
- API keys or credentials
- Full file paths (redacted to relative paths)
- Company names (unless user opts in)
- Personally identifiable information (names, emails, IP addresses)
- Proprietary code (users can redact before submission)

### Anonymization Pipeline

1. **Auto-redaction**: CLI scans for API keys, file paths, emails, etc. and redacts before submission
2. **User review**: Before submitting, user sees the redacted report and can manually remove sensitive content
3. **Server-side validation**: Backend runs additional redaction (in case CLI misses something)
4. **Anonymized user ID**: We hash the user's email/GitHub handle and don't store the original

### Data Retention

- **Public incidents**: Stored indefinitely (like CVE)
- **Private incidents** (enterprise): Stored until customer deletes or churns (then deleted within 30 days)
- **User accounts**: Deleted on request (GDPR/CCPA compliance)

### Data Licensing

- **Public incidents**: CC BY 4.0 (attribution required)
- **Aggregated data**: Licensed to providers and researchers under custom agreements
- **Raw data**: Never sold. Only aggregated/anonymized data is licensed.

## Security and Compliance

### Security Measures

**Application security**:
- HTTPS everywhere (TLS 1.3)
- OAuth 2.0 for API authentication
- Rate limiting (prevent DoS)
- Input validation (prevent injection attacks)
- WAF (Cloudflare or AWS WAF)

**Data security**:
- Encryption at rest (PostgreSQL, S3)
- Encryption in transit (TLS)
- Secrets managed via AWS Secrets Manager or HashiCorp Vault
- Regular security audits (annual penetration testing)

**Access control**:
- Role-based access control (RBAC) for internal tools
- Multi-factor authentication (MFA) for all staff
- Audit logs for all data access

### Compliance

**GDPR** (EU data protection):
- Right to access (users can download their data)
- Right to deletion (users can delete their account and incidents)
- Data processing agreements with enterprise customers
- Privacy policy and cookie consent

**CCPA** (California privacy law):
- Same rights as GDPR (access, deletion, opt-out of data sales)
- We don't sell data, but we disclose data licensing in privacy policy

**SOC 2 Type II** (target: Year 3):
- Annual audit for security, availability, confidentiality
- Required for enterprise customers

**501(c)(3) compliance**:
- No private benefit (all revenue reinvested in mission)
- Annual Form 990 filing
- Public disclosure of financials

## Customer Support Operations

### Support Tiers

**Free CLI users**:
- GitHub issues (community support)
- Documentation and FAQs
- No SLA

**Developer tier** ($50/month):
- Email support (48-hour response time)
- Priority GitHub issues
- Monthly office hours (group Q&A calls)

**Enterprise customers** ($500-$2K/month):
- Dedicated Slack channel
- 24-hour email response time
- Quarterly business reviews

**Provider contracts** ($50K-$500K/year):
- Dedicated account manager
- 4-hour critical issue response time
- Weekly check-ins

### Support Team

**Year 1**: Founders handle all support (10-20 tickets/week)
**Year 2**: Hire 1 full-time support engineer (50-100 tickets/week)
**Year 3**: Hire 2nd support engineer + 1 account manager (200+ tickets/week)

### Support Tools

- **Ticketing**: Linear or Zendesk
- **Knowledge base**: Notion or GitBook
- **Community**: GitHub Discussions or Discord
- **Status page**: Atlassian Statuspage (uptime monitoring)

## Financial Operations

### Revenue Tracking

- **Stripe**: For Enterprise API subscriptions (credit card payments)
- **Wire transfers**: For provider contracts and research partnerships
- **Grant management**: Separate tracking for foundation grants

### Budgeting

**Year 1 budget** ($250K revenue):
- Salaries: $600K (5 people) — **funded by $500K seed + $100K grants**
- Infrastructure: $36K
- Legal: $40K
- Operations: $30K
- **Deficit**: $456K (covered by seed funding)

**Year 3 budget** ($3.5M revenue):
- Salaries: $2.4M (18 people)
- Infrastructure: $200K
- Marketing: $150K
- Legal/compliance: $100K
- Operations: $100K
- **Surplus**: $550K (reinvested in mission)

### Financial Controls

- Monthly financial reviews (budget vs. actuals)
- Quarterly board reporting
- Annual audit (required for 501(c)(3))
- Public financial transparency (Form 990, annual reports)

### Banking and Accounting

- **Bank**: Nonprofit-friendly bank (e.g., Silicon Valley Bank nonprofit division)
- **Accounting**: Outsourced to nonprofit accounting firm (Y1-2), in-house CFO (Y3+)
- **Payroll**: Gusto or Rippling

## Legal and Regulatory

### Formation and Compliance

- **Incorporation**: Delaware 501(c)(3) (Q2 2026)
- **EIN**: Apply for federal tax ID
- **State registrations**: Register in states where we have staff or solicit donations
- **Charitable solicitation licenses**: Required in some states for fundraising

### Contracts and Agreements

- **Data processing agreements** (DPA): Required for enterprise customers (GDPR compliance)
- **Provider contracts**: Custom agreements for data licensing
- **Research partnerships**: Include data usage terms, co-authorship clauses, publication rights
- **Contributor agreements**: CLA (Contributor License Agreement) for open-source contributors

### Intellectual Property

- **Trademarks**: Register "MIR" and "Model Incident Registry" (US and EU)
- **Domain names**: registry.mir.foundation, mir.foundation, mir.org (if available)
- **Open-source licenses**: MIT for CLI and web UI, AGPL for backend (prevents proprietary forks)

### Insurance

- **Directors and Officers (D&O) insurance**: $1M coverage (protects board from lawsuits)
- **General liability insurance**: $2M coverage
- **Cyber liability insurance**: $1M coverage (data breach protection)

## Risk Management

### Key Risks and Mitigation

**Risk: Low adoption** (developers don't use the CLI)
**Mitigation**: Focus on developer UX, make it dead simple to file incidents, promote on Hacker News and GitHub.

**Risk: Providers refuse to pay** (they scrape the free data instead)
**Mitigation**: Free tier gives basic access, but advanced analytics and real-time feeds are paywalled. Hard to replicate custom dashboards and competitor benchmarking.

**Risk: Vendor backlash** (AI providers pressure us to suppress embarrassing incidents)
**Mitigation**: Nonprofit structure means we can't be acquired or shut down. Transparent governance. Strong editorial independence.

**Risk: Data breach** (incident data is leaked)
**Mitigation**: Encryption at rest and in transit, regular security audits, bug bounty program, cyber insurance.

**Risk: Legal liability** (someone sues us over an incident report)
**Mitigation**: Safe harbor provisions (we're a platform, not the publisher). User-submitted content disclaimer. D&O insurance.

**Risk: Regulatory changes** (new laws restrict incident reporting)
**Mitigation**: Work with regulators early, position MIR as compliance infrastructure, not a threat.

**Risk: Key person dependency** (Jason gets hit by a bus)
**Mitigation**: Document everything, hire strong co-founder, build redundancy in leadership team.

## Key Performance Indicators

### Product Metrics

- **CLI installs**: 1K (Y1) → 20K (Y3)
- **Incidents filed**: 1K (Y1) → 50K (Y3)
- **Active contributors**: 100 (Y1) → 2K (Y3)
- **Incident upvotes**: 5K (Y1) → 200K (Y3)

### Business Metrics

- **Revenue**: $250K (Y1) → $3.5M (Y3)
- **Provider contracts**: 2-3 (Y1) → 10+ (Y3)
- **Enterprise customers**: 5-10 (Y1) → 60 (Y3)
- **Customer retention**: 80% (Y1) → 90% (Y3)

### Operational Metrics

- **Uptime**: 99.5% (Y1) → 99.9% (Y3)
- **API latency (p95)**: <500ms (Y1) → <200ms (Y3)
- **Support response time**: 48h (Y1) → 24h (Y3)
- **Incident processing time**: <1 min (CLI submission to registry)

### Financial Metrics

- **Burn rate**: $50K/month (Y1) → $250K/month (Y3)
- **Runway**: 12 months (funded by seed + grants)
- **Gross margin**: 60% (Y1) → 75% (Y3)

We track these metrics weekly (product), monthly (business), and quarterly (financial). Board reviews quarterly.

**END OF LINE.**
