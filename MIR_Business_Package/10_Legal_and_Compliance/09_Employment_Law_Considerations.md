# MIR Employment Law Considerations

**Organization:** Model Incident Registry (MIR)
**Document:** 10-09 Employment Law Considerations
**Version:** 1.0
**Date:** March 2026
**Owner:** Executive Director / Operations Manager / Legal Counsel

---

## Table of Contents

1. [Overview: Remote Employment Complexity](#1-overview-remote-employment-complexity)
2. [Employee vs Independent Contractor Classification](#2-employee-vs-independent-contractor-classification)
3. [State Employment Law by Location](#3-state-employment-law-by-location)
4. [Non-Profit Employment Specifics](#4-non-profit-employment-specifics)
5. [Hiring Practices and Anti-Discrimination](#5-hiring-practices-and-anti-discrimination)
6. [Compensation and Benefits Requirements](#6-compensation-and-benefits-requirements)
7. [Leave Policies](#7-leave-policies)
8. [Termination and Separation](#8-termination-and-separation)
9. [Remote Work Policies](#9-remote-work-policies)
10. [HR Records and Documentation](#10-hr-records-and-documentation)
11. [Cross-References](#11-cross-references)

---

## 1. Overview: Remote Employment Complexity

Employment law is state-level in the US. A fully remote organization that hires in multiple states faces compliance obligations in every state where employees live and work.

This is a real operational challenge. Before hiring anyone in a new state, MIR must:
1. Register as a foreign employer in that state (see Formation Checklist)
2. Review that state's specific employment law requirements (minimum wage, leave laws, termination requirements)
3. Set up state payroll tax registration and withholding
4. Adjust the employment agreement if required by that state's law (California and New York have notable requirements)

The simplest approach in Year 1: hire in as few states as possible. If the founding team is in 2-3 states, that's manageable. Expanding to 10 states requires significantly more HR infrastructure.

**Employment counsel note:** MIR should retain employment counsel in any state where it hires more than 3 employees. A national non-profit employment attorney can advise on multi-state issues; state-specific questions benefit from local counsel.

---

## 2. Employee vs Independent Contractor Classification

### Why This Matters

Misclassifying an employee as an independent contractor creates:
- Back taxes (employer's share of FICA, unemployment taxes)
- Back benefits (if the "contractor" would have qualified for benefits)
- Penalties from federal and state agencies
- Private claims from the worker

### The Tests

Different tests apply in different contexts. Key ones:

**IRS Common Law Test:** Focuses on behavioral control (does MIR control how the work is done?), financial control (does MIR control the business aspects?), and type of relationship (permanency, benefits, written contract). The more MIR controls, the more employee-like the relationship.

**ABC Test (California, Massachusetts, and some other states):** A worker is an employee UNLESS all three of the following are true:
- A) Worker is free from control and direction in performing work
- B) Work is outside the usual course of the business
- C) Worker is customarily engaged in an independently established trade, occupation, or business

For MIR, a software developer doing core API work would fail the "B" prong (it's within MIR's usual business) and would be an employee under California law.

### Practical Rules for MIR

**Use contractors for:**
- One-time, project-based work (design a logo, write a specific document, audit a codebase)
- Work that is clearly outside MIR's core operations
- Work with someone who has multiple other clients and runs their own business

**Hire as employees:**
- Ongoing roles (Technical Lead, BD Director)
- Anyone working primarily on MIR's core mission work
- Anyone you want to give benefits to
- Anyone working primarily for MIR (not multiple clients)

**The safest rule:** If you're not sure, classify as an employee.

---

## 3. State Employment Law by Location

This section covers the most likely states where MIR staff will be located. Laws change frequently — verify current requirements before hiring.

### California

California is the most employee-protective state. Key requirements:

- **Minimum wage:** $16/hour statewide (2024); some cities are higher (San Francisco: $18.67/hour)
- **Overtime:** Non-exempt employees get overtime (1.5x) after 8 hours/day AND 40 hours/week. CA overtime is daily, not just weekly.
- **Meal and rest breaks:** 30-minute unpaid meal break after 5 hours, 10-minute paid rest break every 4 hours.
- **Pay stubs:** Detailed pay stubs required listing all rate(s) of pay, gross wages, all deductions, etc.
- **Final paycheck:** Must be provided immediately upon termination for involuntary separations.
- **Sick leave:** Accrued at 1 hour per 30 hours worked, usable after 90 days. CA employers must provide at least 40 hours of paid sick leave annually.
- **Non-compete agreements:** Unenforceable in California. MIR's employment agreement should not include a non-compete clause for CA employees.
- **Mandatory arbitration:** CA prohibits mandatory arbitration of FEHA (employment discrimination) claims. Must use opt-in language only.
- **Pay transparency:** For companies with 15+ employees, must include pay scale in job postings.

**Action:** Before hiring any CA employee, have the employment agreement reviewed by CA employment counsel.

### New York

- **Minimum wage:** $16/hour in NYC, $16/hour statewide (2024). Check current rate.
- **Overtime:** Federal standard (40 hours/week) plus NY-specific rules
- **Paid Family Leave (NYPFL):** NY requires paid family leave. Premium funded through employee payroll deduction. MIR must register and withhold.
- **Sick leave:** NYC requires 40 hours paid sick leave. NY statewide: 40-56 hours depending on employer size.
- **Non-compete:** NY significantly restricted non-compete agreements for all workers in 2024. Review with counsel.
- **Final paycheck:** Next regular payday.
- **WARN Act:** NY has stricter WARN act requirements than federal (90 days notice for mass layoffs vs 60 days federal).

### Washington State

- **Minimum wage:** $16.28/hour statewide (2024); Seattle and other cities higher
- **Sick leave:** Accrues at 1 hour per 40 hours worked. No waiting period to use.
- **Paid Family and Medical Leave (PFML):** State-run program. Both employer and employee contribute premiums.
- **Non-compete:** Enforceable only for employees earning above a threshold (~$100K in 2024).

### Massachusetts

- **Minimum wage:** $15/hour
- **Paid Family and Medical Leave (PFMLA):** State-run program with employer and employee contributions.
- **Sick leave:** Accrues at 1 hour per 30 hours worked. Up to 40 hours.
- **Non-compete:** Enforceable but limited: must be provided with the offer of employment (not at start date), must be reasonable in scope, employer must provide "garden leave" (continued pay) during the non-compete period if enforceable.

### Texas

- **Minimum wage:** $7.25/hour (federal minimum — one of the few states that didn't exceed it)
- **At-will employment:** Strong at-will state. Termination is generally straightforward with no cause required.
- **No mandatory paid sick leave:** Austin and Dallas tried to require it, but state law preempts local ordinances. No statewide requirement.
- **Non-compete:** Enforceable if it meets specific requirements (ancillary to an otherwise enforceable agreement, limited in time and geography, protects a legitimate business interest).

---

## 4. Non-Profit Employment Specifics

### Exempt Purposes and Compensation

As a 501(c)(3), MIR must pay "reasonable compensation" — meaning compensation that would be approved by a disinterested board for comparable services. If compensation is excessive, it could be deemed "private inurement" and jeopardize tax-exempt status.

**Practical implication:** Board approval (by disinterested members) is required for ED compensation and any other officer compensation disclosed in the Form 990. Document the process: note that the board reviewed market comparables and determined compensation is reasonable.

**Market comparables to use:** Non-profit technology organizations, AI policy organizations, research institutions. Not for-profit tech companies (different market).

### Form 990 Disclosure

The Form 990 (annual IRS filing for non-profits) requires disclosure of:
- Compensation for the 5 highest-paid employees earning over $100K
- Compensation for all directors, trustees, key employees, and highest-compensated employees
- Business transactions between MIR and any of the above

This information is public. Staff should be aware their compensation will appear on the publicly filed 990. This is standard practice for 501(c)(3) organizations.

### Volunteers

MIR may use volunteers for community contributions, events, and advisory roles. Key rules:
- True volunteers cannot be compensated beyond expense reimbursement
- If a "volunteer" does the same work as a paid employee, there's risk of misclassification
- Volunteers must sign a volunteer agreement and a liability waiver for any in-person activities

---

## 5. Hiring Practices and Anti-Discrimination

### Federal Anti-Discrimination Laws

MIR must comply with:
- **Title VII:** No discrimination based on race, color, religion, sex, national origin
- **ADEA:** No discrimination based on age (40+) for employers with 20+ employees
- **ADA:** Reasonable accommodations for qualified individuals with disabilities (employers with 15+ employees)
- **GINA:** No discrimination based on genetic information
- **Equal Pay Act:** Equal pay for equal work regardless of sex

As a small employer (under 15 employees), some federal laws don't apply. But state anti-discrimination laws often have lower thresholds and broader protections. Follow the most protective standard.

### Job Posting Best Practices

- Include pay range in job postings (required in CA, CO, NY, WA for applicable employers; best practice everywhere)
- Avoid requirements that screen out protected classes (don't require "culture fit" without definition, don't list non-essential physical requirements)
- Use inclusive language (avoid gendered terms, jargon that skews toward specific groups)
- Apply consistent criteria across all candidates for the same role

### Interview Practices

Do not ask about:
- Age or date of birth
- Race, national origin, or citizenship status (may ask if work authorization is required)
- Marital status, family plans, or pregnancy
- Disabilities or health conditions (may describe the job's physical requirements and ask if candidate can perform them with reasonable accommodation)
- Religion or religious practices
- Criminal history (depending on state — some states have "ban the box" laws)
- Salary history (banned in many states and cities)

Do ask about:
- Relevant experience, skills, and accomplishments
- Work style and collaboration approach
- Specific technical capabilities
- Availability and work authorization

### Background Checks

If MIR runs background checks (recommended for staff with access to financial systems or sensitive data):
- Get written authorization from the candidate
- Use a compliant third-party CRA (Consumer Reporting Agency)
- Follow FCRA (Fair Credit Reporting Act) adverse action procedures if denying employment based on the check
- Check state-specific rules ("ban the box" laws in some states require background checks only after a conditional offer)

---

## 6. Compensation and Benefits Requirements

### Minimum Wage

All non-exempt employees must be paid at least the applicable minimum wage (federal or state, whichever is higher). MIR's expected salaries far exceed minimum wage, but document the analysis for any part-time or hourly roles.

### Overtime

MIR's professional staff are likely "exempt" from overtime under the FLSA executive, administrative, or professional exemptions (must meet both the salary test — over $684/week — and the duties test). Confirm exemption classification with employment counsel for each role.

### Pay Frequency

Most states require payment at least twice monthly. Check state-specific rules for any state where MIR hires.

### Benefits Required vs Discretionary

**Required (varies by state and size):**
- Workers' compensation insurance
- Unemployment insurance (employer pays, employee doesn't — but must register)
- State disability insurance (some states: CA, NJ, NY, HI, WA, MA)
- Paid sick leave (many states)
- State-specific paid family leave (CA, NY, WA, MA, CO, OR, CT, and growing)

**Discretionary (MIR choices):**
- Health insurance (not legally required for employers under 50 employees — MIR offers as a benefit)
- SIMPLE IRA (not required — MIR offers as a benefit)
- Professional development budget (not required — MIR offers as a benefit)
- PTO (not required at federal level — state rules on vacation pay-out at termination vary; CA treats accrued vacation as wages)

---

## 7. Leave Policies

### FMLA (Federal)

Applies to employers with 50+ employees. MIR is unlikely to trigger FMLA until well into Year 3. However, model policies after FMLA principles.

### State Leave Laws

Many states have their own paid family and medical leave programs. When hiring in a new state, research and register:
- California: CFRA + SDI + PFL
- New York: NYPFL
- Washington: PFML
- Massachusetts: PFMLA
- Colorado, Connecticut, Oregon: also have programs

Registration and premium withholding are required before the first paycheck.

### MIR's Discretionary Leave Policy

**PTO:** 20 days per year (accrued at 1.67 days/month). Unused PTO rolls over up to 30 days total. On separation, accrued PTO is paid out in CA and a few other states (verify by state).

**Sick leave:** 5 days per year, separate from PTO. No rollover. Not paid out on separation.

**Parental leave:** 8 weeks fully paid for any parent (birth, adoption, or foster placement), in addition to any state-mandated paid leave.

**Bereavement:** Up to 5 days paid for immediate family.

---

## 8. Termination and Separation

### At-Will Employment

MIR employees are at-will in all states that allow it (all except Montana, which requires "good cause" after a probationary period). At-will means either party can end the employment at any time for any lawful reason.

**Documentation practice even in at-will states:** Document performance issues through the performance review process. While documentation isn't legally required for at-will termination, it protects against claims that the termination was discriminatory.

### Final Paycheck Timing

State rules vary widely:

| State | Involuntary Termination | Voluntary Resignation |
|-------|------------------------|----------------------|
| California | Immediately | 72 hours (or next payday if >72 hours notice) |
| New York | Next regular payday | Next regular payday |
| Texas | Within 6 days | Next regular payday |
| Washington | End of pay period | Next regular payday |
| Massachusetts | That day | Next regular payday |

Gusto (MIR's payroll processor) can generate off-cycle payroll for final paychecks.

### Separation Agreements

For any termination where MIR pays severance, or where there's any risk of a discrimination claim, use a separation agreement and general release. Key provisions:
- Release of all known and unknown claims
- ADEA-specific requirements: 21 days to consider (45 days if group termination), 7-day revocation period, specific ADEA language
- Ongoing confidentiality obligations
- Return of company property

Have any separation agreement reviewed by employment counsel before issuing.

### WARN Act

Federal WARN Act requires 60 days' notice for mass layoffs (100+ employees — not applicable to MIR). State WARN acts may have lower thresholds. CA WARN Act applies to employers with 75+ employees. NY WARN Act applies to 50+ employees.

---

## 9. Remote Work Policies

### Remote Work Agreement

Every employee should sign a Remote Work Agreement covering:
- Designated workspace requirements (safe, private, appropriate for handling sensitive information)
- Equipment (provided by MIR per the equipment policy)
- Availability hours (flexible, but expected to overlap at least 4 hours with core team hours)
- Expense reimbursement (monthly stipend, home office setup)
- Safety responsibility (employee is responsible for maintaining a safe home workspace)
- Visits to client or partner offices (subject to normal business travel policy)

### Tax Nexus

When MIR has employees in a state, it creates tax nexus in that state. This means:
- State income tax withholding for the employee
- State employer taxes (SUTA, etc.)
- Potentially, sales tax or business tax obligations for the organization itself

Track state-by-state exposure carefully. Add a new state only when there's a clear hiring need.

---

## 10. HR Records and Documentation

### Required Records

Federal and state law require maintaining certain employment records:

| Record | Retention Period |
|--------|----------------|
| I-9 Employment Eligibility Verification | 3 years from hire date or 1 year after separation, whichever is later |
| Payroll records | 4 years (federal FLSA) |
| EEOC / demographic records | 1 year after record creation |
| W-2 copies | 4 years |
| Application records (if not hired) | 1-2 years |
| Performance reviews | 3 years after separation |
| Separation agreements | 4+ years |
| Workers' compensation claims | 10 years (varies by state) |

### HR Records Storage

HR records are stored in Google Drive in a restricted-access folder. Only the ED and Operations Manager have access. No HR records are stored in the general team drive.

For employment agreements, I-9s, and performance documentation: physical backup in a secure location for critical records.

### I-9 Compliance

Every new hire requires an I-9 (Employment Eligibility Verification) within 3 days of starting. For remote employees:
- Physical inspection of original documents is traditionally required (not copies, not video review)
- **Post-COVID temporary rule (check current status):** DHS has periodically allowed remote document inspection. Confirm current rule with employment counsel.
- Authorized representatives can inspect documents on MIR's behalf for remote employees
- E-Verify: voluntary for most employers; required for federal contractors. MIR should consider enrolling for best practices.

---

## 11. Cross-References

- **Compensation structure and salaries:** `../08_Sales_Strategy/07_Sales_Compensation_Plan.md`
- **Employment agreement template:** `08_Contract_Templates_Overview.md`
- **State registration requirements for hiring:** `02_Formation_Checklist.md`
- **Insurance (D&O, EPL coverage):** `04_Insurance_Requirements.md`
- **Remote work equipment:** `../09_Operations/08_Facilities_and_Equipment_Plan.md`
- **Risk of misclassification and employment claims:** `12_Risk_and_Liability_Assessment.md`
