# MIR | Model Incident Registry
### Traction Metrics Dashboard
**Classification:** Donor-Facing
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

## Table of Contents

1. [Overview](#overview)
2. [North Star Metric](#north-star-metric)
3. [Registry Health](#1-registry-health)
4. [Community and Adoption](#2-community-and-adoption)
5. [API and Enterprise](#3-api-and-enterprise)
6. [Content and Authority](#4-content-and-authority)
7. [Financial Health](#5-financial-health)
8. [Impact Metrics](#6-impact-metrics)
9. [Metrics We Don't Track (and Why)](#metrics-we-dont-track-and-why)
10. [Reporting Cadence](#reporting-cadence)
11. [Cross-References](#cross-references)

---

## Overview

MIR is pre-launch. The numbers in this dashboard are targets, not history. That's the point of sharing them now.

Funders deserve to know what we're optimizing for before we ask for money to go build it. Every target below comes from comparable open-source infrastructure projects (CVE, MITRE ATT&CK, OSV) and from conversations with AI engineering teams about what data they actually want.

We track six categories. They nest: community adoption feeds registry submissions, registry submissions create authority, authority attracts enterprise revenue, revenue creates sustainability. The whole thing compounds, or it doesn't. This document is our public commitment to what "working" looks like.

Baselines are zero or near-zero because we haven't launched. That's honest. What matters is whether the targets are grounded and whether the measurement plan is solid. Both are addressed below.

---

## North Star Metric

**North Star: Verified incident submissions per month from unique reporters.**

Everything else in this document is a supporting signal. This one metric tells you whether MIR is actually doing the job.

Here's why it's the right north star. Downloads are vanity if nobody submits anything. Enterprise contracts don't matter if the data is thin. Media mentions fade. But a growing, diverse base of people regularly submitting real incident reports to the registry means the product is useful, the trust is there, and the data is compounding into something no one else has.

"Unique reporters" is the critical qualifier. A hundred submissions from five people is noise. A hundred submissions from a hundred different development environments means the CLI is embedded in real workflows across the industry.

**Target trajectory:**
- Month 6: 100 submissions/month from 50+ unique reporters
- Month 12: 400 submissions/month from 200+ unique reporters
- Month 24: 1,500 submissions/month from 600+ unique reporters

This metric appears in every investor update (see `09_Investor_Update_Template.md`). It's the first number we report and the one we explain in most depth when it moves.

---

## 1. Registry Health

The registry is the core product. These metrics measure whether it's actually accumulating useful, trustworthy data.

Why funders care: a sparse registry with inconsistent data is worthless. Density, diversity of reporters, and breadth of models covered are what make MIR a credible authority. These numbers tell you if the foundation is solid.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| Submissions per month | 0 | 100 | 400 | 1,500 | Registry DB |
| Unique incident reporters (monthly) | 0 | 50 | 200 | 600 | Registry DB, CLI telemetry |
| Total MIR IDs issued (cumulative) | 0 | 400 | 2,500 | 15,000 | Registry DB |
| AI models with recorded incidents | 0 | 12 | 30 | 60+ | Registry taxonomy |
| Incident categories tracked | 0 | 8 | 15 | 22 | Registry taxonomy |
| Median time from submission to published ID | N/A | 48 hrs | 24 hrs | 6 hrs | Registry DB timestamps |
| Duplicate/invalid submission rate | N/A | <20% | <12% | <8% | Reviewer audit log |

**Notes on targets.** The 100/month by Month 6 number is conservative. The CVE Program received roughly 8,000 new CVEs in its first full year. MIR is narrower in scope but starting with better tooling (automated submission hooks vs. manual forms). Our Month 6 target assumes a slow start with a small early-adopter community, not a big launch.

The invalid submission rate matters. High noise degrades trust in the registry. We track it as a quality signal and we'll publish it publicly, which keeps us honest.

---

## 2. Community and Adoption

These metrics measure whether the developer community is finding MIR useful and whether it's growing organically.

Why funders care: community adoption is the engine that drives registry submissions. A strong open-source community also signals legitimacy. It's much harder to dismiss a project with 10,000 GitHub stars and 500 contributors than one without.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| CLI total installs (cumulative) | 0 | 5,000 | 20,000 | 80,000 | npm/pip download stats |
| Weekly active CLI users | 0 | 800 | 4,000 | 18,000 | CLI telemetry (opt-in) |
| GitHub stars | 0 | 500 | 2,000 | 8,000 | GitHub API |
| GitHub contributors (all-time) | 0 | 25 | 100 | 350 | GitHub API |
| Discord / community members | 0 | 300 | 1,200 | 5,000 | Discord admin |
| Newsletter subscribers | 0 | 500 | 2,500 | 10,000 | Email platform |
| AI agent integrations (Claude Code, Cursor, etc.) | 0 | 2 | 5 | 8+ | Partnership tracking |

**Notes on targets.** The 5,000 CLI installs by Month 6 target is based on comparable developer tools that launched with some community seeding. HashiCorp Vault had roughly 4,000 GitHub stars in its first six months. OpenSSF Scorecard had about 1,500 stars in its first year. We're targeting a middle path.

The agent integration count (Claude Code, Cursor, Aider, Copilot) is a critical leading indicator. Each integration is a distribution channel. When Claude Code ships with a native MIR hook, every one of its users becomes a potential reporter. Two confirmed integrations by Month 6 is the threshold we need to validate the go-to-market.

Telemetry is opt-in. We track weekly active users only for users who explicitly consent. This is a deliberate choice that slows our measurement but protects user trust.

---

## 3. API and Enterprise

These metrics measure whether MIR is building a sustainable revenue base alongside the open-source mission.

Why funders care: grant dependency is a fragility. Enterprise API revenue funds independence. It also signals that the data is genuinely useful to organizations with money and standards. Early enterprise traction validates the whole model.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| API calls per month | 0 | 10,000 | 80,000 | 500,000 | API gateway logs |
| Enterprise subscribers | 0 | 0 | 3 | 15 | CRM |
| API revenue (monthly recurring) | $0 | $0 | $2,500 | $18,000 | Stripe / billing |
| Data consumers (API key holders) | 0 | 20 | 150 | 800 | API gateway |
| Integration partners (bidirectional) | 0 | 1 | 4 | 12 | Partnership tracking |
| Avg. enterprise contract value | N/A | N/A | $8,000/yr | $12,000/yr | CRM |
| Enterprise renewal rate | N/A | N/A | N/A | 80%+ | CRM |

**Notes on targets.** First enterprise contract by Month 9 is achievable if we close a pilot with one AI lab or one enterprise development tools vendor by end of Q3. We're already in early conversations with two potential design partners.

The API call volume target of 10,000/month by Month 6 includes free-tier usage. It's a measure of whether developers are querying the registry programmatically, which means it's becoming part of their toolchain rather than something they visit occasionally.

See `04_Financial_Model_Summary.md` for the full revenue model, including how earned revenue is projected to grow from 15% of operating budget in Year 1 to 55% in Year 3.

---

## 4. Content and Authority

These metrics measure whether MIR is becoming the recognized reference point for AI model behavior quality.

Why funders care: authority can't be bought, only earned. But it can be tracked. Policy citations, academic references, and media mentions are the signals that tell you a project has crossed from "interesting startup" to "infrastructure people cite." That crossover is when the network effects really kick in.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| Intelligence reports published | 0 | 2 | 8 | 24 | Publication log |
| Major media mentions | 0 | 1 | 6 | 25 | Media monitoring |
| Policy documents citing MIR | 0 | 0 | 2 | 8 | Manual tracking |
| Conference talks / panels | 0 | 1 | 4 | 12 | Event tracking |
| Academic paper references | 0 | 0 | 3 | 15 | Google Scholar alerts |
| Newsletter open rate | N/A | 45%+ | 42%+ | 38%+ | Email platform |
| Inbound partnership requests (monthly) | 0 | 2 | 8 | 20 | CRM |

**Notes on targets.** First major media mention by Month 4 is a firm target. "Major" means Wired, MIT Technology Review, The Verge, or a top-tier AI-specific publication. We have one journalist contact already interested in the premise. The first intelligence report, which we plan to publish at launch, is designed to be the press hook.

Policy citations are a lagging indicator, slow to accumulate but high-value when they come. Two policy document citations by Month 12 assumes engagement with NIST AI RMF working groups and at least one government procurement office where we have existing relationships.

Academic references compound. Each cited paper that cites MIR is a node in a network. We're not chasing academic validation for its own sake, but the AI safety research community overlaps heavily with the developer community we need.

---

## 5. Financial Health

These metrics measure organizational sustainability and fiscal responsibility.

Why funders care: non-profits that can't manage money don't survive long enough to fulfill their mission. Funders want to see a credible path to independence, not permanent grant dependency. They also want to know their money is being stewarded carefully.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| Grants secured (cumulative) | $0 | $150,000 | $400,000 | $750,000 | Finance records |
| Earned revenue % of operating budget | 0% | 0% | 15% | 35% | Finance records |
| Monthly operating surplus / (deficit) | N/A | ($18,000) | ($12,000) | ($2,000) | Finance records |
| Months of runway | 0 | 8 | 10 | 14 | Finance records |
| Donor / funder retention rate | N/A | N/A | 75%+ | 80%+ | CRM |
| Revenue sources (count) | 0 | 2 | 4 | 7 | Finance records |
| Cost per verified MIR ID | N/A | ~$15 | ~$8 | ~$3 | Finance records + registry DB |

**Notes on targets.** The deficit figures in the early months are expected and planned for. This is infrastructure buildout, not inefficiency. The trajectory toward surplus by Month 24 is predicated on hitting the enterprise revenue targets in Section 3.

"Cost per verified MIR ID" is a unit economics metric we invented for MIR because there's no standard equivalent. It measures how efficiently we're producing the core product. As automation improves and volume grows, this number should drop sharply.

See `04_Financial_Model_Summary.md` for the full three-year pro forma, assumptions, and scenario modeling.

Revenue source diversification (targeting 7 by Month 24) is a resilience metric. Single-funder dependency is an existential risk for non-profits. We're building toward: federal grants, foundation grants, corporate sponsorships, API subscriptions, intelligence reports, training data licensing, and consulting.

---

## 6. Impact Metrics

These metrics measure whether MIR is actually changing anything in the world.

Why funders care: this is the mission. Everything else is operations. Impact metrics are the hardest to collect and the most meaningful. They also tell you whether you're building something that actually influences the AI industry or just accumulating data nobody acts on.

| Metric | Baseline | Month 6 | Month 12 | Month 24 | Data Source |
|---|---|---|---|---|---|
| AI models with documented improvements after MIR reports | 0 | 0 | 2 | 8 | Model version tracking, provider communications |
| Avg. provider response time to high-severity incidents | N/A | N/A | <30 days | <14 days | Registry DB, provider comms |
| Procurement decisions citing MIR data | 0 | 0 | 1 | 5 | User surveys, case studies |
| Policy documents directly citing MIR data | 0 | 0 | 2 | 8 | Manual tracking |
| Developers who changed model/provider based on MIR data | N/A | N/A | Survey data | Survey data | Annual developer survey |
| AI providers with formal MIR response protocols | 0 | 0 | 1 | 4 | Partnership tracking |

**Notes on targets.** Impact metrics are slow and hard to verify. We're honest about that. "Models with documented improvements" requires provider cooperation and a before/after comparison that takes time. We don't expect to hit that until Month 12 at the earliest.

Provider response time is the metric we're most excited about long-term. If MIR can compress the time between a reproducible incident report and a provider fix from "never addressed" to "under two weeks," that's a concrete safety win. We'll start tracking it the moment the first provider acknowledges an MIR report.

The developer survey is annual. We'll run the first one at Month 12. It asks a simple question: did MIR data influence any decision you made about which AI model or provider to use? We'll publish the full results.

---

## Metrics We Don't Track (and Why)

Knowing what you're not measuring is as important as knowing what you are. Here are the metrics that might seem obvious but that we've deliberately excluded.

**Model accuracy benchmarks.** We track incident behavior, not benchmark scores. Benchmarks are already well-covered by HELM, LMSys, and dozens of others. Adding another benchmark comparison would dilute focus and put us in direct competition with better-funded players. Our edge is reproducible real-world incident data from live agent sessions, not lab tests.

**"Severity scores" without methodology.** We won't publish severity scores on incidents until we have a validated, peer-reviewed methodology for calculating them. Publishing premature severity scores would invite gaming and would undermine the credibility we're trying to build. When we do publish scores, they'll have a documented methodology attached.

**Social media follower counts.** Followers are easy to accumulate and easy to fake. They don't predict registry submissions, policy influence, or enterprise revenue. We track newsletter subscribers and Discord members because those are signals of actual engagement, not passive following.

**"Incidents resolved" as a win metric.** Resolution is a provider action, not ours. Claiming credit for resolution without controlling it would be misleading. We track provider response time and documented improvements instead, which are real behaviors we can verify.

**Vanity press mentions.** We distinguish between "major media mentions" (Wired, NYT, Bloomberg, top AI publications) and generic press. A hundred mentions in low-traffic blogs is noise. We track major mentions only.

---

## Reporting Cadence

| Report | Audience | Frequency | Format |
|---|---|---|---|
| North Star + Top 10 metrics | Board, major funders | Monthly | 1-page memo |
| Full metrics dashboard | All funders | Quarterly | This document, updated |
| Impact report | Public | Annual | Published report |
| Registry statistics | Public | Continuous | Live dashboard on website |

The quarterly update replaces this document with a new version (v1.1, v1.2, etc.). Version history is maintained. Funders who want to see how targets evolved over time can always pull prior versions.

The live public dashboard is a product commitment, not just a transparency gesture. If the data is good enough for funders, it's good enough for the public.

See `09_Investor_Update_Template.md` for the exact format of monthly and quarterly funder updates.

---

## Cross-References

- **`04_Financial_Model_Summary.md`** - Three-year financial model, revenue assumptions, scenario analysis. Financial Health metrics in Section 5 of this document are derived directly from those projections.
- **`09_Investor_Update_Template.md`** - Monthly and quarterly update templates. The North Star metric and top-line registry health numbers are the first section of every update.

---

*MIR is a 501(c)(3) non-profit. All metrics and targets are forward-looking estimates based on comparable open-source infrastructure projects. Actual results will vary. We commit to publishing actuals alongside targets in every quarterly update.*

*Document version controlled. For the current version, contact founders@modelincidentregistry.org.*
