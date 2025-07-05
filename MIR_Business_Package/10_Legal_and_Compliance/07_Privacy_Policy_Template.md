# MIR Privacy Policy Template

**Organization:** Model Incident Registry (MIR)
**Document:** 10-07 Privacy Policy Template
**Version:** 1.0
**Date:** March 2026
**Owner:** Legal Counsel / Executive Director

---

**IMPORTANT NOTE:** This template must be reviewed and finalized by a licensed attorney familiar with GDPR, CCPA, and US state privacy laws before publication. Privacy policies that don't accurately reflect actual data practices create regulatory and reputational risk.

---

## Table of Contents

1. [Privacy Design Principles](#1-privacy-design-principles)
2. [Privacy Policy Template](#2-privacy-policy-template)
3. [GDPR Supplemental Disclosures](#3-gdpr-supplemental-disclosures)
4. [CCPA Supplemental Disclosures](#4-ccpa-supplemental-disclosures)
5. [Internal Data Map (Non-Public)](#5-internal-data-map-non-public)
6. [Cross-References](#6-cross-references)

---

## 1. Privacy Design Principles

MIR is privacy-by-design. These principles drive product and policy decisions:

1. **Collect only what we need.** We don't collect data unless there's a specific, documented purpose for it.
2. **Anonymize early.** Submitter identities are separated from incident records at intake. Published incidents contain no PII.
3. **No selling data.** We don't sell personal data. We license structured, anonymized incident records — not personal information.
4. **Be honest about what we collect.** If we collect it, we tell you why in plain language.
5. **Users can access and delete their data.** We support data subject rights as required by GDPR and as a matter of principle.

**What we explicitly do NOT collect:**
- Raw AI prompts or model outputs from users
- User source code or content
- Browsing behavior beyond session analytics
- Device identifiers beyond what's needed for API authentication

---

## 2. Privacy Policy Template

---

**PRIVACY POLICY**
**Model Incident Registry, Inc.**
**Effective Date:** [Date]
**Last Updated:** [Date]

Model Incident Registry, Inc. ("MIR," "we," "us") takes your privacy seriously. This Privacy Policy explains what information we collect, why we collect it, how we use it, and your rights regarding your information.

---

### 1. Information We Collect

#### a. Information You Provide

**Account Registration:**
When you create a MIR account (for API access or incident submission), we collect:
- Email address
- Password (stored as a salted hash — we never see your plaintext password)
- Optional: organization name, job title

**Incident Submissions:**
When you submit an incident, we collect:
- The incident content you provide (description, model information, severity estimate)
- A timestamp
- Your account identifier (linked to your email, but not published with the incident)

We specifically do not collect: raw AI prompts, model responses, or your source code. The intake system rejects any submission containing this content.

**Enterprise API Subscriptions:**
When you subscribe to a paid API plan, we collect:
- Billing information (processed by Stripe — MIR does not store your full payment card number)
- Organization name and billing contact information
- API usage data (query logs retained for 90 days)

**Contact and Correspondence:**
If you email us, contact us via the website, or communicate with us about a partnership, we collect the content of that communication and your contact information.

---

#### b. Information We Collect Automatically

**Website Analytics:**
When you visit mir-registry.org, we may collect:
- Pages visited and time spent
- Referring URL
- Browser type and operating system
- IP address (anonymized or hashed — we don't store identifiable IP addresses in our analytics system)

We use [Plausible Analytics / Google Analytics with IP anonymization] — a privacy-respecting analytics tool that does not use cookies and does not share data with third parties.

**API Usage Logs:**
When you query the API, we log:
- API endpoint accessed
- Query parameters (model names, filters — not the personal content of queries)
- Response codes and latency
- Your API key identifier (not the key itself — just a reference)

API logs are retained for 90 days and then automatically deleted.

**CLI Tool Telemetry:**
The MIR CLI tool collects the following telemetry (opt-out available via `mir config --no-telemetry`):
- CLI version
- Command type (submit, query, configure — not the content of commands)
- Error codes (not error messages that might contain sensitive content)
- Operating system and architecture (for compatibility monitoring)

We do not collect: the content of any incidents you're submitting before they're submitted, your AI prompts, your code, or your responses from AI systems.

---

### 2. How We Use Your Information

| Purpose | Legal Basis | Data Used |
|---------|------------|-----------|
| Operate the incident registry | Legitimate interest | Account info, submitted incidents |
| Process API subscriptions and billing | Contract performance | Email, billing info |
| Send transactional emails (submission confirmations, subscription receipts) | Contract performance | Email address |
| Send service updates and security notices | Legitimate interest | Email address |
| Improve the CLI tool and API | Legitimate interest | Telemetry (anonymized) |
| Comply with legal obligations | Legal obligation | As required |
| Conduct research on AI model incident patterns | Legitimate interest / scientific purpose | Anonymized incident data |

**We do not use your personal information for:**
- Targeted advertising
- Sale to third parties
- Profiling or automated individual decision-making that affects you

---

### 3. Information We Share

**With providers (licensed data partners):**
We do not share your personal information with AI model providers. The incident data we share with licensed providers is anonymized — it does not identify who submitted any incident.

**With service providers:**
We share your information with vendors who help us operate:
- **Stripe** (payment processing): receives billing information for subscription management. Subject to Stripe's privacy policy.
- **Amazon Web Services** (infrastructure): hosts our database and API. Subject to AWS data processing agreements.
- **Google Workspace** (email, internal tools): used for internal communications. We do not store user personal data in Google Workspace.

All service providers are bound by data processing agreements requiring them to protect your information.

**With research partners:**
Research partners receive anonymized, aggregated incident data only. No personal information is shared with research partners.

**For legal compliance:**
We may disclose information if required by law, legal process, or to protect the rights, safety, or property of MIR, its users, or the public. We will notify you of such disclosure when legally permitted to do so.

**In connection with organizational transactions:**
If MIR merges with, acquires, or is acquired by another organization (including transfer to another non-profit), your information may be transferred. The receiving organization would be required to maintain it under terms consistent with this Privacy Policy.

---

### 4. Data Retention

| Data Type | Retention Period |
|-----------|----------------|
| Account information | Until you delete your account + 30 days |
| Incident submissions (pre-publication) | 90 days if rejected, indefinitely if published |
| Published incidents | Indefinitely (this is the public registry record) |
| API query logs | 90 days |
| Billing records | 7 years (accounting / legal requirements) |
| Email correspondence | 3 years |
| CLI telemetry | 12 months |

---

### 5. Your Rights and Choices

**Access:** You can request a copy of the personal information we hold about you by emailing privacy@mir-registry.org.

**Correction:** If your account information is incorrect, you can update it in your account settings or by contacting us.

**Deletion:** You can delete your account at any time. Deletion removes your personal information from our active systems within 30 days. Note: incident records that have been published are part of the public registry and are retained per our data retention policy. Your identity is not attached to published incidents.

**Data Portability:** You can request an export of your account data and submission history.

**Opt-out of telemetry:** Run `mir config --no-telemetry` to disable CLI telemetry.

**Opt-out of non-essential emails:** Use the unsubscribe link in any marketing email. Transactional emails (subscription receipts, submission confirmations) cannot be disabled while you have an active account.

---

### 6. Security

MIR implements reasonable technical and organizational measures to protect your personal information, including:
- Encryption of data in transit (TLS 1.2+) and at rest (AES-256)
- Multi-factor authentication on all administrative systems
- Regular security audits of our API and infrastructure
- Principle of least privilege for staff access to user data

No security measures are perfect. If you believe your account has been compromised, contact security@mir-registry.org immediately.

---

### 7. Children's Privacy

The MIR Service is not directed to children under 13 (or 16 in the EU). If you believe a child has provided us with personal information, contact privacy@mir-registry.org and we will delete it.

---

### 8. Changes to This Policy

We will update this Privacy Policy as our practices evolve. We'll notify you of material changes by email (if you have an account) and by updating the "Last Updated" date above. Continued use of the Service after a material change constitutes acceptance.

---

### 9. Contact

**Privacy inquiries:** privacy@mir-registry.org
**Security issues:** security@mir-registry.org
**Mailing address:** [Registered agent address] (MIR is a remote-first organization)
**EU representative (if applicable):** [Name and contact of EU representative, required for GDPR Article 27 if MIR targets EU residents]

---

## 3. GDPR Supplemental Disclosures

If MIR processes personal data of EU residents, these additional disclosures are required:

**Controller:**
Model Incident Registry, Inc. is the data controller for personal data processed under this Privacy Policy.

**Legal Bases:**
MIR processes personal data on the following legal bases per GDPR Article 6:
- **Contractual necessity (Article 6(1)(b)):** Processing your account information and billing data to provide the Service
- **Legitimate interests (Article 6(1)(f)):** Security monitoring, fraud prevention, service improvement, research on AI incident patterns
- **Legal obligation (Article 6(1)(c)):** Tax records, responses to law enforcement requests
- **Consent (Article 6(1)(a)):** Where explicitly indicated (marketing emails)

**Data Subject Rights (EU):**
In addition to the rights described above, EU residents have:
- Right to restrict processing
- Right to object to processing based on legitimate interests
- Right to withdraw consent (where processing is based on consent)
- Right to lodge a complaint with your supervisory authority

**International Transfers:**
MIR is based in the United States. If you are in the EU, your personal data may be transferred to the US. We rely on Standard Contractual Clauses (SCCs) approved by the European Commission for such transfers with service providers.

**EU Representative:**
[Required if MIR doesn't have an EU establishment. Must appoint an Article 27 representative before processing EU resident data without an EU establishment.]

---

## 4. CCPA Supplemental Disclosures

If CCPA applies (currently unlikely given MIR's size but include for completeness):

**Categories of Personal Information Collected:**
- Identifiers (name, email, IP address)
- Commercial information (subscription records)
- Internet or network activity (API usage logs, telemetry)

**We do not sell personal information.** We are a "non-selling" business under CCPA.

**California Consumer Rights:**
- Right to know what personal information is collected and how it's used
- Right to delete personal information
- Right to opt-out of sale (not applicable — we don't sell)
- Right to non-discrimination for exercising privacy rights

---

## 5. Internal Data Map (Non-Public)

This section is for MIR staff only — not published as part of the Privacy Policy.

| Data Type | Storage Location | Who Has Access | Retention | Notes |
|-----------|----------------|---------------|-----------|-------|
| Account emails | AWS RDS (accounts table) | Operations Manager, Technical Lead | Until deletion + 30 days | Encrypted at rest |
| Password hashes | AWS RDS | Technical Lead only | Until deletion | bcrypt, never stored plaintext |
| API keys | AWS RDS (hashed) | Technical Lead | Until rotation/deletion | Only hash stored |
| Billing info | Stripe only | Operations Manager | Per Stripe's retention | MIR does not store card numbers |
| Incident submissions (pre-pub) | AWS RDS | Operations Manager, Technical Lead | 90 days if rejected | Includes submitter reference |
| Published incidents | AWS RDS | Public (read) | Indefinitely | Submitter reference removed |
| API query logs | AWS CloudWatch | Technical Lead | 90 days | Auto-delete configured |
| CLI telemetry | AWS S3 (aggregated) | Technical Lead | 12 months | Anonymized before storage |
| Provider data | AWS RDS + provider portal | Technical Lead, BD Director | Per license agreement | Provider-specific filtering |

---

## 6. Cross-References

- **Terms of Service:** `06_Terms_of_Service_Template.md`
- **Data retention and deletion in incident pipeline:** `../09_Operations/09_Inventory_Management_System.md`
- **Security measures protecting the data:** `../09_Operations/05_Technology_Stack_and_Infrastructure.md`
- **GDPR and regulatory compliance checklist:** `11_Regulatory_Compliance_Checklist.md`
- **Data breach response:** `12_Risk_and_Liability_Assessment.md`
- **Vendor data processing agreements:** `03_Supply_Chain_and_Vendor_Management.md` (referenced in Operations)
