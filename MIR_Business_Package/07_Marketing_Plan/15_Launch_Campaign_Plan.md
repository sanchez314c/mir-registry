# MIR — Model Incident Registry
## Launch Campaign Plan

**Document:** 15_Launch_Campaign_Plan.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Launch Overview](#1-launch-overview)
2. [Launch Objectives](#2-launch-objectives)
3. [Pre-Launch Checklist](#3-pre-launch-checklist)
4. [Launch Day Sequence](#4-launch-day-sequence)
5. [Channel-by-Channel Launch Plan](#5-channel-by-channel-launch-plan)
6. [Launch Week Content Queue](#6-launch-week-content-queue)
7. [Response and Engagement Plan](#7-response-and-engagement-plan)
8. [Post-Launch 30-Day Plan](#8-post-launch-30-day-plan)
9. [Launch Success Criteria](#9-launch-success-criteria)

---

## 1. Launch Overview

**Launch date target:** First or second week of August 2026
**What launches:** CLI v1.0 + Public registry with 500+ incidents
**Context:** EU AI Act effective August 2026 provides natural news hook

The launch is the most efficient single moment to drive awareness, but it's not the only moment. The pre-launch seeding (May-July) creates the foundation. The post-launch follow-through (September-November) converts awareness into sustained adoption. The launch itself is 24-72 hours of concentrated activity, not a permanent strategy.

---

## 2. Launch Objectives

**Primary:** 1,000+ CLI downloads in 30 days post-launch

**Secondary:**
- 3,000+ website unique visitors on launch day
- 200+ GitHub stars on launch day
- 1+ press article published within 5 days of launch
- HN post reaches top 10 (Show HN) on launch day

**Funder objective:** Launch generates at least 3 new conversations with prospective grant funders within 30 days

---

## 3. Pre-Launch Checklist

Complete all items before setting launch date.

### Product

- [ ] CLI v1.0 release candidate tested on Mac, Linux, and Windows
- [ ] CLI available on: pip (Python), npm (Node), homebrew (Mac), or equivalent
- [ ] CLI installation works on first try with single command
- [ ] `mir report` interactive flow tested end-to-end (10+ testers)
- [ ] `mir query` returns real registry data
- [ ] Registry has 500+ incidents, all validated
- [ ] Registry API returns correctly formatted JSON
- [ ] API documentation complete and accurate
- [ ] Registry web interface loads in under 2 seconds on average connection

### Content

- [ ] Homepage content final and reviewed
- [ ] "About" page complete (mission, governance, founder bio, board)
- [ ] Taxonomy specification published
- [ ] Taxonomy v1.0 linked from homepage and documentation
- [ ] CLI documentation complete (README + full docs site)
- [ ] Integration guides: Claude Code, Cursor, Aider
- [ ] FAQ page published
- [ ] Transparency page published (governance docs, financials placeholder)
- [ ] Blog has 3+ posts published before launch (not published on launch day)
- [ ] Press release written and reviewed
- [ ] Media kit complete (PDF, logos, founder bio)

### Community

- [ ] GitHub repository public for 2+ weeks before official launch (soft launch)
- [ ] GitHub repo has 100+ stars (from seeding phase)
- [ ] Discord/community forum set up and moderated
- [ ] Taxonomy working group recruitment post ready
- [ ] Contributor acknowledgment page live
- [ ] Open Collective or GitHub Sponsors page live

### Legal and Governance

- [ ] 501(c)(3) application filed (determination letter may not be received yet — use fiscal sponsor)
- [ ] Conflict of interest policy published on website
- [ ] Privacy policy published on website
- [ ] Terms of service for API published
- [ ] Reporter de-identification documentation published

### Press

- [ ] Target journalist list final (20 names)
- [ ] Pre-launch briefings completed with 3-5 journalists
- [ ] Press release embargo sent 24 hours before launch
- [ ] Media kit accessible at mirregistry.org/press

### Social Media

- [ ] Twitter/X account active with 20+ posts before launch
- [ ] LinkedIn company page active with 10+ posts before launch
- [ ] Mastodon account active
- [ ] Launch day posts pre-written and queued

### Infrastructure

- [ ] Server capacity scaled for expected launch day traffic (10-20x normal)
- [ ] CDN configured
- [ ] Monitoring and alerting active (know immediately if site goes down)
- [ ] Database backups running
- [ ] API rate limiting configured to prevent abuse

---

## 4. Launch Day Sequence

### T-24 Hours (Day Before Launch)

- 9am: Embargo press release sent to all pre-briefed journalists and full press list
- 12pm: Final internal check of all launch content
- 3pm: Social media content queued in scheduler
- 5pm: Email to existing list (200+ subscribers): "MIR CLI v1.0 launching tomorrow"
- Evening: Get good sleep — launch day is a long day

### T-0: Launch Day

**7am PST:**
- Post HN "Show HN" from Jason's personal HN account
- Title: "Show HN: MIR – Open-source registry for AI model behavior failures (CVE-style)"
- First paragraph of comment: describe what MIR is, what problem it solves, link to CLI repo, link to registry

**7:15am PST:**
- Twitter/X launch announcement post
- LinkedIn launch post
- Mastodon launch post

**7:30am PST:**
- CLI v1.0 package published to all package managers (if not already done in pre-launch)
- GitHub release published

**8am-12pm PST:**
- Jason is on HN responding to comments. Every substantive comment gets a real response.
- Monitor GitHub for issues — respond within 1 hour to anything critical
- Watch website and API monitoring dashboards
- Be available for journalist calls (any journalist who wants a quote, get them one fast)

**12pm PST:**
- Post update on Twitter/X: "Launch day update: [number] CLI downloads, [number] new incidents submitted. Here's what we're seeing in the registry..."

**3pm PST:**
- Post to relevant subreddits: r/MachineLearning, r/LocalLLaMA (if relevant angle), r/devops (if relevant angle)
- Frame as contribution to the discussion, not a promo post
- Example title: "We built a public registry for AI model failures — sharing here because this community has the highest concentration of people who've experienced them"

**5pm PST:**
- ProductHunt submission goes live (schedule this for 12:01am the next day for maximum exposure, or launch day 12:01am if timed differently)

**End of Day:**
- Post launch day summary on Twitter/X: key metrics, interesting early incidents, thanks to community
- Check press: has anyone published yet?

---

## 5. Channel-by-Channel Launch Plan

### Hacker News

**Goal:** Top 10 on Show HN; 200+ upvotes

**The post:** "Show HN: MIR — The public registry for AI model behavior failures"

**First comment body (from Jason):**
"MIR is what I wish had existed when Claude Opus ignored my system prompt and modified a production system.

It's a 501(c)(3) non-profit, open-source CLI, and public incident registry — basically CVE for AI model failures. You run `mir report` after a failure, 30-second interactive form, your incident gets a MIR-ID and appears in the public registry.

The taxonomy covers: directive violations, capability degradation, hallucinations with consequences, refusal cascades, behavioral drift between model versions, context loss, and tool misuse.

CLI integrates with Claude Code, Cursor, and Aider. Registry has [N] incidents as of today.

Two things that make this different from a GitHub issue:
1. Cross-provider and cross-deployment: you can see if others hit the same failure with the same model
2. Structured data: queryable by failure type, severity, model version, domain

501(c)(3) because the moment any AI provider invests in this, the data becomes suspect. No provider is on our board or has editorial control.

Open to questions here. Full documentation at mirregistry.org."

**HN engagement strategy:** Answer every technical question with a specific, accurate answer. Don't get defensive about criticism — acknowledge valid points and explain what MIR is doing about them. Don't get into arguments with bad-faith commenters. The quality of engagement matters more than the volume.

### GitHub

**Goal:** 200+ stars on launch day; 1+ meaningful PR or issue within 24 hours

**Actions:**
- GitHub release published with full changelog and CLI download links
- Add "Product of the Day" badge if ProductHunt launches simultaneously
- Pin the repository in the mir-registry organization
- Ensure README has badges: build status, stars, downloads, license

The GitHub repository should be shared to relevant GitHub Explore lists and categories.

### Twitter/X

**Goal:** 500+ impressions; 20+ retweets; 50+ link clicks on launch post

**Launch thread (3-4 tweets):**

Tweet 1 (announcement):
"MIR CLI v1.0 is live. The public registry for AI model failures.

When a model ignores your system prompt. When it degrades between versions. When it hallucinates in production. Now there's somewhere to put that.

→ github.com/mir-registry/mir-cli"

Tweet 2 (how it works):
"`mir report` — 30 seconds.

Model, failure type, severity, what happened. Submitted and assigned a MIR-ID. Appears in the public registry. Queryable by anyone.

Registry has [N] incidents as of today."

Tweet 3 (why non-profit):
"501(c)(3). No AI provider has any stake in this. No editorial control. No board seats.

Independence isn't a nice-to-have here. It's the product."

Tweet 4 (CTA):
"If you've hit a model failure in production that went nowhere, MIR is where it goes now.

Documentation: mirregistry.org
Source: github.com/mir-registry/mir-cli"

### LinkedIn

**Goal:** 200+ reactions; 50+ comments; 30+ shares (stretch)

**Single post (not thread):** Slightly longer, more formal than Twitter/X. Include one data point from the registry. Link to mirregistry.org.

### Email List

**Goal:** 40%+ open rate; 15%+ click rate on launch email

**Subject:** "MIR CLI v1.0 is live — the public registry for AI model failures"

**Body:** 200 words. What launched, 2-3 key facts, link to the CLI repo, link to the registry. Personal note from Jason. That's it.

---

## 6. Launch Week Content Queue

Pre-write and schedule this content before launch day.

| Day | Content | Platform |
|---|---|---|
| Day 0 (Launch) | Launch announcement thread | Twitter/X, LinkedIn, Mastodon |
| Day 0 | Launch email to list | Email |
| Day 0 | HN post and comments | HN |
| Day 1 | "First 24 hours" update (incident count, downloads) | Twitter/X |
| Day 2 | Interesting finding from the first batch of incidents | Twitter/X, LinkedIn |
| Day 3 | Response post to most common question from launch day | Blog |
| Day 4 | Feature highlight: how the taxonomy classification works | Blog / Twitter thread |
| Day 5 | "One week in" stats post | All platforms |
| Day 7 | First incident deep-dive (interesting anonymized incident) | Blog |

---

## 7. Response and Engagement Plan

### During Launch (First 48 Hours)

Jason is the primary responder to everything. No other team member handles launch day communications without his review.

**HN:** Response within 30 minutes during launch day PST hours. Thoughtful, technical responses. Acknowledge bugs or limitations honestly.

**GitHub issues:** Response within 2 hours for anything marked as blocking or critical during launch week.

**Twitter/X mentions:** Response within 2 hours during launch day. Good-faith technical questions get full answers. Promotional @mentions from competitors: ignore.

**Email inquiries:** Response within 24 hours. Enterprise inquiries get same-day response.

**Press inquiries:** Response within 4 hours. This is the highest priority for launch week.

### Handling Criticism

**Technical criticism (methodology, data quality):** Engage directly with facts. Acknowledge valid points. Explain what MIR is doing about known limitations.

**Independence criticism ("you'll be captured eventually"):** Explain the structural protections (bylaw provisions, conflict of interest policy, published governance documents). Point to the published policies.

**AI provider criticism:** If a provider's PR team criticizes MIR's data about their models, respond with facts about the data and methodology. Don't editorialize. "We classify incidents according to the published taxonomy. The methodology is at [link]. We welcome specific methodological feedback."

**Low-quality criticism (trolls, bad faith):** Ignore. Don't engage. Don't delete (unless it violates platform rules). Don't let it affect tone in other responses.

---

## 8. Post-Launch 30-Day Plan

### Week 2 (Days 8-14)

- Follow up with all pre-briefed journalists who haven't published yet
- Host the first community Q&A call (open Zoom, announced via social + email)
- Address any significant bugs reported in launch week
- Post metrics update (downloads, incidents, stars)

### Week 3 (Days 15-21)

- First podcast interview recording (if scheduled during seeding phase)
- Write "lessons from our first 1,000 incidents" blog post (if milestone reached)
- Open taxonomy working group applications
- Begin first enterprise API outreach (5 target companies)

### Week 4 (Days 22-30)

- 30-day launch retrospective post (blog)
- Metrics comparison: Day 1 vs. Day 30
- Podcast episode published (if recorded in Week 2)
- Conference applications for fall season confirmed

---

## 9. Launch Success Criteria

### Must-Have (Launch is Successful)

- CLI downloads: 500+ in first 7 days
- GitHub stars: 200+ in first 24 hours
- HN post: Top 30 on Show HN
- Website uptime: 99.5%+ during launch day
- 0 critical data security incidents

### Nice-to-Have (Strong Launch)

- CLI downloads: 2,000+ in first 30 days
- GitHub stars: 1,000+ in first 30 days
- HN post: Top 10 on Show HN
- Press coverage: 1+ article within 7 days
- Enterprise inquiries: 2+ within 30 days

### The Launch Didn't Work If

- HN post doesn't reach top 100 — repost with different framing, different day, different title
- Press embargo yields zero coverage — reassess pitch angle and journalist targets
- Registry has stability problems during traffic spike — scale infrastructure before relaunch attempt
- CLI download fails frequently — fix and re-announce

A launch that doesn't hit the must-have criteria can recover. The recovery plan is:
1. Fix any product issues immediately (downtime, install failures)
2. Identify the gap (wrong audience, wrong message, wrong timing)
3. Repost to HN 30 days later with adjusted framing
4. Use the Scorecard publication in November as a second, data-driven launch moment

The mission is long-term. One launch day not going as planned doesn't define MIR.

---

*Related: 01_Marketing_Strategy_Overview.md | 02_Go_To_Market_GTM_Plan.md | 12_Marketing_Calendar_Year1.md*
