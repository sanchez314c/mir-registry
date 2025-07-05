# MIR — Model Incident Registry
## Social Media Strategy

**Document:** 04_Social_Media_Strategy.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Social Media Role for MIR](#1-social-media-role-for-mir)
2. [Platform Selection and Priority](#2-platform-selection-and-priority)
3. [Twitter/X Strategy](#3-twitterx-strategy)
4. [LinkedIn Strategy](#4-linkedin-strategy)
5. [Mastodon Strategy](#5-mastodon-strategy)
6. [GitHub as Social Platform](#6-github-as-social-platform)
7. [Content Guidelines for Social](#7-content-guidelines-for-social)
8. [Posting Schedule](#8-posting-schedule)
9. [Community Engagement Rules](#9-community-engagement-rules)
10. [Metrics](#10-metrics)

---

## 1. Social Media Role for MIR

Social media is not MIR's primary channel. For a technical non-profit building credibility with developers and researchers, GitHub, academic publications, and press coverage matter more than social following.

Social media serves three functions for MIR:
1. **Distribution:** Getting MIR content in front of the right people when it's published
2. **Discovery:** Being findable when someone searches for AI accountability, model failures, or related topics
3. **Relationship building:** Low-friction contact with journalists, researchers, and potential funders who are active on social

Social media for MIR should feel like a scientist sharing findings, not a startup building a following. Low frequency. High quality. Specific data. No engagement bait.

---

## 2. Platform Selection and Priority

| Platform | Priority | Why |
|---|---|---|
| Twitter/X | High | AI developer and researcher community is active here; journalists are on it; real-time conversation happens here |
| LinkedIn | Medium | Enterprise audience, funders, policymakers; lower engagement but right audience for grant relationships |
| Mastodon | Medium | AI/tech community has significant presence on federated social; credibility signal for open-source community |
| GitHub | High (see Section 6) | Primary developer social platform; stars, issues, discussions are the developer reputation system |
| Reddit | Medium | Participatory (not account-broadcasting); worth engaging in relevant threads but not maintaining as a broadcast channel |
| Instagram | None | Wrong audience |
| TikTok | None | Wrong audience |
| Facebook | None | Wrong audience |

---

## 3. Twitter/X Strategy

### Handle

`@MIRRegistry` or `@MIR_Registry` (verify availability; secure early)

### Account Setup

- Profile photo: MIR logo mark (symbol only, not full wordmark — too small at 400px)
- Header image: Simple dark background with MIR wordmark and tagline
- Bio: "The public registry for AI model failures. Non-profit. Open source. @mirregistry.org"
- Location: "Global"
- Website: mirregistry.org

### Content Types for Twitter/X

**Data findings (most valuable):** "Q1 2026 data: 23% of all MIR incidents are classified as directive violations. Rate is consistent across model sizes. Full breakdown at [link]"

**New content announcements:** "The Q1 Model Scorecard is out. 1,247 incidents across 18 model versions. [link]"

**Registry milestones:** "MIR Registry just crossed 1,000 submitted incidents. First public AI model failure registry to reach this scale. [link]"

**Relevant industry commentary (rare):** When a major AI provider publishes something directly relevant to incident reporting or model quality, brief factual observation is appropriate. Not opinion — just relevant data or context.

**Technical content links:** Brief description of new blog post, link.

**Conference appearances:** "Speaking at [event] on [date]: 'What 1,000 AI incidents teach us about production model reliability.' [link]"

### What Not to Post on Twitter/X

- "Hot take" commentary on AI news
- Retweeting without adding context or data
- Engagement bait ("What do you think? Reply below!")
- Celebrating follower milestones
- Personal content from Jason's personal account mixed into the MIR account
- Anything that could be read as endorsing or criticizing a specific provider beyond data

### Jason's Personal Account

Jason will have his own active Twitter/X presence. He can be more personal and conversational than the MIR account. He should reference MIR regularly but not make his personal account feel like a promotional arm of MIR. Both accounts benefit from that distinction.

---

## 4. LinkedIn Strategy

### Account Setup

LinkedIn Company Page: "MIR (Model Incident Registry)"
- Logo: Full horizontal wordmark
- Tagline: "The public record of how AI actually behaves."
- About section: 300-word organizational description
- Showcase pages: Not needed in Year 1

### Content Types for LinkedIn

LinkedIn audience is different: enterprise AI teams, policymakers, funders, and journalists. The content register is slightly more formal.

**Research publication announcements:** More detail than Twitter/X. 3-4 paragraph post summarizing Scorecard findings. Include a key data chart as the visual.

**Funder relationship content:** Announcing grants received (brief, factual acknowledgment). Thanking funders appropriately.

**Policy/regulatory commentary:** When EU AI Act or NIST updates are relevant to MIR's work, post informed commentary backed by data.

**Speaking announcements:** Conference talks, panel appearances.

**Organizational milestones:** Board additions, major partnerships, significant registry milestones.

**Job postings (Year 2+):** When MIR is in a position to hire.

### LinkedIn Posting Frequency

2-3 posts per week. Lower volume than Twitter/X but more substantive.

### LinkedIn Articles

For long-form content that's more accessible than a technical blog post, LinkedIn articles work well for the enterprise and policy audience. Examples:
- "Why AI model incident reporting matters for the EU AI Act"
- "What enterprise AI teams should know about MIR's Q1 data"

These reach a different audience than the technical blog and can introduce MIR to funders through their LinkedIn feeds.

---

## 5. Mastodon Strategy

### Handle

`@mir@fosstodon.org` or `@mir@infosec.exchange` — choose an instance relevant to open-source technical communities

### Why Mastodon

A significant portion of the open-source developer and AI safety research community has moved to Mastodon. Being on Mastodon signals alignment with the open-source, non-commercial ethos that's core to MIR's positioning.

Content is essentially the same as Twitter/X but the audience skews more toward open-source developers and academics.

### Approach

Cross-post substantive content from Twitter/X. Don't post pure promotional content. Engage genuinely in technical conversations.

---

## 6. GitHub as Social Platform

GitHub is the most important social platform for MIR's developer audience. The "social proof" on GitHub (stars, forks, contributors) matters more to a developer evaluating MIR than Twitter followers.

### GitHub Presence Elements

**Repository stars:** Target 1,000+ on the CLI repo by end of Year 1. Stars are influenced by: HN posts, blog posts linking to the repo, and developers sharing it with colleagues.

**README quality:** The README is the first thing anyone sees. It must be: complete, clear, well-formatted, with installation instructions that work, usage examples for each major AI coding agent, and a clear description of what the tool does and why.

**Issues:** Respond to all issues within 48 hours. Even if the answer is "this is by design," a quick response shows the project is actively maintained.

**Discussions:** Enable GitHub Discussions for community conversation. This is where taxonomy discussion can happen between working group sessions.

**Releases:** Each CLI release gets a proper GitHub Release with full changelog. These show up in the GitHub feed of anyone who's starred the repo.

**Contributing guide:** CONTRIBUTING.md should make it easy to submit a PR or propose a taxonomy change.

### GitHub Organization

Create a `mir-registry` GitHub organization with:
- `mir-cli` (the open-source CLI)
- `mir-taxonomy` (the taxonomy specification and governance history)
- `mir-docs` (documentation if not hosted in the CLI repo)

This gives MIR an organizational presence beyond a single repository.

---

## 7. Content Guidelines for Social

**Always include a specific number.** "23%" is more shareable and credible than "a significant portion." "1,247 incidents" is better than "over a thousand."

**Link to the source.** If it's from the registry, link to the Scorecard or the registry query. If it's a blog post, link to the post. Don't tweet facts without linking to the evidence.

**No opinion on things outside the data.** "Our data shows X" is appropriate. "AI companies should Y" is not MIR's voice on social.

**Acknowledge uncertainty when real.** "In our current dataset of 847 incidents, we see..." is honest. Projecting certainty on a small sample is not.

**No engagement farming.** Questions, polls, and "what do you think?" posts are fine in community contexts (GitHub Discussions) but not as primary social content for MIR. The content should stand on its own.

---

## 8. Posting Schedule

### Twitter/X (MIR account)

| Day | Content Type |
|---|---|
| Monday | Data or finding from the registry |
| Wednesday | New content announcement (blog post, documentation, etc.) |
| Friday | Community or milestone post |
| Event-driven | Scorecard publication, CLI releases, conference appearances |

### LinkedIn

| Frequency | Content |
|---|---|
| 2-3x per week | Research announcements, policy commentary, milestones |

### Mastodon

Cross-post best Twitter/X content with minor adjustments for the audience.

### GitHub

Not a scheduled activity — responsive and release-driven.

---

## 9. Community Engagement Rules

**Respond to mentions.** Monitor Twitter/X mentions and GitHub issues. Someone who tags MIR with a relevant question or comment deserves a response within 24 hours.

**Engage with relevant threads.** When AI model failures are discussed on Twitter/X or Hacker News, MIR can engage with useful data or context. Don't just promote — contribute. "We've seen this pattern in 47 registry incidents — it seems to be associated with [context]. More data at [link]" is the right engagement model.

**Don't argue with providers.** If an AI provider publicly responds to MIR content, respond factually with data. Don't get into a public argument. "Here's the data, here's our methodology, here's what we see" is the response. End of response.

**Don't engage with bad-faith criticism.** Trolls and people arguing in bad faith on social media are not worth MIR's time. Factual, substantive criticism gets a public, factual, substantive response. Bad-faith attacks get ignored.

**Amplify community contributions.** When a developer submits an interesting incident or contributes meaningfully to the CLI, acknowledge it (with their permission). Community recognition costs nothing and drives retention.

---

## 10. Metrics

Track monthly:

| Metric | Platform | Year 1 Target |
|---|---|---|
| Followers | Twitter/X | 2,000+ |
| Followers | LinkedIn | 500+ |
| Followers | Mastodon | 500+ |
| GitHub stars | CLI repo | 1,000+ |
| GitHub forks | CLI repo | 200+ |
| Average engagement rate | Twitter/X | 2%+ |
| Link clicks (from social) | All platforms | 1,000+ monthly by Q4 |

Social metrics are secondary to registry and product metrics. Don't optimize for followers at the expense of content quality. A smaller, highly engaged and technically relevant following is better than a large but disconnected one.

---

*Related: 01_Marketing_Strategy_Overview.md | 03_Content_Marketing_Strategy.md | 08_PR_and_Media_Relations_Plan.md*
