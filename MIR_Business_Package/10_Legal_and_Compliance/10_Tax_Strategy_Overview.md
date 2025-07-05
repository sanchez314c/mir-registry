# MIR Tax Strategy Overview

**Organization:** Model Incident Registry (MIR)
**Document:** 10-10 Tax Strategy Overview
**Version:** 1.0
**Date:** March 2026
**Owner:** Executive Director / Accountant / Legal Counsel

---

## Table of Contents

1. [501(c)(3) Tax Exemption Basics](#1-501c3-tax-exemption-basics)
2. [Related vs Unrelated Business Income](#2-related-vs-unrelated-business-income)
3. [State Income Tax Exemption](#3-state-income-tax-exemption)
4. [Sales Tax Considerations](#4-sales-tax-considerations)
5. [Payroll Taxes](#5-payroll-taxes)
6. [Donor Deductibility](#6-donor-deductibility)
7. [Annual 990 Filing Strategy](#7-annual-990-filing-strategy)
8. [Jeopardizing Investments and Private Benefit](#8-jeopardizing-investments-and-private-benefit)
9. [International Tax Considerations](#9-international-tax-considerations)
10. [Tax Planning Calendar](#10-tax-planning-calendar)
11. [Cross-References](#11-cross-references)

---

## 1. 501(c)(3) Tax Exemption Basics

### What the Exemption Covers

Once MIR receives its IRS Determination Letter as a 501(c)(3) public charity, it is exempt from:
- Federal income tax on income related to its exempt purposes
- Most state income taxes (with state-level exemption filing)
- Federal and state capital gains tax on exempt-purpose investments

MIR is NOT automatically exempt from:
- Payroll taxes (FICA, FUTA) — non-profits pay employer payroll taxes like any employer
- Sales tax (varies by state — many states exempt 501(c)(3) purchases, but it requires registration)
- Unrelated Business Income Tax (UBTI) — tax on income not related to the exempt purpose
- Local taxes and fees (some cities/counties have non-profit exemptions, some don't)

### Maintaining the Exemption

The 501(c)(3) exemption is not automatic forever. MIR can lose it if:
- It fails to file Form 990 for 3 consecutive years (automatic revocation)
- Its activities no longer align with its stated exempt purposes
- It engages in prohibited political activity
- It engages in excessive lobbying
- It operates for the private benefit of founders/insiders ("private inurement")

**Annual filing is non-negotiable.** Set a hard reminder: Form 990 is due May 15 each year (or the 15th day of the 5th month after fiscal year end). A 6-month extension (Form 8868) is available, moving the deadline to November 15.

---

## 2. Related vs Unrelated Business Income

### The Distinction

**Related business income (exempt function income):** Income from activities that further MIR's exempt purposes. This is not taxed.

**Unrelated business income (UBTI):** Income from trade or business activities that are (1) regularly carried on and (2) not substantially related to MIR's exempt purposes. Taxed at regular corporate rates (21% federal).

### MIR's Revenue Streams and Their Tax Treatment

| Revenue Stream | Related or Unrelated? | Analysis |
|---------------|----------------------|---------|
| Provider data licensing | Related | Furthers the scientific and educational mission of sharing AI incident data |
| Enterprise API subscriptions | Related | Enabling organizations to make safer AI deployment decisions furthers the mission |
| Research partnerships | Related | Scientific and educational activities directly |
| Grants | Related / Non-taxable | Grants are not income in the UBTI sense |
| Individual donations | Related / Non-taxable | Same |
| Investment income on reserves | Depends | Generally excluded from UBTI if from passive investments; specific rules apply |

**MIR's UBTI risk is low** as long as all revenue streams remain tied to the registry mission. The situation to watch: if MIR ever offers consulting, professional services, or other activities that aren't clearly mission-related, those would be analyzed for UBTI.

### UBTI Filing Threshold

If MIR has UBTI over $1,000 in a year, it must file Form 990-T and pay tax on the net UBTI. At current plans, this should not apply.

---

## 3. State Income Tax Exemption

### How State Exemption Works

Most states automatically recognize federal 501(c)(3) exemption, but many require a separate filing to receive the state exemption certificate.

**States with automatic recognition:** Some states (e.g., Delaware, TX) automatically exempt organizations that have federal 501(c)(3) status.

**States requiring a separate filing:** CA (Form 3500 or 3500A), NY (Certificate of Exemption), MA (Form ST-2), WA, and others.

### Action Items

1. After receiving IRS Determination Letter, file for state income tax exemption in:
   - Any state where MIR is registered as a foreign entity
   - Any state where MIR derives significant revenue
2. Track state exemption certificates in Google Drive: Legal / Tax / State Exemptions

### State Franchise Taxes

Some states impose franchise taxes on non-profits regardless of income (e.g., California's minimum franchise tax — $800/year for corporations, though some non-profits are exempt). Confirm with state-specific counsel whether these apply.

---

## 4. Sales Tax Considerations

### Non-Profit Exemption for Purchases

Many states exempt 501(c)(3) organizations from paying sales tax on purchases. This is separate from income tax exemption and requires its own registration.

**Where to register for sales tax exemption (purchases):**
- Any state where MIR makes significant purchases
- The state registration process varies but typically requires: state exemption certificate, IRS Determination Letter, and completed state application

**Practical impact in Year 1:** MIR buys very little physical goods (remote-first, no office). The main purchase categories are software (often not subject to sales tax, but varies by state) and conference expenses. The savings from sales tax exemption on purchases are minimal in Year 1.

### Sales Tax on MIR's Revenue

MIR sells access to data and API services. Whether this is subject to sales tax depends on state-specific treatment of digital services:
- **SaaS revenue:** Many states have started taxing SaaS. Texas, New York, and others tax SaaS as a taxable service. Other states explicitly exempt it.
- **Data services:** Similar complexity.

**Risk:** If MIR has enterprise subscribers in states that tax SaaS/data services, MIR may have sales tax collection and remittance obligations. With multiple enterprise subscribers nationwide, this becomes material.

**Recommended action:** As enterprise API revenue grows past $50K/year, engage a sales tax consultant (Vertex, Avalara, or TaxJar) to assess nexus in each state and whether MIR's services are taxable.

---

## 5. Payroll Taxes

### What MIR Pays as an Employer

Non-profits do not get an exemption from payroll taxes. MIR must:

**Federal payroll taxes:**
- FICA (Social Security + Medicare): 6.2% + 1.45% of wages (employer share); same amount withheld from employee wages
- FUTA (Federal Unemployment Tax): 6.0% on first $7,000 of wages per employee per year (credit for state unemployment taxes, usually reducing to 0.6% net)

**State payroll taxes:**
- State unemployment insurance (SUTA): rate varies by state and MIR's claims history
- State disability insurance (some states): CA, NJ, NY, HI, WA, MA require employer to withhold and often co-contribute

**One notable exception:** Non-profits are not required to pay FUTA (federal unemployment tax) — they can elect a "reimbursing employer" status, where they reimburse the state for actual unemployment claims instead of paying the flat tax rate. For small organizations, reimbursing-employer status is often cheaper than flat FUTA rates. Evaluate with the accountant after Year 1 payroll data.

### Payroll Tax Calendar

- **Quarterly:** File Form 941 (Employer's Quarterly Federal Tax Return) by April 30, July 31, October 31, January 31
- **Annual:** File Form 940 (FUTA return) by January 31
- **W-2 distribution:** January 31 each year
- **State payroll returns:** Vary by state

Gusto handles most of this automatically. Verify that filings are happening by checking the Gusto compliance dashboard quarterly.

---

## 6. Donor Deductibility

### What Donors Can Deduct

Charitable contributions to 501(c)(3) public charities are generally deductible for federal income tax purposes:
- Cash contributions: deductible up to 60% of AGI (adjusted gross income)
- Non-cash contributions (property, stock): different limits apply
- Contributions in exchange for goods/services (quid pro quo): only the excess over fair market value of what was received is deductible

### What MIR Must Do

**For any contribution over $250:** Provide written acknowledgment to the donor. See Formation Checklist for the template.

**For any quid pro quo contribution over $75 (where donor receives something in return):** Disclose the fair market value of goods or services provided. Example: if a donor pays $5,000 for a conference ticket worth $500, MIR must disclose that only $4,500 is deductible.

**Donor-restricted gifts:** If a donor restricts a gift to a specific purpose (e.g., "to fund the taxonomy research program"), MIR must use the funds for that purpose. Track restricted funds separately in accounting software and report to the donor on their use.

### Sponsorships

Corporate sponsorships of MIR events or programs are potentially tax-deductible for the sponsor as a business expense (not necessarily as a charitable deduction). MIR should structure sponsorships carefully to avoid "substantial return benefit" that could jeopardize the sponsor's deduction or create UBTI for MIR.

---

## 7. Annual 990 Filing Strategy

### Which Form to File

| Annual Gross Receipts | Assets | Form |
|----------------------|--------|------|
| < $50,000 | Any | Form 990-N (e-Postcard, very simple) |
| $50,000 - $200,000 | < $500,000 | Form 990-EZ |
| > $200,000 OR assets > $500,000 | Either | Full Form 990 |

MIR will likely file Form 990-EZ in Year 1 (if gross receipts are under $200K) and move to the full Form 990 in Year 2.

### 990 is Public

The Form 990 is a public document. Anyone can access it via ProPublica's Nonprofit Explorer, GuideStar/Candid, or directly from the IRS. This includes:
- Financial statements (revenue, expenses, net assets)
- Compensation for officers, directors, and highest-paid employees
- Board member names and their hours
- Program accomplishments
- Business relationships between MIR and insiders

**Strategic implication:** The 990 is an opportunity, not just a compliance burden. Write it to tell a compelling story about MIR's mission and impact. Reviewers (donors, funders, journalists) will read it.

### Schedule A (Public Support Test)

Public charities must demonstrate that they receive broad public support (not primarily from one source). The "public support test" requires that at least 1/3 of support comes from public sources (many small donors, government grants, etc.) or that the organization meets an alternative public support test.

This matters for MIR because: if one provider pays 80% of MIR's revenue, MIR might fail the public support test and be reclassified as a "private foundation" — which has more restrictions and additional taxes.

**Mitigation:** Diversify revenue. No single revenue source should exceed 30-35% of total support. This is another reason the multi-stream revenue model (grants, enterprise API, provider licensing, research) is the right structure.

---

## 8. Jeopardizing Investments and Private Benefit

### Private Inurement Prohibition

501(c)(3) organizations cannot use their assets to benefit "insiders" (founders, board members, key employees) beyond fair market value compensation. Violations can result in excise taxes, personal liability, and loss of tax-exempt status.

**Practical rules:**
- All compensation must be set by a disinterested board based on market comparables
- No below-market loans to insiders
- No purchase of property from insiders at above-market prices
- No sale of property to insiders at below-market prices
- All insider transactions must be disclosed on Form 990

### Intermediate Sanctions (IRC § 4958)

If MIR pays "excess benefit" to a disqualified person (insider), the person must repay the excess plus a 25% excise tax. The board members who authorized the transaction can face personal liability of 10% of the excess benefit.

**Protect against this:** Document compensation decisions with comparability data. Have the board (not the beneficiary) approve all compensation.

### Political Activity Prohibition

501(c)(3) organizations are absolutely prohibited from participating in political campaigns (endorsing candidates, making campaign contributions). Violation risks revocation of tax-exempt status.

Lobbying is permitted to a limited extent (substantial part test or 501(h) election for a safe harbor). MIR may want to advocate for AI safety policy — this is fine as long as it stays within lobbying limits. Consult counsel if MIR ever considers significant policy advocacy.

---

## 9. International Tax Considerations

### Grants from International Funders

EU Horizon and other international funders may require a European entity or specific compliance requirements. See Entity Structure for the EU entity discussion.

### Payments to International Contractors

When MIR pays foreign (non-US) contractors:
- Generally: withhold 30% unless a tax treaty reduces the rate
- Exception: payments for services performed entirely outside the US are not subject to US withholding
- Always consult with accountant before paying a foreign contractor without withholding

**W-8BEN or W-8BEN-E:** Foreign contractors must provide one of these forms (equivalent of a W-9 for non-US persons) before payment.

### VAT (EU)

If MIR makes sales to EU-based businesses, it may need to register for VAT in one or more EU countries. For B2B sales (which most of MIR's enterprise API sales will be), the EU "reverse charge" mechanism generally applies — the EU customer accounts for VAT, not MIR. This reduces MIR's direct VAT exposure significantly for enterprise API.

For EU consumer sales (individuals): MIR may need to register for EU VAT via the One-Stop-Shop (OSS) if sales exceed thresholds. This is unlikely to be material in Years 1-3.

---

## 10. Tax Planning Calendar

| Date | Task | Owner |
|------|------|-------|
| January 31 | W-2s and 1099s distributed | Operations Manager |
| February 28/March 1 | Delaware Annual Report + franchise fee | Operations Manager |
| March 15 | Estimated tax payment if UBTI applies | Accountant |
| April 15 | Personal tax deadlines (relevant if founders have personal considerations) | Individual |
| May 15 | Form 990 due (or file extension Form 8868) | Accountant + ED |
| June 15 | Estimated tax payment if UBTI applies | Accountant |
| September 15 | Estimated tax payment if UBTI applies | Accountant |
| October 31 | Form 990 due if extension was filed | Accountant + ED |
| November 15 | Full 990 deadline (maximum extension) | Accountant + ED |
| December 31 | Fiscal year end: close books, prepare for annual audit or review | Operations Manager + Accountant |
| Ongoing | Quarterly Form 941 payroll returns | Gusto (automated) |
| Ongoing | Charitable solicitation registration renewals | Operations Manager |

---

## 11. Cross-References

- **501(c)(3) formation:** `02_Formation_Checklist.md`
- **Entity structure and public charity requirements:** `01_Entity_Structure_Recommendation.md`
- **Revenue streams being analyzed for UBTI:** `../08_Sales_Strategy/01_Sales_Strategy_Overview.md`
- **Compensation disclosed on 990:** `../08_Sales_Strategy/07_Sales_Compensation_Plan.md`
- **Donor acknowledgment requirements:** `02_Formation_Checklist.md`
- **Regulatory compliance (sales tax, payroll):** `11_Regulatory_Compliance_Checklist.md`
