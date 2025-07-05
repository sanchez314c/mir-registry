# MIR Contract Templates Overview

**Organization:** Model Incident Registry (MIR)
**Document:** 10-08 Contract Templates Overview
**Version:** 1.0
**Date:** March 2026
**Owner:** Legal Counsel / Executive Director

---

## Table of Contents

1. [Contract Framework Overview](#1-contract-framework-overview)
2. [Contract 1: Master Data Licensing Agreement (Provider)](#2-contract-1-master-data-licensing-agreement)
3. [Contract 2: Enterprise API Subscription Agreement](#3-contract-2-enterprise-api-subscription-agreement)
4. [Contract 3: Research Partnership Agreement](#4-contract-3-research-partnership-agreement)
5. [Contract 4: Contributor License Agreement (CLA)](#5-contract-4-contributor-license-agreement)
6. [Contract 5: Employment Agreement](#6-contract-5-employment-agreement)
7. [Contract 6: Independent Contractor Agreement](#7-contract-6-independent-contractor-agreement)
8. [Contract 7: Grant Subcontract / Fiscal Sponsorship Agreement](#8-contract-7-grant-subcontract)
9. [Contract Execution and Storage](#9-contract-execution-and-storage)
10. [Cross-References](#10-cross-references)

---

## 1. Contract Framework Overview

MIR uses seven standard contract templates. Every contract executed by MIR should be based on one of these templates, with deviations reviewed and approved by legal counsel and the ED before signing.

**Golden rule:** Do not sign a contract that deviates significantly from these templates without legal counsel review. The most dangerous contract is the one someone else drafted without MIR's counsel reviewing it.

**Contract authority matrix:**

| Contract Type | Signing Authority | Legal Review Required |
|--------------|------------------|-----------------------|
| Data Licensing Agreement (any tier) | Executive Director | Yes |
| Enterprise API Agreement (Enterprise tier) | Executive Director | For first-time or non-standard |
| Enterprise API Agreement (Starter/Pro) | BD Director | No (standard self-serve) |
| Research Partnership | Executive Director | Yes |
| Employment Agreement | Executive Director | For first hire; standard thereafter |
| Independent Contractor (over $10K) | Executive Director | Yes |
| Independent Contractor (under $10K) | Operations Manager | No |
| Grant Agreements | Executive Director | Yes |

---

## 2. Contract 1: Master Data Licensing Agreement (Provider)

### Purpose

Governs the relationship between MIR and a licensed AI model provider. This is the most complex and highest-stakes contract MIR signs.

### Key Provisions

**Grant of license (from MIR to provider):**
MIR grants the provider a limited, non-exclusive, non-transferable license to access the incident database through the API, filtered to incidents attributed to provider's models. The license is for internal business purposes only (research, product improvement, regulatory compliance) and does not authorize redistribution.

**Grant of license (from provider to MIR):**
Provider grants MIR the right to publish incidents attributed to provider's models in the public registry, subject to MIR's classification methodology and the incident challenge process.

**Data accuracy and challenge process:**
Provider may submit formal challenges to incident classifications through the vendor portal. MIR will review within 30 days and issue a determination. Provider acknowledges that MIR's determination is final and that incidents will not be removed from the public record, only corrected or annotated.

**Vendor response:**
Standard tier and above: provider may submit official responses to incidents through the vendor portal. Responses are published alongside incidents within 24 hours of MIR review.

**Confidentiality:**
MIR agrees to keep provider's identity as a licensed partner confidential until the provider consents to public disclosure. Provider agrees to keep non-public MIR business information (pricing, methodology details) confidential.

**Data ownership:**
All incident data in the registry is owned by MIR or its contributors, not by the provider. Provider's licensing fee purchases access rights, not data ownership.

**Term and renewal:**
12-month initial term. Auto-renews unless either party provides 60 days' written notice before renewal date.

**Termination for cause:**
Either party may terminate for material breach (30-day cure period) or insolvency.

**What terminates MIR's license to publish:**
Only a successful incident challenge process can result in corrections. Provider cannot unilaterally require MIR to unpublish incidents by terminating the agreement — incidents remain in the public record.

**Governing law:** Delaware. Arbitration for disputes over $25K (reduces litigation risk for both sides).

### Key Negotiation Points to Expect

Providers will typically push for:
- Broader challenge rights (want to have more say in classification outcomes)
- Confidentiality around their participation (acceptable; announce only with consent)
- Most favored nation (MFN) pricing (generally acceptable)
- Limits on which incidents can be published (not acceptable — this is the core of MIR's independence)
- Ability to preview incidents before publication (limited acceptable version: early notification, not veto)

MIR will not agree to:
- Provider veto power over incident publication
- Exclusivity in any market or category
- Revenue share with providers (would create a conflict of interest)

---

## 3. Contract 2: Enterprise API Subscription Agreement

### Purpose

Governs enterprise API subscriptions for companies at the Professional and Enterprise tiers. (Starter and Professional tiers can be governed by the online Terms of Service and a click-through agreement; Enterprise tier gets a signed agreement.)

### Key Provisions

**Service level agreement:**
For Enterprise tier: 99.9% monthly uptime for core API endpoints. Downtime credits per the SLA schedule. Exclusions: scheduled maintenance, force majeure, actions caused by subscriber.

**API usage rights:**
Non-exclusive, non-transferable right to access the API for subscriber's internal business purposes. No redistribution of data. No building a competing registry.

**Data use:**
Subscriber may cache API responses for up to 90 days. Subscriber may use incident data in internal reports and dashboards. Attribution required for any external use per CC-BY-SA 4.0.

**Security obligations:**
Subscriber agrees to protect API keys, notify MIR of suspected compromise, and not share keys with unauthorized parties.

**Fees and payment:**
Monthly or annual payment in advance. No refunds except as required by law. Price changes with 60-day notice.

**Term:**
Month-to-month (Starter, Professional) or annual (Enterprise). Enterprise may negotiate multi-year at a discount.

**Termination:**
Either party with 30 days' notice. MIR may terminate immediately for material breach (non-payment after 30-day cure, misuse, security violation).

**Limitation of liability:**
MIR's liability capped at 3 months of fees paid. No consequential damages. (Enterprise subscribers will push back on this — negotiate the cap up to annual fees for Enterprise tier.)

---

## 4. Contract 3: Research Partnership Agreement

### Purpose

Governs research partnerships where MIR provides data access in exchange for research funding and co-authorship.

### Key Provisions

**Data access grant:**
MIR grants the research institution read-only access to the incident database for the stated research purposes only. Access is non-exclusive, non-transferable. Data may not be shared with third parties without MIR written approval.

**Research scope:**
Describes the specific research questions and methodologies. Changes to research scope require written amendment.

**Funding:**
Research institution pays MIR (or, in some structures, MIR pays the institution for their contribution). Payment schedule, amounts, and conditions for milestone-based payments.

**Publications:**
All publications using MIR data must acknowledge MIR: "Data from the Model Incident Registry (mir-registry.org), used under the CC-BY-SA 4.0 license."

Co-authorship: MIR staff who make intellectual contributions meeting ICMJE authorship criteria (conception, data analysis, manuscript writing/revision) shall be offered co-authorship. MIR does not require co-authorship merely for data provision.

**Pre-publication review:**
MIR has a 30-day pre-publication review right for factual accuracy only (not content approval or suppression). Researcher is not obligated to change anything; MIR may request a factual correction note if we believe there's an error.

**IP:**
Research outputs (papers, code, models) belong to the research institution. MIR retains ownership of the incident database. MIR has the right to reference and cite published research.

**Data use at partnership end:**
Research institution will delete or return the MIR data at the end of the partnership. Published research that includes MIR data in analyzed/aggregate form may retain that data for research replication purposes.

**Term:**
Defined in the agreement (typically 1-3 years). May be renewed by mutual agreement.

---

## 5. Contract 4: Contributor License Agreement (CLA)

### Purpose

Obtains a license from external code contributors to use their contributions in MIR's codebase.

### Key Provisions (Simplified CLA)

"I hereby grant to Model Incident Registry, Inc. a perpetual, worldwide, non-exclusive, royalty-free, irrevocable license to reproduce, modify, prepare derivative works of, publicly display, publicly perform, sublicense, and distribute my contributions and such derivative works.

I represent that I am legally entitled to grant this license. If my employer(s) has rights to intellectual property that I create that includes my contributions, I represent that I have received permission to make contributions on behalf of that employer.

I understand and agree that MIR may use my contribution under any terms MIR chooses."

**Implementation:** CLA Assistant GitHub App enforces this. Contributors agree once per account. Agreement is stored by CLA Assistant with timestamp and GitHub username.

---

## 6. Contract 5: Employment Agreement

### Purpose

Governs the relationship between MIR and full-time employees.

### Key Provisions

**At-will employment:**
Employment is at-will (either party can terminate at any time for any lawful reason, unless otherwise required by applicable state law). MIR provides 2 weeks' notice of termination without cause for employees who have been with MIR for 6+ months.

**Compensation:**
Salary, pay frequency, and eligibility for annual performance bonuses as described in the Compensation Plan.

**Benefits:**
Health insurance, dental, vision, SIMPLE IRA (after 6 months), professional development budget, home office stipend, PTO policy.

**Intellectual property assignment:**
All work created within the scope of employment belongs to MIR. Assignment is perpetual and irrevocable. Excludes: personal projects clearly unrelated to MIR's mission, started before employment, and not using MIR resources.

**Confidentiality:**
Employee agrees to maintain confidentiality of MIR's non-public business information, provider relationships, user data, and trade secrets during and after employment.

**Non-solicitation:**
For 12 months after separation, employee will not solicit MIR's employees or customers. (Not a non-compete — MIR does not restrict employees' ability to work in the AI field.)

**Dispute resolution:**
Governed by the law of the employee's state of residence for employment-related matters (varies by state). Note: some states (California, Minnesota) prohibit mandatory arbitration for employment disputes.

---

## 7. Contract 6: Independent Contractor Agreement

### Purpose

Governs the relationship between MIR and independent contractors (not employees).

### Key Provisions

**Independent contractor status:**
Contractor is not an employee. Contractor is responsible for their own taxes, benefits, and business expenses. No employment relationship is created.

**Scope of work:**
Attached Statement of Work defines deliverables, timeline, and fees.

**Payment:**
Per the Statement of Work. MIR issues 1099 for contractors paid over $600/year.

**IP assignment:**
All work product is assigned to MIR. (See IP Strategy for why this must be explicit.) Work product becomes MIR property on creation, not just upon payment.

**Confidentiality:**
Same as employee confidentiality clause.

**No conflicting obligations:**
Contractor represents they have no obligations to a third party that would prevent them from performing under this agreement.

**Termination:**
Either party may terminate with 14 days' notice. MIR pays for work completed to termination date.

---

## 8. Contract 7: Grant Subcontract / Fiscal Sponsorship Agreement

### Purpose

Two scenarios: (1) MIR receives a grant and subcontracts part of the work to a university or research institution; (2) MIR operates under a fiscal sponsor while awaiting IRS determination.

### Grant Subcontract Key Provisions

**Scope and deliverables:**
Describes the specific work being performed by the subcontractor, aligned with the prime grant agreement.

**Budget:**
Detailed budget for subcontract work. Any changes require MIR approval.

**Compliance:**
Subcontractor agrees to comply with all terms of the prime grant agreement that flow down to subcontractors (federal regulations apply here if it's a federal grant — Uniform Guidance 2 CFR 200 provisions).

**Reporting:**
Subcontractor provides progress and financial reports on the same schedule as MIR's reports to the funder.

**Audit rights:**
Funder's audit rights flow down to the subcontractor. MIR has the right to audit subcontractor's records related to grant expenditures.

### Fiscal Sponsorship Key Provisions (if using a fiscal sponsor)

**Relationship:**
MIR operates as a project of [Fiscal Sponsor Name]. Fiscal sponsor has ultimate legal and financial responsibility. MIR has operational control within agreed parameters.

**Funds:**
All funds raised in MIR's name pass through the fiscal sponsor's accounts. Fiscal sponsor retains [5-15]% as an administrative fee.

**Transition:**
When MIR obtains its own 501(c)(3) determination, fiscal sponsor agrees to transfer remaining funds and grant agreements to MIR, Inc.

---

## 9. Contract Execution and Storage

### Execution

All contracts are executed via DocuSign (for formal, signed agreements). The Operations Manager manages the DocuSign account.

**Execution process:**
1. Final reviewed draft uploaded to DocuSign
2. Signatories identified per the contract authority matrix above
3. DocuSign sends signature requests
4. Once all parties have signed, executed copy is automatically stored in DocuSign and shared with Operations Manager
5. Operations Manager saves copy to Google Drive: Operations / Vendor Contracts / [Entity Name] / [Contract Type]

### Storage

| Contract Type | Primary Storage | Backup |
|--------------|----------------|--------|
| Data Licensing Agreements | Google Drive: Legal / Provider Contracts | DocuSign |
| Enterprise API Agreements | Google Drive: Legal / Enterprise Contracts | DocuSign |
| Research Partnerships | Google Drive: Legal / Research Contracts | DocuSign |
| Employment Agreements | Google Drive: HR / Confidential | DocuSign |
| Contractor Agreements | Google Drive: Legal / Contractor Agreements | DocuSign |
| Grant Agreements | Google Drive: Grants / [Funder Name] | DocuSign |

### Renewal Tracking

Operations Manager maintains a contract calendar in Google Sheets with:
- Contract type and counterparty
- Effective date
- Expiration date
- Auto-renewal terms
- 90-day advance notice reminder set

---

## 10. Cross-References

- **IP provisions in contracts:** `05_Intellectual_Property_Strategy.md`
- **Terms of Service (online, click-through):** `06_Terms_of_Service_Template.md`
- **Privacy provisions in contracts:** `07_Privacy_Policy_Template.md`
- **Employment law context:** `09_Employment_Law_Considerations.md`
- **Sales proposals that lead to contracts:** `../08_Sales_Strategy/05_Proposal_and_Quote_Templates.md`
- **Risk of contract breach:** `12_Risk_and_Liability_Assessment.md`
