# MIR — Model Incident Registry
## Go-To-Market Plan

**Document:** 02_Go_To_Market_GTM_Plan.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [GTM Overview](#1-gtm-overview)
2. [Phase 1: Infrastructure (March-May 2026)](#2-phase-1-infrastructure-march-may-2026)
3. [Phase 2: Seeding (May-July 2026)](#3-phase-2-seeding-may-july-2026)
4. [Phase 3: Launch (August 2026)](#4-phase-3-launch-august-2026)
5. [Phase 4: Growth (September 2026 onward)](#5-phase-4-growth-september-2026-onward)
6. [GTM by Audience Segment](#6-gtm-by-audience-segment)
7. [Key Risks and Contingencies](#7-key-risks-and-contingencies)
8. [Success Gates](#8-success-gates)

---

## 1. GTM Overview

MIR's go-to-market is a phased launch over 6 months, starting with private infrastructure building and ending with a public launch tied to the CLI v1.0 release in August 2026.

The core principle: don't launch to an empty registry. The Hacker News effect — 10,000 visitors in 24 hours — is only valuable if there's something for those visitors to see, explore, and return for. Launching before the registry has enough data creates a bad first impression that's hard to recover from.

Seeding with quality data, building relationships with early adopters, and timing the public launch to a news hook (CLI v1.0 + EU AI Act effective date context) is the right sequencing.

---

## 2. Phase 1: Infrastructure (March-May 2026)

**Goal:** Have working product and quality content before anyone who matters sees it.

### Build

- CLI v0.1 to v0.5: Working, tested, handles the core `mir report` flow
- Registry MVP: Public web interface showing incidents, filterable by model and failure type
- Website v1: Clean, technical, complete. Not beautiful — complete.
- Incident taxonomy v1.0: Documented, published, findable

### Seed the Registry

Before public launch, populate the registry with at least 100 high-quality incidents. Sources:
- Founder's own documented incidents (with appropriate disclosure)
- Public GitHub issues where developers reported AI model failures (with permission or public post reference)
- Collaborators who agree to seed their known incidents
- Public forum posts with documented failures (cited, de-identified)

100 incidents gives visitors something to explore and shows the taxonomy works in practice.

### Internal Documentation

- API documentation v1 complete
- CLI README complete and comprehensive
- Contributing guide published
- Taxonomy specification published as PDF and on website

### Stealth Community Building

Before public launch, privately share the CLI beta with 20-30 developers the founder has direct relationships with. Ask them to:
- Report any real failures they encounter
- Give technical feedback on the CLI UX
- Tell 2-3 other developers about it (not publicly, just personally)

This creates a small founding community that can vouch for MIR's quality when the public launch happens.

---

## 3. Phase 2: Seeding (May-July 2026)

**Goal:** Build from 100 to 500+ incidents. Establish presence in developer communities. Begin press relationship building.

### Community Seeding

**Hacker News:** A low-key "Is anyone else keeping track of AI model failures?" thread to gather feedback and generate early awareness without a formal launch. Not a product launch post — a genuine discussion thread.

**Reddit:** Engage in r/MachineLearning, r/LocalLLaMA, r/ClaudeAI, and r/ChatGPT with relevant comments when model failure discussions arise. Reference MIR where genuinely relevant. Not spam — genuine contribution.

**Discord:** Join AI developer Discord servers (Cursor community, Claude developers, Aider users). Contribute to conversations. Be a useful member before promoting anything.

**Twitter/X:** Create the MIR account. Post substantive content: taxonomy breakdowns, interesting patterns in the early incident data, technical posts about specific failure types. Build followers before the launch so the launch announcement has an audience.

### Press Seeding

Reach out to 5-7 journalists with an early look at MIR before the public launch. Frame it as "I'm working on something and wanted to give you a heads up before it goes public."

Target: AI-focused writers at Ars Technica, MIT Technology Review, and The Register. Also reach out to AI-specific newsletters: Import AI (Jack Clark), AI Snake Oil, and TLDR AI.

Not a full press launch — just a heads up that creates awareness before the August launch and potentially produces a story timed to the launch.

### Content Production

Start publishing technical content in May to establish the MIR website as a genuine technical resource before launch:
- "Why we built an incident taxonomy for AI models" — methodology article
- "The most common AI model failure type we're seeing" — data-driven content from the early incidents
- "How to integrate MIR with Claude Code" — technical tutorial

These serve double duty: they build search presence and they demonstrate MIR's technical credibility.

---

## 4. Phase 3: Launch (August 2026)

**Goal:** CLI v1.0 in the hands of 1,000+ developers within 30 days.

### Launch Day

**Hacker News:** "Show HN: MIR — Public registry for AI model behavior failures, CVE-style."

Timing: Tuesday or Wednesday morning PST (highest HN traffic). The post should come from Jason's personal HN account with established karma, not a new account.

Post content: concise description of the problem, what MIR is, link to the CLI repo, link to the registry. No marketing language. Technical and direct.

**GitHub:** Repository should be public by launch day with 100+ stars already seeded by the beta community. First impressions matter on GitHub — don't launch with 0 stars.

**Social:** Coordinated posts on Twitter/X, LinkedIn, and Mastodon. Short, specific, link to the HN post initially then to the CLI repo once that's live.

**Email:** To the email list built during the seeding phase (even if small — 100-200 people). Personal note from Jason.

**Press release:** Sent to the 5-7 journalists who got early looks, and to a broader list of 15-20 AI/tech journalists. Embargo lifted on launch day.

### Launch Week

- Respond to all HN comments (the founder should be in the thread all day on launch day)
- Monitor GitHub issues — respond within 24 hours to anything during launch week
- Write a "launch day reflections" post for the blog the following week
- Do at least one podcast recording in the week following launch (schedule this during seeding phase)

### Launch Metrics to Track

| Metric | Day 1 Target | Day 30 Target |
|---|---|---|
| HN upvotes | 200+ | — |
| CLI GitHub stars | 200+ | 1,000+ |
| CLI downloads | 500+ | 2,000+ |
| Registry incidents | 500+ | 1,500+ |
| Website unique visitors | 3,000+ | 10,000+ |
| Press articles | 1 | 3+ |

---

## 5. Phase 4: Growth (September 2026 onward)

**Goal:** Sustain momentum, expand the community, and convert awareness into incidents, contributors, and revenue.

### Conference Circuit

September-November 2026 is AI conference season (NeurIPS workshops, QCon AI, AI Engineer Summit). Jason should be speaking at 2+ events. Talks are titled around the data: "What 1,000 AI model incidents tell us about production failures" — not a product pitch, a research talk based on registry data.

### Research Publication

The first MIR Model Scorecard, published November-December 2026, is the major Phase 4 content event. It should be:
- Substantive enough to be cited by researchers
- Written accessibly enough to be covered by tech press
- Specific enough to generate developer discussion

This is the moment MIR becomes not just a tool but a data source.

### Enterprise Outreach

By December 2026, with 2,000+ registry incidents and a published Scorecard, begin direct outreach to enterprise AI teams for the API. These aren't cold calls — they're targeted outreach to teams at companies known to be heavy AI users, armed with specific data relevant to what they're deploying.

### Community Programs

Launch the taxonomy working group in October 2026. 5-7 developers selected by application to review and refine the taxonomy. This deepens community investment and generates the governance activity that major funders want to see.

---

## 6. GTM by Audience Segment

### Developers (Primary)

**Reach:** GitHub, HN, Reddit, Discord, conference talks
**Conversion:** CLI download, registry submission
**Message:** "Report your failures in 30 seconds. See if you're alone or if it's systemic."
**Timing:** Start May 2026 (seeding), peak August 2026 (launch)

### Enterprise AI Teams (Secondary)

**Reach:** LinkedIn, direct outreach, conference talks, press coverage
**Conversion:** Enterprise API trial, then subscription
**Message:** "Real-time model quality data you can't get from provider documentation."
**Timing:** Start December 2026 (after Scorecard publishes)

### Researchers (Tertiary)

**Reach:** Academic publications, arXiv, research conferences (NeurIPS, ICML workshops), research Twitter/X
**Conversion:** Research API access, citation of MIR data in publications
**Message:** "The first systematic, structured dataset of AI model behavior failures in production."
**Timing:** Start with Scorecard publication November 2026

### Funders (Quaternary)

**Reach:** Direct relationship development, press coverage, conference visibility
**Conversion:** Grant application review, major donor cultivation
**Message:** "Building the shared infrastructure that makes AI accountability possible."
**Timing:** Ongoing from April 2026 (grant applications)

---

## 7. Key Risks and Contingencies

**Risk: Low HN traction on launch post**
If the launch HN post doesn't gain traction (under 100 upvotes), the post may not be well-timed or the title may not resonate. Contingency: Have 2-3 backup community members ready to engage with genuinely substantive comments (not vote manipulation), which drives organic visibility. Repost with different framing if first attempt doesn't gain traction.

**Risk: Low incident volume in first 30 days**
If developers install the CLI but don't submit incidents, the registry stays thin. Contingency: Active founder outreach to the beta community asking for any incidents they can submit. Host a "contribute your first incident" virtual event. Make the first incident submission feel like a founding moment.

**Risk: Press pitch falls flat**
If pre-launch journalist outreach doesn't generate coverage, the launch is more dependent on HN and community channels. Contingency: Use the Scorecard publication in November as a second press moment. The data angle is often more compelling to journalists than the product launch angle.

**Risk: Model provider public criticism**
If a major provider publicly criticizes MIR's data quality or methodology, it creates attention (good) but also requires response (time-consuming). Contingency: All methodology is documented and published. The response to any criticism is: "Here's our methodology. Review it. Tell us specifically what's wrong." Technical rigor is the defense.

---

## 8. Success Gates

Before moving from Phase to Phase, these gates must be met:

**Phase 1 → Phase 2:**
- CLI v0.5 working and tested
- 100+ incidents in registry (validated)
- Website live with complete content
- Taxonomy v1.0 published

**Phase 2 → Phase 3 (Launch):**
- CLI v1.0 release candidate complete
- 400+ incidents in registry
- Press contacts established (5+ journalists briefed)
- GitHub repo at 100+ stars (from beta community)
- Email list at 100+ subscribers

**Phase 3 → Phase 4:**
- CLI v1.0 live and stable
- 1,000+ CLI downloads in first 30 days
- 1+ press article published
- 500+ registry incidents

---

*Related: 01_Marketing_Strategy_Overview.md | 09_Partnership_and_Channel_Strategy.md | 15_Launch_Campaign_Plan.md*
