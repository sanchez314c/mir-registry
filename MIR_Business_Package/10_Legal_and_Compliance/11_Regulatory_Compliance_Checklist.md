# MIR Regulatory Compliance Checklist

**Organization:** Model Incident Registry (MIR)
**Document:** 10-11 Regulatory Compliance Checklist
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager / Legal Counsel

---

## Table of Contents

1. [Compliance Framework Overview](#1-compliance-framework-overview)
2. [Non-Profit Regulatory Compliance](#2-non-profit-regulatory-compliance)
3. [Data Privacy Compliance](#3-data-privacy-compliance)
4. [Open Source and Software Compliance](#4-open-source-and-software-compliance)
5. [AI-Specific Regulatory Landscape](#5-ai-specific-regulatory-landscape)
6. [Employment Regulatory Compliance](#6-employment-regulatory-compliance)
7. [Financial Regulatory Compliance](#7-financial-regulatory-compliance)
8. [Security and Data Breach Requirements](#8-security-and-data-breach-requirements)
9. [Compliance Calendar](#9-compliance-calendar)
10. [Compliance Monitoring Process](#10-compliance-monitoring-process)
11. [Cross-References](#11-cross-references)

---

## 1. Compliance Framework Overview

MIR operates in a regulatory environment shaped by:
- US non-profit law (federal and state)
- Data privacy law (US state laws, GDPR if EU-facing)
- Open source and software law
- Emerging AI regulation (EU AI Act, US Executive Order on AI)
- Employment law (multi-state)

No single staff member can track all of this. Compliance ownership is distributed:
- **Operations Manager:** Annual filings, licensing renewals, data breach procedures
- **Technical Lead:** Security compliance, open source license compliance, infrastructure security
- **Executive Director:** Non-profit governance, major regulatory decisions, legal counsel relationship
- **Legal Counsel:** Advice on all of the above, manages anything complex

This checklist tracks the active compliance items. It's not a legal opinion — get counsel involved for anything complex.

---

## 2. Non-Profit Regulatory Compliance

### Federal (IRS)

| Requirement | Frequency | Status | Owner |
|------------|-----------|--------|-------|
| Form 990 / 990-EZ / 990-N filing | Annual (due May 15) | Track | Accountant + ED |
| Form 941 payroll tax return | Quarterly | Track | Gusto (automated) |
| Form 940 FUTA return | Annual (Jan 31) | Track | Gusto (automated) |
| W-2 distribution to employees | Annual (Jan 31) | Track | Gusto (automated) |
| 1099 distribution to contractors | Annual (Jan 31) | Track | Operations Manager |
| UBTI analysis (Form 990-T if applicable) | Annual | Track | Accountant |
| Annual board meeting and minutes | At least 2x per year | Track | ED |
| Conflict of interest policy renewals | Annual | Track | ED |

### State (Delaware - Incorporation State)

| Requirement | Frequency | Due Date | Status | Owner |
|------------|-----------|---------|--------|-------|
| Annual Report + franchise fee | Annual | March 1 | Track | Operations Manager |
| Registered agent maintenance | Continuous | Per contract | Track | Operations Manager |

### State (Employment States)

For each state where MIR employs staff:

| Requirement | States Affected | Frequency | Owner |
|------------|----------------|-----------|-------|
| Foreign non-profit registration | All employment states | One-time + annual renewal | Operations Manager |
| State income tax withholding registration | All employment states | One-time | Operations Manager |
| State unemployment insurance (SUTA) | All employment states | Quarterly | Gusto (automated) |
| State disability insurance | CA, NJ, NY, HI, WA, MA | Quarterly | Gusto (automated) |
| State paid family leave program | CA, NY, WA, MA, CO, CT, OR | Quarterly | Gusto (automated) |

### Charitable Solicitation Registration

| State | Status | Annual Renewal | Owner |
|-------|--------|---------------|-------|
| California | Register | Annual | Operations Manager |
| New York | Register | Annual | Operations Manager |
| Florida | Register | Annual | Operations Manager |
| Illinois | Register | Annual | Operations Manager |
| Pennsylvania | Register | Annual | Operations Manager |
| Virginia | Register | Annual | Operations Manager |
| Washington | Register | Annual | Operations Manager |
| Massachusetts | Register | Annual | Operations Manager |
| Texas | Register | Annual | Operations Manager |
| [Add states as MIR expands] | | | |

---

## 3. Data Privacy Compliance

### GDPR (EU General Data Protection Regulation)

**Applicability:** If MIR collects any personal data from EU residents (including CLI telemetry, API users, website visitors), GDPR applies regardless of MIR's US location.

**Current status:** MIR collects minimal EU data. As the registry grows, EU exposure grows.

| Requirement | Status | Owner |
|------------|--------|-------|
| Privacy Policy with GDPR disclosures | Draft (see template) | Legal Counsel |
| Legal basis for each processing activity documented | To do | Legal Counsel |
| Data Processing Agreements with all vendors | To do for each vendor | Operations Manager |
| Data Subject Request process (access, deletion, portability) | Process defined in SOP | Operations Manager |
| Data breach notification procedure (72 hours to supervisory authority) | Defined in BCP | Technical Lead + ED |
| Article 27 EU representative appointed | Required before active EU marketing | ED |
| Standard Contractual Clauses for data transfers to US | Required for EU data in US systems | Legal Counsel |
| Privacy impact assessment for high-risk processing | Assess when processing EU data | Legal Counsel |

**Action items before active EU marketing:**
1. Appoint an Article 27 EU representative
2. Ensure all vendor DPAs are in place
3. Review Privacy Policy with EU counsel
4. Implement cookie consent banner if using analytics cookies

### US State Privacy Laws

| Law | Applicability | Key Requirements | Status |
|-----|--------------|-----------------|--------|
| CCPA (California) | If MIR has CA revenue > $25M, 100K+ consumers, or 50%+ revenue from selling data — likely not triggered in Year 1-2 | Right to know, delete, opt-out of sale | Monitor |
| CPRA (CA amendment) | Effective 2023, same thresholds | Sensitive personal information category | Monitor |
| Virginia VCDPA | Effective 2023, applies to 100K+ VA consumers | Similar to CCPA | Monitor |
| Colorado, CT, TX, FL | Various effective dates, similar to CCPA | Opt-out rights, data minimization | Monitor |

**Practical approach:** Build a privacy-respecting product from the start (don't collect what you don't need), keep a data inventory, and scale compliance as MIR's data processing grows.

### CAN-SPAM (Email Marketing)

All marketing emails must:
- Not have deceptive subject lines
- Include MIR's physical address (registered agent address is acceptable for remote orgs)
- Include a clear unsubscribe mechanism
- Honor unsubscribe requests within 10 business days

Transactional emails (receipts, submission confirmations) don't have the same requirements but shouldn't be used as a loophole for marketing content.

### COPPA (Children's Online Privacy)

MIR's services are not directed to children under 13. Include a statement in the Privacy Policy. If MIR ever creates any child-oriented features or programs, COPPA compliance would require significant additional steps.

---

## 4. Open Source and Software Compliance

| Requirement | Status | Owner |
|------------|--------|-------|
| Apache 2.0 LICENSE file in CLI repo | Ensure at launch | Technical Lead |
| Copyright notices in all source files | Ensure at launch | Technical Lead |
| NOTICE file for third-party Apache 2.0 dependencies | Ensure at launch | Technical Lead |
| License compatibility review for all dependencies | Before each release | Technical Lead |
| CLA enforcement via CLA Assistant | Set up at launch | Technical Lead |
| Trademark usage policy published | Before public launch | ED |
| CLA records stored (indexed by GitHub username) | Ongoing | Technical Lead |

### DMCA Compliance

If MIR hosts any user-contributed content (incident descriptions are user-contributed), MIR should:
- Designate a DMCA agent and register with the US Copyright Office ($6, one-time)
- Publish a DMCA policy on the website
- Implement a DMCA takedown notice and counter-notice process

**Likelihood of receiving a DMCA notice:** Low. Incident descriptions are typically factual and brief. But the registration is cheap and provides legal protection.

---

## 5. AI-Specific Regulatory Landscape

MIR doesn't develop or deploy AI models — it runs a registry about AI model behavior. However, the regulatory landscape for AI affects MIR in several ways.

### EU AI Act (Effective 2026 and beyond)

**Direct applicability to MIR:** MIR is not a provider, deployer, or importer of AI systems under the EU AI Act definition. The registry is documentation infrastructure, not an AI system itself.

**Indirect applicability:** The EU AI Act creates an obligation for providers of high-risk AI systems to maintain technical documentation and record serious incidents. MIR's registry is exactly the kind of infrastructure that satisfies this requirement. This creates a business opportunity (providers need MIR to be compliant) but not a compliance obligation on MIR itself.

**Monitoring:** The EU AI Act's specific incident reporting requirements are being finalized. MIR should monitor the implementing acts and the work of the EU AI Office to ensure the registry format is compatible with regulatory documentation requirements.

### US Executive Order on AI Safety (October 2023)

The US EO on AI established requirements for AI developers including:
- Reporting safety-relevant information to the US government
- Red-teaming requirements for frontier models

**MIR's role:** MIR can be part of the infrastructure that satisfies red-teaming and incident documentation requirements. This is a business development angle (see Key Accounts strategy for NIST), not a compliance obligation on MIR.

### NIST AI Risk Management Framework

NIST's AI RMF provides a voluntary framework for managing AI risk. MIR's incident taxonomy should be compatible with the NIST RMF's risk categories. This compatibility enhances MIR's credibility with enterprise customers who use NIST frameworks.

**Action:** Review the NIST AI RMF and confirm MIR's taxonomy aligns with its risk categories. Document the alignment for enterprise sales.

### Future Regulation to Watch

- **US Federal AI Legislation:** Congress has introduced multiple AI bills. Monitor for any that would mandate incident reporting or registries — this would be a major tailwind for MIR.
- **SEC Disclosure Rules for AI:** The SEC has been considering AI-related disclosure requirements for public companies. If implemented, these could drive enterprise demand for MIR's quality data as part of investor disclosure.
- **FTC AI Guidance:** The FTC has authority over deceptive AI practices. Their guidance on AI system disclosures could affect what enterprise customers need from MIR.

---

## 6. Employment Regulatory Compliance

| Requirement | Frequency | Owner |
|------------|-----------|-------|
| I-9 Employment Eligibility Verification for each new hire | At hire | Operations Manager |
| E-Verify (voluntary) | At hire | Operations Manager |
| Equal Employment Opportunity poster (if 15+ employees) | Ongoing | Operations Manager |
| FMLA poster (if 50+ employees) | When applicable | Operations Manager |
| State-specific workplace posters | Per state | Operations Manager |
| Annual EEO-1 report (if 100+ employees OR federal contractor) | Annual | Not applicable in Year 1-2 |
| OSHA compliance (General Duty Clause applies to remote workers) | Ongoing | ED |
| ADA reasonable accommodation process | When requested | ED + Legal Counsel |
| Workers' compensation insurance | Ongoing | Operations Manager |

---

## 7. Financial Regulatory Compliance

| Requirement | Frequency | Owner |
|------------|-----------|-------|
| Annual financial review by independent CPA (recommended) | Annual | ED + Accountant |
| Annual audit by independent CPA (required by many foundations for grants > $750K) | When grant thresholds are reached | ED + Accountant |
| Restricted fund tracking (for restricted gifts) | Ongoing | Operations Manager |
| Document retention policy enforcement | Ongoing | Operations Manager |
| Expense report and reimbursement policy enforcement | Ongoing | Operations Manager |

### Payment Card Industry (PCI) Compliance

MIR does not store cardholder data — Stripe handles all payment card processing and is PCI-compliant. MIR's obligations under PCI are minimal: don't store cardholder data, use Stripe's hosted checkout or Elements where possible, and complete Stripe's annual SAQ (Self-Assessment Questionnaire) if required.

---

## 8. Security and Data Breach Requirements

### Data Breach Notification Laws

If MIR experiences a data breach involving personal information of US residents, most states require notification:

**Federal baseline:** There is no single comprehensive federal data breach notification law (as of 2026), but various federal laws have sector-specific requirements.

**State breach notification laws:** All 50 states, DC, and US territories have breach notification laws. Key requirements:
- Notify affected individuals "without unreasonable delay" (most states)
- Notify state attorney general (many states)
- Content requirements vary: type of data exposed, when breach occurred, what's being done

**GDPR breach notification:**
- 72 hours to notify the relevant supervisory authority after discovering a breach
- Without "undue delay" notify affected individuals if high risk to their rights and freedoms

### MIR's Breach Response Procedure

If a breach is discovered:

1. **Hour 1:** Technical Lead isolates affected systems, notifies ED
2. **Hours 1-4:** Technical Lead assesses scope (what data was exposed? How many individuals? EU residents?)
3. **Hours 4-8:** ED engages legal counsel and cyber insurance carrier
4. **Hours 8-24:** Forensic assessment of breach (if significant, engage a forensic firm via cyber insurance)
5. **Day 1-3:** Legal counsel advises on notification obligations based on jurisdictions and data types
6. **Day 1-72:** If EU personal data is involved, notify supervisory authority within 72 hours (this is hard — must start immediately)
7. **Week 1-4:** Individual notifications per legal requirements
8. **Within 30 days:** Post-incident review; update security procedures

**What constitutes a breach for MIR:**
- Unauthorized access to the database with personal information (account emails, API keys)
- Unauthorized access to provider confidential data
- Accidental publication of PII in an incident record
- Ransomware or similar attacks that compromise data availability

**What is NOT a breach (though still an incident):**
- API outage with no data exposure
- Classification error in a published incident (no personal data involved)
- Loss of a staff laptop (potentially a breach if it had unencrypted personal data — enforce full disk encryption)

---

## 9. Compliance Calendar

| Month | Task | Owner |
|-------|------|-------|
| January | W-2s and 1099s issued; review charitable solicitation registration renewals | Operations Manager |
| February | Annual security audit report reviewed | Technical Lead + ED |
| March | Delaware annual report filed; conflict of interest policies renewed | Operations Manager |
| April | Q1 payroll taxes confirmed; state charitable solicitation renewals (most) | Operations Manager |
| May | Form 990 filed (or extension requested) | Accountant + ED |
| June | Board meeting; review compliance calendar for the year | ED |
| July | Q2 payroll taxes confirmed | Gusto (automated) |
| August | Mid-year financial review; assess grant reporting obligations | Operations Manager + Accountant |
| September | CLA and license compliance review | Technical Lead |
| October | Q3 payroll taxes confirmed | Gusto (automated) |
| November | 990 due (if extension); review open source dependency licenses | Accountant; Technical Lead |
| December | Year-end financial close; board meeting; annual review of all policies | Operations Manager + ED |

---

## 10. Compliance Monitoring Process

### Monthly

Operations Manager checks:
- Any state compliance renewal deadlines in next 30 days
- Payroll taxes processed correctly (spot-check Gusto reports)
- Data breach incidents (zero is the target — confirm the monitoring dashboard shows no anomalies)

### Quarterly

Technical Lead and Operations Manager review:
- Open source license compliance (Dependabot alerts resolved? License check passing in CI?)
- API security: any security alerts, unauthorized access attempts, unusual query patterns?
- CLA compliance: new contributors since last quarter — all have CLAs?

### Annually

Legal Counsel and ED review:
- Full compliance calendar for the coming year
- Any new regulations that have taken effect (CPRA, new state privacy laws, EU AI Act implementing rules)
- Non-profit governance: board composition, conflicts of interest, compensation review
- Insurance coverage adequacy
- IP portfolio: any new trademarks to file? Any enforcement issues?

---

## 11. Cross-References

- **Formation and initial compliance:** `02_Formation_Checklist.md`
- **Licensing requirements:** `03_Licensing_and_Permits_Checklist.md`
- **Insurance requirements:** `04_Insurance_Requirements.md`
- **Privacy Policy (GDPR, CCPA compliance):** `07_Privacy_Policy_Template.md`
- **Tax compliance:** `10_Tax_Strategy_Overview.md`
- **Security and breach response (infrastructure):** `../09_Operations/10_Business_Continuity_Plan.md`
- **Employment law state-by-state:** `09_Employment_Law_Considerations.md`
- **Risk assessment:** `12_Risk_and_Liability_Assessment.md`
