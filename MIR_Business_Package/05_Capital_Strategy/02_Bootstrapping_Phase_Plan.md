# MIR — Model Incident Registry
## Bootstrapping Phase Plan

**Document:** 02_Bootstrapping_Phase_Plan.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Phase Overview](#1-phase-overview)
2. [Budget Breakdown](#2-budget-breakdown)
3. [What Gets Built Before External Money](#3-what-gets-built-before-external-money)
4. [Operating Lean: The Specifics](#4-operating-lean-the-specifics)
5. [Milestones That Unlock Grant Eligibility](#5-milestones-that-unlock-grant-eligibility)
6. [Month-by-Month Plan](#6-month-by-month-plan)
7. [Fiscal Sponsorship Bridge](#7-fiscal-sponsorship-bridge)
8. [When to End Bootstrapping](#8-when-to-end-bootstrapping)

---

## 1. Phase Overview

**Duration:** March 2026 through approximately August 2026 (6 months)
**Capital:** $15,000-$25,000 founder investment
**Objective:** Build a working product, file for 501(c)(3), and submit the first grant applications before spending any external money.

The bootstrapping phase exists for one reason: credibility. You can't apply for a foundation grant with just an idea. You need working software, a real incident taxonomy, demonstrated community interest, and organizational infrastructure. Funders want to see that you've already started solving the problem before they give you money to keep going.

This phase runs lean by design. No office. No staff. Minimal services. Maximum builder time.

---

## 2. Budget Breakdown

**Total bootstrapping budget: $20,000 (midpoint estimate)**

| Category | Amount | Notes |
|---|---|---|
| Legal - 501(c)(3) filing | $2,500 | Attorney fees + IRS filing fee ($275 for Form 1023) |
| Legal - fiscal sponsorship setup | $500 | Agreement with sponsoring org |
| Domain and web hosting | $600 | mirregistry.org or similar, 12-month prepay |
| Cloud infrastructure | $2,400 | $200/month for 12 months (AWS or GCP minimal tier) |
| Developer tools and services | $1,200 | GitHub Pro, monitoring, error tracking |
| Conference registrations | $2,500 | 2-3 AI/security conferences where MIR should be visible |
| Travel (1-2 key conferences) | $2,000 | Coach, budget hotels |
| Marketing basics | $800 | Logo design, basic brand assets |
| Accounting setup | $600 | QuickBooks or similar, 6 months |
| Insurance | $1,200 | D&O policy, general liability |
| Miscellaneous | $1,700 | Buffer for unexpected |
| **Total** | **$16,100** | |

The remaining $4,000-$9,000 of the $20-25K allocation stays in reserve as operating buffer until first grant arrives.

---

## 3. What Gets Built Before External Money

The goal is to have a real, deployed product when we submit the first grant application. Not a mockup. Not a wireframe. A working system someone can actually use.

### CLI v0.9 (Public Beta)

A working command-line tool that:
- Accepts structured incident reports via interactive prompts
- Submits to the MIR API
- Runs in passive monitoring mode (hooks into agent session logs)
- Supports Claude Code, Cursor, and Aider integrations at launch

This gets open-sourced on GitHub on day 1. Stars, forks, and issues are social proof for grant applications.

### Registry MVP

A public-facing web interface that:
- Displays submitted incidents with MIR-IDs
- Supports basic filtering by model, failure type, severity
- Shows aggregate counts and trend lines
- Has a public API endpoint for querying incidents

Not beautiful. Functional. The point is that it's real and live.

### Incident Taxonomy v1.0

The classification schema that makes MIR scientifically credible. Five dimensions (failure type, severity, domain, context, outcome), fully documented, published as a public specification. This is what gives MIR legitimacy in grant applications: we're not just collecting complaint tickets, we're building structured scientific data.

### Founding 100 Incidents

Before the public launch, seed the registry with 100 documented incidents drawn from:
- Public GitHub issues where developers reported model failures
- Documented cases from AI safety forums and Reddit threads
- The founder's own direct experiences
- Collaborators who agree to submit known incidents

This demonstrates the taxonomy works and gives early visitors something to explore.

### Public Website

Simple, clean, technically credible. Explains what MIR is, shows the incident count, links to the CLI, links to the registry, explains the mission. No flashy marketing. Think MITRE's website, not a startup homepage.

---

## 4. Operating Lean: The Specifics

### No office

The founder works from home or co-working spaces. No lease. No furniture. No overhead that requires sustained revenue to maintain.

### No staff yet

Everything in the bootstrapping phase is founder-executed or handled by contractors on short, project-specific engagements. The 501(c)(3) attorney is a contractor. The logo designer is a contractor. No employees until there's reliable funding.

### Open-source infrastructure

Use free tiers where they exist and are sufficient:
- GitHub free for the CLI repo (unlimited public repos)
- Cloudflare free tier for CDN and basic DDoS protection
- Railway or Render free tier for the registry web app during development
- Supabase free tier for database during beta

Move to paid tiers when actual load requires it, not before.

### Deferred compensation

The founder defers personal compensation during bootstrapping. This is documented in the board minutes from day one. When first grant funding arrives, founder compensation is set at market-minus: below what a senior engineer would earn in industry, but enough to sustain focused work on MIR.

### No marketing spend

Community building in the bootstrapping phase is zero-dollar. Write posts on Substack and Medium. Post in AI developer communities on Reddit, Discord, and Hacker News. Give talks at free or low-cost meetups. The product is the marketing.

---

## 5. Milestones That Unlock Grant Eligibility

Most foundation grants require specific organizational and project milestones before they'll consider an application. Here's what MIR needs and when:

| Milestone | Target Date | Required By |
|---|---|---|
| 501(c)(3) filed | April 2026 | All US foundations |
| Fiscal sponsorship secured | April 2026 | Can accept grants before IRS approval |
| CLI v0.9 public on GitHub | May 2026 | Mozilla MOSS, OTF require working code |
| 500+ GitHub stars on CLI | June 2026 | Signals community interest to funders |
| 100+ incidents in registry | May 2026 | Demonstrates concept works |
| Incident taxonomy v1.0 published | May 2026 | Academic and research grants |
| Board of directors formed | April 2026 | Required by most foundations |
| Annual operating budget documented | April 2026 | Required for any grant application |
| First press mention | June 2026 | Knight Foundation, media accountability funders |

The sequencing matters. You can't apply to Mozilla MOSS without working code. You can't apply to Knight without a media or accountability angle. Filing 501(c)(3) and securing fiscal sponsorship in Month 1 unblocks everything else.

---

## 6. Month-by-Month Plan

### Month 1 (March 2026)

- File 501(c)(3) application with attorney
- Secure fiscal sponsorship arrangement (target: NumFOCUS or Open Collective)
- Purchase domain, set up basic web hosting
- Begin CLI development
- Form board of directors (3 founding members)
- Open organizational bank account
- Purchase D&O insurance

### Month 2 (April 2026)

- CLI v0.1 internal: basic `mir report` command works
- Registry database schema finalized
- Incident taxonomy v1.0 drafted
- Web hosting infrastructure in place
- First grant research: identify top 10 targets
- Board meeting #1: approve bylaws, conflict of interest policy, initial budget

### Month 3 (May 2026)

- CLI v0.5: full feature set working, beta testing with 10-20 developers
- Registry MVP live (not promoted yet)
- Seed first 100 incidents
- Open-source CLI on GitHub
- Write first grant application (Mozilla MOSS or OTF)
- Register for 1-2 fall conferences

### Month 4 (June 2026)

- CLI v0.9 public launch (soft launch to AI developer communities)
- Public website live
- Submit first 2-3 grant applications
- Begin founding donor outreach
- First press outreach (trade publications: The Register, Ars Technica, AI Snake Oil newsletter)

### Month 5 (July 2026)

- CLI v1.0 release candidate
- Submit 2-3 more grant applications
- First community call / AMA for early contributors
- 500-incident milestone (if on track)
- GitHub Sponsors page live

### Month 6 (August 2026)

- CLI v1.0 official release
- Announce publicly: blog post, press release, HN post
- Board review of grant pipeline and bootstrapping budget status
- Decision point: extend bootstrapping or begin hiring based on grant news

---

## 7. Fiscal Sponsorship Bridge

The IRS currently processes Form 1023 applications in 6-12 months. We need to start accepting grants and tax-deductible donations before that determination letter arrives.

Fiscal sponsorship is the bridge. An existing 501(c)(3) organization agrees to receive funds on MIR's behalf, take a small administrative fee (typically 5-8%), and disburse to MIR. Donors get the tax deduction. MIR gets the money. The sponsoring org takes the legal and compliance overhead until we're fully independent.

**Target fiscal sponsors:**
- Open Collective (most common for open-source projects, 8% fee, very fast setup)
- NumFOCUS (strong tech/research credibility, slower approval)
- Tides Foundation (broad scope, slower and more expensive)

We'll set up Open Collective first for community donations, then pursue NumFOCUS if a major grant requires a more established sponsoring organization.

The fiscal sponsorship agreement needs to specify clearly: MIR retains control over editorial and programmatic decisions. The sponsor is an administrative pass-through, not a governing entity.

---

## 8. When to End Bootstrapping

Bootstrapping ends when one of two things happens:

1. **A grant is confirmed** for $50,000 or more, with funds expected within 90 days
2. **Founding donors** have committed $50,000 or more

At that point, bootstrapping phase transitions to Phase 2 (Seed Funding). The founder moves from deferred compensation to a documented salary draw. We can start budgeting for part-time engineering help and begin building toward the first Model Scorecard.

If neither condition is met by Month 9 (December 2026), we run a board-level review to reassess: apply to additional grant programs, intensify donor outreach, or extend the bootstrapping period. Shutting down is not the default response to a funding delay — the market need is real and the regulatory tailwinds are strengthening (EU AI Act effective August 2026).

---

*Related: 01_Funding_Strategy_Overview.md | 03_Founding_Donors_Package.md | 09_Grant_Opportunities_Research.md*
