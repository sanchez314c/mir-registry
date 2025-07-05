# Model Incident Registry (MIR)
## Customer Experience | Document 07 of 08
### Community Building Plan

**Document Status:** Active Planning
**Last Updated:** March 2026
**Category:** Community Strategy

---

## Table of Contents

1. [Why Community is the Core Asset](#1-why-community-is-the-core-asset)
2. [Discord Server Structure](#2-discord-server-structure)
3. [GitHub Presence and Open-Source Culture](#3-github-presence-and-open-source-culture)
4. [Office Hours Program](#4-office-hours-program)
5. [Hackathons and Events](#5-hackathons-and-events)
6. [Contributor Recognition](#6-contributor-recognition)
7. [Academic Partnerships](#7-academic-partnerships)
8. [Local Chapters and Meetups](#8-local-chapters-and-meetups)
9. [Community-Driven Content](#9-community-driven-content)
10. [Growth Targets and Health Metrics](#10-growth-targets-and-health-metrics)
11. [Cross-References](#11-cross-references)

---

## 1. Why Community is the Core Asset

The registry is only as valuable as the data inside it. And the data is only as good as the people submitting it.

This is not a nice platitude. It's the actual business model. MIR doesn't have salespeople going door to door collecting incidents. The reports come from developers who hit a wall with an AI tool, want to understand what happened, and want it on record. That behavior, repeated at scale across thousands of developers, is what makes MIR authoritative.

Which means community isn't a marketing channel. It's not a growth hack. It's infrastructure.

The plan here is to build a genuine technical community, the kind developers actually want to participate in. No corporate cheerleading. No empty engagement tactics. Real discussions, real problems, real people who care about AI quality because they deal with it every day.

Everything described in this document ties directly to the onboarding experience (see `01_Onboarding_Journey_Map.md`), the trust signals MIR establishes with technical users (see `02_Trust_and_Credibility_Framework.md`), and the feedback loops that improve the CLI over time (see `04_Feedback_and_Iteration_Framework.md`).

---

## 2. Discord Server Structure

### Why Discord

Discord is where developers actually are. It's informal, real-time, and supports both structured channels and casual conversation. For a tool like MIR, where the primary users are developers working in coding environments, Discord is the right choice. Slack would push us toward enterprise posture. Reddit lacks the real-time dimension. Discord hits the balance.

### Channel Architecture

The server launches with a focused channel list. Adding channels early is a mistake. Start small, let the community show you where they need space.

**#announcements** (read-only)
Official MIR news, release notes, major registry milestones. Bot posts here automatically when a new CLI version ships. Staff post here for policy or methodology changes. Low volume, high signal.

**#general**
The main floor. General conversation about AI tools, development workflows, anything loosely related. This is where first-time members land. It should feel welcoming but substantive, not a wall of "gm" posts.

**#incident-discussion**
The most important channel. New incidents automatically post a notification here (via bot) with a summary and link to the registry entry. Members can discuss the incident, debate whether it's representative, ask about methodology, flag patterns they've seen. This is where the intellectual core of the community lives.

**#cli-help**
Installation issues, configuration questions, output questions. This is a support channel. Experienced contributors watch it and help new users. The goal is fast response times. Nobody should wait more than a few hours for help during active hours.

**#methodology-debate**
Where the harder conversations happen. How should MIR classify ambiguous outputs? Is this incident category too broad? Should provider responses influence severity ratings? This channel is for structured debate, not casual chat. Long-form posts are encouraged. Decisions that emerge here feed directly into the methodology working group.

**#provider-responses**
A curated channel for official responses from AI providers when they respond to registered incidents. MIR staff post these, with context. Community reaction stays in #incident-discussion to keep this channel clean.

**#research**
For sharing papers, blog posts, related findings from the broader AI safety and reliability space. Community members post things they find relevant. Low-noise, high-value. Academic partners will find this channel particularly useful.

**#off-topic**
Movies, coffee, whatever. Every real community has this. Don't police it heavily. It's where people become actual humans to each other, which makes everything else in the server better.

### Community Roles

Roles gate certain permissions and give contributors a sense of progression.

**Member** - Anyone who joins. Can read and post in all standard channels.

**Contributor** - Has submitted at least one accepted incident report. Verified by bot integration with the registry API. Gets a blue name, access to #contributors-lounge (a private channel for ongoing contributor discussions).

**Verified Contributor** - 10 or more accepted reports, maintained over at least 60 days. Gets a gold name, early access to beta CLI features, invited to quarterly methodology input calls.

**Reviewer** - Trusted community members who help review submitted incidents for quality before they hit the public registry. Application-based. MIR staff approves. Gets purple name, access to the reviewer workflow channels.

**Moderator** - Handles Discord moderation, enforces conduct rules, escalates to staff when needed. Volunteer role with lightweight compensation (annual swag package, invitation to MIR's annual event).

**MIR Staff** - Full-time or part-time MIR team members. Red name, staff badge.

### Moderation Policy

Civil discourse is the standard. This means substantive disagreement is encouraged, and personal attacks are not tolerated. The specific rules:

No shilling. If you work for an AI provider, disclose it when relevant. Don't show up to defend your employer's incidents without disclosing the relationship. MIR will remove posts and ban repeat offenders.

No personal attacks on provider employees. MIR criticizes AI model behavior, not individuals. There are real engineers and researchers at every provider who care about quality. Attacks on individuals are off-limits.

Factual claims need support. Speculation is fine if labeled as speculation. Asserting something is true requires evidence or citation. Moderators will ask for sources on disputed factual claims.

The moderation team gets final say on conduct. Appeals go to MIR staff via a dedicated #moderation-appeals channel (visible only to the member being appealed and staff).

### Bot Integrations

The MIR bot handles three things:

When a new incident clears quality review and publishes to the registry, the bot posts a summary card in #incident-discussion with the incident ID, affected model, category, and a link.

Every morning at 9 AM UTC, the bot posts a brief stats update in #announcements: total incidents, incidents submitted in the last 24 hours, active reviewer queue depth.

When the CLI ships a new release, the bot posts the changelog summary in #announcements and pings the Contributor role.

### Monthly Events

**Incident of the Month** - First Thursday of every month. MIR selects one recent incident for deeper discussion. The selection is based on significance, novelty, or community interest. The researcher who submitted it (if they consent) joins to discuss what they observed. Methodology team is present to explain how it was classified.

**Methodology Q&A** - Last Tuesday of every month. An open 45-minute session in a voice channel where community members can ask anything about how MIR evaluates and classifies incidents. No slides, no agenda. Just questions and honest answers.

### Size Targets

Month 6: 500 members, 80 of which have Contributor status or higher.
Month 12: 2,000 members, 350 Contributors.
Month 18: 5,000 members, 900 Contributors, 40 Reviewers.

---

## 3. GitHub Presence and Open-Source Culture

### Repository Structure

MIR operates four public repositories under the `mir-registry` GitHub organization.

**mir-cli** - The primary repository. The CLI tool developers install and run in their coding environments. This is the main entry point for technical contributors. It needs to be welcoming to first-time contributors, well-documented, and actively maintained.

**mir-schema** - The incident data format specification. JSON Schema definitions for incident reports, validation rules, field descriptions. This repo is where debates about the data format happen. Any tool that interacts with MIR incident data works from this spec.

**mir-sdk** - Client libraries in Python, TypeScript, and Go. Makes it easy to build tools on top of the MIR API. Community-maintained adapters for additional languages live here as well.

**mir-docs** - The documentation site source. Built with a standard static site generator. Accepts community contributions for fixes, translations, and additional guides.

### First-Time Contributor Experience

The `mir-cli` repo maintains at least 10 open issues tagged `good-first-issue` at all times. This is a hard target, not a suggestion. The contributor experience team reviews the issue list weekly and creates new good-first-issues when the count drops below 10.

Good-first-issues are specific. They don't say "improve error messages." They say "The error message on line 47 of `src/submit.ts` says X when the user provides an invalid API key. It should say Y instead. Here's the relevant test file."

The contributing guide covers: how to set up a local dev environment step by step, how to run the test suite, how to format a commit message, what to expect during code review, and who to ask if you're stuck. It links to the Discord #cli-help channel explicitly.

### Code Review Culture

Every pull request gets a substantive review within 48 hours during business days. Not a rubber stamp. Not a drive-by "LGTM." An actual review that tells the contributor what they did well and what needs to change.

For new contributors, reviews include explanation. If something needs to change, the reviewer explains why, not just what. This takes more time. It's worth it. It's the difference between a contributor who submits one PR and disappears, and one who comes back ten more times.

Maintainers do not merge without at least one review. Even small fixes.

### Release Cadence

The CLI ships on a two-week cycle. Not every two weeks exactly, but that's the rhythm. Each release ships a changelog that credits every contributor by GitHub handle, linked to their specific PRs. No one gets left out.

Release notes are written for developers, not for a marketing audience. They say what changed, why it changed, and what you need to do if you're upgrading.

### GitHub Discussions

Discussions is enabled on the `mir-cli` repo for longer-form conversations that don't fit in issues. RFCs for significant feature changes are posted here first. The community has a two-week window to respond before MIR staff makes a decision.

Feature requests go here too, not in issues. This keeps the issue tracker focused on bugs and concrete tasks.

---

## 4. Office Hours Program

### Weekly Open Sessions

Every Thursday, one MIR team member hosts a 30-minute open call. The time rotates each month to cover different time zones: UTC-8 (US West), UTC+0 (Europe/Africa), UTC+5:30 (India), UTC+8 (East Asia).

Anyone can join. No agenda required. Show up with questions about the CLI, about methodology, about how to write a better incident report. Show up to demo something you built. Show up just to listen.

The call is recorded. Video goes to the MIR YouTube channel within 24 hours, unlisted but linked from the Discord #announcements and from the office hours page in the docs.

Attendance target is modest: 10 to 30 people per session. These aren't webinars. They're conversations.

### Monthly Deep Dives

The last Wednesday of every month, MIR hosts a 60-minute focused session on a specific topic. Examples:

"How we classify hallucination incidents: the edge cases that keep us up at night." Led by the methodology team.

"Building a plugin for MIR CLI: a live walkthrough from idea to submission." Led by a community contributor.

"What provider response rates actually look like: a year of data." Led by the research team.

"AI coding agent incident trends: what's changed in the last six months." Guest session with an academic partner.

These are structured but not formal. Slides are allowed but not required. Q&A runs the full second half.

The YouTube recordings of deep dives are public, titled clearly, and tagged for search. This is part of MIR's long-term content presence, not just a community perk.

### Who Hosts

Hosting rotates through MIR staff. No single person owns it. This has two benefits: it reduces burnout, and it gives the community a chance to build relationships with multiple people on the team.

Quarterly, a community member, usually a Verified Contributor or Reviewer, is invited to co-host. They bring their perspective and their own questions.

---

## 5. Hackathons and Events

### Incident Jam (Bi-Annual)

Twice a year, MIR runs the Incident Jam. It's a weekend event, Friday evening through Sunday afternoon. The format is a competition to build the best CLI plugins, integrations, analysis tools, or visualizations using MIR data and the mir-sdk.

Virtual-first. Always. Optional in-person watch parties in cities where MIR has chapter presence. The watch parties are social, not separate competitions.

Participation is free. Registration opens three weeks before the event. Teams of one to four people.

**Prizes** - MIR is a non-profit. The prizes are meaningful but not cash.

First place gets: official credit as contributors to the MIR project, a speaking slot at the next MIR annual conference, and their winning project considered for direct integration into the main CLI or SDK.

Second and third place get: official contributor credit, an async video interview published to the MIR YouTube channel, a featured post on the MIR blog.

All participants get: a certificate of participation, a #incident-jam Discord role for the six months after the event, MIR stickers.

**Partners** - MIR actively recruits partners for the Incident Jam. Target partners are AI safety organizations who can serve as judges or mentors, developer tool companies who can offer their APIs as prizes or sponsor prizes of their own, and university CS departments who can offer course credit to student participants.

The first Incident Jam happens at month 8. The second at month 14.

### Annual Conference

Starting in year two, MIR hosts an annual one-day conference. Virtual with optional in-person attendance at a central US city (alternating annually with a European city).

Speakers are a mix of MIR team, community contributors, academic partners, and invited practitioners from AI safety and AI tooling. Provider representatives are invited but not given preferred treatment.

The conference is free to attend virtually. In-person attendance has a modest ticket price to cover venue costs, with scholarship slots for students and contributors who can't afford it.

---

## 6. Contributor Recognition

### MIR Annual Awards

At the annual conference, MIR presents awards in six categories. Winners are nominated by the community during a two-week nomination period, then selected by a panel of MIR staff and Verified Contributors.

**Most Prolific Reporter** - The contributor who submitted the most accepted incident reports in the calendar year.

**Best Quality** - The contributor whose reports consistently received the highest quality scores from the reviewer panel, judged on specificity, reproducibility, and context depth.

**Most Impactful Report** - The single incident report that generated the most downstream discussion, provider response, or research citation. Voted by the community.

**Community Builder** - The contributor who did the most to help others: answering questions in #cli-help, reviewing others' reports, writing guides, onboarding newcomers.

**Outstanding Reviewer** - The reviewer who processed the most reports with the highest accuracy and most helpful feedback to submitters.

**Research Contributor** - A community member or academic partner who published notable research using MIR data or methodology.

### Ongoing Recognition

The MIR blog runs a "Contributor Spotlight" post on the first Monday of every month. One contributor, selected by the community team, gets a short profile: what they do professionally, how they found MIR, what incident or contribution they're most proud of, what they think MIR should do next.

For milestone achievements, MIR posts a public acknowledgment on LinkedIn and, when the contributor uses it, on X/Twitter. Milestones are: first accepted report, 10 accepted reports (Verified Contributor status), 50 accepted reports, 100 accepted reports, and one-year anniversary of first contribution.

Physical swag goes out at two milestones: 50 accepted reports earns a MIR sticker pack and enamel pin. 100 accepted reports earns a MIR t-shirt. Contributors opt in to receiving physical mail, and MIR ships internationally.

---

## 7. Academic Partnerships

### Research Dataset Access

Universities can apply for access to the MIR anonymized research dataset. This is a full export of the incident registry with submitter identifiers removed, processed through an IRB-approved anonymization pipeline.

Access is free for academic research. Requirements: institutional email, statement of research intent, agreement to cite MIR in any publications using the data, and commitment to share a preprint with MIR staff before publication.

The dataset updates quarterly. Researchers with active access get notification of the update and a changelog describing what was added, removed, or reclassified.

### Student Contributor Program

MIR is actively building relationships with CS department faculty who want to offer students real-world open-source contribution experience for course credit.

The arrangement is straightforward: students contribute to MIR (incident reports, CLI improvements, documentation, SDK clients) under the guidance of their faculty advisor. MIR provides a faculty liaison, structured contribution pathways, and written confirmation of the student's contributions for grade documentation.

MIR targets five active university partnerships by month 18. Initial outreach focuses on schools with strong AI and software engineering programs: CMU, Stanford, MIT, Georgia Tech, University of Toronto, and ETH Zurich.

### Joint Research

MIR staff are available to co-author papers with academic researchers. The process: researcher proposes a paper topic using MIR data or methodology, MIR evaluates fit and available staff time, if agreed the collaboration begins with a shared doc and regular syncs.

MIR does not claim authorship it hasn't earned. If a MIR staff member contributed meaningfully to the analysis or writing, they're an author. If MIR just provided the data, they get an acknowledgment and citation.

Target: three co-authored papers published by the end of year two.

### PhD Sponsorship

Starting in year two, MIR funds one PhD student position at a partner university. The student's research focuses on AI incident classification methodology or AI reliability measurement. MIR provides the stipend, the university provides supervision and institutional affiliation.

This is a long-term investment. The student's work directly improves MIR's core methodology and produces publishable research that establishes MIR as an intellectual contributor to the field, not just a data collector.

A second PhD position opens in year three, contingent on funding.

### Guest Lectures

MIR team members are available to guest lecture in university courses covering AI systems, software quality, or developer tooling. The lecture is free. MIR asks only that the course instructor share MIR's CLI and documentation with students afterward.

An active lecture program has a secondary benefit: it builds MIR's reputation in academic circles faster than publishing alone. Students who encounter MIR in a course context are more likely to install the CLI, submit incidents, and eventually become regular contributors.

### Conference Presence

MIR submits talks to major developer conferences (PyCon, OSCON, Strange Loop, AI Engineer Summit) and AI safety events (NeurIPS workshops, ICML, ACL). Accepted talks go to MIR staff first, but top community contributors are actively encouraged and helped to submit their own talks based on their MIR work.

When a community contributor gets a conference talk accepted, MIR provides: a review session for their talk content, a slide template with MIR branding if they want it, and a public shoutout in the newsletter and Discord.

This builds distributed recognition across the field. One MIR staff member at one conference is fine. A dozen contributors talking about MIR at a dozen conferences in a year is meaningfully better.

---

## 8. Local Chapters and Meetups

### Chapter Model

MIR Chapters are volunteer-led local groups in major tech cities. They're informal, low-overhead, and primarily social. The goal isn't to run formal events. It's to give MIR contributors in the same city a reason to meet in person.

Launch cities (by month 12): San Francisco, New York City, London, Berlin, Bangalore, Toronto, and Tokyo.

### What a Chapter Actually Does

A chapter holds one in-person meetup per month. The format is loose: a venue (usually a company's office space, donated for the evening), a few drinks or coffee, and some form of informal presentation. The presentation is optional and can be anything from a 10-minute demo of something a local contributor built to a discussion of a recent interesting incident.

MIR supports chapters with: meetup.com group hosting (MIR pays the fee), a small swag budget for stickers and one t-shirt for the chapter lead per quarter, and a public chapter page on the MIR website with the lead's name and contact.

Chapter leads also get a dedicated private Discord channel with other chapter leads and MIR staff, where they can share what's working, ask for help, and coordinate when a speaker or topic would work across multiple cities.

### Becoming a Chapter Lead

Anyone can apply. The application asks: why you want to run a chapter, how you're connected to the MIR community, and what your plan is for the first three meetups.

MIR reviews applications within two weeks. Approval is not automatic. The criteria are that the applicant is a genuine community member (not just someone looking for a credential), that they have realistic plans, and that there isn't already an active chapter in their city.

Chapter leads agree to: run at least one meetup per quarter, report attendance to MIR monthly (just a number), and behave consistently with MIR's community conduct standards.

### Virtual Option

Every chapter meetup should have a remote participation path. This means at minimum a shared video call link where remote participants can join for the social portion. Not a full production. Just inclusion.

Meetups that are announced in the Discord with a virtual link are listed on the MIR events calendar.

### Chapter Health Reviews

Twice a year, MIR reviews chapter health. Chapters that have gone more than three months without a meetup get a check-in. If the chapter lead has capacity, MIR helps them restart. If not, MIR opens the chapter lead role to a new applicant in that city. Inactive chapters don't get removed from the website; they get marked "seeking new leadership" until someone steps up.

The goal isn't to have 30 chapters on a map with half of them dead. It's to have 15 chapters that actually run real events. Quality over count.

---

## 9. Community-Driven Content

### Blog

The MIR blog runs three types of posts. Staff posts are written by MIR team members on methodology updates, registry milestones, research findings, and organizational news. Community posts are written by contributors, the monthly Contributor Spotlight being one regular slot, but open to other pitches. Guest posts come from academic partners, AI safety researchers, or practitioners with something relevant to say.

The editorial bar is high on factual claims and low on format requirements. MIR doesn't require formal structure. A blog post can be a short personal account of how a contributor found a particular incident as easily as it can be a 2,000-word methodological analysis.

All posts are reviewed by at least one MIR staff member before publishing. Review is for accuracy and tone, not for style.

### Newsletter

Monthly. Sent on the last Friday of each month. Covers: top incidents from the month (three to five, with brief analysis), methodology updates if any, community news (new chapter, contributor milestone, upcoming events), research links from #research in Discord.

Subscribers receive it. It's also publicly archived on the MIR website. The archive goes back to issue one.

Newsletter signup is on the MIR website and the GitHub repos. Target: 3,000 subscribers by month 12.

### Social Media

MIR maintains accounts on X/Twitter, LinkedIn, Mastodon (fosstodon.org), and Bluesky. The tone is the same across all: technical, direct, not marketing-speak.

Posts share incident summaries, link to blog posts, acknowledge contributor milestones, and occasionally offer brief commentary on AI quality news from elsewhere in the industry. MIR's social accounts do not do brand personality content. No memes, no engagement bait, no "hot takes."

Posting cadence: three to four times per week across platforms.

### YouTube

The MIR YouTube channel hosts office hours recordings, deep dive sessions, Incident Jam recap videos, conference talks, and tutorial videos for the CLI.

Tutorial videos are short (under 10 minutes) and specific. "How to install the MIR CLI on macOS." "Writing your first incident report." "Using the mir-sdk to query registry data in Python." Contributors who want to record tutorials can propose them via GitHub Discussions.

The channel aims for 1,000 subscribers by month 12, primarily through the consistent office hours recordings.

---

## 10. Growth Targets and Health Metrics

### Member Growth Targets

| Milestone | Month 6 | Month 12 | Month 18 |
|---|---|---|---|
| Discord members | 500 | 2,000 | 5,000 |
| Contributors (1+ reports) | 80 | 350 | 900 |
| Verified Contributors (10+ reports) | 15 | 100 | 300 |
| Reviewers | 5 | 25 | 60 |
| GitHub stars (mir-cli) | 800 | 3,500 | 8,000 |
| Newsletter subscribers | 1,000 | 3,000 | 7,000 |
| Active chapters | 0 | 7 | 15 |
| Academic partnerships | 1 | 5 | 10 |

### Health Metrics

Growth numbers tell you if the community is getting bigger. Health metrics tell you if it's actually working.

**Discord daily active users** - Tracked via Discord's built-in analytics. Target is 10% of total members active on any given day. A Discord server with 2,000 members and 20 daily active users is a dead server.

**Median time to first contribution** - From account creation in the registry to first accepted incident report. Target is under two weeks. If it's taking longer, the onboarding flow has friction (see `01_Onboarding_Journey_Map.md` for the onboarding touchpoints that directly affect this).

**Repeat contribution rate** - Percentage of contributors who submit a second report within 90 days of their first accepted report. Target is 60%. If it's lower, contributors aren't finding the experience worth repeating, which points to problems with feedback quality, submission friction, or community engagement.

**Code review turnaround** - Median hours from PR opened to first substantive review. Target is under 36 hours. Tracked via GitHub's pull request analytics.

**#cli-help response time** - Median hours from question posted to first helpful response. Target is under 4 hours during active hours (9 AM to 9 PM UTC). Tracked by the community team via Discord analytics.

**Community satisfaction** - Quarterly survey, two questions: "How satisfied are you with MIR's community?" (1 to 5 scale) and one open-ended question that rotates. Target satisfaction score is 4.2 or higher. Results are published publicly.

**Churn rate** - Percentage of Contributors who have zero activity in the last 90 days. Target is under 30%. High churn suggests the recognition and engagement aren't landing.

### Reporting Cadence

The community team produces a monthly internal report covering all health metrics. A summarized version publishes quarterly on the MIR blog, consistent with the transparency commitments in `06_Transparency_and_Ethics_Policy.md`. Community members can see how the community is actually doing, not just a curated highlight reel.

---

## 11. Cross-References

This document is one of eight in the Customer Experience section. The community-building plan connects directly to several others.

**`01_Onboarding_Journey_Map.md`** - The onboarding journey ends with a new user joining Discord and making their first contribution. The community structures here are where that journey lands. The two documents should be reviewed together when making changes to either.

**`02_Trust_and_Credibility_Framework.md`** - Community health and community size are trust signals. The reviewer role and the academic partnerships described here directly support the credibility posture described in that document.

**`03_Support_and_Help_Center.md`** - The #cli-help Discord channel is part of the support layer. The support doc and this one should be consistent about response time targets and escalation paths.

**`04_Feedback_and_Iteration_Framework.md`** - The methodology debate channel, the monthly Q&A, and GitHub Discussions are all feedback collection surfaces. The feedback document describes what happens after feedback is collected.

**`05_Contributor_Success_Program.md`** - Contributor roles, recognition, and progression described here connect to the formal contributor success program. The two documents should use the same tier definitions and milestone thresholds.

**`06_Transparency_and_Ethics_Policy.md`** - The moderation policy and the community conduct standards described here flow from the broader ethics framework in that document. Any updates to ethics policy may require corresponding updates to moderation rules.

**`08_Partnerships_and_Integrations.md`** - The academic partnerships and hackathon partner relationships described here are a subset of MIR's broader partnership strategy. Partnership terms, due diligence, and agreement structures are covered in that document.

---

*Model Incident Registry (MIR) | 501(c)(3) Non-Profit | Community Building Plan*
*Document 07 of 08 | Customer Experience Track*
