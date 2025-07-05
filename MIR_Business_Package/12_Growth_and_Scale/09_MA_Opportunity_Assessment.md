# MIR | Model Incident Registry
## M&A Opportunity Assessment (Non-Profit Adapted)

**Document:** 09 of 12_Growth_and_Scale series
**Organization:** MIR (Model Incident Registry), a 501(c)(3) non-profit
**Version:** 1.0
**Status:** Internal Planning Document

**Related Documents:**
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md)
- [08_Strategic_Partnerships_Pipeline](08_Strategic_Partnerships_Pipeline.md)
- [10_Franchise_or_License_Model](10_Franchise_or_License_Model.md)

---

## Table of Contents

1. [Why M&A for a Non-Profit](#1-why-ma-for-a-non-profit)
2. [Absorption vs. Partnership Framework](#2-absorption-vs-partnership-framework)
3. [Target Landscape: Categories and Specific Organizations](#3-target-landscape-categories-and-specific-organizations)
4. [Due Diligence for Non-Profit Absorption](#4-due-diligence-for-non-profit-absorption)
5. [AIID Case Study](#5-aiid-case-study)
6. [Governance of Merged Entities](#6-governance-of-merged-entities)
7. [Legal Process for Non-Profit Merger](#7-legal-process-for-non-profit-merger)
8. [Anti-Fragmentation Strategy](#8-anti-fragmentation-strategy)
9. [Timeline and Priorities](#9-timeline-and-priorities)
10. [Financial Considerations for Absorptions](#10-financial-considerations-for-absorptions)
11. [Failed Absorption Scenarios: What to Watch For](#11-failed-absorption-scenarios-what-to-watch-for)

---

## 1. Why M&A for a Non-Profit

The term "M&A" implies profit motives: market share, cost synergies, revenue multiples. Non-profit M&A is fundamentally different. There are no shareholders to satisfy, no premium to justify. The only question is whether consolidation serves the mission better than separation.

MIR's mission is to build the authoritative public record of AI model behavior. "Authoritative" is the key word. Fragmented, overlapping, competing registries are the opposite of authoritative. When a developer wants to understand how a model behaves, they need one place to look, not five. When a regulator wants to cite AI incident data, they need a source they can point to without explaining that it's one of several competing databases with no standard taxonomy. When a journalist covers AI model failures, they need a registry that has enough data to be statistically meaningful, not a handful of entries spread across competing projects.

The AI safety and incident tracking space has real fragmentation right now. There are academic projects, nonprofit projects, commercial projects, and internal projects all doing overlapping work with incompatible taxonomies and no coordination. Some of these projects are genuinely valuable. Some are struggling to maintain funding and contributor momentum. All of them are diluting the impact of the good work being done.

MIR's M&A strategy is mission consolidation. The goal is to build one registry that everyone trusts, not to eliminate competitors for competitive advantage. That distinction matters for how MIR approaches potential absorptions: with genuine respect for what other projects have built, honest assessment of whether combination makes things better, and care for the people and communities involved.

This document does not use "M&A" in the traditional sense. It uses "absorption" for when another organization's work is integrated into MIR, "merger" for when two organizations of comparable scale combine into one, and "partnership" for when separate organizations share resources or data without combining. The sections below are frank about the difference between what's good for MIR and what's good for the mission, and they treat those as separate questions that deserve separate answers.

---

## 2. Absorption vs. Partnership Framework

Before spending any time assessing a specific organization, MIR applies a decision tree that quickly separates absorption candidates from partnership candidates from organizations to simply monitor.

### The Three-Question Decision Tree

**Question 1: Is the organization struggling to sustain itself?**

An organization that is healthy, well-funded, and has strong community momentum should almost never be absorbed. It doesn't need MIR's resources. It doesn't need MIR's distribution. Absorbing a healthy organization is disruptive and likely to harm the people involved. Partnering with a healthy organization is almost always better.

An organization that is under-resourced, losing contributors, at risk of shutdown, or actively seeking a home for its work is a candidate for absorption consideration.

**Question 2: Is the mission genuinely aligned?**

Surface-level similarity isn't enough. "They track AI failures and we track AI failures" doesn't mean the missions are aligned. The questions to ask:

- Do they define AI incident/failure in a way compatible with MIR's taxonomy?
- Are they focused on AI coding models, or general AI harms, or something else?
- Is their data collection methodology compatible with MIR's?
- Would their data improve the quality and completeness of MIR's registry, or would it add noise?
- Do their community and stakeholders overlap with MIR's intended community?

Genuine mission alignment means that the combined organization would do a better version of what both organizations are trying to do separately. If the missions are parallel but distinct, partnership is better than absorption.

**Question 3: Is the team willing and able to join MIR?**

Absorbing a project means absorbing its people, or at least offering them a home. An organization whose founders or core contributors are opposed to joining MIR won't produce a successful absorption. The technology and data can often be absorbed without the people. But the community, the relationships, and the institutional knowledge usually can't.

If the answer to all three questions is yes, absorption is worth serious due diligence. If one or more answers is no, the relationship should be a partnership or a "monitor and revisit."

### Absorption Criteria (All Must Apply)

1. The organization is under-resourced and its work is at risk without additional support
2. Core mission aligns with MIR's data collection and public registry goals
3. Key team members are willing to join MIR in defined roles
4. Their technology or data is directly integrable with MIR's infrastructure
5. No legal, financial, or reputational complications that outweigh the benefits

### Partnership Criteria (Better Choice When These Apply)

1. The organization is healthy and self-sustaining
2. Mission overlaps but is not identical (different scope, different audience, or different methodology)
3. Independence is important to the organization's credibility with its own community
4. Data sharing achieves the goal without requiring organizational combination
5. The organizations serve different geographic or sector-specific communities

### Monitor and Revisit (When Neither Applies Now)

Some organizations are worth watching without active engagement. Their situation might change. MIR's capacity might change. The right relationship might become clearer over time.

---

## 3. Target Landscape: Categories and Specific Organizations

### Category 1: AI Incident Databases

These are the organizations doing work most directly similar to MIR. The case for absorption is strongest when they're struggling. The case for partnership is strongest when they're healthy and differentiated.

**AI Incident Database (AIID) by Responsible AI Collaborative**

AIID is the most significant existing AI incident database and the most obvious organization to assess. It's been operating since 2020, has thousands of incidents in its database, and has established relationships with researchers and journalists.

A detailed assessment of AIID appears in Section 5. The short version: AIID focuses on AI harms broadly (harm to individuals, communities, and society from AI systems across all domains), while MIR focuses specifically on structured model behavior data from developer tools. The scope, methodology, and community are different enough that a merger would be complicated and might dilute both missions. A data-sharing partnership is more promising.

AIID's organizational health should be monitored. If Responsible AI Collaborative faces funding challenges that threaten AIID's continuity, the absorption question becomes urgent, because losing AIID's historical incident database would be a significant loss for the field.

**OECD AI Incidents Monitor**

The OECD maintains an AI incidents database that draws from multiple sources. It's primarily a policy-facing tool, not a developer-facing one. The methodology is different from MIR's (OECD aggregates existing reports rather than collecting structured primary data). Absorption is not appropriate. Formal data-sharing partnership is worth pursuing in Phase 2-3.

**Algorithmic Justice League Incident Tracker**

AJL focuses specifically on algorithmic bias and harm incidents, with particular attention to impacts on marginalized communities. This is a distinct mission from MIR's model behavior registry. The communities are different, the methodologies are different, and absorption would be a mistake. The right relationship is awareness and mutual referral: AJL tracks social harms, MIR tracks developer-tool model behavior. They're complementary, not overlapping.

### Category 2: Model Evaluation Projects

Academic and independent projects that conduct systematic model testing often produce structured data that's similar to MIR incidents. The difference is methodology: MIR collects incidents from real developer workflows, while evaluation projects generate incidents through controlled testing. Both are valuable. They're not substitutes.

**BIG-bench (Beyond the Imitation Game Benchmark)**

BIG-bench is a collaborative effort to create challenging language model benchmarks. It's not an incident registry. It produces structured test results, not real-world incident data. Absorption is not appropriate. The right relationship is research collaboration: MIR's real-world incident data can be compared against BIG-bench results to assess how well controlled benchmarks predict real-world failures.

**HumanEval and Similar Code Generation Benchmarks**

Standard code generation benchmarks (HumanEval, MBPP, DS-1000) produce structured test results for coding model capabilities. Again, not incident registries, but directly relevant to MIR's domain. These are data sources and research partners, not absorption candidates.

**Eliezer et al. / MIRI-adjacent evaluation projects**

Various small organizations do AI capability and safety evaluation research. Some of these may be struggling for resources and may produce data relevant to MIR. Monitoring is appropriate. Absorption would only make sense if a specific project has validated incident data that MIR could incorporate.

**Academic Model Evaluation Labs**

Several university research groups conduct ongoing systematic model evaluations. When these groups produce open datasets of model failures, MIR should assess whether the data is compatible with MIR's schema. If so, data import (with attribution) or research collaboration is more appropriate than absorption.

### Category 3: AI Safety Registries and Harm Trackers

**AI Harms Database (various)**

Several organizations maintain lists of documented AI harms. Most of these are curated from public news reports rather than primary data collection. They're useful as secondary sources but methodologically incompatible with MIR's structured primary collection approach. Partnership for cross-referencing is worth pursuing. Absorption would require significant data quality work.

**AI Now Institute Research**

AI Now produces research and documentation of AI-related harms, particularly in institutional and governmental contexts. Their work is research and advocacy, not registry operation. Not an absorption target. Potential research partner.

**Pause AI / AI Safety advocacy organizations**

Organizations focused on existential AI risk or AI pause advocacy have a very different mission from MIR. MIR is a practical tool for today's developers and policymakers. Absorption would compromise MIR's politically neutral stance. No absorption consideration.

### Category 4: Open-Source AI Safety Tools

**Specific Tool Categories to Monitor**

- Browser extensions that flag AI-generated content
- VS Code extensions that detect model failures
- Python libraries for AI output validation
- CLI tools for AI session logging

When these tools struggle for adoption or maintenance, their core functionality may be absorb-able into MIR's CLI or plugin ecosystem. The contributor community is often small and willing to consolidate under a larger umbrella. The right structure is usually: integrate the functionality into MIR's open-source tools, credit the original authors, and give them roles in MIR's project if they want them.

**Specific Known Projects**

The open-source AI safety tool space is fragmented and poorly catalogued. MIR should maintain a running list of relevant GitHub repositories, monitor their activity, and reach out when a project appears to be stalling. Projects with good ideas but declining contributor activity are the best absorption targets: the ideas survive and scale, the contributors get a more active community.

---

## 4. Due Diligence for Non-Profit Absorption

Absorbing another organization into MIR is a significant decision with legal, financial, operational, and reputational dimensions. MIR applies a structured due diligence process before any absorption agreement.

### Legal Structure Assessment

**Is the target organization also a 501(c)(3)?**

If yes, the merger can proceed as a standard non-profit merger: both organizations' boards approve, the assets transfer, and the absorbed organization typically dissolves. This is legally well-understood.

If the target is a different legal structure (LLC, B-corp, unincorporated project, for-profit company), the process is more complex. An LLC or corporation can donate its assets to MIR as a tax-deductible contribution, but the legal structure of the transaction changes. Unincorporated projects have no formal legal status to merge, so the absorption is really just hiring contributors and importing data, with no formal transaction required.

**What state is the organization incorporated in?**

Non-profit mergers require notification and often approval from the state attorney general in both the target's state and MIR's state of incorporation. Some states (California, New York) have more extensive requirements than others. MIR's legal counsel needs to review state-specific requirements before proceeding.

**Are there any pending litigation or regulatory issues?**

MIR cannot absorb another organization's legal problems. Due diligence includes checking for pending litigation, regulatory investigations, or unresolved disputes.

### Asset and Liability Assessment

**Data assets:**
- Volume and quality of the incident database
- Metadata completeness and schema compatibility
- License under which the data was collected (can it be incorporated into MIR's public registry?)
- Any data subject to privacy regulations (GDPR, CCPA) that limits what can be transferred

**Technology assets:**
- Source code (what license? is it transferable?)
- Infrastructure (servers, domains, APIs — what are the ongoing costs and contracts?)
- Accounts and integrations (GitHub repos, API keys, third-party service agreements)

**Intellectual property:**
- Trademarks, service marks, domain names
- Published research with copyright considerations
- Any IP that is licensed to third parties

**Financial liabilities:**
- Outstanding debts or payables
- Unfulfilled grant commitments (grants with deliverables attached)
- Employee/contractor obligations (severance, outstanding payments)
- Lease obligations

**Restricted funds:**
- Grants with restrictions on use (some foundation grants require the work to be used only for specific purposes)
- Donor-restricted funds
- These may not transfer freely to MIR's general operations

### Team Assessment

Who are the key contributors, and what do they want?

- Are there paid employees or contractors who would need to be hired or released?
- Are the founders or key contributors willing to join MIR, and in what capacity?
- Is there a volunteer community that sustains the project, and will they stay if the project joins MIR?
- Are there any compensation, equity, or benefit expectations that need to be addressed?

Non-profit absorptions don't involve equity payouts. Contributors who built something valuable don't receive financial compensation for the contribution. They receive recognition, mission continuation, and (if appropriate) roles within MIR. If key contributors expect financial compensation for the absorption, that's a deal-breaker for a nonprofit.

### Data Compatibility Assessment

MIR's incident schema has specific fields, taxonomies, and validation rules. Data imported from another organization needs to map to MIR's schema with enough fidelity to be useful.

The assessment process:
1. Obtain a sample dataset (100-1,000 records) from the target organization
2. Map their fields to MIR's schema
3. Identify gaps (fields that MIR requires that they don't collect)
4. Identify conflicts (fields where the same concept is captured differently)
5. Estimate the engineering effort required to import their historical data
6. Assess ongoing compatibility: would their future data collection process produce MIR-compatible data?

If the mapping exercise reveals fundamental incompatibilities (different definitions of what constitutes an incident, different severity scales, incompatible category taxonomies), the data may not be worth importing even if the organization is worth absorbing. The people and the community may transfer without the data.

### Governance Assessment

**How does the target organization's board feel about dissolution or merger?**

Non-profit boards have fiduciary duties to the mission. A board that believes the mission is best served by continuing as an independent organization will not approve a merger, regardless of what the founders or staff want. MIR needs to engage with the board early and honestly.

**Are there board members with specific concerns?**

Common concerns include: MIR's independence from AI providers, MIR's long-term sustainability, whether the absorbed organization's community will be respected, and whether the work will continue under the MIR umbrella. These concerns need to be addressed specifically, not dismissed.

**What are the governance rights of the absorbed organization?**

Will any former board members join MIR's board? Will the absorbed organization have an advisory role? What happens if MIR's mission evolves away from the absorbed project's focus? These need to be specified in the merger agreement.

### Donor and Grant Implications

**Donor notification:** Major donors to the absorbed organization typically need to be notified of the merger. Some may redirect their giving. Others may follow the mission to MIR and become MIR donors.

**Foundation grants:** Grants with specific purposes need review. A grant awarded to build and maintain an AI incident database can probably be used for MIR's registry. A grant awarded for a specific research project at the absorbed organization needs to be reviewed for whether it can transfer.

**IRS implications:** When a 501(c)(3) absorbs another 501(c)(3), the IRS needs to be notified of the change in organizational scope (if significant). MIR's tax counsel handles this.

---

## 5. AIID Case Study

The AI Incident Database (AIID), maintained by the Responsible AI Collaborative, is the most significant existing AI incident database. Any serious assessment of MIR's M&A landscape has to address AIID directly.

### What AIID Is

AIID has been collecting AI incident reports since 2020. As of early 2025, it has several thousand incidents catalogued. The database is open-source, publicly accessible, and has established itself as a reference point for AI harm research. It's cited in academic papers, policy documents, and journalism. The Responsible AI Collaborative is a small nonprofit that operates on foundation grants.

AIID's scope is broad: any case where an AI system caused or could have caused harm to individuals, communities, or society. This includes facial recognition errors that led to wrongful arrests, algorithmic bias in credit decisions, AI-generated content that spread misinformation, and many others. The incidents are typically documented from public sources (news articles, court records, academic papers) rather than through primary data collection from users.

### The Overlap with MIR

At first glance, AIID and MIR look similar. Both are nonprofit incident registries for AI systems. Both are committed to open access. Both see structured incident data as valuable for the field.

The differences are more significant than the similarities:

**Scope.** AIID tracks AI harms broadly, across all AI applications. MIR focuses specifically on model behavior in developer tools: how do AI coding assistants behave in real developer workflows? These are different questions with different answers.

**Data collection methodology.** AIID aggregates incidents documented in public sources, curated by the AIID team. MIR collects structured primary data from developers directly. These methodologies produce different kinds of data with different strengths. AIID's data captures high-profile, documented harms. MIR's data captures the daily, low-profile failures that rarely make news but accumulate into significant quality problems.

**Community.** AIID's community is researchers, journalists, and policy advocates. MIR's community is developers. Different tools, different language, different needs.

**Schema.** AIID's incident schema is built around harm documentation: who was harmed, by what system, with what consequences. MIR's schema is built around model behavior: what model, what tool, what task, what failure mode, what severity. The schemas reflect the different purposes.

### Should MIR and AIID Merge?

The honest assessment: probably not, at least not in Phase 2 or 3.

The missions are complementary but not identical. Combining them would require resolving fundamental differences in scope, methodology, and community. The organizational energy required to merge would likely cost more than the benefits gained. MIR would end up managing a broader harm tracking program that's outside its core focus, and AIID's researchers would end up inside an organization focused on developer tools in ways that don't serve their work.

There's also a credibility consideration. AIID's reputation comes partly from its independence and its specific focus on documented, verified AI harms. MIR's reputation comes from its structured primary data collection from developers. Merging changes both organizations' identity in ways that might reduce the credibility of the combined entity.

### What the Right Relationship Looks Like

Data-sharing partnership is the right starting point. Specifically:

- MIR incidents that meet AIID's criteria for documented AI harms should have a pathway to cross-submission to AIID, with developer consent
- AIID incidents that involve AI coding tools or model behavior relevant to MIR's taxonomy should be available to MIR for research purposes
- The two organizations should develop a common identifier standard so incidents can be cross-referenced without duplicating records
- Joint research: combining MIR's structured developer incident data with AIID's documented harm data creates research opportunities neither organization can pursue alone

If AIID were to face a funding crisis that threatened the database's continuity, the calculation changes. Losing AIID's historical incident record would be a significant loss for the field. In that scenario, MIR should be prepared to provide transitional hosting, help AIID find new funding, or in the last resort, absorb the database with AIID's blessing. But absorbing the database is not the same as merging the organizations. MIR can archive and maintain AIID's historical data as a distinct dataset without taking on AIID's broader harm-tracking mission.

### Ongoing Monitoring

MIR should maintain awareness of AIID's organizational health: funding sources, staff levels, community activity, grant renewals. If signals appear that AIID is struggling, MIR should initiate a direct conversation with Responsible AI Collaborative before the situation becomes a crisis.

---

## 6. Governance of Merged Entities

When MIR absorbs another organization, how does that organization continue to exist within MIR? The answer matters for the people involved, the community, and MIR's ability to retain the expertise and relationships that made the absorbed organization valuable.

### Option A: Named Program or Initiative

The absorbed organization becomes a named program within MIR. "MIR Code Safety Program" or "MIR Open-Source Model Evaluation Initiative" or similar. The name preserves the identity. The work continues under MIR's umbrella with dedicated resources.

This is the right structure when the absorbed organization has strong brand identity in its community, when the community might be lost if the transition feels too abrupt, and when the work is distinct enough from MIR's core registry that maintaining a separate named identity helps with clarity.

The program gets a designated lead (ideally from the absorbed organization's team), a defined budget within MIR's overall budget, and a reporting structure into MIR's leadership. The program's work is part of MIR's public reporting.

### Option B: Advisory Committee from Former Leadership

Former leaders of the absorbed organization form an advisory committee that provides ongoing input on the work that transferred to MIR. This is appropriate when the founders and board members of the absorbed organization are valuable advisors but don't want (or aren't appropriate for) operational roles within MIR.

The advisory committee meets quarterly, reviews the work that came from their former organization, provides guidance on community relationships and stakeholder expectations, and advocates within MIR for the work they helped build. Advisory committee members don't have governance authority. They have influence.

### Option C: Full Integration

The absorbed organization's work, team, and community are fully integrated into MIR's existing structure. No separate name, no separate advisory committee. The team members join MIR in defined roles. The data becomes part of MIR's registry. The community is invited into MIR's community.

Full integration is appropriate when the absorbed organization is small (one or two people), when the work is directly within MIR's core focus, and when the team members are enthusiastic about joining MIR rather than continuing a separate identity.

Full integration is the simplest structure but the most disruptive to the absorbed organization's community and identity. It should only be used when there's genuinely nothing to preserve.

### Protecting Legacy and Contributors

Every absorption agreement should include explicit commitments:

- **Attribution:** Historical incidents and research from the absorbed organization will be permanently attributed to the original organization. MIR doesn't erase history.
- **Recognition:** The absorbed organization's founders and major contributors are acknowledged in MIR's public communications about the absorption.
- **Role commitments:** Any staff who join MIR have written employment terms. MIR doesn't absorb an organization by hiring its founder for 90 days and then letting them go.
- **Community continuity:** MIR commits to maintaining the absorbed organization's community channels (or transitioning them thoughtfully) and to treating the community with respect.

### Communication Plan for Stakeholders

Every absorption requires a coordinated communication plan. The audiences are:

**The absorbed organization's community:** They need to hear what's changing, what's staying the same, and why this is good for the work they care about. They need to hear this before it's publicly announced.

**The absorbed organization's donors and funders:** They need to understand what happens to the money they contributed and how the work continues.

**MIR's existing community:** They need to understand what MIR is absorbing, why, and what it means for MIR's work.

**Media and researchers:** For significant absorptions, a public announcement with clear framing.

The communication plan should be developed jointly with the absorbed organization's leadership and should be reviewed by both organizations' boards before execution.

---

## 7. Legal Process for Non-Profit Merger

Non-profit mergers are legal transactions governed by state law. The specifics vary by state, but the general process is consistent.

### Step 1: Board Approval at Both Organizations

Both organizations' boards must approve the merger. This typically requires a supermajority vote (two-thirds or three-quarters, depending on each organization's bylaws). The vote should follow a period of due diligence during which board members have access to the full due diligence findings.

Board approval documents the rationale for the merger in writing. This documentation matters for state attorney general review and for the historical record.

**Typical timeline:** 2-4 months from when the boards begin formal merger consideration to approval.

### Step 2: Plan of Merger

A formal Plan of Merger document describes: the parties, the structure of the transaction (which organization survives, how assets transfer), the treatment of any liabilities, how employees and contractors are handled, and any specific commitments about how the work continues post-merger.

The Plan of Merger is the governing document for the transaction. It's drafted by legal counsel for both organizations and negotiated until both sides are satisfied.

**Typical timeline:** 1-3 months for drafting and negotiation.

### Step 3: State Attorney General Notification

Most states require notice to the state attorney general when a non-profit undergoes a significant transaction like a merger. Some states require approval, not just notice. California and New York have particularly robust requirements. The notification must include the Plan of Merger and the board approval documents.

The attorney general review is intended to ensure the merger serves the charitable mission. If the AG has concerns, they may request additional information or object to the merger.

**Typical timeline:** 30-90 days for AG review. Can be longer in jurisdictions with extensive requirements.

### Step 4: Asset Transfer

Once legal approvals are in place, the assets transfer. This includes:
- Transfer of financial accounts and cash
- Transfer of intellectual property (trademarks, copyrights, domain names)
- Transfer of grant agreements (requires funders to consent in some cases)
- Transfer of employment contracts and contractor agreements
- Transfer of data (subject to any privacy law requirements)
- Transfer of infrastructure (servers, hosting accounts, etc.)

Asset transfer is administratively intensive. MIR's operations team manages the transfer checklist in coordination with the absorbed organization's team.

**Typical timeline:** 1-3 months for asset transfer.

### Step 5: Dissolution of Absorbed Organization

Once assets have transferred, the absorbed organization files for dissolution with its state of incorporation. Dissolution requires a final board resolution, a final tax filing (IRS Form 990 for the partial year), and state filing. Dissolution terminates the absorbed organization's legal existence.

**Typical timeline:** 1-3 months.

### Step 6: IRS Notification

If the merger materially changes MIR's organizational purpose or scope, MIR may need to notify the IRS. This is handled by MIR's tax counsel. In most cases where the absorbed organization has a compatible mission, no IRS action is required beyond noting the change in MIR's next Form 990.

### Total Timeline

From the beginning of serious merger discussion to completion of dissolution: typically 6-12 months. Planning for this timeline is essential. MIR should not announce a merger and expect to complete it in 60 days.

### Legal Counsel Requirements

MIR needs experienced non-profit merger counsel for any absorption. This is specialized work. General corporate M&A lawyers don't necessarily understand non-profit law. Non-profit law firms with merger experience are essential for navigating state AG requirements, restricted fund analysis, and IRS implications.

MIR should identify non-profit merger counsel in Phase 2, before any specific merger is in progress, so the relationship exists when needed.

---

## 8. Anti-Fragmentation Strategy

MIR's most important contribution to the AI safety data space might not be running the best registry. It might be reducing the fragmentation that makes the entire space less effective.

### The Fragmentation Problem

Right now, someone wanting to understand AI model failure patterns has to check multiple databases, each with different schemas, different methodologies, different coverage, and different levels of maintenance. Researchers can't easily combine the data. Developers don't know which source to trust. Regulators can't cite a single authoritative source. This fragmentation is a direct obstacle to the goals that all these projects share.

MIR's scale advantage, if it achieves scale, is that it becomes the natural aggregation point. Projects that want their data to be used will want to be in MIR. Projects that are struggling to maintain infrastructure will see MIR as a solution. This is a network effect: the more incidents in MIR, the more valuable MIR is, which attracts more incidents, which makes MIR more valuable.

But network effects don't happen automatically. MIR has to actively cultivate them by making it easy for other projects to contribute data, by treating absorbed organizations well, and by maintaining the quality and independence that makes MIR worth pointing to.

### Proactive Outreach to Struggling Projects

MIR's staff should monitor the health of relevant projects in the AI safety data space. When a project shows signs of struggling (declining commit activity, contributor turnover, funding gaps, reduced response times to issues), MIR should reach out proactively.

The outreach is not a takeover offer. It's an offer to help: "We've noticed your project is going through a difficult period. We'd like to understand what you're facing and whether there's a way we can help, whether that's sharing infrastructure, helping you find funding, or talking about whether your work might find a home within MIR."

This framing matters. "Join MIR or shut down" is hostile and counterproductive. "We want your work to survive and scale, and we'd like to help figure out the best way to make that happen" is honest and respectful.

Some organizations will decline. They'd rather struggle independently than join MIR. That's a legitimate choice and MIR respects it. MIR can still maintain a data-sharing relationship even with organizations that decline absorption.

### Mission, Not Empire

MIR's absorption strategy must never be about growth for its own sake. Absorbing organizations to increase MIR's size, budget, or headcount without clear mission benefit is mission drift. Every absorption consideration starts with the question: "If we don't absorb this organization and it shuts down, what does the field lose?" If the answer is "something important and hard to replace," the absorption conversation is worth having. If the answer is "a project that was partially redundant anyway," the right response is to preserve the data if possible and move on.

The health of the AI safety data space as a whole matters more than MIR's organizational growth. If a struggling project can find a better home with another organization, MIR should facilitate that rather than insisting on being the destination.

---

## 9. Timeline and Priorities

### Phase 1 (Months 1-6): Awareness

MIR is too early to pursue absorptions in Phase 1. The organization isn't established enough to offer a credible home to other organizations. The focus is on building MIR's own foundation.

What MIR should do in Phase 1 regarding M&A:
- Map the landscape: catalogue relevant organizations, assess their health and mission alignment
- Establish data-sharing conversations with the most relevant organizations (AIID, OECD)
- Identify non-profit merger legal counsel for when it's needed

### Phase 2 (Months 7-18): Assessment

In Phase 2, MIR has enough establishment to be a credible partner and a credible home for smaller projects.

**Priority actions in Phase 2:**
- Identify and assess the top 5 absorption candidates based on mission alignment, organizational health, and data value
- Execute data-sharing agreements with 2-3 organizations
- Begin the AIID partnership conversation with an explicit discussion of the relationship model
- Complete one small-scale absorption (a struggling open-source tool project or a small academic project) as a learning exercise before attempting anything complex

**Success criteria:** Formal data-sharing agreements with at least two organizations. One small-scale absorption complete. Clear understanding of MIR's absorption capacity and process.

### Phase 3 (Months 19-36): Execution

Phase 3 is when MIR has the credibility, the infrastructure, and the organizational capacity to execute more significant absorptions.

**Priority actions in Phase 3:**
- Execute at least one absorption of a meaningful data-contributing organization
- Evaluate the AIID relationship again based on AIID's organizational health
- Begin conversations with relevant organizations in adjacent spaces (model evaluation, AI bias tracking) about data-sharing or program partnerships
- Formalize the anti-fragmentation strategy as public policy: MIR publishes a "We will help you" offer to struggling AI safety data projects

**Success criteria:** At least one significant absorption complete and operating successfully within MIR. MIR recognized as the natural consolidation point in the AI incident registry space.

### Phase 4 (Years 3-5): Ongoing Evaluation

Absorptions become a regular part of MIR's organizational lifecycle. The AI safety data space will evolve, new projects will emerge, some will struggle, and MIR should continue to serve as a consolidation point when it's the right answer.

In Phase 4, MIR establishes a formal organizational health monitoring program: regular reviews of the key organizations in the space, proactive outreach to those showing distress, and a well-worn absorption process that MIR can execute efficiently.

---

## 10. Financial Considerations for Absorptions

### What Absorptions Cost

Non-profit absorptions are not free. The direct costs include:

**Legal costs:** Non-profit merger counsel fees. Depending on complexity, this ranges from $20,000 to $100,000 or more. Absorptions of simple projects with no restricted funds and compatible legal structures are on the low end. Absorptions of organizations with complex grant structures, multiple funders, or state AG complications are on the high end.

**Due diligence costs:** Staff time, possible third-party data audit costs, technology assessment costs. Budget $10,000-50,000 in staff time for a thorough due diligence.

**Integration costs:** Engineering work to import data, migrate infrastructure, and integrate systems. Budget $50,000-200,000 depending on technical complexity.

**Transition costs:** Supporting former staff during the transition period, possible severance for staff who don't join MIR, communication costs.

Total cost for a small-scale absorption: $50,000-150,000. For a significant absorption: $200,000-500,000 or more.

### What Absorptions Generate

The absorbed organization may bring:

**Cash and financial assets:** Unrestricted cash transfers to MIR's general fund. Restricted cash must be used for its restricted purpose.

**Grants:** Active grants may transfer, providing ongoing revenue. The grant funder must consent.

**Data assets:** The value of imported incident data is hard to quantify in dollars but high in mission terms.

**Staff capacity:** If key contributors join MIR, they bring productive capacity. This reduces the net cost of the absorption.

**Donor relationships:** The absorbed organization's donors may become MIR donors.

### Financing Absorptions

MIR should not pursue absorptions it can't afford. Before initiating absorption conversations, MIR needs to have a clear funding plan for the absorption costs.

Options:
- **Bridge grant:** Some foundations support organizational consolidation in spaces they fund. A grant specifically for an absorption is possible.
- **Operating reserves:** MIR should maintain operating reserves that can cover unexpected absorption costs in Phase 3 and beyond.
- **Absorbed organization's assets:** Sometimes the assets being absorbed include enough cash to cover absorption costs.
- **Phased absorption:** Structure the absorption as a multi-phase process that spreads costs over 12-18 months rather than requiring a large upfront outlay.

MIR's financial policy: no absorption that would reduce operating reserves below three months of operating expenses.

---

## 11. Failed Absorption Scenarios: What to Watch For

Not every absorption attempt succeeds. Some fail in due diligence. Some fail during execution. Some complete legally but fail operationally (the community leaves, the data doesn't integrate, the team doesn't fit). Understanding failure modes in advance makes it easier to recognize them early and minimize damage.

### Failure Mode 1: The Due Diligence Surprise

During due diligence, a significant problem emerges that wasn't visible from the outside: restricted funds that can't transfer, pending litigation, a grant with conditions that conflict with MIR's policies, or data with privacy issues that make it unusable. The absorption ends before it begins.

**Response:** Cut cleanly and quickly. Thank the other organization for their transparency, explain why MIR can't proceed, and explore whether a data-sharing partnership is still possible. Don't try to structure around a fatal flaw.

### Failure Mode 2: The Board That Won't Approve

The absorbed organization's founders want to merge, but the board doesn't approve. The board believes the organization's mission is better served by independence or by a different partner.

**Response:** Accept the outcome. The board has legitimate authority and may be right. Revisit in 12-24 months if circumstances change. In the meantime, pursue a partnership with the organization.

### Failure Mode 3: The Community Exodus

The absorption completes legally, but the absorbed organization's community is unhappy with the change and leaves. The project's most active contributors find other homes. The data has been transferred but the ongoing contribution pipeline is gone.

**Response:** This is the most common absorption failure and the hardest to reverse. Prevention is better than response: invest heavily in community communication before and during the absorption. Make sure community members feel heard and valued. Give them visible roles in the combined organization. Be transparent about what's changing and why. If exodus happens anyway, focus on retaining the historical data and rebuilding community gradually. Don't try to force re-engagement.

### Failure Mode 4: The Cultural Mismatch

The organizations complete the legal merger, but the teams don't work well together. Different communication styles, different values about what kind of incidents belong in the registry, different approaches to community moderation. The combined organization is less functional than either was separately.

**Response:** Early culture conversations during due diligence can surface some of these issues. But some mismatches only become visible under real working conditions. If a cultural mismatch is severe, MIR should address it directly with the affected team members rather than hoping it resolves itself. In extreme cases, the right outcome is to help a mismatched team member find a better fit elsewhere rather than letting the tension damage the organization.

### Failure Mode 5: The Mission Drift

The absorption completes and succeeds operationally, but over time the absorbed organization's mission gradually shifts MIR's focus in ways that weren't intended. MIR starts tracking harms that are outside its core domain, or adopts a scope that dilutes the developer-focused registry.

**Response:** Clear mission statements and program boundaries at the time of absorption are the prevention. If drift happens, the board needs to recognize it and correct it. This may mean spinning out a program into a partnership relationship if it's genuinely better served by independence.

---

*This document is reviewed annually by MIR's board and updated based on the evolving landscape of AI safety organizations and MIR's organizational capacity.*

**Related Documents:**
- [08_Strategic_Partnerships_Pipeline](08_Strategic_Partnerships_Pipeline.md) — the partnership relationships that come before absorptions
- [10_Franchise_or_License_Model](10_Franchise_or_License_Model.md) — alternative to absorption for geographic expansion
- [01_Growth_Strategy_Overview](01_Growth_Strategy_Overview.md) — overall mission context that governs M&A decisions

---
*MIR (Model Incident Registry) | 501(c)(3) Non-Profit*
*Making AI model behavior visible, structured, and public.*
