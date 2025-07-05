# MIR Insurance Requirements

**Organization:** Model Incident Registry (MIR)
**Document:** 10-04 Insurance Requirements
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager / Executive Director

---

## Table of Contents

1. [Insurance Overview](#1-insurance-overview)
2. [Directors and Officers Liability](#2-directors-and-officers-liability)
3. [Cyber Liability Insurance](#3-cyber-liability-insurance)
4. [General Liability](#4-general-liability)
5. [Employment Practices Liability](#5-employment-practices-liability)
6. [Professional Liability (Errors and Omissions)](#6-professional-liability-errors-and-omissions)
7. [Workers Compensation](#7-workers-compensation)
8. [Additional Considerations](#8-additional-considerations)
9. [Insurance Procurement Process](#9-insurance-procurement-process)
10. [Cross-References](#10-cross-references)

---

## 1. Insurance Overview

MIR requires insurance coverage appropriate for a small, remote-first, technology-focused non-profit. The primary risk areas are:
- Board and officer liability (governance decisions)
- Data breach (handling incident data, API keys)
- Disputes about registry content accuracy
- Employment practices (remote workforce)

**Priority order for Year 1:**
1. D&O (required to recruit board members)
2. Cyber Liability (required given data handling)
3. General Liability (baseline requirement)
4. Employment Practices Liability (as soon as first employee)

**Total estimated Year 1 premium:** $7,000-18,000/year

**Insurance broker recommendation:** Work with a broker specializing in non-profit technology organizations. Recommended brokers: Nonprofits Insurance Alliance (NIA), Philadelphia Insurance Companies (PHLY), or Chubb's non-profit division.

---

## 2. Directors and Officers Liability

### Why It's Non-Negotiable

No experienced professional will serve on MIR's board without D&O insurance. Without it, board members face personal financial liability for decisions made in their governance role. This is true even when the board member acts in good faith.

D&O coverage is the single most important insurance for a non-profit. Get this before recruiting any board member.

### What It Covers

**Directors and Officers (D&O) insurance covers:**
- Legal defense costs for claims against board members and officers
- Settlements and judgments arising from alleged wrongful acts in their governance roles
- Claims from employees, regulators, donors, creditors, or third parties

**Common claims types for AI-adjacent non-profits:**
- Allegations of breach of fiduciary duty (misuse of funds, conflict of interest)
- Employment discrimination claims against officer decisions
- Regulatory investigations (IRS audit, state attorney general inquiry)
- Disputes with major donors or grantors over use of funds

**What D&O does NOT typically cover:**
- Criminal acts (no coverage for intentional fraud or criminal violations)
- Known claims (anything you knew about before the policy inception)
- Bodily injury or property damage (covered by General Liability)

### Coverage Specifications

**Recommended coverage:**
- Policy type: Non-profit D&O (separate from any commercial D&O)
- Limit: $2M-5M per claim
- Employment Practices Liability (EPL): $1M-2M (can be bundled with D&O)
- Side A DIC: include if available — covers individual directors if the organization cannot indemnify them
- Retroactive date: set to the organization's founding date

**Annual premium estimate:** $2,000-5,000 for a small non-profit ($2M limit)

### Key Policy Terms to Review

- **Conduct exclusions:** Most policies exclude coverage for dishonest or fraudulent acts. Make sure the policy uses an "adjudicated conduct" standard — coverage applies unless a court has actually found the conduct was fraudulent (not just alleged).
- **Insured vs. insured exclusion:** Some policies exclude claims by one insured party against another (e.g., the organization suing an officer). Negotiate to minimize this exclusion.
- **Definition of "wrongful act":** Confirm the definition covers employment-related claims, not just traditional governance claims.

---

## 3. Cyber Liability Insurance

### Why MIR Needs It

MIR handles:
- API keys from enterprise subscribers (sensitive credentials)
- Contributor account information (email addresses, API keys)
- Provider data under licensing agreements (confidential business information)
- The incident database itself (which contains information about AI model failures)

A breach of any of these systems creates legal exposure, notification obligations, and reputational damage. Cyber insurance funds the response.

### What It Covers

**First-party cyber coverage (your own losses):**
- Data breach investigation and forensics
- Notification costs (required by law to notify affected individuals)
- Credit monitoring services for affected individuals
- Public relations and crisis management
- Business interruption from a cyber event

**Third-party cyber coverage (claims from others):**
- Legal defense if a subscriber, provider, or user sues following a breach
- Settlements and judgments
- Regulatory fines and penalties (some policies, not all — check)

**Ransomware:** Most modern cyber policies cover ransomware response, including decision support on whether to pay and coverage of the ransom itself (if paying is deemed appropriate — MIR's preference is never to pay, but coverage is good to have).

### Coverage Specifications

**Recommended coverage:**
- Limit: $2M-5M (adequate for Year 1-3 scale; revisit at Year 3)
- Retention (deductible): $10,000-25,000 (lower is better, higher premiums)
- Incident response hotline: 24/7 access to incident response attorneys and forensic firms
- Network Security Liability: Yes
- Privacy Liability: Yes
- Regulatory Defense: Yes

**Annual premium estimate:** $2,000-8,000 depending on annual revenue, data volume, and security posture

### Security Requirements Insurers Will Ask About

Before quoting, cyber insurers review security controls. Be prepared to document:
- Multi-factor authentication on all admin systems (have this in place before applying)
- Endpoint encryption (laptops must have full disk encryption)
- Patch management process (systems patched within 30 days of critical patch release)
- Backup and recovery (as documented in the BCP)
- Employee security training (annual minimum)
- Vendor access controls (SOC 2 review of critical vendors)

MIR's planned security posture (all admin MFA, encrypted laptops, automated patches, documented backups) should qualify for standard cyber rates.

---

## 4. General Liability

### What It Covers

General Liability (GL) covers bodily injury and property damage claims. For a remote-only organization, the exposure is limited:
- If MIR hosts a conference or event, GL covers injury to attendees
- If an employee works from a client's office and damages property, GL covers it
- Third-party injury on any property MIR leases (not applicable without an office)

GL is a standard "you need some" policy even for remote orgs. Many event venues and grant funders require proof of GL coverage.

**Annual premium estimate:** $500-1,500 for a small remote-only non-profit

**Recommended coverage:**
- Occurrence limit: $1M per occurrence, $2M aggregate
- Bundle with a BOP (Business Owner's Policy) if the insurer offers one — bundles GL with property coverage for a discount

---

## 5. Employment Practices Liability

### What It Covers

EPL insurance covers claims from employees (and sometimes applicants) alleging:
- Discrimination (age, race, gender, disability, etc.)
- Harassment (sexual or otherwise)
- Wrongful termination
- Wage and hour violations (less commonly)
- Retaliation

### Why It Matters for Remote Teams

Remote teams face unique EPL exposure: employees across multiple states with different employment laws, reduced visibility into workplace behavior, and the ambiguity of at-will employment in a mission-driven context (people sometimes challenge non-renewals as mission-related retaliation).

EPL can be bundled with D&O for cost efficiency. If bundled, confirm the EPL limit is separate from the D&O limit (not shared).

**Annual premium estimate:** Bundled with D&O, $500-2,000 additional

---

## 6. Professional Liability (Errors and Omissions)

### The Specific Risk for MIR

MIR classifies and publishes incident reports about AI models. A provider could argue that a misclassified incident or an incorrect severity rating caused them economic harm (loss of customers, damaged reputation). This is a professional liability claim.

### What E&O Covers

- Legal defense costs for claims that MIR's services (registry operations, classification) were negligently performed
- Settlements and judgments for covered claims

### Is This Required for MIR?

The risk is real but manageable through:
- Strong incident challenge and dispute process (providers can correct the record)
- Transparent methodology (published classification guidelines)
- Terms of Service disclaimers (see `06_Terms_of_Service_Template.md`)
- Data accuracy protocols

**Decision:** E&O is recommended but not required in Year 1. Revisit when provider licensing revenue exceeds $500K/year or if MIR receives a credible legal threat.

**Annual premium estimate if purchased:** $3,000-8,000 for $2M coverage

---

## 7. Workers Compensation

### Requirement

Required in almost every US state for employees. Covers medical expenses and lost wages for work-related injuries.

For remote employees, workers comp applies to injuries that occur while working (including home offices). The risk is lower than a physical workplace, but the legal requirement doesn't go away.

**How to handle:** Gusto (MIR's payroll processor) can add workers comp through their partners (Pie Insurance, AP Intego) with automatic premium payments based on payroll. This is the simplest approach for a small team.

**Annual premium estimate:** $500-2,000 depending on payroll and state classifications

---

## 8. Additional Considerations

### Umbrella / Excess Liability

An umbrella policy sits on top of GL, D&O, and EPL to provide additional coverage once primary limits are exhausted. Recommended in Year 2-3 once MIR has significant assets to protect.

**Cost:** $1,000-3,000/year for $5M umbrella

### Event Insurance

If MIR hosts a conference, summit, or large in-person event: purchase event insurance specific to that event. Most GL policies have limited event coverage.

### Key Person Life Insurance

Once MIR is fully operational and dependent on specific staff, consider key person life insurance on the ED and Technical Lead. This pays the organization if a key employee dies, funding the cost of finding and onboarding a replacement.

Not required in Year 1 but worth considering in Year 2.

---

## 9. Insurance Procurement Process

**Year 1 procurement:**

1. Contact 2-3 brokers specializing in non-profit technology organizations
2. Complete applications for D&O + EPL bundle, Cyber, and GL
3. Compare quotes on: premium, retention/deductible, coverage limits, key exclusions, insurer financial strength (A.M. Best rating of A or better)
4. ED and Operations Manager review and select
5. Bind coverage — confirm effective date is before any board meeting or operations begin

**Annual renewal:**

1. Operations Manager pulls current policies from Google Drive 90 days before renewal
2. Review: have there been any claims? Any significant changes in operations? New employees in new states?
3. Broker shops the renewal against competitors if premium increased > 15%
4. Bind renewal at least 30 days before expiration

**Claims:**

1. Any potential claim or circumstance that might give rise to a claim must be reported to the insurer as soon as possible — even if you're not sure
2. Do not admit liability, make any statements, or settle anything without consulting the insurer first
3. Engage legal counsel before responding to any formal legal demand

---

## 10. Cross-References

- **Formation checklist (timing of insurance procurement):** `02_Formation_Checklist.md`
- **Risk assessment (full risk landscape):** `12_Risk_and_Liability_Assessment.md`
- **Business continuity (operational risks):** `../09_Operations/10_Business_Continuity_Plan.md`
- **Terms of Service (liability disclaimers):** `06_Terms_of_Service_Template.md`
- **Employment law (EPL context):** `09_Employment_Law_Considerations.md`
