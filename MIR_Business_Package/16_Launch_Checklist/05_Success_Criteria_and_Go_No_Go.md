# MIR | Model Incident Registry
## Success Criteria and Go/No-Go Framework

**Document**: 05 — Success Criteria and Go/No-Go
**Version**: 1.0
**Classification**: Internal Strategy
**Last Updated**: 2026-03-14
**Owner**: Executive Director & Board of Directors

> Every phase of MIR has a gate. Before we move forward, we prove we're ready. This document defines exactly what "ready" means at each stage, who makes the call, and what happens if we're not there yet.

---

### Table of Contents

1. [Phase Gates Overview](#1-phase-gates-overview)
2. [Phase 1 to Phase 2: CLI Beta to Public Launch](#2-phase-1-to-phase-2-cli-beta-to-public-launch)
3. [Phase 2 to Phase 3: Launch to Growth](#3-phase-2-to-phase-3-launch-to-growth)
4. [Phase 3 to Phase 4: Growth to Institution](#4-phase-3-to-phase-4-growth-to-institution)
5. [Decision Authority](#5-decision-authority)
6. [What Happens When Criteria Aren't Met](#6-what-happens-when-criteria-arent-met)

---

## 1. Phase Gates Overview

MIR has four phases. Each phase ends with a gate, a set of criteria that must be met before moving to the next phase. The gates exist to prevent the most common startup failure mode: scaling before you're ready.

| Phase | Duration | Key Question |
|-------|----------|-------------|
| **Phase 1**: CLI Beta | Month 1-2 | Does the tool work? |
| **Phase 2**: Public Launch | Month 3 | Will people use it? |
| **Phase 3**: Growth | Month 4-6 | Is the data valuable? |
| **Phase 4**: Institution | Month 7-12 | Can this sustain itself? |

Moving from one phase to the next is an explicit decision, not an automatic progression. Just because month 3 arrives doesn't mean we launch. We launch when the criteria are met. Time pressure is real, but shipping something broken is worse than shipping late.

---

## 2. Phase 1 to Phase 2: CLI Beta to Public Launch

This gate answers: "Is the product ready for the public?"

### Mandatory Criteria (All Must Pass)

Every item in this section must have a green checkmark before the Launch Lead can request a go decision. No exceptions. No "we'll fix it after launch." If it's mandatory, it's mandatory.

**Product**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| CLI installs without errors on macOS, Linux, Windows | Fresh install test on each OS | 0 failures on 3 test machines |
| All 4 agent integrations functional | End-to-end test per agent | 100% of integrations capturing incidents |
| Submission pipeline: submit, validate, store, display | Full pipeline test | Incident visible in dashboard within 5 minutes of submission |
| Offline mode works | Disconnect test: 10 submissions queued, reconnect, verify all arrive | 100% delivery |
| API handles 10x expected launch traffic | Load test at 10,000 submissions/hour | P95 latency under 500ms, 0% error rate |
| Dashboard loads and displays data correctly | Manual QA pass | No broken pages, no empty states with data present |

**Legal**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| 501(c)(3) application filed | IRS confirmation | Filed, receipt in hand |
| Terms of Service published | Live at mir.dev/terms | Reviewed by attorney |
| Privacy Policy published | Live at mir.dev/privacy | Reviewed by attorney, GDPR compliant |

**Security**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| External pen test completed | Third-party report | All critical and high findings resolved |
| Rate limiting active and tested | Load test with rate limit triggers | Limits enforce correctly under load |
| Data quality pipeline functional | Test with good and bad submissions | Good submissions pass, bad submissions quarantined |

**Operations**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| On-call rotation staffed for launch week | Schedule published | Minimum 2 people, no single person more than 3 consecutive nights |
| Runbook reviewed by all team members | Sign-off in war room channel | 100% of team members confirmed |
| Database backup and restore tested | Restore test from backup | Full restore completed in under 30 minutes |
| Monitoring and alerting active | Alert test (trigger each alert) | All critical alerts fire correctly |

**Communications**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Press kit assembled | Downloadable at mir.dev/press | Contains all items from [01 checklist](01_Pre_Launch_Checklist.md) |
| Website live with all required pages | Manual review | Landing, dashboard, about, docs, blog, contact |
| Social media accounts active | Accounts created and first posts drafted | Twitter, GitHub org, LinkedIn minimum |

### Advisory Criteria (Should Pass, Won't Block Launch)

These are important but not launch-blocking. If they're not met, document why and set a deadline for completion.

| Criterion | Target | Fallback |
|-----------|--------|----------|
| Discord community server configured | Before launch | Launch within 30 days |
| Mobile dashboard responsive | Full mobile support | Usable (not broken) on mobile is acceptable |
| All medium pen test findings resolved | Before launch | Resolved within 30 days with tracked timeline |
| Blog launch post published | At launch | Publish within 48 hours |
| Beta tester testimonials collected | 5+ quotes for press kit | Launch without, collect in first week |

### Gate Decision

The Launch Lead compiles the scorecard and presents it to the board. Every mandatory criterion must show GREEN. The Launch Lead recommends GO or NO-GO. The board votes. Majority rules, but the Executive Director has veto power on GO (can delay but cannot override a NO-GO).

---

## 3. Phase 2 to Phase 3: Launch to Growth

This gate answers: "Did the launch work? Is there enough traction to invest in growth?"

This review happens at Day 30 post-launch. The data from the first 30 days determines whether MIR doubles down on growth or pivots its approach.

### Mandatory Criteria

**Traction**

| Criterion | Measurement | Threshold | "Watch" Threshold |
|-----------|-------------|-----------|-------------------|
| Validated incident submissions | Registry count | 1,000+ | 500-999 |
| Registered users | Account count | 500+ | 250-499 |
| CLI installs | Package manager download counts | 1,000+ | 500-999 |
| Repeat submitters | Users with 3+ submissions | 100+ | 50-99 |

The "Watch" threshold means: not a failure, but not healthy enough to invest in growth without understanding why. If any metric lands in the Watch zone, conduct user research (10+ interviews) before proceeding.

**Data Quality**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Validation pass rate | Submissions passing automated validation / total | 70%+ |
| Moderation queue time | Average time from submission to public | Under 4 hours |
| Community flags | Percentage of public incidents flagged by users | Under 5% |
| Spam incidents detected | Incidents quarantined as spam / total | Under 10% |

If the validation pass rate is under 70%, the CLI's submission UX needs work. People are trying to submit but the data isn't good enough. That's a product problem, not a user problem.

If community flags are above 5%, legitimate-looking bad data is getting through validation. That's a pipeline problem.

If spam is above 10%, the abuse prevention measures need hardening before scaling.

**Operational Health**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| API uptime | Monitoring data | 99.5%+ |
| Support response time (critical) | Ticket tracking | Under 4 hours average |
| Support response time (general) | Ticket tracking | Under 48 hours average |
| Zero data loss incidents | Incident count | 0 |

**Financial**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Burn rate on track | Actual spend vs. budget | Within 15% of plan |
| Runway remaining | Cash + committed grants | 6+ months |
| At least 1 grant application submitted | Application count | 1+ |

### Gate Decision

The Executive Director compiles the 30-day report and presents to the board. Three possible outcomes:

**GO**: All mandatory criteria met. Proceed to Phase 3 growth plan. Hire planned roles. Invest in partnerships and research.

**CONDITIONAL GO**: Most criteria met, 1-2 in Watch zone. Proceed with growth but allocate resources to address weak areas first. Re-check the weak criteria at day 45.

**NO-GO**: Multiple criteria missed or any single catastrophic failure (data loss, security breach, sub-500 submissions). Pause growth investment. Conduct thorough analysis. Present revised plan to board within 2 weeks.

---

## 4. Phase 3 to Phase 4: Growth to Institution

This gate answers: "Is MIR producing enough value to justify becoming a permanent institution?"

This review happens at Day 90 post-launch (Month 6 overall). This is the big one. At this point, the founding team has been working for 6 months. Grants are running down. The question is whether MIR has demonstrated enough value to attract the sustained funding needed to become a real institution.

### Mandatory Criteria

**Impact**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Validated incident submissions | Registry count | 10,000+ |
| Active monthly submitters | Unique users submitting in last 30 days | 500+ |
| Intelligence report published | Publication status | Published and distributed |
| Press citations of MIR data | Media monitoring | 10+ articles citing MIR data |
| Research usage | Academic papers or projects using MIR data | 3+ |

10,000 submissions is the credibility threshold. Below this, MIR is interesting. Above it, MIR is a resource. The intelligence report is the proof that MIR's data produces insight you can't get anywhere else.

**Sustainability**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Grant applications submitted | Application count | 3+ |
| Grants awarded or strong pipeline | Confirmed or high-probability funding | 12+ months runway projected |
| Enterprise interest documented | Inbound inquiries | 5+ companies |
| Advisory board assembled | Confirmed members | 5+ advisors |
| Sustainability model drafted | Board-reviewed document | Completed and presented |

If the grant pipeline doesn't project 12+ months of runway, MIR can't responsibly plan as an institution. This doesn't mean grants must be awarded by day 90, but there must be a credible path to funding.

**Partnerships**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Formal partnerships signed | Agreement count | 2+ |
| Partnership types diversified | University, industry, and/or nonprofit | At least 2 different categories |

**Organizational Maturity**

| Criterion | Measurement | Threshold |
|-----------|-------------|-----------|
| Team roles filled | Critical positions staffed | Engineering, community, research |
| Documentation current | Architecture, ops, processes | All critical docs up to date |
| Bus factor | Critical systems with 2+ knowledgeable people | No single points of failure |
| Incident response tested | Real or simulated incident handled | At least 1 successful response |

### Gate Decision

This is a board-level decision with a formal vote. The Executive Director presents the 90-day report with a recommendation. Three possible outcomes:

**GO to Phase 4**: All criteria met. MIR proceeds as a permanent institution. Execute the sustainability model. Hire the year-2 team. Pursue long-term grants and institutional partnerships.

**EXTEND Phase 3**: Most criteria met but sustainability not yet proven. Extend Phase 3 by 90 days with a focused plan on the gaps. The board must approve the extension budget. If criteria still aren't met after extension, proceed to wind-down evaluation.

**WIND DOWN**: Criteria significantly missed. The board authorizes a graceful wind-down: open-source all code, publish all data as a permanent archive, transfer the registry to an existing institution if possible, close the organization with dignity and transparency.

Wind-down is not failure. It means the timing, market, or approach wasn't right. Publishing the data and code ensures the work lives on even if the organization doesn't.

---

## 5. Decision Authority

### Who Calls Go/No-Go

| Gate | Recommender | Decider | Veto Power |
|------|-------------|---------|------------|
| Phase 1 → 2 (Launch) | Launch Lead | Board (majority vote) | Executive Director can delay only |
| Phase 2 → 3 (Growth) | Executive Director | Board (majority vote) | None (board decision is final) |
| Phase 3 → 4 (Institution) | Executive Director | Board (supermajority: 2/3) | None |

### Why the Board Decides

These are existential decisions. Launching too early, growing too fast, or committing to institutional permanence without the foundation, each of these can destroy MIR. The Executive Director is too close to the work to be objective about readiness. The board provides the outside perspective needed for honest assessment.

### Conflict Resolution

If the Executive Director and the board disagree on a go/no-go decision:

The Executive Director presents their case with data. The board asks questions. If the disagreement persists, the board decision stands, except at the Phase 1 → 2 gate where the Executive Director can delay (but not proceed against a board NO-GO).

If a board member has a conflict of interest (e.g., works for an AI provider whose data is in the registry), they recuse from the vote. Conflicts must be declared before the meeting, not during.

---

## 6. What Happens When Criteria Aren't Met

Missing a gate isn't the end of the world. It's information. Here's the protocol:

### Step 1: Diagnose (48 hours)

Why was the criterion missed? There are only three real answers:

**We didn't execute well enough.** The plan was right, we just didn't deliver. Fix: improve execution. Ship what's needed. Try again.

**The plan was wrong.** Our assumptions about what users want, how fast we'd grow, or what the market looks like were incorrect. Fix: revise the plan based on what we've learned. Present revised targets.

**External factors changed.** A competitor launched, a provider made changes that affected our tool, the funding landscape shifted. Fix: adapt to the new reality. May require significant strategy changes.

### Step 2: Revised Plan (1 week)

The responsible party (Launch Lead for Phase 1 → 2, Executive Director for later gates) presents a revised plan to the board:

What specifically wasn't met and why. What the revised timeline and targets are. What resources or changes are needed. What the risks are if we extend.

### Step 3: Board Approval

The board reviews the revised plan and decides: approve the extension, approve with modifications, or initiate wind-down evaluation.

### Maximum Extensions

| Gate | Maximum Extension |
|------|-------------------|
| Phase 1 → 2 | 4 weeks |
| Phase 2 → 3 | 6 weeks |
| Phase 3 → 4 | 90 days |

Extensions beyond these maximums require a formal wind-down evaluation. This doesn't mean MIR shuts down, but the board must explicitly decide to continue rather than defaulting to "just one more month."

### The Honest Conversation

There's a moment in every struggling project where the team needs to have the honest conversation. Are we behind because of fixable problems, or because this isn't working? The gate system forces this conversation at regular intervals instead of letting it fester.

The Executive Director's job at every gate is to present the truth, not the version that keeps the project alive. If the data says MIR isn't gaining traction, say so. The board can't make good decisions with optimistic projections. Better to course-correct at month 3 than to run out of money at month 9 still hoping things will turn around.

Optimism is a fundraising tool. Honesty is a management tool. At the gate, we use honesty.

---

*Cross-references: [01_Pre_Launch_Checklist.md](01_Pre_Launch_Checklist.md) | [03_Post_Launch_30_60_90_Day_Plan.md](03_Post_Launch_30_60_90_Day_Plan.md) | [04_Contingency_Plans.md](04_Contingency_Plans.md)*

---

**MIR | Model Incident Registry**
*The CVE for AI Model Behavior*
