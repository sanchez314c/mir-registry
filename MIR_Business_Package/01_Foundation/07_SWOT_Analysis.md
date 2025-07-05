# MIR — Model Incident Registry
## SWOT Analysis

**Document:** 07_SWOT_Analysis.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [SWOT Summary Matrix](#1-swot-summary-matrix)
2. [Strengths — Deep Analysis](#2-strengths--deep-analysis)
3. [Weaknesses — Deep Analysis](#3-weaknesses--deep-analysis)
4. [Opportunities — Deep Analysis](#4-opportunities--deep-analysis)
5. [Threats — Deep Analysis](#5-threats--deep-analysis)
6. [Strategic Implications](#6-strategic-implications)
7. [Priority Actions](#7-priority-actions)

---

## 1. SWOT Summary Matrix

| **STRENGTHS** | **WEAKNESSES** |
|---|---|
| First-mover in structured AI operational failure registry | Zero initial capital; grant-dependent |
| Non-profit structure = structural independence | Single founder; single point of failure |
| Founder's direct practitioner experience with the problem | Registry value requires scale (chicken-and-egg at launch) |
| No competing product — pure infrastructure play | Long sales cycle for enterprise and provider tiers |
| Regulatory tailwind creates urgency and relevance | Credibility takes time to build |
| Open-source creates trust and community adoption | No existing community or user base at launch |

| **OPPORTUNITIES** | **THREATS** |
|---|---|
| EU AI Act creates mandatory demand for incident infrastructure | LLM providers build their own competing registry |
| AI coding agent market growing 40%+ YoY — expanding user base | Provider boycott or legal pressure |
| Major AI failures in public will drive media attention | Low-quality report floods damage registry credibility |
| NSF and foundations actively funding AI accountability work | AI winters reduce developer community size and grant availability |
| No existing structured competitor | Large incumbents (MITRE, NIST) decide to expand into this space |
| Potential for MIR taxonomy to become industry standard | Trust-damaging security breach of registry data |

---

## 2. Strengths — Deep Analysis

### S1: First-Mover in Structured AI Operational Failure Registry

No equivalent structure exists for developer-facing AI model operational failures. The AI Incident Database (AIID) covers high-profile societal harms. Academic benchmarks measure capability, not operational reliability. Provider documentation describes intended behavior, not actual failure modes.

MIR is genuinely first. That's rare. It means:
- The first taxonomy becomes the reference taxonomy
- The first significant incident database becomes the database others reference
- Press and research coverage of "AI incident registry" points to MIR by default
- Enterprise and regulatory buyers have one place to go

First-mover advantage in registries is particularly durable because switching costs are high. Once a taxonomy is embedded in regulatory requirements, research papers, and enterprise compliance workflows, it's very hard to displace.

### S2: Non-Profit Structure as Structural Independence

This is not a nice-to-have. It's the core product differentiator. MIR's entire value is trust, and trust requires independence. The 501(c)(3) structure makes independence legally codified rather than just a promise.

Competitors cannot replicate this without also being non-profits — and for-profit AI companies have strong incentives to not build non-profit registries that report on their own products.

### S3: Founder's Practitioner Credibility

Jason is not an academic theorizing about AI safety or a business person who read about the opportunity. He built production AI systems, experienced the failure that motivated MIR, and has the technical skills to build the infrastructure himself. This gives MIR:
- Technical credibility with the developer community (the core user base)
- Authentic founding narrative that resonates with press and grant committees
- Direct personal motivation that makes the mission durable through difficult periods

### S4: Pure Infrastructure Play — No Competing Product

MIR doesn't build AI models. It doesn't build an LLM product to compete with the providers it monitors. This eliminates a major category of conflict of interest and makes partnership with providers (for data licensing) genuinely possible. Providers will pay for their own failure data. They won't pay to subsidize a competitor.

### S5: Regulatory Tailwind

The EU AI Act's incident reporting requirements (effective August 2026) create a real, near-term demand for exactly what MIR builds. This is not a speculative regulatory opportunity — the law is passed, enforcement is coming. MIR is building the infrastructure before the mandate. That head start matters.

### S6: Open Source Creates Trust and Adoption

The CLI tool being MIT-licensed means:
- Developers can inspect it, trust it, and contribute to it
- It can be embedded in other tools without licensing complications
- The community has agency over the product
- No vendor lock-in concerns for individual or enterprise users

---

## 3. Weaknesses — Deep Analysis

### W1: Zero Initial Capital; Grant-Dependent

Starting with $0 and targeting $250,000 in Year 1 from grants and early partnerships is achievable but uncertain. Grant timelines are long (6-18 months from application to award). If the first two grant applications fail, the organization faces a capital gap in Q3-Q4 2026.

**Mitigation:** Open Collective crowdfunding starts immediately at launch. Infrastructure costs are kept minimal. Founder operates on reduced salary in the critical first 6 months.

### W2: Single Founder; Single Point of Failure

If Jason is unavailable for any extended period, MIR has no operational continuity. Governance, technical infrastructure, community relationships, and grant relationships all center on one person.

**Mitigation:** Governance board is constituted by Month 6. Technical infrastructure is documented for handoff. Operational playbooks are written. At least one advisory board member is positioned to step into interim operations role.

### W3: Chicken-and-Egg Problem at Launch

The registry is most valuable when it has millions of incidents. It has zero incidents at launch. Enterprise customers don't want to pay for a registry with thin data. Providers don't want to license data from a registry with thin data.

**Mitigation:** Launch with a seeded dataset — curated incidents from public sources (Reddit, GitHub issues, forum posts) formatted to MIR taxonomy and reviewed for quality. This demonstrates the format without misrepresenting the source. Launch with 500+ pre-formatted incidents to show what the registry looks like at scale. Label the source clearly.

### W4: Long Sales Cycles for Enterprise and Provider Tiers

Enterprise security and legal review takes 90-180 days. Provider partnerships involve executives and legal teams. Year 1 revenue targets require closing deals that need to start early in Year 1 to close before year-end.

**Mitigation:** Start enterprise and provider outreach in Month 2, not Month 6. Accept that Year 1 enterprise revenue is limited and that Year 2 is where those deals materialize.

### W5: Credibility Takes Time

A registry is only as valuable as it is trusted. Trust is built through methodology transparency, governance, third-party validation, and time. It takes 2-3 years to build the kind of institutional credibility that makes MIR a default reference.

**Mitigation:** Invest in credibility-building activities early: academic partnerships, advisory board with recognized names, transparent methodology documentation, third-party security audit.

### W6: No Existing Community at Launch

CVE had MITRE's existing network. NTSB had government authority. MIR starts with a GitHub repo and a founder.

**Mitigation:** Jason's existing presence in AI developer communities provides a starting point. Launch community around an authentic founding story that resonates with developers who've hit the same problems.

---

## 4. Opportunities — Deep Analysis

### O1: EU AI Act Creates Mandatory Infrastructure Demand

The EU AI Act (Regulation (EU) 2024/1689) entered into force August 1, 2024, with phased implementation. By August 2026, high-risk AI systems must implement incident reporting. By February 2027, all covered AI systems face transparency requirements.

The law exists. Enforcement infrastructure doesn't. MIR can be the infrastructure — either directly (as the registry companies report to) or indirectly (as the standard that shapes what national enforcement bodies build).

This is a multi-hundred-million-dollar infrastructure opportunity if MIR establishes itself as the reference standard before enforcement begins.

### O2: AI Coding Agent Market Growing 40%+ YoY

GitHub Copilot has 1.8M paid subscribers (2024). Cursor grew from 100K to 500K+ users in 2024. Claude Code launched in 2025 and grew rapidly. Aider has 15K+ GitHub stars. The developer population using AI coding agents is growing fast, expanding MIR's potential reporter base.

Each new developer who adopts an AI coding agent is a potential MIR user. The developer tool adoption curve works in MIR's favor.

### O3: High-Profile AI Failures Drive Media Coverage

When a major AI agent system fails publicly — and given the deployment trajectory, significant public AI failures are a matter of when, not if — media coverage will drive search for accountability infrastructure. MIR needs to be the answer when reporters and policymakers ask "where do we report this?"

Being the first credible registry means MIR gets cited in these moments, which accelerates community adoption.

### O4: Active Grant Funding for AI Accountability

The NSF's Safe Learning-Enabled Systems program, Mozilla's Technology for Humanity grants, Sloan's technology program, and the MacArthur Foundation are all actively funding AI accountability and safety infrastructure. The EU Horizon program funds AI safety research. Open Technology Fund funds digital public infrastructure.

This isn't a hypothetical funding environment — it's the current funding environment.

### O5: No Existing Structured Competitor

The absence of competition is an opportunity. The field is ready for MIR's solution — the regulatory pressure, the growing developer population, the documented incidents — but nothing exists yet. Move fast.

### O6: MIR Taxonomy as Industry Standard

If MIR's incident taxonomy becomes the reference vocabulary for describing AI model failures, that's a moat that compounds over time. Every research paper, regulatory document, and enterprise compliance report that uses MIR taxonomy reinforces MIR's position. Taxonomy adoption is sticky — changing vocabulary is painful once it's embedded in documents and systems.

The goal is for "directive violation" and "capability regression" to mean exactly what MIR's taxonomy says they mean, across the whole industry.

---

## 5. Threats — Deep Analysis

### T1: LLM Providers Build Their Own Registry

The most significant threat is a well-resourced provider (Anthropic, OpenAI, or Google) building a similar registry. They have the engineering capacity, the developer relationships, and the motivation to control the narrative about their own failures.

**Why it's mitigated:** A provider-built registry cannot be credibly independent. The developer community and regulators will not trust a failure registry run by the company being monitored. This is structural, not reputational. But a provider consortium might try to build a joint registry with a governance structure that looks independent. MIR needs to establish credibility and first-mover position before this happens.

**Assessment:** Medium threat, Medium-long timeline. Monitor for provider activity in this space.

### T2: Provider Boycott or Legal Pressure

Providers could discourage their developer communities from using MIR, claim MIR incidents are inaccurate or damaging, or pursue legal action to suppress publication of incidents.

**Why it's mitigated:** 501(c)(3) status and factual accuracy are the primary defenses. MIR publishes only validated incidents from voluntary reporters. Truth is a complete defense to defamation claims. Provider T&Cs that prohibit publishing factual accounts of model behavior are unenforceable in most jurisdictions. But legal harassment, even ultimately unsuccessful, costs money and time.

**Assessment:** Low-medium threat. Significant enough to warrant consultation with media/non-profit legal counsel from Year 1.

### T3: Low-Quality Report Floods

If MIR's reporting becomes widespread before the validation pipeline is mature, a flood of low-quality, inaccurate, or malicious reports could damage the registry's credibility. A coordinated false reporting campaign targeting a specific provider could create real damage.

**Why it's mitigated:** Validation pipeline is a core investment. No report goes public without review. Anonymous submission doesn't mean unreviewed submission. Rate limiting and anomaly detection in the API.

**Assessment:** Medium threat, manageable with engineering investment.

### T4: AI Winter or Market Contraction

If AI model investment contracts significantly (as happened with previous AI cycles), the developer community using AI coding agents could shrink, grant funding priorities could shift, and enterprise AI teams could reduce spending. All of MIR's revenue streams are directly tied to AI industry health.

**Why it's mitigated:** AI safety and accountability funding tends to be counter-cyclical — concern about AI risks often increases during perceived failures, which is also when AI investment corrects. Grant funding from safety-focused foundations is more stable than commercial AI investment.

**Assessment:** Low-medium threat. Counter-cyclical mitigation provides some buffer.

### T5: Large Incumbent Expands into This Space

MITRE (which runs CVE) could decide to expand into AI failure registries. NIST could build official incident reporting infrastructure. Partnership on AI could launch a registry initiative.

**Why it's mitigated:** These organizations move slowly. MITRE took decades to build CVE's credibility. If they announce intent to build this, MIR's response is to engage as a collaborator and potentially donate the registry to MITRE's governance structure — which would be a success, not a failure. The goal is the registry getting built and trusted, not MIR the organization persisting indefinitely.

**Assessment:** Low-medium threat, possibly an opportunity if MIR becomes the acquisition target.

### T6: Security Breach

A breach of the registry — exposing reporter identities, tampering with incident data, or defacing published records — would severely damage trust.

**Why it's mitigated:** Security audit in Year 1 budget. Reporter identity is de-identified before storage. Minimal PII collected. Immutable audit log for published incidents (hash chain). Responsible disclosure policy from Day 1.

**Assessment:** Low probability, High impact if it occurs. Invest in prevention.

---

## 6. Strategic Implications

**Strength + Opportunity (SO) — Aggressive Launch Strategy:**
First-mover + regulatory tailwind = launch fast, claim the space before competitors or incumbents decide to enter. Don't wait for perfect infrastructure. Launch CLI and public registry in May 2026 and iterate.

**Strength + Threat (ST) — Independence as Defense:**
Non-profit structure + potential provider pressure = lean into the structural independence as the primary response to any challenge to MIR's credibility. Every attempt by providers to undermine MIR validates the need for independent infrastructure.

**Weakness + Opportunity (WO) — Seed the Registry:**
Chicken-and-egg problem + active developer community = launch with a curated seed dataset from public sources. Get to 500+ classified incidents before the public launch so the registry demonstrates value immediately.

**Weakness + Threat (WT) — Prioritize Validation:**
Single founder + flood risk = build the validation pipeline before building the public-facing product. A rigorous validation process is the answer to both operational risk (founder bandwidth) and threat risk (quality floods).

---

## 7. Priority Actions

| Priority | Action | Timeline | Addresses |
|---|---|---|---|
| 1 | Launch CLI v0.1 and begin collecting early reports | Month 1-2 | W3 (chicken-and-egg), O5 (first mover) |
| 2 | File 501(c)(3) and constitute governance board | Month 1-3 | W2 (single founder), S2 (independence) |
| 3 | Submit first grant applications (NSF, Mozilla) | Month 2-3 | W1 (capital) |
| 4 | Publish MIR taxonomy v1.0 with community RFC | Month 2-4 | O6 (taxonomy standard) |
| 5 | Seed registry with 500+ validated public incidents | Month 2-4 | W3 (chicken-and-egg) |
| 6 | Security audit of registry infrastructure | Month 3-5 | T6 (breach) |
| 7 | Begin EU AI Act regulatory outreach | Month 4-6 | O1 (regulatory demand) |
| 8 | First provider data licensing conversations | Month 6-9 | W4 (sales cycle), O2 (provider opportunity) |

---

*Related documents: 08_Competitive_Landscape_Analysis.md | 04_Problem_Solution_Framework.md | 05_Business_Model_Canvas.md | ../02_Market_Research/09_Industry_Regulatory_Landscape.md*
