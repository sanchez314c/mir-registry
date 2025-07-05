# MIR Entity Structure Recommendation

**Organization:** Model Incident Registry (MIR)
**Document:** 10-01 Entity Structure Recommendation
**Version:** 1.0
**Date:** March 2026
**Owner:** Executive Director / Legal Counsel

---

## Table of Contents

1. [Recommendation Summary](#1-recommendation-summary)
2. [Why a 501(c)(3) Non-Profit](#2-why-a-501c3-non-profit)
3. [Why Delaware Incorporation](#3-why-delaware-incorporation)
4. [Structural Alternatives Considered](#4-structural-alternatives-considered)
5. [Organizational Structure](#5-organizational-structure)
6. [Board Composition Requirements](#6-board-composition-requirements)
7. [Subsidiary and Affiliate Considerations](#7-subsidiary-and-affiliate-considerations)
8. [International Expansion Structure](#8-international-expansion-structure)
9. [Key Trade-offs and Risks](#9-key-trade-offs-and-risks)
10. [Cross-References](#10-cross-references)

---

## 1. Recommendation Summary

MIR should incorporate as a **501(c)(3) public charity** in **Delaware**, operated as a **public benefit organization** with a nonprofit mission to build and maintain open AI incident infrastructure.

This structure is the right call because:
- It is the most credible structure for a neutral, independent registry
- It enables tax-deductible donations from individuals and foundations
- It creates a structural barrier against commercial conflicts of interest
- Delaware is the most favorable incorporation jurisdiction for governance flexibility and legal predictability
- It positions MIR to receive federal and foundation grants that require 501(c)(3) status

The recommendation assumes MIR's mission is primarily public benefit, with earned revenue (provider licensing, enterprise API) treated as programmatic income that supports the mission — not a commercial end in itself.

---

## 2. Why a 501(c)(3) Non-Profit

### The Trust Argument

MIR's market position depends on being seen as neutral and independent. A for-profit company running an AI incident registry faces an immediate credibility problem: who are your investors? What are your commercial incentives? Why should providers trust that you won't use the data against them?

A 501(c)(3) answers these questions structurally, not just rhetorically. The IRS requires 501(c)(3) organizations to operate exclusively for charitable, educational, or scientific purposes. No private inurement (you can't pay excess compensation to insiders). No substantial lobbying. Board fiduciary duties run to the public mission, not to shareholders.

This structure is why MIR is more like the CVE Foundation (managed by MITRE, a non-profit) than like a commercial security rating firm.

### The Funding Argument

Without 501(c)(3) status:
- Most foundations won't give you grants (Sloan, MacArthur, etc. require it)
- NSF grants to non-university entities require 501(c)(3) or similar status
- Individual donors can't deduct their contributions
- Some corporate partners can only donate (vs. pay) if the recipient is a non-profit

With 501(c)(3) status, all of these funding channels are open.

### The Tax Argument

A 501(c)(3) pays no federal income tax on income related to its exempt purpose. For MIR, that includes: provider licensing revenue (educational mission — helping providers understand failure modes), enterprise API revenue (scientific mission — contributing to AI safety research ecosystem), and grant income.

Unrelated business income (UBTI) would be taxed, but MIR's revenue streams are all closely related to the mission, so UBTI risk is low.

---

## 3. Why Delaware Incorporation

Delaware is the default for US non-profit incorporation for the same reasons it's the default for for-profit: predictable corporate law, an experienced Court of Chancery that handles non-profit disputes, and a large body of case law.

Specific advantages:
- Delaware General Corporation Law (for non-profits, the Delaware Non-Profit Corporation Code) is well-developed
- Many attorneys and board members are familiar with Delaware corporate governance
- Relatively straightforward annual compliance requirements (franchise fee + annual report)

**Alternative considered: California**
Rejected because California requires more prescriptive governance, has more onerous annual reporting, and requires that the attorney general receive a copy of all financial statements. More overhead for no real benefit when MIR's team and operations are distributed.

**Alternative considered: state of residence of founding team**
Workable, but less predictable if founders move. Delaware remains cleaner.

**Note:** Incorporating in Delaware doesn't limit MIR's ability to operate in other states or hire staff anywhere. If MIR has physical operations (events, office space) in a specific state, it will need to register as a foreign non-profit in that state.

---

## 4. Structural Alternatives Considered

### Option A: For-Profit B Corporation

**Argument for:** More flexible on compensation, can take venture investment, IP ownership is cleaner.

**Argument against:** Harder to fundraise from foundations and government. Credibility problem with the "neutral registry" story. Provider relationships are harder when you have commercial investors. Mission drift risk as investors push for returns.

**Decision:** Rejected. The credibility argument against is too strong.

---

### Option B: Fiscal Sponsorship (vs. independent 501(c)(3))

**What it is:** MIR operates under the fiscal sponsorship of an existing 501(c)(3) (e.g., Linux Foundation, Open Source Collective, Software Freedom Conservancy). The host organization handles legal/financial infrastructure; MIR is a project within it.

**Argument for:** Faster to start, lower overhead, no formation costs. The Linux Foundation already does this for AI projects (OpenSSF, for example).

**Argument against:** Less control over governance. Fiscal sponsor takes a 5-15% administrative fee. MIR is dependent on the fiscal sponsor's policies. Not ideal for a registry that needs to be perceived as fully independent.

**Decision:** Worth using for the first 12-18 months if incorporation is delayed or the founding team doesn't have the capacity to manage 501(c)(3) compliance. Transition to independent 501(c)(3) once the organization is operational.

---

### Option C: Unincorporated Association

**What it is:** Operating without a formal entity, structured as a community project.

**Argument for:** Zero overhead.

**Argument against:** No liability protection for contributors, can't enter contracts, can't receive grants, can't open a bank account. Untenable beyond the earliest prototype phase.

**Decision:** Rejected.

---

### Option D: 501(c)(6) Trade Association

**What it is:** A membership organization for mutual benefit of members (typical for industry groups, chambers of commerce).

**Argument for:** Could be funded by AI providers as a membership organization.

**Argument against:** 501(c)(6) doesn't receive tax-deductible donations in the same way. More importantly, a trade association run by its members has the governance problem MIR is trying to avoid — providers controlling the registry.

**Decision:** Rejected. The independence argument is fundamental.

---

## 5. Organizational Structure

### Legal Entity

Single entity: Model Incident Registry, Inc. (or "MIR, Inc." doing business as "Model Incident Registry")

**Type:** 501(c)(3) public charity
**State:** Delaware
**Tax period:** Calendar year (January 1 - December 31)

### Governance Structure

```
Board of Directors (7-9 members)
    │
    Executive Director (staff lead)
    │
    ├── Technical Lead
    ├── Business Development Director
    └── Operations Manager
```

The Board is responsible for:
- Fiduciary oversight (financial, legal)
- Mission oversight (is MIR pursuing its stated mission?)
- Executive Director hiring, evaluation, and compensation
- Major strategic decisions (new revenue streams, significant expansions)

The Executive Director runs day-to-day operations and reports to the Board.

### Advisory Committees

**Taxonomy Advisory Committee:** AI researchers, safety experts, and practitioners who advise on incident classification methodology. No governance authority, purely advisory.

**Provider Advisory Panel:** Representatives from licensed provider organizations. Provides input on taxonomy and product direction. Cannot influence individual incident classification decisions.

**Ethics and Independence Committee:** 3-5 independent members who review any potential conflicts of interest in classification decisions. Separate from the Board.

---

## 6. Board Composition Requirements

### Size and Terms

- 7-9 members recommended (odd number prevents ties, manageable for a small org)
- Initial board terms: staggered 2-year terms to provide continuity
- Maximum consecutive terms: 3 (6 years), then must take at least 1 year off
- ED serves ex-officio without voting rights (staff member, not board member)

### Independence Requirements

- At least 2/3 of board members must be independent (no financial relationship with MIR beyond reasonable board compensation, if any)
- No member of a provider organization whose models are in the registry should hold a board seat (conflict of interest with classification decisions)
- No more than 1/3 of board members from the same industry sector

### Composition Targets

| Category | Number | Notes |
|----------|--------|-------|
| AI safety / research | 2-3 | Academic or research institution background |
| Technology / engineering | 1-2 | Credibility with technical community |
| Legal / governance | 1 | Non-profit governance expertise |
| Finance / operations | 1 | CFO-type background for audit committee |
| Diversity representation | Consider | Gender, racial, and geographic diversity |

### Prohibited Board Members

- Current employees or contractors of MIR (except ED ex-officio)
- Current employees of any Tier 1 provider organization (OpenAI, Anthropic, Google DeepMind, Meta AI) — conflict with classification independence
- Anyone with a financial interest in the success or failure of any specific model provider

---

## 7. Subsidiary and Affiliate Considerations

### Current Recommendation: Single-Entity Structure

In Years 1-3, MIR should operate as a single entity. The overhead of a parent/subsidiary structure isn't justified by the complexity reduction it would offer.

### Future Considerations: International Subsidiary

If MIR needs to establish a presence in the EU for GDPR data residency or to receive EU Horizon grants, it may need to establish a separate EU legal entity. Options:
- **EU Branch:** Simpler, but limited legal independence
- **EU Subsidiary:** stiftung (Germany), association loi 1901 (France), or CIC/charity (UK) — more complex but provides independent EU legal personality

This decision is deferred to Year 3 at the earliest, when the need is clearer.

### Earned Revenue and UBTI Risk

If MIR launches a consulting or professional services offering (not currently planned), that could be characterized as unrelated business income and subject to UBTI tax. Before launching any new revenue stream, the ED should consult with tax counsel on UBTI implications.

---

## 8. International Expansion Structure

If MIR adds staff in Canada or the EU before establishing a foreign entity, the default approach is to engage them as independent contractors. This is a short-term solution only — misclassification risk grows as the relationship becomes more like employment.

For Year 3+ EU expansion:
1. Consult with EU corporate counsel on the appropriate entity type
2. UK: consider a CIC (Community Interest Company) for mission alignment
3. Germany: gemeinnützige GmbH (gGmbH) — a for-purpose LLC with tax-exempt status
4. France: association loi 1901 — non-profit association

The EU entity would likely be a subsidiary of MIR, Inc. (US parent), with the EU entity receiving grants from EU funders and holding EU contributor data.

---

## 9. Key Trade-offs and Risks

**Trade-off 1: Non-profit constraints on compensation**

Executive compensation at a 501(c)(3) is capped at "reasonable" compensation benchmarked against comparable organizations. This limits the ability to attract candidates who could earn $300K+ at a for-profit. This is a real constraint, mitigated by the mission appeal and the non-monetary benefits of the work.

**Trade-off 2: No equity for founders**

Founders of a 501(c)(3) cannot hold equity. This matters if the founding team would otherwise expect equity compensation. Non-monetary recognition (credited as founders, named in history, advisory roles) is the substitute.

**Trade-off 3: Governance overhead**

A 501(c)(3) requires a Board that meets regularly, produces minutes, approves major financial decisions, and files annual 990 returns. For a tiny startup team, this is meaningful overhead. Mitigated by keeping the board small, using board management software, and engaging an experienced ED who understands non-profit compliance.

**Risk: IRS private benefit doctrine**

If MIR's primary revenue came from a single provider, the IRS could characterize MIR as serving the private benefit of that provider rather than the public. Mitigate by: diversifying revenue (no single source > 25%), maintaining transparent classification processes, and ensuring the registry genuinely serves public benefit (free public access to the registry data).

---

## 10. Cross-References

- **Formation steps and checklist:** `02_Formation_Checklist.md`
- **Tax strategy and 501(c)(3) compliance:** `10_Tax_Strategy_Overview.md`
- **Intellectual property owned by the entity:** `05_Intellectual_Property_Strategy.md`
- **Employment structure:** `09_Employment_Law_Considerations.md`
- **Risk factors including governance risks:** `12_Risk_and_Liability_Assessment.md`
- **Board composition and conflict of interest policy:** Referenced in bylaws (see Formation Checklist)
