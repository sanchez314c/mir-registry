# MIR Licensing and Permits Checklist

**Organization:** Model Incident Registry (MIR)
**Document:** 10-03 Licensing and Permits Checklist
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager / Legal Counsel

---

## Table of Contents

1. [Overview](#1-overview)
2. [Business Registration and Licenses](#2-business-registration-and-licenses)
3. [Charitable Solicitation Registrations](#3-charitable-solicitation-registrations)
4. [Software and Open Source Licensing](#4-software-and-open-source-licensing)
5. [Data Licenses](#5-data-licenses)
6. [Intellectual Property Registrations](#6-intellectual-property-registrations)
7. [Export and International Compliance](#7-export-and-international-compliance)
8. [Compliance Maintenance Calendar](#8-compliance-maintenance-calendar)
9. [Cross-References](#9-cross-references)

---

## 1. Overview

MIR is a fully remote 501(c)(3) organization with no physical retail or manufacturing operations. Its licensing and permit obligations are primarily:
- Business registration in states where it has operations or employees
- Charitable solicitation registration in states where it accepts donations
- Open source software licensing for the CLI tool and server code
- Data licensing for the incident registry data
- Intellectual property protection (trademarks)

This document serves as the master checklist. The Operations Manager is responsible for tracking all renewals and ensuring filings are made on time.

---

## 2. Business Registration and Licenses

### Federal

| License / Registration | Status | Due Date | Owner |
|-----------------------|--------|---------|-------|
| EIN (Employer Identification Number) | Obtained at formation | N/A (permanent) | Operations Manager |
| 501(c)(3) IRS Determination | Obtained after Form 1023 | N/A (permanent unless revoked) | ED |
| Employer Tax Registration (Form 941) | Register when first employee hired | Quarterly tax deposits | Operations Manager |

### Delaware (State of Incorporation)

| Filing | Status | Due Date | Owner |
|--------|--------|---------|-------|
| Certificate of Incorporation | Filed at formation | N/A | Legal Counsel |
| Annual Report + Franchise Fee | Annual | March 1 each year | Operations Manager |
| Registered Agent on file | Maintained annually | Per registered agent contract | Operations Manager |

### State Registration for Remote Staff

MIR must register as a foreign non-profit (or equivalent) in any state where it has employees or significant operations. "Foreign" here means incorporated in another state (Delaware), not internationally.

As staff are hired, register in their home states:

| State | Trigger | Filing Type | Annual Fee | Status |
|-------|---------|------------|-----------|--------|
| California | Any CA-based employee | Foreign Non-Profit Registration | $30 + $20 annual | Register before hiring |
| New York | Any NY-based employee | Foreign Non-Profit Registration | $25 | Register before hiring |
| Texas | Any TX-based employee | Foreign Non-Profit Filing | Varies | Register before hiring |
| Washington | Any WA-based employee | Foreign Non-Profit Registration | $30 | Register before hiring |
| Massachusetts | Any MA-based employee | Foreign Non-Profit Registration | $15 | Register before hiring |

**Rule:** Before hiring any employee in a new state, confirm state registration requirements with the non-profit attorney or a compliance service (Harbor Compliance, CT Corporation, etc. — $100-300 per state).

### Local Business Licenses

Generally not required for a fully remote organization with no physical office. Exception: if MIR hosts events in a specific city/venue, may need a temporary event permit.

---

## 3. Charitable Solicitation Registrations

Most US states require non-profits to register before soliciting charitable contributions from state residents. MIR will solicit donations via its website (broadly) and via direct donor outreach.

### States Requiring Registration (priority list)

Register in these states before launching donation campaigns:

| State | Registration Threshold | Annual Filing | Status |
|-------|----------------------|--------------|--------|
| California | Any solicitation from CA residents | Annual renewal + financial report | Register Year 1 |
| New York | Any solicitation | Annual CHAR500 form | Register Year 1 |
| Florida | Any solicitation | Annual renewal | Register Year 1 |
| Illinois | Any solicitation | Annual renewal | Register Year 1 |
| Pennsylvania | Any solicitation | Annual BCO-10 form | Register Year 1 |
| Virginia | > $5,000 gross receipts from VA residents | Annual renewal | Register Year 1 |
| Washington | Any solicitation + > $25,000 gross | Annual renewal | Register Year 1 |
| Massachusetts | Any solicitation | Annual Form PC | Register Year 1 |
| Texas | Any solicitation | Annual renewal | Register Year 1 |
| Georgia | Any solicitation | Annual renewal | Year 2 |

**States without registration requirements (as of 2025):**
Delaware (home state — exempt), Iowa, Idaho, Indiana, Montana, Nebraska, Nevada, South Dakota, Vermont, Wyoming.

**Tool recommendation:** Harbor Compliance or Labyrinth (formerly Cogency Global) can manage multi-state charitable registration for $500-2,000/year. Strongly recommended over doing it manually.

### Unified Registration Statement

35+ states accept the URS (Unified Registration Statement) in lieu of state-specific forms. Use it where available to reduce paperwork.

### Donor Acknowledgment Requirements

For any charitable contribution over $250, MIR must provide a written contemporaneous acknowledgment. Required content:
- Name of organization
- Amount of cash contribution
- Description of non-cash contribution (if any)
- Statement that no goods or services were provided in exchange (or description and estimated value if quid pro quo)

Template: "Thank you for your contribution of $[amount] to Model Incident Registry, Inc. (EIN: [XX-XXXXXXX]), a 501(c)(3) tax-exempt organization. No goods or services were provided in exchange for your contribution. This letter serves as your official tax receipt."

---

## 4. Software and Open Source Licensing

### CLI Tool License: Apache 2.0

The MIR CLI tool (distributed via npm and PyPI) is released under the Apache License 2.0.

**Why Apache 2.0:**
- Permissive: users can use, modify, and distribute the CLI
- Patent protection: includes an explicit patent license grant, protecting contributors from patent claims
- Corporate-friendly: enterprises can use Apache 2.0 code without legal concern
- Compatible with GPL v3 (downstream), which matters if any dependencies are GPL-licensed

**Requirements:**
- Include `LICENSE` file in the repository and in the npm/PyPI package
- Include copyright notice: "Copyright [year] Model Incident Registry, Inc."
- Include NOTICE file if any Apache 2.0 dependencies require it
- Any modified versions distributed by third parties must carry the Apache 2.0 license

**Annual check:** Review all CLI dependencies for license compatibility. Remove any GPL-licensed dependencies that would require the CLI to be GPL-licensed.

### API Server License: MIT (Internal) or AGPL (if open-sourced)

The API server code is not currently planned for public release. If MIR decides to open-source the API server:
- MIT: maximally permissive, no copyleft
- AGPL v3: requires anyone deploying the API to release modifications under AGPL. This prevents commercial forks from using MIR's code to run a competing registry without contributing back.

**Recommendation if open-sourcing API:** AGPL v3 prevents a large provider from taking MIR's infrastructure code and running a competing registry. Discuss with legal counsel before release.

### Contributor License Agreement

All external contributors to MIR's public repositories must sign a CLA before their contributions can be merged. The CLA:
- Grants MIR a broad license to use, modify, and relicense their contributions
- Confirms the contributor has the right to grant this license
- Allows MIR to change the license in the future without re-contacting contributors

**CLA implementation:** Use CLA Assistant (GitHub app, free for open-source projects) to automatically prompt contributors. CLAs stored in a Google Drive folder per contributor.

---

## 5. Data Licenses

### Incident Registry Data: CC-BY-SA 4.0

The published incident registry data (the actual incident records, taxonomy, and statistics) is released under Creative Commons Attribution-ShareAlike 4.0 International.

**Why CC-BY-SA 4.0:**
- Attribution required: anyone using the data must credit MIR
- ShareAlike: if someone creates a derivative database or product from MIR's data, they must release it under the same or compatible license. This prevents commercial entities from building a proprietary competing registry on MIR's public data.
- The "SA" (ShareAlike) clause is the data equivalent of copyleft — it ensures the public data ecosystem stays open.

**Alternative considered: CC-BY 4.0 (without ShareAlike)**
More permissive, but allows a commercial competitor to use MIR's data to build a proprietary product. Rejected for this reason.

**Alternative considered: Open Data Commons Open Database License (ODbL)**
ODbL is specifically designed for databases (CC licenses aren't database-specific). It has similar ShareAlike provisions. Either ODbL or CC-BY-SA 4.0 is defensible. Legal counsel should advise.

**What CC-BY-SA covers:**
- Individual incident records
- Aggregate statistics
- Taxonomy and classification system

**What it doesn't cover:**
- MIR's software code (covered by Apache 2.0 / MIT)
- MIR's branding and trademarks
- Private data shared by providers under data licensing agreements

### Research Data Use Agreement

For research partners who receive full database access: a separate Research Data Use Agreement supplements the CC-BY-SA license. Key provisions:
- Data may only be used for the stated research purposes
- Data may not be shared with third parties without MIR's written approval
- Destruction or deletion of data upon project conclusion (copies should not be retained)

---

## 6. Intellectual Property Registrations

### Trademarks

| Mark | Classes | Filing Date | Status |
|------|---------|------------|--------|
| "MIR" (word mark) | Class 42 (technology services) | File at formation | Pending |
| "Model Incident Registry" (word mark) | Class 42 | File at formation | Pending |
| MIR logo | Class 42 | File after logo is finalized | Pending |

**Timeline:** USPTO trademark registration typically takes 12-18 months from filing to registration. The intent-to-use (ITU) application allows filing before the marks are in commercial use.

**International trademark:** Consider Madrid System filing for EU and UK protection if EU expansion is planned for Year 3. Cost: $1,000-3,000 per jurisdiction.

### Domain Names

Secure all relevant domains at formation:

| Domain | Purpose | Status |
|--------|---------|--------|
| mir-registry.org | Primary website | Secure at formation |
| mir-registry.com | Redirect to .org | Secure at formation |
| modelincidentregistry.org | Redirect to primary | Secure at formation |
| modelincidentregistry.com | Redirect to primary | Secure at formation |
| mir-registry.eu | EU expansion (future) | Secure now, use later |

Cost: ~$15-25/year per domain.

---

## 7. Export and International Compliance

### GDPR (EU)

If MIR collects any data from EU residents (including CLI telemetry), GDPR applies. See `07_Privacy_Policy_Template.md` for full compliance approach.

**Minimum requirements before any EU data collection:**
- Privacy Policy with GDPR-required disclosures
- Data Processing Agreements with all vendors who handle EU personal data
- Legal basis for any data collection (consent, legitimate interests, etc.)
- Data Subject Access Request process
- Data Breach notification process (72-hour notification to supervisory authority)

**Standard Contractual Clauses (SCCs):** Required for transferring EU personal data to US systems. Include in vendor agreements where applicable.

### CCPA (California)

If MIR has more than $25M revenue, 100,000+ consumers, or derives 50%+ of revenue from selling personal data: full CCPA compliance required. MIR is unlikely to trigger this threshold in Year 1-2, but privacy policy should be CCPA-friendly from the start.

### Export Controls (EAR / ITAR)

Not applicable to MIR's primary activities (incident registry data, open source CLI tool). However, if MIR ever develops or distributes AI models or certain cryptographic software, export control review would be needed. Flag for legal review if this situation arises.

---

## 8. Compliance Maintenance Calendar

Operations Manager maintains this calendar. Set calendar reminders 30 days before each deadline.

| Deadline | Item | Owner |
|----------|------|-------|
| January 31 | W-2s issued to employees, 1099s to contractors | Operations Manager |
| March 1 | Delaware Annual Report + franchise fee | Operations Manager |
| March 15 | State tax filings (if applicable) | Accountant |
| April 15 | Confirm multi-state charitable registration renewals (most are spring deadlines) | Operations Manager |
| May 15 | IRS Form 990 due | Accountant + ED |
| Ongoing | Charitable solicitation renewals (vary by state — track in compliance calendar) | Operations Manager |
| Ongoing | Board member conflict of interest policy re-signature (annually) | ED |
| Ongoing | Trademark renewal (10 years from registration, with maintenance filings at 5-6 years) | Legal Counsel |
| Ongoing | CLA tracking for new contributors | Technical Lead |

---

## 9. Cross-References

- **Entity formation steps:** `02_Formation_Checklist.md`
- **IP strategy and ownership:** `05_Intellectual_Property_Strategy.md`
- **Privacy and data compliance:** `07_Privacy_Policy_Template.md`
- **Tax compliance and 501(c)(3) maintenance:** `10_Tax_Strategy_Overview.md`
- **Full regulatory compliance checklist:** `11_Regulatory_Compliance_Checklist.md`
- **Risk assessment for non-compliance:** `12_Risk_and_Liability_Assessment.md`
