# MIR — Model Incident Registry
## Funding Strategy Overview

**Document:** 01_Funding_Strategy_Overview.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [The Non-Profit Capital Model](#1-the-non-profit-capital-model)
2. [Why No Equity](#2-why-no-equity)
3. [Four Revenue Streams](#3-four-revenue-streams)
4. [Phased Funding Timeline](#4-phased-funding-timeline)
5. [Funding Mix Targets by Year](#5-funding-mix-targets-by-year)
6. [How Earned Revenue Protects Independence](#6-how-earned-revenue-protects-independence)
7. [Capital Requirements](#7-capital-requirements)
8. [Key Risks and Mitigations](#8-key-risks-and-mitigations)
9. [Decision Framework](#9-decision-framework)

---

## 1. The Non-Profit Capital Model

MIR operates as a 501(c)(3) non-profit. That choice shapes every aspect of how we raise and deploy capital. We don't have a cap table. We don't have investors with return expectations. We don't have a liquidation event on the horizon.

What we have instead is a funding model that matches our mission: build an independent AI incident registry that people trust because no commercial actor owns it.

The capital strategy has three phases:

1. **Bootstrapping (M1-6):** Founder-funded operations, 501(c)(3) filing, MVP development
2. **Seed funding (M6-18):** Grants from foundations and civic tech funders, founding donors, crowdfunding
3. **Sustained operations (Y2+):** Mix of major foundation grants, earned revenue from API and data licensing, and ongoing community support

We reach operational sustainability when earned revenue covers at least 40% of operating costs. That target is achievable by end of Year 2.

---

## 2. Why No Equity

This isn't a philosophical preference. It's a structural requirement for the product to work.

MIR's entire value proposition is independence. If Anthropic owns 15% of MIR, every scorecard we publish on Anthropic models gets questioned. If a VC owns us, they eventually need a return, which means either selling the company to a provider or turning the data into a product that serves investors rather than the public.

The CVE program is credible because MITRE is an independent non-profit. Consumer Reports is credible because it accepts no advertising and no corporate investment. The NTSB is credible because it answers to Congress, not airlines.

MIR needs that same structural separation. 501(c)(3) gives us:
- Legal protection from provider pressure (the board, not any individual, controls MIR)
- Access to research and technology grants that are unavailable to for-profits
- A governance structure that keeps community interests primary
- Tax efficiency that makes the earned revenue model more viable

We will not take equity investment. We will not accept money from any LLM provider in a form that creates a conflict of interest. Any provider that wants to participate does so through our standard data licensing agreement, with the same terms available to any similarly-situated provider.

---

## 3. Four Revenue Streams

### Stream 1: Grants

**Year 1 Target: $150,000**

Primary targets are technology infrastructure and accountability-focused foundations. These funders have explicit interest in AI governance and open-source infrastructure.

Key targets:
- NSF ($50-200K, technology infrastructure programs)
- Mozilla Foundation ($10-50K, MOSS and general tech grants)
- Open Technology Fund ($100-200K, open internet infrastructure)
- Knight Foundation ($100-500K, journalism and accountability tech)
- Omidyar Network ($50-250K, responsible technology programs)

Grants fund the core mission: public registry, CLI tool, open data. They don't create conflicts because they're awarded for mission alignment, not commercial return.

### Stream 2: Provider Data Licensing

**Year 1 Target: $50,000**

LLM providers actually want their own incident data in structured form. Right now they get support tickets and user feedback. MIR gives them structured telemetry on their models' real-world failure modes.

This is a data-back-to-provider model. Each provider licenses access to incident reports about their own models, in structured JSON format, with de-identified reporter information. They can't modify the data. They can't suppress reports. They just get the structured read.

Pricing: $50K-$250K per provider per year depending on volume and query access. Year 1 goal is one provider agreement at the lower end.

### Stream 3: Enterprise API Access

**Year 1 Target: $30,000**

Enterprise AI teams building with LLMs need real-time quality scores. Which model is degrading? Which failure types are spiking? Which providers are seeing directive violations in code generation contexts?

The MIR API delivers this as a subscription service. Pricing starts at $2,500/month for teams needing automated quality feeds. Year 1 goal is 2-3 enterprise customers at the anchor price.

### Stream 4: Community Crowdfunding

**Year 1 Target: $20,000**

GitHub Sponsors, Open Collective, and individual developer contributions. These are small dollars individually but they matter: they demonstrate community support, which strengthens grant applications, and they create a stakeholder base that cares about the project's health.

Individual developers can support at $5-50/month. We'll also run one targeted campaign around the CLI v1.0 launch.

---

## 4. Phased Funding Timeline

### Phase 1: Bootstrapping (March - August 2026)

**Capital: $15,000-25,000 founder investment**

What this covers:
- 501(c)(3) filing and legal fees (~$2,500)
- Domain, hosting, infrastructure (~$2,000)
- Dev tooling and services (~$1,500)
- Conference registration for grant-relevant events (~$2,000)
- Initial marketing materials (~$1,000)
- 3-4 months of minimal personal operating costs

What gets built: CLI v1.0, registry MVP, incident taxonomy v1.0, public website, first 100 incidents seeded from known public failures.

This phase ends when we have a working product and submitted grant applications.

### Phase 2: Seed Funding (August 2026 - March 2027)

**Capital target: $150,000-250,000**

Sources: First grants, founding donors, crowdfunding launch. This phase funds:
- First paid staff or significant contractor time
- Infrastructure scaling
- First MIR Model Scorecard research and publication
- Conference presence and speaking

Milestones that unlock this phase: 501(c)(3) confirmed, CLI v1.0 live, 500+ reported incidents, at least one submitted grant application.

### Phase 3: Sustained Operations (March 2027+)

**Capital target: $500,000+ per year**

By Year 2, earned revenue should be covering $150-200K annually. Remaining operating costs are covered by major foundation grants (Ford, MacArthur, Knight at the $100-500K level). The organization is no longer dependent on any single funder.

---

## 5. Funding Mix Targets by Year

| Source | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Founder investment | $20,000 | $0 | $0 |
| Founding donors | $25,000 | $10,000 | $5,000 |
| Small/seed grants | $120,000 | $80,000 | $50,000 |
| Major foundation grants | $0 | $200,000 | $300,000 |
| Provider data licensing | $30,000 | $100,000 | $250,000 |
| Enterprise API | $20,000 | $80,000 | $150,000 |
| Community/crowdfunding | $15,000 | $30,000 | $45,000 |
| **Total** | **$230,000** | **$500,000** | **$800,000** |

Earned revenue as percentage of total: 28% (Y1), 42% (Y2), 56% (Y3)

The Year 3 target is a majority-earned-revenue organization. Grant dependency drops below 45% by Year 3.

---

## 6. How Earned Revenue Protects Independence

The more MIR earns from its own products, the less it depends on any single funder. That's independence in practice, not just policy.

Here's the specific protection logic:

**Provider data licensing** is structured as a commodity service: any provider can buy access to their own incident data at published rates. No provider gets special treatment. No provider's money influences what gets published. The revenue is cleanly separated from editorial decisions by contract and governance policy.

**Enterprise API** customers buy access to aggregate scores, not individual report decisions. They don't get to influence what gets reported or classified. They get the data that already exists in the public registry, just packaged for their operational use.

**Grants** are purpose-restricted. Every grant agreement specifies that the funder cannot influence registry decisions, incident classifications, or model scorecards. We build this into our standard grant agreement template (see 13_Grant_Agreement_Template.md).

The board's conflict of interest policy prohibits any board member from voting on matters affecting an organization they have a financial relationship with. This applies to enterprise customers, data licensees, and grant funders.

---

## 7. Capital Requirements

### Year 1 Operating Budget: $230,000

| Category | Amount | Notes |
|---|---|---|
| Personnel (contractor/part-time) | $90,000 | Founder + 1-2 part-time contractors |
| Infrastructure | $18,000 | Cloud hosting, CDN, database |
| Legal and compliance | $15,000 | 501c3, contracts, annual review |
| Research and publication | $20,000 | First Model Scorecard production |
| Marketing and community | $15,000 | Conference, content, launch campaign |
| Grant writing | $12,000 | Contractor or consultant |
| Operations and admin | $10,000 | Tools, insurance, accounting |
| Reserve | $50,000 | 3-month operating buffer target |
| **Total** | **$230,000** | |

### Minimum Viable Budget: $120,000

If Year 1 grants come in below target, MIR can operate on $120K with reduced personnel and deferred research publication. The registry stays live. The CLI stays maintained. The mission continues.

---

## 8. Key Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| First grant delayed past month 9 | Medium | High | Maintain 3-month founder reserve; apply to 5+ grants simultaneously |
| 501(c)(3) processing delay (currently 6-12 months) | High | Medium | Apply for fiscal sponsorship through existing 501(c)(3) as bridge |
| Provider data licensing slower than projected | Medium | Medium | Sequence: enterprise API first, provider deals in Y2 |
| Grant rejection from primary targets | Medium | Medium | Diversify: 10+ applications across tiers A, B, and C |
| Regulatory changes limiting non-profit earned revenue | Low | Medium | Structure earned revenue within UBIT guidelines from day one |

The single biggest risk is timeline compression on 501(c)(3) approval. The IRS currently processes applications in 6-12 months. We need to file immediately in Month 1 and secure fiscal sponsorship through an existing organization (e.g., NumFOCUS, Software Freedom Conservancy) to accept grants in the interim.

---

## 9. Decision Framework

Every capital decision runs through this checklist:

1. Does this money create any conflict with our editorial independence?
2. Does accepting this change who controls MIR's governance?
3. Does the reporting/compliance burden outweigh the benefit?
4. Does this money require us to restrict public access to registry data?
5. Would this funder relationship, if disclosed, reduce trust in our findings?

If any answer is "yes," we don't take the money.

This framework is not hypothetical. In Year 1, we will likely be offered money by an LLM provider in a form that doesn't meet this test. Having the policy documented and board-approved before we're in that conversation is the only way to hold the line.

---

*Related: 02_Bootstrapping_Phase_Plan.md | 09_Grant_Opportunities_Research.md | 10_Earned_Revenue_Strategy.md | 11_Governance_Structure.md*
