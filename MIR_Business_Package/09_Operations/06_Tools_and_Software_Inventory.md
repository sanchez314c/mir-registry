# MIR Tools and Software Inventory

**Organization:** Model Incident Registry (MIR)
**Document:** 09-06 Tools and Software Inventory
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager

---

## Table of Contents

1. [Overview](#1-overview)
2. [Infrastructure and Cloud Tools](#2-infrastructure-and-cloud-tools)
3. [Development Tools](#3-development-tools)
4. [Operations and Monitoring Tools](#4-operations-and-monitoring-tools)
5. [Business and Productivity Tools](#5-business-and-productivity-tools)
6. [Security Tools](#6-security-tools)
7. [Access and Credential Management](#7-access-and-credential-management)
8. [Tool Lifecycle Management](#8-tool-lifecycle-management)
9. [Cross-References](#9-cross-references)

---

## 1. Overview

This document is the master inventory of all tools and software MIR uses to operate. Each tool entry includes: purpose, who uses it, access information, approximate cost, renewal date (if applicable), and the owner responsible for it.

Update this document whenever a new tool is added, changed, or removed.

**Ownership model:** Every tool has a designated owner (a specific staff role) who is responsible for managing access, reviewing usage, and handling renewals or cancellations.

---

## 2. Infrastructure and Cloud Tools

| Tool | Purpose | Owner | Access | Monthly Cost | Renewal |
|------|---------|-------|--------|-------------|---------|
| AWS (us-east-1) | Primary cloud infrastructure (ECS, RDS, S3, CloudFront, SES, CloudWatch) | Technical Lead | IAM users, MFA required | $2K-8K (traffic-dependent) | Pay-as-you-go |
| GCP | Secondary infrastructure (Cloud Run, Vertex AI, BigQuery, Cloud Storage) | Technical Lead | GCP IAM, service accounts | $500-2K | Pay-as-you-go |
| Pinecone | Vector search for incident semantic similarity | Technical Lead | API key in AWS Secrets Manager | $70-150 | Monthly |
| Vercel | Frontend hosting (Next.js dashboard) | Technical Lead | GitHub OAuth | $20-50 (team plan) | Monthly |
| Cloudflare | DNS management, DDoS protection, WAF | Technical Lead | Account login + API token | $0-200 | Monthly |
| Namecheap | Domain registration (mir-registry.org and variants) | Operations Manager | Account login | ~$15/yr per domain | Annual |
| AWS Route 53 | Primary DNS | Technical Lead | AWS IAM | Included in AWS | N/A |
| AWS Certificate Manager | TLS certificates | Technical Lead | Automatic via AWS | Free | Auto-renew |

**Access notes:**
- AWS root account credentials stored in 1Password, never used for day-to-day operations
- All production access via IAM roles, not root
- GCP accessed via service accounts, never personal Google accounts

---

## 3. Development Tools

| Tool | Purpose | Owner | Access | Monthly Cost | Renewal |
|------|---------|-------|--------|-------------|---------|
| GitHub | Source code, CI/CD, issue tracking for code | Technical Lead | GitHub organization, individual accounts | $4/seat/month | Monthly |
| GitHub Actions | CI/CD pipelines | Technical Lead | Included in GitHub | Included | N/A |
| Amazon ECR | Docker image registry | Technical Lead | AWS IAM | Included in AWS | N/A |
| Terraform Cloud (or local Terraform) | Infrastructure as code state management | Technical Lead | Team account or local + S3 state | $0-20 | Monthly |
| Linear | Sprint planning and issue tracking | Technical Lead | Team account | $8/seat/month | Monthly |
| Sentry | Error monitoring (API server and CLI) | Technical Lead | Organization account | $26-80 | Monthly |
| npm (package registry) | CLI tool distribution (JavaScript/TypeScript) | Technical Lead | npm organization (@mir-registry) | Free (public packages) | N/A |
| PyPI | CLI tool distribution (Python) | Technical Lead | mir-registry account | Free | N/A |
| Docker Hub or ECR | Container images | Technical Lead | AWS ECR (preferred) | Included in AWS | N/A |

**Development environment notes:**
- All code stored in `github.com/mir-registry` organization
- Public repos: CLI tool, taxonomy, public API schema, documentation
- Private repos: API server, infrastructure, internal tooling
- All developers use personal GitHub accounts linked to the organization (not shared accounts)

---

## 4. Operations and Monitoring Tools

| Tool | Purpose | Owner | Access | Monthly Cost | Renewal |
|------|---------|-------|--------|-------------|---------|
| AWS CloudWatch | Metrics, logs, alarms for all AWS services | Technical Lead | AWS IAM | Included in AWS | N/A |
| PagerDuty | On-call alerting and incident management | Technical Lead | 2 users (Technical Lead + ED) | $20/user/month | Monthly |
| Statuspage.io (or Atlassian Status Page) | Public uptime status page | Operations Manager | Team account | $29-79 | Monthly |
| HubSpot | CRM (contacts, pipeline, deals, email automation) | BD Director | Team account | $0-500 | Monthly |
| Stripe | Payment processing and subscription management | Operations Manager | Team account (restricted access) | % of revenue | N/A |
| Stripe Radar | Fraud prevention on payments | Operations Manager | Included in Stripe | Included | N/A |
| Google Analytics 4 | Website analytics (public dashboard) | Operations Manager | Google account | Free | N/A |
| Plausible (alternative to GA4) | Privacy-respecting analytics | Operations Manager | Team account | $9-19 | Monthly |

**Monitoring escalation chain:**
- PagerDuty alerts → Technical Lead (primary) → ED (secondary)
- If PagerDuty is unreachable: email alert from CloudWatch → `alerts@mir-registry.org`

---

## 5. Business and Productivity Tools

| Tool | Purpose | Owner | Access | Monthly Cost | Renewal |
|------|---------|-------|--------|-------------|---------|
| Google Workspace | Email, Calendar, Drive, Docs, Sheets | Operations Manager | Admin account | $12/seat/month | Monthly |
| Slack | Team communication | Operations Manager | Team account | $7.25/seat/month | Monthly |
| Zoom | Video calls (external meetings) | Operations Manager | Team account | $14/seat/month | Monthly |
| Notion | Internal documentation and knowledge base | Operations Manager | Team account | $8/seat/month | Monthly |
| 1Password | Credential and secret management | Operations Manager | Team account | $5/seat/month | Annual |
| Calendly | Meeting scheduling | BD Director | Individual + team (optional) | $8-12/seat/month | Monthly |
| Loom | Async video for demos and documentation | Technical Lead | Team account | $12/seat/month | Monthly |
| Gusto | Payroll and benefits administration | Operations Manager | Admin account | $40 base + $6/employee/month | Monthly |
| QuickBooks Online | Accounting and bookkeeping | Operations Manager | Accountant + admin access | $30-70 | Monthly |
| DocuSign | Contract execution | Operations Manager | Team account | $25-40 | Monthly |

**Google Workspace notes:**
- Domain: `mir-registry.org`
- Standard user accounts: all full-time staff
- Email aliases: `info@`, `security@`, `support@`, `bd@`, `legal@` (all routed to appropriate staff)
- Shared Drive for: vendor contracts, grant files, board documents

---

## 6. Security Tools

| Tool | Purpose | Owner | Access | Monthly Cost | Renewal |
|------|---------|-------|--------|-------------|---------|
| AWS Secrets Manager | Store and rotate application secrets | Technical Lead | AWS IAM | ~$0.40/secret/month | N/A |
| 1Password (team) | Human credential management | Operations Manager | Team admin | $5/seat/month | Annual |
| GitHub Dependabot | Automated dependency vulnerability alerts | Technical Lead | Enabled per repo | Free | N/A |
| npm audit / pip-audit | CLI tool dependency scanning in CI | Technical Lead | Part of GitHub Actions | Free | N/A |
| Snyk (optional, Year 2) | More advanced vulnerability scanning | Technical Lead | Team account | $25-100 | Monthly |
| AWS Shield Standard | DDoS protection | Technical Lead | Included with AWS | Free | N/A |
| AWS WAF | Web application firewall | Technical Lead | Attached to ALB | $5-20 | Pay-as-you-go |
| Third-party security audit firm | Annual pen test | Technical Lead + ED | Engagement contract | $10K-25K/year | Annual |

**Security tool access notes:**
- AWS Secrets Manager: application code uses IAM roles to fetch secrets, no humans access production secrets directly in day-to-day operations
- 1Password: all team credentials (except AWS production secrets) stored here
- Dependabot alerts reviewed by Technical Lead weekly; Critical and High must be addressed within 7 days

---

## 7. Access and Credential Management

### Master Access Matrix

| System | Who Has Access | Access Type | Notes |
|--------|---------------|-------------|-------|
| AWS (production) | Technical Lead, ED | IAM users, MFA | No root account day-to-day |
| AWS (staging) | Technical Lead, developers | IAM users | Less restricted than production |
| GCP (production) | Technical Lead | Service account + personal | |
| GitHub (admin) | Technical Lead, ED | Organization owner | |
| GitHub (developer) | All technical staff | Organization member | |
| HubSpot (admin) | BD Director, ED | Admin role | |
| HubSpot (standard) | Operations Manager | Standard role | |
| Stripe (admin) | Operations Manager, ED | Full access | |
| Stripe (read-only) | BD Director | Restricted | For pipeline reporting |
| 1Password (admin) | Operations Manager | Admin | |
| 1Password (member) | All staff | Individual vault + shared vaults | |
| Google Workspace (admin) | Operations Manager | Super admin | |
| Gusto | Operations Manager, ED | Admin | |
| QuickBooks | Operations Manager, accountant (external) | Admin | |

### Credential Rotation Schedule

| Credential Type | Rotation Frequency | Owner |
|----------------|-------------------|-------|
| AWS IAM access keys | 90 days | Technical Lead |
| Database password | 90 days (auto-rotated via Secrets Manager) | Automatic |
| JWT signing keys | 180 days | Technical Lead |
| Provider API keys | Annual or on request | Operations Manager |
| Staff personal passwords | As needed (1Password breach alerts) | Individual |
| GitHub personal access tokens | 90 days | Individual |

### Offboarding Access Checklist

When a staff member leaves, Operations Manager completes within 24 hours:

- [ ] Disable Google Workspace account (suspends email, Drive access)
- [ ] Remove from Slack
- [ ] Remove from GitHub organization
- [ ] Revoke any AWS IAM access
- [ ] Revoke 1Password team access
- [ ] Revoke HubSpot access
- [ ] Revoke Stripe access
- [ ] Transfer any tool ownerships to another team member
- [ ] Review and rotate any credentials that the departing staff member knew (especially if high-access role)

---

## 8. Tool Lifecycle Management

### Adding a New Tool

1. Identify the need and evaluate alternatives (at least 3 options)
2. Check: does this tool handle personal data? If so, it needs a Data Processing Agreement before use.
3. Approval: Operations Manager for under $500/month, ED for over $500/month
4. Provisioning: create account, add to 1Password, update this inventory
5. Onboarding: share access with relevant staff, document how to use it

### Removing a Tool

1. Export all data from the tool before closing the account
2. Notify all users of the cutover date (at least 1 week in advance)
3. If tool handles personal data: submit data deletion request
4. Close account
5. Remove from this inventory, archive contract in Google Drive

### Annual Tool Review

Operations Manager conducts an annual review (January) of all tools:
- Is the tool still being used?
- Is the cost justified by the usage?
- Is there a better or cheaper alternative?
- Have there been any security or reliability issues with the vendor?

Tools with zero usage in the past 6 months are candidates for cancellation.

---

## 9. Cross-References

- **Vendor management and contracts:** `03_Supply_Chain_and_Vendor_Management.md`
- **Technology architecture:** `05_Technology_Stack_and_Infrastructure.md`
- **Business continuity when tools fail:** `10_Business_Continuity_Plan.md`
- **Security requirements:** `../10_Legal_and_Compliance/12_Risk_and_Liability_Assessment.md`
- **Data processing agreements for tools handling personal data:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
