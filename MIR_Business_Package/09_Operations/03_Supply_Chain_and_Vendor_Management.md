# MIR Supply Chain and Vendor Management

**Organization:** Model Incident Registry (MIR)
**Document:** 09-03 Supply Chain and Vendor Management
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager

---

## Table of Contents

1. [Overview](#1-overview)
2. [Cloud Infrastructure Vendors](#2-cloud-infrastructure-vendors)
3. [Open Source Dependencies](#3-open-source-dependencies)
4. [SaaS Tools and Software](#4-saas-tools-and-software)
5. [Professional Services Vendors](#5-professional-services-vendors)
6. [Vendor Evaluation and Selection Process](#6-vendor-evaluation-and-selection-process)
7. [Vendor Risk Assessment](#7-vendor-risk-assessment)
8. [Contract Management](#8-contract-management)
9. [Vendor Offboarding](#9-vendor-offboarding)
10. [Cross-References](#10-cross-references)

---

## 1. Overview

MIR's "supply chain" is primarily:
- Cloud compute and storage (AWS, GCP)
- Open source libraries and tools that power the registry and API
- SaaS tools the team uses to operate
- Professional services (legal, accounting, security audits)

Unlike a traditional business with physical supply chains, MIR's vendor risk is concentrated in a small number of technical dependencies. A cloud outage at AWS affects the entire registry. A security vulnerability in a core npm dependency could compromise the CLI tool. These are the risks that need active management.

---

## 2. Cloud Infrastructure Vendors

### Primary: Amazon Web Services (AWS)

**Services used:**
- EC2 (application servers for the API)
- RDS (PostgreSQL database)
- S3 (static asset storage, backup storage)
- CloudFront (CDN for public assets)
- CloudWatch (monitoring and alerting)
- Secrets Manager (API keys, credentials)
- SES (transactional email delivery)

**Account management:**
- One primary AWS account
- IAM roles with least-privilege access (no root account usage in day-to-day operations)
- MFA required on all IAM users
- AWS Cost Anomaly Detection enabled (alerts if spending exceeds 120% of the baseline for any service)

**Monthly cost estimate:** $2,000-8,000/month depending on traffic (Year 1-3 range)

**Contingency:** If AWS has a regional outage, the API fails over to GCP (see BCP document)

---

### Secondary: Google Cloud Platform (GCP)

**Services used:**
- Cloud Run (serverless containers, used for batch processing pipeline)
- Vertex AI (ML-assisted incident classification model, inference only)
- Cloud Storage (secondary backup location)
- BigQuery (analytics queries on incident data for reporting)

**Role:** Secondary to AWS. GCP handles the ML inference workload (Vertex AI is better for this than AWS SageMaker at our scale) and serves as the failover target for critical API functions.

**Monthly cost estimate:** $500-2,000/month

---

### Vector Store

**Current tool:** Pinecone (managed vector database for semantic search on incident descriptions)

**Purpose:** Enables "find incidents similar to this description" queries, which is one of the most useful features for enterprise API users.

**Cost:** ~$70-150/month at our expected index size in Year 1-2

**Alternative if Pinecone raises prices or degrades:** pgvector (PostgreSQL extension) — already partially implemented as a fallback

---

### CDN and Domain

**CDN:** CloudFront (AWS)
**Domain registrar:** Namecheap
**DNS:** Route 53 (AWS)
**TLS certificates:** AWS Certificate Manager (free)

---

## 3. Open Source Dependencies

MIR's codebase relies on open source libraries. These are "supply chain" in the software sense — a vulnerability in a major dependency is a vulnerability in MIR.

### Critical Dependencies (API Server)

| Package | Purpose | Language | Last Audit |
|---------|---------|---------|-----------|
| Express | HTTP server | Node.js | On release |
| Prisma | ORM for PostgreSQL | Node.js/TypeScript | Quarterly |
| Zod | Schema validation | TypeScript | On release |
| jose | JWT authentication | TypeScript | On major version |
| Stripe SDK | Payment processing | Node.js | On major version |

### Critical Dependencies (CLI Tool)

| Package | Purpose | Language | Last Audit |
|---------|---------|---------|-----------|
| argparse / commander | CLI argument parsing | Python/Node | On release |
| httpx / axios | HTTP client | Python/Node | On release |
| cryptography / node-forge | Local key management | Python/Node | Quarterly |
| rich (Python) | Terminal output | Python | On release |

### Dependency Management Policy

- **Lock files are required** (package-lock.json for npm, requirements.txt with pinned versions for Python)
- **Dependabot or Renovate enabled** on all repos for automated dependency update PRs
- **npm audit / pip-audit** runs in CI on every pull request
- **Critical or High vulnerabilities block merge** — must be resolved before PR can land
- **Major version upgrades** require Technical Lead review before merging

### OSS Licensing Compliance

All open source dependencies must be compatible with MIR's Apache 2.0 license (for the CLI tool) and MIT/BSD equivalent for the server. GPL-licensed dependencies are not allowed in distributed components without explicit legal review.

Run license check as part of CI: `license-checker --onlyAllow 'MIT;BSD-2-Clause;BSD-3-Clause;Apache-2.0;ISC'`

---

## 4. SaaS Tools and Software

### Tier 1: Critical (Registry cannot operate without these)

| Tool | Purpose | Monthly Cost | Contract Type | Renewal |
|------|---------|-------------|--------------|---------|
| AWS | Primary infrastructure | $2K-8K | Pay-as-you-go | Annual commitment (reserved instances) |
| GCP | Secondary infra + ML | $500-2K | Pay-as-you-go | Monthly |
| Pinecone | Vector search | $70-150 | Monthly | Monthly |
| Stripe | Payment processing | % of revenue (~2.9%) | Per-transaction | N/A |
| PagerDuty | Incident alerting | $20/user/month | Monthly | Annual |

### Tier 2: Important (Significant disruption if unavailable)

| Tool | Purpose | Monthly Cost | Contract Type |
|------|---------|-------------|--------------|
| HubSpot | CRM | $0-500 | Monthly (free to start) |
| GitHub | Source control + CI | $4/user/month | Monthly |
| Linear | Project management | $8/user/month | Monthly |
| 1Password | Credential management | $5/user/month | Annual |
| Cloudflare | DDoS protection (optional) | $20-200 | Monthly |
| Sentry | Error monitoring | $26-80/month | Monthly |

### Tier 3: Useful (Workaround available if unavailable)

| Tool | Purpose | Monthly Cost |
|------|---------|-------------|
| Google Workspace | Email, Docs, Drive | $12/user/month |
| Notion | Documentation | $8/user/month |
| Loom | Async video | $12/user/month |
| Calendly | Meeting scheduling | $8/user/month |
| Zoom | Video calls | $14/user/month |

**Total estimated SaaS spend (Year 1):** $700-1,500/month for a 4-person team, excluding AWS/GCP

---

## 5. Professional Services Vendors

### Legal

**Provider:** Outside counsel specializing in non-profit and technology law (TBD based on jurisdiction and cost)

**Services used:** 501(c)(3) formation and maintenance, data licensing agreement review and negotiation, employment agreements, IP filings, GDPR and CCPA compliance review

**Expected cost:** $15K-40K/year in Year 1 (heavy upfront for formation and first contracts), declining to $10K-20K/year ongoing

**Selection criteria:** Experience with 501(c)(3) tech organizations, familiarity with open source licensing, reasonable rates (some firms offer non-profit discounts)

---

### Accounting and Tax

**Provider:** Non-profit-focused accounting firm

**Services used:** Annual 990 filing, grant financial reporting, payroll processing (or coordination with payroll vendor), financial statement preparation, tax-exempt status maintenance

**Expected cost:** $8K-15K/year

**Note:** Many 501(c)(3) organizations use QuickBooks + a part-time bookkeeper for day-to-day accounting, with a CPA firm only for annual filings. This is the recommended approach for Year 1.

---

### Security Audit

**Provider:** Third-party security audit firm (TBD)

**Services used:**
- Annual penetration test of the API and web properties
- Code review of the CLI tool (given that it's distributed and runs on user machines)
- Review of data handling and privacy controls

**Expected cost:** $10K-25K/year

**Why this matters:** The CLI tool runs on developer machines and submits data to our API. Security vulnerabilities in the CLI could be used to attack user systems or falsely submit incidents. Annual audits are non-optional.

**Selection criteria:** Firm with experience in open source tool security, ideally with non-profit rates, willing to publish a summary of the audit results publicly (builds community trust).

---

### Payroll

**Provider:** Gusto or similar (designed for small teams and non-profits)

**Services used:** Payroll processing, benefits administration (health insurance, SIMPLE IRA), W-2 and 1099 generation, state and federal tax withholding

**Expected cost:** $40-80/month base + ~$6/employee/month

---

## 6. Vendor Evaluation and Selection Process

For any new vendor over $500/month:

1. **Define requirements:** What specifically do we need this tool/service to do?
2. **Identify alternatives:** At least 3 candidates
3. **Evaluate against criteria:**
   - Does it work reliably (uptime, performance)?
   - Is the pricing sustainable as we scale?
   - What's the exit plan if we need to switch?
   - Does it comply with our data privacy requirements (GDPR, CCPA)?
   - Is there a non-profit discount?
4. **Security review:** Does this vendor handle sensitive data? If so, review their SOC 2 report or equivalent.
5. **Decision:** Operations Manager decides for under $1K/month; ED decides for over $1K/month
6. **Document:** Add to the vendor inventory in this document, set renewal reminder

---

## 7. Vendor Risk Assessment

### Risk Categories

**Single Point of Failure Risk:** If a Tier 1 vendor has an outage, MIR's registry goes down. Mitigation: failover architecture (AWS + GCP), documented manual fallback procedures.

**Data Privacy Risk:** If a vendor is breached and they store MIR user data, we have a potential disclosure obligation. Mitigation: minimize data shared with third-party SaaS tools, use pseudonymization where possible, review vendor DPAs (Data Processing Agreements).

**Pricing Risk:** If AWS or Stripe changes pricing significantly, our unit economics change. Mitigation: monitor for pricing changes, maintain cost forecasts with sensitivity analysis.

**Concentration Risk:** Too much revenue going through Stripe means Stripe can hold us hostage. Mitigation: acceptable at our scale, revisit if Stripe costs exceed 5% of gross revenue.

**Vendor Lock-In Risk:** PostgreSQL is portable. Pinecone is somewhat proprietary. AWS infrastructure requires work to migrate. Mitigation: infrastructure as code (Terraform) makes cloud migration feasible, pgvector fallback for Pinecone.

---

## 8. Contract Management

### What Gets a Contract

- All professional services vendors (legal, accounting, security audit)
- Any SaaS vendor with annual commitment over $12K/year
- Any vendor with access to user data (must include a Data Processing Agreement)

### Contract Storage

All vendor contracts stored in Google Drive: Operations / Vendor Contracts / [Vendor Name]

Required in the folder:
- Signed contract
- Statement of work (if applicable)
- Data Processing Agreement (if vendor handles personal data)
- Insurance certificates (if vendor performs on-site work — unlikely for remote-first org)

### Renewal Process

Operations Manager reviews the vendor list quarterly. For any contract renewing in the next 90 days:
1. Confirm whether we still need the tool / service
2. Evaluate any pricing changes in the renewal
3. Check for alternatives if pricing has increased significantly
4. Get ED approval for renewals over $10K/year
5. Negotiate multi-year discount if planning to stay (often 10-20% available)

---

## 9. Vendor Offboarding

When switching away from a vendor:

1. Export all data before account closure (do not rely on vendor to provide data after closure)
2. Revoke API keys and access tokens for the departing vendor
3. Update any integrations or references to the old vendor
4. Verify data deletion request if the vendor processed personal data (GDPR right to erasure)
5. Update this document with the new vendor
6. Archive the contract in Google Drive with an "Inactive" prefix

---

## 10. Cross-References

- **Technology stack built on these vendors:** `05_Technology_Stack_and_Infrastructure.md`
- **Tools inventory with access details:** `06_Tools_and_Software_Inventory.md`
- **Business continuity if a critical vendor fails:** `10_Business_Continuity_Plan.md`
- **Data processing agreements and legal requirements:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
- **Security audit requirements:** `../10_Legal_and_Compliance/12_Risk_and_Liability_Assessment.md`
- **Budget for vendor costs:** `../07_Financial_Plan/` (if generated)
