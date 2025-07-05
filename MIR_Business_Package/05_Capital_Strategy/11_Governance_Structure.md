# MIR — Model Incident Registry
## Governance Structure

**Document:** 11_Governance_Structure.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Governance Overview](#1-governance-overview)
2. [Board of Directors](#2-board-of-directors)
3. [Executive Director Authority](#3-executive-director-authority)
4. [Advisory Council](#4-advisory-council)
5. [Community Governance for Taxonomy](#5-community-governance-for-taxonomy)
6. [Preventing Regulatory Capture](#6-preventing-regulatory-capture)
7. [Conflict of Interest Policy](#7-conflict-of-interest-policy)
8. [Board Recruitment Timeline and Targets](#8-board-recruitment-timeline-and-targets)
9. [Governance Documents Checklist](#9-governance-documents-checklist)

---

## 1. Governance Overview

MIR's governance is designed around one priority: protecting editorial independence. Everything else — board composition, authority delegation, conflict of interest rules — flows from that.

In a 501(c)(3), governance replaces the equity stake. No one "owns" MIR. The board holds MIR in trust for the public benefit purpose stated in the charter. The Executive Director runs operations under board authority. The community governs the technical standards that make MIR's data credible.

This is not a passive governance structure. The board needs to be actively engaged: reviewing financials, approving significant decisions, and providing the human credibility that makes funders and the research community trust MIR's independence.

---

## 2. Board of Directors

### Composition

**Target size:** 5-7 members
**Minimum for operations:** 3 members
**Quorum:** Majority of sitting directors

The board should include expertise across:
- Technical (AI/ML engineering, systems architecture, security)
- Legal (non-profit law, technology law, IP)
- Financial (accounting, non-profit finance, audit experience)
- Research (AI safety, academic research, scientific publishing)
- Community (developer community, open-source governance)

### Board Chair

The board chair must be an independent director — not the founder, not the Executive Director. This is non-negotiable for major foundation funders and reflects standard non-profit governance.

The chair's role:
- Facilitates board meetings
- Leads the Executive Director evaluation process
- Signs major legal documents
- Serves as primary board contact for funders and media

### Board Term Limits

Each director serves a 2-year term, renewable twice (6 years maximum on the board). Staggered terms so we don't lose a majority of the board in any single year.

### Board Compensation

No cash compensation for board service in Years 1-3. Directors may be reimbursed for reasonable travel expenses for in-person board meetings. Board service is volunteer.

This is standard for early-stage non-profits and expected by funders. If board compensation becomes necessary to attract the right people in later years, add it to the bylaws with board approval.

### Board Responsibilities

- Approve the annual operating budget
- Approve major grants (over $50,000) and contracts (over $25,000)
- Set and annually review Executive Director compensation
- Review and approve audited financials
- Elect and remove directors
- Amend bylaws
- Approve any changes to the conflict of interest policy
- Provide strategic direction and fiduciary oversight

### What the Board Doesn't Control

- Individual incident classifications
- Model quality scores
- Publishing decisions (what gets published, when)
- Specific research findings

Editorial decisions stay with the Executive Director and the editorial team, operating under published policies. Board oversight is organizational, not editorial.

---

## 3. Executive Director Authority

Jason (founder) serves as Executive Director. This is the operational role: build the organization, execute the mission, manage staff and contractors, represent MIR externally.

### ED Authority (No Board Approval Required)

- Hire and fire staff and contractors within the approved budget
- Execute contracts under $25,000
- Accept grants under $50,000 (with board notification)
- Make all editorial and programmatic decisions (incident classification, publishing)
- Manage day-to-day financial operations within the approved budget
- Represent MIR to media, funders, and the public

### ED Authority (Requires Board Approval)

- Changes to ED compensation
- Contracts over $25,000
- Grants over $50,000
- Any change to the conflict of interest policy
- Significant changes to MIR's programs or earned revenue model
- Taking on debt of any kind
- Any transaction with a related party (board member, major donor, advisor)

### ED Evaluation

The board evaluates the ED annually. The evaluation covers:
- Progress against board-approved goals
- Financial performance (budget vs. actuals)
- Team and organizational health
- Stakeholder and community feedback

---

## 4. Advisory Council

The Advisory Council is a group of external advisors who provide expertise and credibility without governance authority. They don't vote on organizational decisions.

### Structure

- 8-15 members
- Serve 2-year terms, renewable
- Meet twice per year (all together); some available for informal consultation
- Receive no compensation; founding donors at the Patron level ($25K+) may hold advisory roles

### Who to Recruit

Target profiles:
- Senior AI/ML researchers with public credibility in AI safety and model evaluation
- Former regulators or policy staff with AI policy experience (FTC, NIST, EU AI Act implementation)
- AI security researchers
- Non-profit governance experts
- Senior engineers from major AI consumer companies (not providers)
- Journalists who cover AI accountability

### Advisory Council Responsibilities

- Provide input on incident taxonomy updates (before public publication)
- Review MIR Model Scorecard methodology (before publication)
- Connect MIR to relevant networks, funders, and research collaborators
- Serve as public validators of MIR's independence and methodology

### Advisory Council Limitations

- No voting rights on any organizational decision
- No editorial authority over incident data or model scores
- No access to unpublished data beyond what's needed for taxonomy review
- Must comply with MIR's conflict of interest policy

---

## 5. Community Governance for Taxonomy

The incident taxonomy is MIR's core scientific contribution. It needs to be credible to researchers, regulators, and the developer community. That means the taxonomy isn't controlled by the board, the ED, or the advisory council alone — it has community input.

### Taxonomy Governance Process

**Version updates:** Major taxonomy changes (adding or removing categories, changing severity definitions) go through a public comment period of 30 days before adoption. Any GitHub contributor can comment. The MIR editorial team reviews comments and publishes a response before finalizing changes.

**Taxonomy Working Group:** A standing group of 5-7 community members who review proposed changes in detail. Selected by application and rotated annually. Not appointed by the board.

**AI Safety Advisory Input:** The Advisory Council reviews major taxonomy changes before the public comment period. Their input shapes the proposal, not the final decision.

**Publication:** Every taxonomy version is published with a version number, change log, and rationale. Deprecation of old versions follows a 6-month overlap period.

This structure prevents any single entity — including MIR's own leadership — from unilaterally changing the definitions that determine how incidents get classified.

---

## 6. Preventing Regulatory Capture

"Regulatory capture" is when an accountability organization comes to be controlled by the entities it's meant to hold accountable. For MIR, that means LLM providers. Here's how we prevent it structurally:

**No provider employees on the board.** This is written into the bylaws. Current employees of organizations that produce commercial LLMs (Anthropic, OpenAI, Google, Meta, Mistral, Cohere, etc.) are ineligible for board service.

**No provider investment.** MIR will not accept equity-like investments from LLM providers. Provider relationships are structured as data licensing agreements only, with published, non-negotiable terms.

**No provider-restricted grants.** If a provider wants to fund MIR's work, they may give an unrestricted gift through the standard gift process. They may not attach conditions to that gift that influence editorial, programmatic, or research decisions.

**Advisory Council provider restriction.** Current employees of major LLM providers are not eligible for Advisory Council membership. Former employees are eligible after a 2-year waiting period.

**Annual independence audit.** The board annually reviews all funder relationships, advisory council members, and material contracts for potential conflicts. Results are published in the annual report.

**Whistleblower policy.** Any staff, contractor, board member, or advisor who believes MIR is compromising its independence can report to the board chair without retaliation. The policy is published publicly.

---

## 7. Conflict of Interest Policy

### Core Policy

Board members, officers, key staff, and advisors must disclose any financial or personal interest that could create a conflict with MIR's decisions. Disclosure doesn't automatically disqualify — it triggers a recusal process.

### Annual Disclosure

Every board member, officer, and advisory council member completes an annual conflict of interest disclosure form listing:
- Employers and consulting clients
- Significant financial interests in companies related to AI
- Family members employed by relevant organizations
- Board positions at other organizations that might be affected by MIR decisions
- Any other relationship that a reasonable person might consider a conflict

### Recusal Process

When a board member has a potential conflict with a specific decision:
1. They disclose the conflict at the meeting
2. They leave the room for the discussion and vote
3. The remaining directors vote
4. The conflict and recusal are documented in meeting minutes

### Specific MIR-Relevant Conflicts

- Board member works for a company that buys MIR's enterprise API → Recuse from pricing decisions for that tier
- Board member is an investor in a company whose AI products are in MIR's registry → Recuse from any decisions that might affect how that company's incidents are handled
- Advisor has a consulting engagement with an LLM provider → Disclosed; excluded from taxonomy discussions that directly affect that provider's products

---

## 8. Board Recruitment Timeline and Targets

### Founding Board (April 2026): 3 Members

**Seat 1:** Jason (Executive Director, non-voting on self-interest matters)
**Seat 2:** Independent technical director — AI/ML engineer or researcher with 10+ years in production systems
**Seat 3:** Independent governance/legal director — Non-profit attorney or governance specialist

These three form the board immediately, adopt bylaws, and begin operations. Jason serves as interim board chair until an independent chair is elected.

### Expanded Board (September 2026): 5 Members

**Seat 4:** Financial director — CPA or CFO with non-profit experience
**Seat 5:** Research/community director — AI safety researcher or developer community representative

Jason gives up the board chair to the independent chair at this point.

### Full Board (March 2027): 5-7 Members

Add 0-2 more directors based on specific gaps identified in the first year. Priority for any gaps in: regulatory/policy expertise, fundraising experience, and geographic diversity.

### Target Profile for Recruiting

For each independent board seat, target candidates who:
- Have no conflicts with MIR's mission (no current employment at LLM providers)
- Have relevant expertise (technical, legal, financial, or community)
- Are willing to commit to meaningful engagement (not just a name on a page)
- Are trusted within the AI developer or research community
- Understand non-profit governance

How to find them: AI safety organizations, non-profit governance networks, university CS and law departments, former government tech policy staff, the EFF board and advisor network.

---

## 9. Governance Documents Checklist

| Document | Status | Target Date |
|---|---|---|
| Articles of Incorporation | To be filed | April 2026 |
| Bylaws | Draft ready | April 2026 |
| Conflict of Interest Policy | Draft ready | April 2026 |
| Whistleblower Policy | To be drafted | May 2026 |
| Document Retention Policy | To be drafted | May 2026 |
| Executive Director Employment Agreement | To be drafted | April 2026 |
| Board Orientation Package | To be drafted | April 2026 |
| Annual Disclosure Form | To be drafted | May 2026 |
| Advisory Council Terms of Reference | To be drafted | July 2026 |
| Community Taxonomy Governance Policy | To be drafted | August 2026 |

All governance documents are reviewed by the non-profit attorney before adoption. Annual review by the board.

---

*Related: 01_Funding_Strategy_Overview.md | 06_Major_Foundation_Readiness_Checklist.md | 14_Funder_FAQ_Document.md*
