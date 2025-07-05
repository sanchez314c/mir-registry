# MIR — Model Incident Registry
## Contributor Recognition Program

**Document:** 10_Referral_and_Contributor_Recognition.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Recognition Philosophy](#1-recognition-philosophy)
2. [Contributor Categories](#2-contributor-categories)
3. [Recognition Tiers and What They Mean](#3-recognition-tiers-and-what-they-mean)
4. [Registry Contributor Recognition](#4-registry-contributor-recognition)
5. [CLI Contributor Recognition](#5-cli-contributor-recognition)
6. [Taxonomy Contributor Recognition](#6-taxonomy-contributor-recognition)
7. [Community Referral Program](#7-community-referral-program)
8. [Recognition Implementation](#8-recognition-implementation)

---

## 1. Recognition Philosophy

MIR's growth depends on people voluntarily contributing data, code, and expertise. Recognition is how MIR acknowledges that contribution without paying for it.

The philosophy is straightforward: be specific, be public, be real. Generic "thanks to our community" acknowledgment is noise. "MIR-2026-00847 was submitted by @dev_handle and helped identify a pattern we'd never seen before" is recognition.

Recognition should feel like something a contributor is proud to have received, not like a participation trophy.

What MIR won't do: create artificial gamification systems (badges for everything, leaderboard anxiety) or make recognition feel like a loyalty program. Developers can see through systems designed to manipulate behavior. Genuine acknowledgment of genuine contributions is the only thing that works long-term.

---

## 2. Contributor Categories

### Registry Contributors

Developers and researchers who submit incident reports to the MIR registry. The core of MIR's value creation. Without incident submitters, there is no registry.

### CLI Contributors

Open-source developers who contribute code, bug reports, documentation improvements, or tests to the MIR CLI repository.

### Taxonomy Contributors

Community members who participate in taxonomy governance: public comment periods, taxonomy working group, proposals for new failure type classifications.

### Financial Contributors

Founding donors, major donors, and crowdfunding supporters (via GitHub Sponsors or Open Collective). Covered separately in the Capital Strategy documents — acknowledgment structure there mirrors the founding donor tier structure.

---

## 3. Recognition Tiers and What They Mean

### Registry Contribution Tiers

| Tier | Qualification | Recognition |
|---|---|---|
| Contributor | 1-9 incidents submitted | Listed in annual contributor acknowledgment on website |
| Active Contributor | 10-49 incidents | Listed prominently in annual acknowledgment; CLI `--contributor` badge in registry profile |
| Core Contributor | 50-99 incidents | Named in Scorecard acknowledgments section; direct invitation to community calls |
| Registry Steward | 100+ incidents | Named prominently in all annual publications; invitation to participate in taxonomy review; Registry Steward badge |

### CLI Contribution Tiers

Based on GitHub contribution metrics — not just commit count, but meaningful contribution (code review, issue triage, documentation).

| Tier | Qualification | Recognition |
|---|---|---|
| Contributor | First merged PR | Name in CONTRIBUTORS.md; GitHub contributor badge |
| Regular Contributor | 5+ merged PRs | Named in release notes regularly |
| Core Maintainer | Sustained contribution over 6+ months | Listed as Core Maintainer; involved in release decisions |

---

## 4. Registry Contributor Recognition

### Pseudonymous Contribution

MIR preserves reporter privacy. Incident data is de-identified before entering the public registry. Contributors choose:

**Option A: Anonymous** — Report is in the registry; contributor receives no public recognition. Fine for anyone who values privacy.

**Option B: Pseudonymous handle** — Contributor chooses a handle used for recognition purposes. Handle is associated with their registry account but not their real identity. Appears in contributor acknowledgments as "@handle."

**Option C: Public name** — Real name or full public GitHub handle used for recognition.

MIR never forces attribution. Recognition is always opt-in.

### What Contributors Receive

**Every contributor (1+ incidents):**
- Access to their personal dashboard showing all submitted incidents and their classifications
- Ability to see if their incidents contributed to a pattern or trend that appeared in a Scorecard
- Email notification when a submitted incident is referenced in a published analysis

**Active Contributors (10+):**
- Access to the MIR Community Discord/forum contributor channel
- Direct notification when taxonomy changes affect their incidents' classifications
- Invitation to quarterly community calls

**Core Contributors (50+):**
- Named acknowledgment in the Scorecard for the quarter in which they crossed the 50-incident threshold
- Invitation to participate in the taxonomy working group review sessions

**Registry Stewards (100+):**
- Named acknowledgment in all quarterly Scorecards going forward
- Access to a private "Steward" channel for direct communication with MIR staff
- Invitation to provide input on registry methodology before major changes
- Annual appreciation gift ($50-100 value: book, software credit, MIR merchandise if applicable)

### Tracking Contributions

The registry tracks incident count per account. Each time a contributor crosses a tier threshold, they receive an automatic notification and the recognition is updated.

The contribution dashboard is visible to the contributor only (not public, for privacy). Recognition lists are opt-in: contributors choose whether they want to be listed publicly.

---

## 5. CLI Contributor Recognition

### GitHub-Based Recognition

The CLI uses standard open-source contribution recognition practices:

**CONTRIBUTORS.md:** Every contributor with at least one merged PR is listed in the CONTRIBUTORS.md file in the repository. This file is linked from the README.

**GitHub release notes:** Each release credits contributors by GitHub handle who contributed to that release cycle.

**README credits:** "Built by the community" section with a contributors list or a link to the contributors page.

### Beyond GitHub

For significant CLI contributors:
- Named mention in the quarterly newsletter when their contribution ships
- Public acknowledgment on the MIR website's contributors page
- For Core Maintainers: biographical section on the About page with their photo and contribution description

### Maintainer Benefits

Core Maintainers who sustain significant contribution:
- Considered for paid consulting work if MIR's budget allows for engineering support
- Invited to provide input on the CLI product roadmap
- Advance access to new registry features for testing

---

## 6. Taxonomy Contributor Recognition

Taxonomy governance is an intellectual contribution — reviewing proposed changes, identifying edge cases, proposing new classification criteria. This is less quantifiable than incident submission or code contribution.

### Working Group Members

The taxonomy working group (5-7 members selected by application, rotating annually) is recognized:
- Named on the taxonomy specification as working group members for that version
- Named in the Scorecard's acknowledgments section during their term
- Quoted in the rationale documentation when their input shaped a decision

### Public Comment Contributors

Anyone who submits a substantive public comment during a 30-day comment period:
- Their comment and name (if they choose to be public) are preserved in the public record of the comment period
- If their comment influenced the final decision, the published rationale explicitly credits them

### Taxonomy Citation

If an academic or research publication references MIR's taxonomy, MIR acknowledges that use in its research citations page.

---

## 7. Community Referral Program

MIR doesn't run a traditional referral program (no financial incentives for getting others to sign up). What MIR does:

**Organic referral support:** Make it easy for contributors to share MIR with their network.
- Shareable "I'm a MIR Registry Steward" badge (SVG, Twitter card format)
- One-paragraph template for recommending MIR to colleagues
- CLI `mir share` command that generates a pre-formatted GitHub/social post about the tool

**Community-based incentives:** When a Core Contributor refers someone who becomes a Core Contributor themselves, MIR acknowledges the mentorship relationship in the contributor listing if both parties consent.

**No paid referral incentives:** Paying people to refer developers to a public accountability registry would look exactly as bad as it sounds. Community growth must be organic and based on genuine value.

---

## 8. Recognition Implementation

### Technical Requirements

- **Registry account system:** Contributors need accounts to track their submissions. Account creation should be lightweight (email + password, or GitHub OAuth).
- **Contribution dashboard:** Shows: total incidents submitted, tier status, incidents by failure type, incidents that appeared in published analysis.
- **Public contributor page:** Opt-in listing of contributors with their handles and tier status. Not a leaderboard — a directory.
- **Notification system:** Email notifications for tier thresholds, Scorecard mentions, taxonomy changes affecting submitted incidents.

### Launch Implementation

The recognition system doesn't need to be fully built at CLI v1.0 launch. The minimum:
- Account creation working
- Incident count tracked per account
- Manual contribution of CONTRIBUTORS.md for CLI (automated later)

Full recognition tier system (dashboard, badges, automated notifications) can be a v1.1 feature shipped 60-90 days after launch.

### Review Cadence

The recognition program is reviewed annually:
- Are the tiers producing the right behaviors?
- Are contributors feeling genuinely recognized?
- Are there contribution types we're missing?
- Are any tier thresholds so high they discourage participation?

The taxonomy working group and a sample of Registry Stewards are consulted in this review.

---

*Related: 01_Marketing_Strategy_Overview.md | 03_Content_Marketing_Strategy.md | 09_Partnership_and_Channel_Strategy.md*
