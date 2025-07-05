# MIR Intellectual Property Strategy

**Organization:** Model Incident Registry (MIR)
**Document:** 10-05 Intellectual Property Strategy
**Version:** 1.0
**Date:** March 2026
**Owner:** Executive Director / Legal Counsel

---

## Table of Contents

1. [IP Strategy Overview](#1-ip-strategy-overview)
2. [What MIR Owns](#2-what-mir-owns)
3. [Open Source Strategy](#3-open-source-strategy)
4. [Data IP and License Strategy](#4-data-ip-and-license-strategy)
5. [Trademark Strategy](#5-trademark-strategy)
6. [Copyright Protection](#6-copyright-protection)
7. [Contributor Agreements](#7-contributor-agreements)
8. [Employee and Contractor IP Assignments](#8-employee-and-contractor-ip-assignments)
9. [Third-Party IP Handling](#9-third-party-ip-handling)
10. [IP Enforcement](#10-ip-enforcement)
11. [Cross-References](#11-cross-references)

---

## 1. IP Strategy Overview

MIR's IP strategy balances two goals that can feel in tension: being genuinely open (which is required for community trust and the mission) while protecting the assets that make MIR sustainable (the brand, the data, and the platform).

**The core principle:** The CLI tool and incident data are open. The brand, the curated database as a compiled work, and MIR's revenue-generating platform features are protected.

This is the same model used by successful open source organizations: the Linux Foundation releases the Linux kernel under GPL but protects the Linux trademark. The Apache Software Foundation releases code under Apache 2.0 but controls the Apache brand.

**What's open:**
- CLI tool source code: Apache 2.0
- Incident registry data: CC-BY-SA 4.0
- Taxonomy and classification methodology: CC-BY-SA 4.0
- Research papers co-authored by MIR staff: standard academic licensing with open access preprints

**What's protected:**
- "MIR" and "Model Incident Registry" trademarks
- MIR logo and visual identity
- The registry database as a compiled work (copyright in the selection and arrangement)
- Proprietary API features (query optimization, quality scoring algorithms)
- Provider licensing terms and data sharing agreements

---

## 2. What MIR Owns

### Assets MIR Will Create

| Asset | Type | Open or Protected | License |
|-------|------|------------------|---------|
| CLI tool (code) | Software | Open | Apache 2.0 |
| API server (code) | Software | Protected (may open later) | Internal / AGPL if open |
| Incident database (data) | Database | Open | CC-BY-SA 4.0 |
| Taxonomy | Data/Methodology | Open | CC-BY-SA 4.0 |
| Quality scoring algorithm | Algorithm / Trade secret | Protected | Internal |
| MIR brand marks | Trademark | Protected | Registered trademark |
| Website content | Copyright | Protected | All rights reserved |
| Research publications | Copyright | Academic | Per journal / open access |
| Provider data feeds | Contract right | Protected | Per licensing agreement |

### IP Created by Employees and Contractors

All IP created by MIR employees in the scope of their employment belongs to MIR, Inc. This is the standard "work for hire" doctrine for employees.

For contractors: IP assignment is not automatic. Require a written IP assignment agreement in every contractor contract before work begins. See Section 8.

---

## 3. Open Source Strategy

### Why Apache 2.0 for the CLI Tool

Apache 2.0 is the right choice for the CLI because:
- It's permissive: enterprises can use the CLI without GPL contamination concerns
- It includes a patent license grant, which is important for an organization in the AI space where patent risk exists
- It's compatible with most other open source licenses

**Practical implication:** Anyone can fork the MIR CLI and create a modified version. They don't have to contribute back. This is fine — forks that improve on the CLI are net positive for the ecosystem, and serious improvements usually get contributed back anyway.

What they cannot do: use the MIR trademark in a way that implies their fork is the official MIR CLI.

### The API Server Decision

The API server is not currently planned for public release. Arguments for keeping it private:
- Prevents a well-funded organization from taking the code and running a competing registry
- Allows MIR to maintain operational control over the infrastructure quality

Arguments for open-sourcing it:
- Transparency: shows the registry process is auditable
- Community trust: "trust but verify" culture in security/safety communities
- Community contributions: others can identify bugs and security issues

**Current decision:** Keep the API server private until Year 2, then reassess. If open-sourced, use AGPL v3 to require modifications to be open-sourced.

### Open Source Community Engagement

MIR maintains its public repos on GitHub under the `mir-registry` organization. Community engagement practices:
- Respond to Issues within 5 business days
- Weekly review of open pull requests (Technical Lead)
- Clear CONTRIBUTING.md with contribution guidelines
- Public roadmap (what's being worked on and what's planned)
- Avoid "open source theater" — don't pretend to be open if major decisions happen behind closed doors

---

## 4. Data IP and License Strategy

### The Compilation Copyright

Even though individual incident records may not have sufficient originality for copyright protection (factual information is generally not copyrightable), the database as a whole is protected as a compilation copyright. MIR holds the copyright in the selection, organization, and arrangement of the incident data.

This means:
- Individual facts from incidents can be freely copied
- The database schema, classification system, and organized collection are protected
- Large-scale copying of the database (scraping the full dataset) without the CC-BY-SA license is potentially an infringement

**Note:** Database copyright is stronger in the EU (Database Directive) than in the US. In the US, the compilation copyright requires originality in selection and arrangement, which MIR's taxonomy and quality system provides.

### CC-BY-SA and the ShareAlike Implication

The most important feature of CC-BY-SA is the ShareAlike (SA) clause. If someone takes MIR's incident data and creates a derivative database, that database must also be released under CC-BY-SA 4.0 or a compatible license.

This means:
- A competitor can't take MIR's open data and sell it as a proprietary dataset
- Research papers using the data must credit MIR but don't have to be CC-licensed (papers are transformative use, not derivative works of the database)
- Provider-specific data exports under licensing agreements are separate — they're governed by the licensing contract, not CC-BY-SA

### Provider Data in the Registry

When a provider licenses MIR data about their models, they're accessing data that MIR has compiled from community submissions. The provider doesn't own the underlying incident reports — submitters do (subject to the Terms of Service governing their submission). MIR licenses the compiled, structured, value-added version of that data to providers.

This is why the data licensing agreement is carefully worded to license the compiled database to providers, while preserving submitter anonymity and not implying that providers can control what gets published.

---

## 5. Trademark Strategy

### Marks to Register

**Priority 1 (file immediately on incorporation):**
- "MIR" — word mark, USPTO Class 42 (scientific and technological services)
- "Model Incident Registry" — word mark, USPTO Class 42

**Priority 2 (file after logo is finalized):**
- MIR logo — design mark, Class 42

### International Registration

Year 1: US-only. Year 2-3: file under the Madrid System for:
- EU (EUIPO) — critical for EU expansion
- UK — post-Brexit separate filing
- Canada — if Canadian community grows

Madrid System filing: ~$1,000-3,000 per jurisdiction.

### Trademark Usage Policy

MIR publishes a Trademark Usage Policy (public document on website) covering:
- When third parties can use the MIR name and logo (e.g., "Built with MIR API" is fine; "MIR for Healthcare" is not without approval)
- Nominative fair use (it's fine to refer to MIR by name in articles, papers, criticism)
- What's prohibited (suggesting your product is endorsed by MIR, using the marks in domain names without approval, claiming your fork is the official MIR tool)

### Monitoring

Use trademark monitoring services (Thomson CompuMark, Corsearch, or free alternatives like Google Alerts for brand name monitoring) to catch:
- New trademark applications that conflict with MIR's marks
- Domain name registrations that could be cybersquatting
- Uses of "MIR" or "Model Incident Registry" that violate the usage policy

---

## 6. Copyright Protection

### Automatic Copyright

Copyright attaches automatically to original works MIR creates:
- Website content (articles, documentation, reports)
- Research publications
- Database schema and design
- Original visual design elements

No registration required for copyright to exist. However, US copyright registration is required to sue for statutory damages (up to $150,000 per willful infringement) and attorney's fees. Register key original works, especially the taxonomy documentation and quarterly reports, with the US Copyright Office.

### Copyright Notices

All published materials should carry: "Copyright [year] Model Incident Registry, Inc."

Website footer, published reports, and documentation should include the copyright notice.

---

## 7. Contributor Agreements

### Contributor License Agreement (CLA)

Every external contributor to MIR's public code repositories must sign a CLA before their pull request is merged.

**CLA terms (summary):**
- Contributor grants MIR a perpetual, irrevocable, worldwide, royalty-free license to use, reproduce, modify, and distribute the contribution
- Contributor grants MIR the right to sublicense the contribution under any license MIR chooses (including proprietary licenses, if MIR decides to add a commercial version)
- Contributor confirms they have the right to grant this license (e.g., they own the IP and it's not their employer's)
- Contributor confirms the contribution is their original work or that they have appropriate rights to contribute it

**CLA enforcement:**
- CLA Assistant GitHub App: automatically prompts new contributors to sign before merge
- CLAs stored in a dedicated Google Drive folder, indexed by GitHub username and date

**Why CLA (not just DCO):**
- A Developer Certificate of Origin (DCO) is simpler but doesn't give MIR the right to relicense contributions
- The CLA gives MIR maximum flexibility to change the license in the future (important if MIR ever creates a commercial version of anything)

### Incident Submission Terms

Contributors who submit incidents via the CLI tool or API are not contributing code — they're submitting data. The incident submission terms (in the Terms of Service) govern their contribution:
- They grant MIR a perpetual, irrevocable license to publish, use, and sublicense the incident data
- MIR will anonymize their identity in the published record
- They represent that the submission is accurate to the best of their knowledge
- They're not granting MIR the right to reveal their identity

---

## 8. Employee and Contractor IP Assignments

### Employees

Every MIR employee agreement includes an IP assignment clause. All work created by employees within the scope of their employment belongs to MIR.

"Scope of employment" is interpreted broadly: anything related to the registry, AI incident tracking, or MIR's mission created during employment belongs to MIR. Personal projects clearly unrelated to MIR's work are excluded.

**Moonlighting policy:** Employees may work on personal projects outside MIR hours, but must disclose any project that:
- Uses skills or knowledge directly related to MIR's work
- Could compete with MIR
- Uses MIR resources (even marginally)

### Contractors

IP assignment for contractors is not automatic — it requires explicit contractual language. Every contractor agreement must include:

"Contractor assigns to MIR, Inc. all right, title, and interest in any work product created pursuant to this Agreement, including all intellectual property rights. To the extent any work product constitutes 'work made for hire' under the Copyright Act, it is work made for hire. To the extent it does not, Contractor hereby irrevocably assigns all rights to MIR, Inc."

Do not engage contractors without this clause in a signed agreement. Pre-formation work (before the organization exists) should be assigned in writing as soon as the organization is formed.

---

## 9. Third-Party IP Handling

### Handling Submitted Incidents

Incident submitters describe model behavior using their own words. These descriptions have some copyright protection. MIR's Terms of Service obtain a license to this content that allows publication. The published incident record is a transformation of the submission (structured, classified, anonymized) — it's not a verbatim copy of the submitter's description.

**Risk:** A submitter who posts a detailed incident description on a public blog and then submits it to MIR hasn't waived their blog copyright. The Terms of Service handle this by having submitters represent that they have the right to license the content.

### Open Source Dependencies

Before using any third-party open source library:
1. Check its license (Technical Lead responsible)
2. Confirm it's compatible with the license of the code where it's being used
3. If it's GPL-licensed and you're embedding it in the CLI: the CLI must be GPL-licensed too (unless the dependency can be linked dynamically). Avoid GPL dependencies in distributed components.

Maintain a NOTICES file in each repo listing third-party licenses.

---

## 10. IP Enforcement

### Our Approach

MIR is not a litigious organization. Our preferred response to IP issues is:
1. Contact the infringer directly (friendly, non-threatening first)
2. Give them a chance to correct the issue
3. Escalate to cease-and-desist letter if they don't respond
4. Litigation is a last resort, only for clear willful infringement causing significant harm

### Priority Enforcement Scenarios

**Scenario 1: Commercial competitor misuses MIR trademark**
A company launches a service called "MIR AI Registry" using our mark without permission.
Response: Cease-and-desist letter from legal counsel within 10 days.

**Scenario 2: Someone scrapes the full database and sells it as a proprietary dataset**
Response: Contact them with CC-BY-SA license requirements. If they refuse: DMCA takedown and potential litigation (compilation copyright infringement).

**Scenario 3: A provider accuses MIR of copyright infringement for publishing incident descriptions**
Response: Review the specific incident(s), confirm our Terms of Service apply, engage legal counsel, review whether the description is sufficiently transformed. This risk is low given our submission terms.

---

## 11. Cross-References

- **Licensing types (Apache 2.0, CC-BY-SA):** `03_Licensing_and_Permits_Checklist.md`
- **Trademark registration in formation checklist:** `02_Formation_Checklist.md`
- **Terms of Service (submitter license, user license):** `06_Terms_of_Service_Template.md`
- **Employment agreements (IP assignment):** `09_Employment_Law_Considerations.md`
- **Provider licensing (data use rights):** `08_Contract_Templates_Overview.md`
- **Risk of IP disputes:** `12_Risk_and_Liability_Assessment.md`
