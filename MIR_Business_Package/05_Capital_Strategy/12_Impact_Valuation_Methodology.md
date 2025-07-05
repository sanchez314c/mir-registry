# MIR — Model Incident Registry
## Impact Valuation Methodology

**Document:** 12_Impact_Valuation_Methodology.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Why Impact Valuation Matters](#1-why-impact-valuation-matters)
2. [Framework 1: Social Return on Investment (SROI)](#2-framework-1-social-return-on-investment-sroi)
3. [Framework 2: Cost of Harm Avoided](#3-framework-2-cost-of-harm-avoided)
4. [Framework 3: Regulatory Compliance Value](#4-framework-3-regulatory-compliance-value)
5. [Framework 4: Research Infrastructure Value](#5-framework-4-research-infrastructure-value)
6. [Comparable: The CVE Database](#6-comparable-the-cve-database)
7. [MIR's Addressable Impact Scope](#7-mirs-addressable-impact-scope)
8. [Impact Metrics Dashboard](#8-impact-metrics-dashboard)
9. [How to Present This to Funders](#9-how-to-present-this-to-funders)

---

## 1. Why Impact Valuation Matters

Non-profits don't have price-to-earnings ratios. They don't have market cap. When a foundation program officer asks "what's the return on our investment," they mean something different than what a VC means — but they still want a rigorous answer.

Impact valuation is how MIR answers that question without pretending to be a for-profit. It measures:
- What harms MIR's existence prevents
- What value MIR's data creates for users, researchers, and society
- How MIR's impact compares to the cost of producing it

This document provides multiple frameworks because different funders use different frameworks. A technology foundation wants research impact. A journalism funder wants accountability impact. A government funder wants regulatory infrastructure value. We should be able to speak in each framework credibly.

---

## 2. Framework 1: Social Return on Investment (SROI)

SROI measures social, environmental, and economic value created per dollar invested, expressed as a ratio. $5 SROI means every $1 invested creates $5 in value.

### MIR SROI Components

**Input:** MIR operating budget, Year 1: $230,000

**Outputs (directly countable):**
- Number of incidents documented
- Number of CLI downloads/installations
- Number of developers accessing registry data
- Number of research publications citing MIR data

**Outcomes (what changes because of MIR):**
- Developers make better model selection decisions
- AI providers identify and fix failure modes faster
- Regulators have structured data for enforcement
- AI system failures in production decrease

**SROI Calculation for Year 2 (projected):**

| Outcome | Affected Population | Value per Person | Total Value |
|---|---|---|---|
| Developer time saved from better model selection (avoiding a bad model for 1 project) | 500 developers | $2,000 saved (40 hours debugging) | $1,000,000 |
| Enterprise risk reduction from real-time quality monitoring | 5 enterprise customers | $50,000 risk reduction | $250,000 |
| Research enabled by MIR dataset (publications, citations) | 10 research outputs | $20,000 value per output | $200,000 |
| Regulatory compliance value for EU AI Act | 3 compliance customers | $15,000 saved | $45,000 |
| **Total estimated value** | | | **$1,495,000** |

Year 2 budget: $500,000
SROI ratio: $1,495,000 / $500,000 = **3.0x**

This is a conservative estimate. The developer time savings alone at scale dwarf the calculation. A 3x SROI is considered strong for civic technology organizations.

---

## 3. Framework 2: Cost of Harm Avoided

AI model failures cause real, measurable harm: system downtime, incorrect decisions acted upon, data corruption, security incidents, and wasted engineering hours. MIR reduces these harms by:

1. Giving developers the information to avoid known-bad model configurations
2. Enabling providers to identify and fix failure modes before they propagate
3. Creating accountability that incentivizes better model quality before deployment

### Estimating the Harm

**Scale of the problem:**
- Approximately 3 million active AI developers globally
- Estimated 10-20% encounter significant model failures per month
- Average cost of a significant AI model failure: $500-$5,000 in engineering time, plus variable business impact

Conservative estimate: 300,000 significant model failures per month. At $1,000 average cost per incident: $300,000,000 in monthly harm, or $3.6 billion annually.

**What fraction MIR can affect:**
MIR doesn't prevent all failures. In Year 3, if MIR has 10,000 incidents in its registry and influences decision-making for 50,000 developers:
- If MIR helps those developers avoid one significant failure per year: 50,000 x $1,000 = $50,000,000 in harm avoided
- Provider improvements driven by MIR data (conservative: 2% reduction in failure rates): $3.6B x 0.02 = $72,000,000 in harm avoided annually

Total harm avoided in Year 3: approximately $120,000,000

MIR Year 3 operating budget: $800,000

Cost per dollar of harm avoided: $800,000 / $120,000,000 = $0.007 — less than a penny per dollar of harm.

Even if this estimate is off by a factor of 10, the ratio is compelling.

---

## 4. Framework 3: Regulatory Compliance Value

The EU AI Act mandates incident reporting for high-risk AI systems. The US NIST AI Risk Management Framework references incident monitoring. MIR provides infrastructure that makes these requirements implementable without building everything from scratch.

### Value to Regulated Entities

**Cost to build equivalent internal system:**
An enterprise team building internal AI incident tracking, classification, and reporting infrastructure would spend:
- Engineering: 2 senior engineers x 6 months x $200,000/year = $200,000
- Ongoing maintenance: 0.5 FTE x $150,000/year = $75,000/year

Using MIR: $30,000-$60,000/year for enterprise API + compliance packages.

**Savings per enterprise customer:** $200,000 initial + $75,000/year ongoing vs. $30,000-$60,000/year. Net savings: $200,000+ in Year 1.

For 20 enterprise customers, MIR creates over $4,000,000 in regulatory compliance value while charging $600,000-$1,200,000. The value-to-cost ratio is 3-7x.

### Value to Regulators

Regulators writing AI incident reporting requirements currently have no reference infrastructure. MIR's taxonomy gives them:
- A working classification schema they can reference in regulation
- A live database they can query for enforcement evidence
- A model for how incident reporting should work

The cost to a regulatory body of developing this independently: $500,000-$2,000,000 for an equivalent system. MIR provides it for the cost of a data access agreement.

---

## 5. Framework 4: Research Infrastructure Value

Scientific infrastructure is notoriously hard to value but critically important. Jupyter Notebook, NumPy, and similar tools are collectively worth tens of billions of dollars in research productivity. They were funded by grants because the market couldn't value them appropriately.

MIR is the same category: research infrastructure for AI safety and quality research.

### Research Value Components

**Dataset value:** A structured dataset of 10,000+ real-world AI model incidents is a unique research resource. Comparable AI failure datasets: none at this scope and structure exist. A synthetic dataset of equivalent quality would cost $500,000-$1,000,000 to produce.

**Taxonomy value:** The MIR incident taxonomy is a scientific contribution. Published, peer-reviewed, and adopted as a reference standard (the goal for Year 3), it becomes foundational infrastructure for a field. The cost to develop and validate a taxonomy to this standard: $200,000-$500,000.

**Research publications enabled:** If MIR's data underlies 20 peer-reviewed papers per year by Year 3, and each paper has an average citation impact value of $50,000 (a conservative academic value), MIR generates $1,000,000 in research value annually through the data it makes available.

---

## 6. Comparable: The CVE Database

The CVE (Common Vulnerabilities and Exposures) program is MIR's closest comparable in structure, scope, and mission. CVE is maintained by MITRE under a contract with DHS/CISA.

**CVE's value:**
- 200,000+ CVE entries
- Used by every security tool, every enterprise security team, every government cybersecurity program globally
- Estimated economic value: $500 million to $2 billion annually in prevented harm (various security industry analyses)
- Cost to maintain: approximately $25-30 million/year in MITRE contracts

**The analogy for funders:**
CVE required about $5-10 million in public investment over its first 5 years before becoming the indispensable global standard it is today. The return on that investment is in the hundreds of billions of dollars in avoided cybersecurity harm.

MIR is at the beginning of the same curve. The AI ecosystem is growing faster than the internet security ecosystem grew in the early 2000s. The need for a CVE-equivalent is more urgent. The first-mover advantage is real.

A funder who puts $250,000 into MIR in 2026 is making the same bet someone could have made on CVE in 2000.

---

## 7. MIR's Addressable Impact Scope

**Direct users:** AI developers using the CLI (target: 50,000 by Year 3)
**Registry queries:** Research and enterprise queries (target: 1,000,000 API calls/month by Year 3)
**Providers influenced:** LLM providers whose model development is informed by MIR data (target: 5 major providers)
**Regulators served:** Regulatory bodies in US, EU, UK (target: cited in 3 regulatory frameworks)
**Research outputs:** Academic papers, reports, and analyses using MIR data (target: 30 per year by Year 3)
**Media coverage:** Press coverage that brings public accountability for AI providers (target: 50+ articles citing MIR data per year)

These aren't marketing metrics. They're the actual channels through which MIR creates impact. Each one has a measurable output and a credible causal link to the mission.

---

## 8. Impact Metrics Dashboard

MIR publishes a public impact dashboard with real-time and quarterly metrics. This is both a transparency commitment and a marketing tool.

### Real-Time Metrics (public website)

- Total incidents in registry
- Incidents submitted in last 30 days
- Active models tracked (number with at least 10 incidents)
- CLI downloads (total)
- API queries (total)

### Quarterly Metrics (annual report)

| Metric | Year 1 Target | Year 2 Target | Year 3 Target |
|---|---|---|---|
| Registry incidents (total) | 2,000 | 10,000 | 30,000 |
| CLI downloads | 5,000 | 25,000 | 75,000 |
| Unique reporters | 500 | 2,500 | 8,000 |
| Enterprise API customers | 2 | 8 | 20 |
| Provider data licensing agreements | 1 | 3 | 6 |
| Published model scorecards | 1 | 4 | 8 |
| Research publications citing MIR | 2 | 10 | 30 |
| Press articles citing MIR data | 5 | 25 | 60 |
| Regulatory references | 0 | 1 | 3 |

These metrics are reported publicly in the annual report and on the impact dashboard. They're also used in grant applications and funder reporting.

---

## 9. How to Present This to Funders

Different funders respond to different frameworks. Match the valuation story to the audience.

**For technology infrastructure funders (Sloan, Mozilla, OTF):** Lead with research infrastructure value and SROI. Show the CVE comparison. These funders think in terms of ecosystem value and understand public goods.

**For accountability journalism funders (Knight, journalism foundations):** Lead with the cost of harm avoided and the comparable to Consumer Reports. Frame the model scorecards as journalism. Show the regulatory impact potential.

**For AI safety funders (McGovern, Schmidt Futures):** Lead with the research dataset value and the harm-avoided calculation. Show how MIR data enables safety research that couldn't be done otherwise.

**For major foundation program officers (Ford, MacArthur):** Lead with SROI and the regulatory compliance story. These funders respond to rigorous impact measurement more than comparable analogies.

**For individual major donors:** Lead with the CVE comparison and the "why now" story. The first-mover analogy is compelling for people who think in terms of historical bets.

In every case, be specific. Don't say "MIR will help developers make better decisions." Say "MIR's data will help 50,000 developers avoid an estimated 50,000 significant model failures per year, saving an estimated $50,000,000 in engineering time and system downtime."

---

*Related: 10_Earned_Revenue_Strategy.md | 06_Major_Foundation_Readiness_Checklist.md | 14_Funder_FAQ_Document.md*
