# MIR — Model Incident Registry
## Phase 1 Launch Plan: Months 1-6 (Weeks 1-24)

**Document Type:** Operational Launch Plan
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Product Lead + Engineering Leads
**Status:** Active — Pre-Launch

---

## Table of Contents

1. [Phase 1 Overview](#1-phase-1-overview)
2. [Weeks 1-4: Foundation](#2-weeks-1-4-foundation)
3. [Weeks 5-8: Alpha Launch](#3-weeks-5-8-alpha-launch)
4. [Weeks 9-12: Beta and Community](#4-weeks-9-12-beta-and-community)
5. [Weeks 13-16: v1.0 Public Launch](#5-weeks-13-16-v10-public-launch)
6. [Weeks 17-20: Growth Push](#6-weeks-17-20-growth-push)
7. [Weeks 21-24: Consolidation](#7-weeks-21-24-consolidation)
8. [Success Metrics Table](#8-success-metrics-table)
9. [Risk Mitigation](#9-risk-mitigation)
10. [Team and Budget](#10-team-and-budget)

---

## 1. Phase 1 Overview

Phase 1 ends at week 24 with MIR operational as a real public service. That means a CLI tool that works, a live registry with searchable data, meaningful submission volume, and early signs of organic community growth.

The specific targets at month 6:

- CLI v1.1 published and available via npm, pip (for Python environments), and Homebrew
- Integrations working for Claude Code, Cursor, Aider, and GitHub Copilot
- Public registry live at mir-registry.org with full search and browse
- 10,000 cumulative incident submissions
- 500+ unique contributors submitting at least once per week
- Registry API publicly documented with at least 3 known third-party consumers
- First monthly intelligence summary published and distributed
- At least 2 meaningful press mentions in developer-focused outlets
- GitHub repository with 1,000+ stars

These aren't aspirational numbers. They're the minimum that validates MIR's model before Phase 2 scaling investment. Hitting all of them means the flywheel is spinning. Missing significantly on submissions or contributors means the model needs diagnosis before we invest in scaling it.

The work in Phase 1 falls into three parallel tracks that run concurrently: product development (CLI and registry), community development (finding and engaging early adopters), and infrastructure (legal, hosting, data pipeline). The team is small. Everyone touches multiple tracks.

---

## 2. Weeks 1-4: Foundation

### Objective

Build the internal scaffolding that everything else depends on. No public launch yet. No press. Focus entirely on getting a working prototype that the team can test against real AI tool sessions.

### Week 1 Deliverables

**Engineering:**
- Repository structure established on GitHub (public repo from day one, transparency matters)
- Incident schema v0.1 designed and documented. Fields: `incident_id`, `timestamp`, `tool` (claude-code | cursor | aider | copilot | other), `model_id`, `model_version`, `category` (see taxonomy below), `severity` (1-4), `description`, `expected_behavior`, `actual_behavior`, `reproduction_steps` (optional), `session_context_hash` (anonymized), `submitter_id` (anonymous UUID), `consent_flags`
- Basic incident taxonomy drafted: Hallucination (code, facts, citations), Instruction Following Failure, Context Loss, Regression (vs. previous version), Safety Filter Inconsistency, Tool Use Error, Performance Degradation, Other
- CLI v0.0.1: Node.js package skeleton, command structure (`mir submit`, `mir status`, `mir config`), basic Claude Code hook detection

**Product:**
- Technical spec written for registry API (endpoints, auth model, rate limits)
- Internal test plan for alpha validation
- Contributor privacy policy drafted (what data is collected, what's anonymized, what's public)

**Infrastructure:**
- Legal: 501(c)(3) application in progress (or filed, depending on timing), engagement letter with fiscal sponsor if needed for interim period
- Hosting: AWS infrastructure provisioned (registry API, database, CDN)
- Domain registered, basic landing page live (one-page, email signup, "coming soon")

### Week 2 Deliverables

**Engineering:**
- CLI v0.0.2: Claude Code integration working. The CLI hooks into Claude Code's session output, detects error conditions and unexpected responses, and surfaces a `mir submit` prompt when configured to do so. User must opt in via `mir config --auto-detect on`
- Registry API v0.1: POST /incidents endpoint working, returns incident_id. No read endpoints yet
- Basic incident validation: required fields enforced, category enum validated, model_id normalized

**Product:**
- Incident category taxonomy finalized at v0.1 (will iterate but needs a stable base)
- Internal testing protocol written: 5 team members run active AI coding sessions with CLI installed, submit any real issues encountered

**Infrastructure:**
- Database schema finalized and migrated (PostgreSQL)
- Logging and monitoring set up (Datadog or equivalent)
- GitHub Actions CI pipeline for CLI package

### Week 3 Deliverables

**Engineering:**
- CLI v0.0.3: Submission flow complete. User sees captured context, edits description field, confirms category, submits. Gets back MIR ID in terminal
- Registry API v0.2: GET /incidents/:id endpoint working (returns single incident by ID)
- Basic data pipeline: incidents land in database, get indexed for search (Elasticsearch or Postgres full-text)
- Internal CLI published to npm under `@mir-registry/cli` (unlisted for now)

**Product:**
- Week 3 internal test begins: all team members install CLI, run real AI sessions, submit real incidents
- Bug tracking from internal test: collect friction points, submission errors, confusing UX

**Infrastructure:**
- Backup and recovery procedures documented and tested
- Rate limiting implemented on submission API (100 submissions/hour per IP, expandable via API key)

### Week 4 Deliverables

**Engineering:**
- CLI v0.1.0 release candidate: all internal test feedback incorporated, submission flow stable
- Registry API v0.3: GET /incidents (list endpoint) with basic filters (by tool, by category, by model)
- Internal dashboard: team-facing view of submission volume, category distribution, quality flags
- Error handling and graceful degradation throughout

**Product:**
- Internal test retrospective: what's working, what's broken, what's confusing
- Alpha tester recruitment list finalized (50 names from AI safety community, developer Twitter/X, personal networks)
- Alpha invitation email drafted

**Infrastructure:**
- Security audit of submission API (input validation, injection prevention, rate limiting)
- Privacy policy finalized and published on landing page
- Terms of service drafted

### Week 1-4 Team

Two engineers (one CLI/tooling, one backend/API), one product lead who also handles community and communications. Everyone is full-time.

### Week 1-4 Success Criteria

- CLI installs and hooks into Claude Code on macOS and Linux without errors
- A real incident can be submitted from terminal to registry in under 2 minutes
- Internal team has submitted 50+ real incidents from actual AI coding sessions
- Zero critical security issues in API

---

## 3. Weeks 5-8: Alpha Launch

### Objective

Get the CLI into the hands of 50 trusted external testers. Collect real-world feedback. Prove the submission flow works outside internal conditions. Hit 500 cumulative submissions by end of week 8.

### Week 5 Deliverables

**Engineering:**
- CLI v0.5.0 published to npm (public listing): adds Cursor integration. Cursor detection works via workspace configuration hook; when Cursor is detected, `mir` watches for error patterns in composer output
- Basic web dashboard live at mir-registry.org/registry: read-only browse of public incidents, category filter, model filter, date range filter
- Alpha API keys distributed to 50 testers (keys unlock higher rate limits and mark submissions as "alpha-verified")

**Community:**
- Alpha invitations sent. Email covers: what MIR is, why we need their help, what to expect, how to install, how to submit feedback. Tone: peer-to-peer, not corporate announcement
- Discord or Slack community opened for alpha testers only (invite link in email)
- Weekly office hours announced: 30-minute video call Thursdays at 11am PT, product lead answers questions live

**Infrastructure:**
- Monitoring alerts configured for submission API errors, database latency, CLI download failures
- Alpha feedback form linked from CLI output after every submission

### Week 6 Deliverables

**Engineering:**
- Bug fixes and submission flow improvements from alpha tester feedback (track in GitHub Issues, prioritize by impact)
- CLI v0.5.1: patch release with stability improvements
- Registry web dashboard improvements: better incident detail view, share link for individual incidents (MIR IDs become shareable links)
- Submission confirmation emails: when a user submits with an email attached, they get a confirmation with their MIR ID and a link to their incident in the registry

**Community:**
- First office hours session: record it, take questions, get direct feedback on what's confusing
- Alpha tester leaderboard (optional, opt-in): shows top contributors by submission count. Non-monetary recognition
- Direct outreach to testers who haven't submitted yet: personal emails asking what's blocking them

**Infrastructure:**
- CLI download stats tracking (npm download counts are public, add internal analytics for install completion)
- Database performance review: any slow queries at 500-submission scale?

### Week 7 Deliverables

**Engineering:**
- CLI v0.6.0: Aider integration. Aider uses a command-line interface; CLI hooks into Aider's session log output, detects failures, prompts submission
- Public incident submission API: remove alpha-key requirement for basic submissions. Anyone can submit up to 10 incidents per day without an account
- Incident quality scoring: automated flagging for very short descriptions (under 30 characters), missing expected_behavior field, or categories that don't match description keywords. Flagged incidents are still published but marked for review

**Community:**
- Alpha tester survey distributed: 10 questions, takes 5 minutes. What's working, what's broken, what's missing
- Social posts from MIR accounts about the alpha: what we're learning, aggregate stats (X submissions, Y testers, top categories)

**Infrastructure:**
- Content moderation plan finalized: who reviews flagged incidents, what qualifies for removal, appeals process

### Week 8 Deliverables

**Engineering:**
- CLI v0.7.0: GitHub Copilot integration. This is more complex because Copilot runs inside VS Code. Integration uses VS Code extension API to hook into Copilot suggestion events. CLI v0.7.0 includes a lightweight VS Code extension (`mir-vscode`) that handles Copilot capture and surfaces submission prompts
- Registry API v0.5: GET /incidents/summary endpoint returning aggregate stats (total count, by category, by model, by tool) — this becomes the data source for the public dashboard stats
- Alpha complete: 50 testers have had 4 weeks with the tool

**Community:**
- Alpha retrospective published on MIR blog: what we learned, what changed, what comes next. Honest and specific
- Alpha testers thanked publicly (with permission) in the retrospective post
- Beta waitlist opened on landing page

**Target at end of Week 8:** 500 cumulative submissions, 50 external contributors, CLI v0.7.0 stable.

### Alpha Success Criteria

- 500 cumulative submissions by end of week 8
- At least 40 of 50 alpha testers submitted at least one incident
- Submission error rate below 2%
- No critical privacy or security issues discovered
- CLI installs successfully on macOS, Ubuntu, and Windows (WSL) without additional dependencies

---

## 4. Weeks 9-12: Beta and Community

### Objective

Open to the public. Launch on Hacker News and developer communities. Get 2,500 cumulative submissions. Finalize the incident taxonomy.

### Week 9 Deliverables

**Engineering:**
- CLI v0.8.0: all four integrations stable (Claude Code, Cursor, Aider, GitHub Copilot). Cross-platform testing complete on macOS 13+, Ubuntu 22.04+, Windows 11 (WSL2)
- Registry v0.8: full-text search across incident descriptions, basic relevance ranking
- Public submission available without account: anyone can submit, anonymous UUID assigned automatically
- Homebrew formula submitted to homebrew-core (or homebrew-cask for the VS Code extension)

**Community:**
- Hacker News "Show HN" post drafted and reviewed. Timing: Tuesday or Wednesday at 9am PT. Post covers: what MIR is, why it matters, what we've learned in alpha, current stats. Tone: honest, technical, peer-to-peer
- Reddit posts drafted for r/programming, r/MachineLearning, r/LocalLLaMA. Each one customized to the community, not copy-paste
- Developer Twitter/X thread drafted: 8-10 tweets with specific data from alpha, specific categories discovered, specific patterns

**Infrastructure:**
- CDN for registry web dashboard (submissions are global, dashboard needs to be fast globally)
- Load testing completed: registry can handle 10,000 concurrent users without degradation

### Week 10 Deliverables

**Engineering:**
- CLI v0.8.1: patch fixes from beta launch feedback
- Registry improvements from community feedback (top 5 GitHub Issues by upvotes)
- Incident taxonomy v1.0 finalized: based on alpha submissions data, the distribution of categories informs the final taxonomy. If 40% of submissions are uncategorized "Other," the taxonomy needs subcategories. If a category appears once, it might fold into a parent

**Community:**
- Hacker News launch: post goes live. Product lead available all day to respond to comments
- Reddit posts go live the same week (stagger by 1-2 days to avoid same-day overload)
- Twitter/X thread published
- Beta community opened: public Discord server, not invite-only anymore

**Infrastructure:**
- Scaling response plan ready: if HN post goes viral and creates 10x normal traffic, what do we scale and how fast?
- Monitoring dashboards shared with full team during launch week

### Week 11 Deliverables

**Engineering:**
- CLI v0.8.5: community feedback integration. Most common requests from launch week get addressed in a rapid iteration
- Community contribution guide published: how to contribute to the CLI codebase, how to build a plugin for a new tool, coding standards, PR process
- Plugin architecture designed and documented: allows community to build integrations for tools MIR doesn't officially support

**Community:**
- Post-launch analysis published on MIR blog: submission volume, community response, what surprised us. Transparent and specific
- First GitHub Issues triage session: product lead reviews all open issues, labels them, responds to contributors
- Identify top 5 community contributors from alpha and beta, reach out personally

**Infrastructure:**
- Database sharding plan drafted (not implemented yet, but needs to be ready before scale creates urgency)

### Week 12 Deliverables

**Engineering:**
- Incident taxonomy API: GET /taxonomy endpoint returns full current taxonomy. This lets third-party tools integrate MIR categories into their own systems
- Registry API v0.9: pagination standardized, rate limits documented, error codes standardized. API is ready for third-party consumers
- API documentation published at docs.mir-registry.org

**Community:**
- API launch post: "MIR Registry API is now publicly documented." Target audience: developers building tools who want to integrate incident data
- Identify first potential third-party API consumers: VS Code extensions, AI tool dashboards, developer productivity tools

**Target at end of Week 12:** 2,500 cumulative submissions, 200 unique contributors, CLI available on all major package managers, API publicly documented.

### Beta Success Criteria

- 2,500 cumulative submissions by end of week 12
- Hacker News post reaches at least 100 upvotes (top 10 on launch day)
- At least 3 independent developers express interest in building on the API
- Taxonomy v1.0 finalized with community input
- Zero data loss incidents

---

## 5. Weeks 13-16: v1.0 Public Launch

### Objective

Ship v1.0 of everything: CLI, registry, API. Publish the first monthly intelligence summary. Generate press coverage. Hit 5,000 cumulative submissions.

### Week 13 Deliverables

**Engineering:**
- CLI v1.0.0 release candidate: all four integrations stable, cross-platform, documented, installable via npm/pip/brew
- Registry v1.0: full public registry with search, browse, incident detail pages, API. All endpoints documented and stable
- First monthly intelligence summary generated: data from alpha and beta periods analyzed. Report covers: total submissions, category breakdown, top models/tools by incident volume, notable patterns. Target length: 1,500-2,000 words, data-driven, with charts

**Community:**
- v1.0 launch blog post written and reviewed
- Press outreach list compiled: The Verge, Ars Technica, WIRED, MIT Technology Review, IEEE Spectrum, VentureBeat AI, relevant newsletters (TLDR, The Batch, Import AI, Last Week in AI). Personalized pitch for each

**Infrastructure:**
- Uptime monitoring: 99.9% uptime target from v1.0 forward, public status page at status.mir-registry.org
- Backup verification: restore from backup tested in staging

### Week 14 Deliverables

**Engineering:**
- CLI v1.0.0 shipped. Announcement coordinated with press outreach
- First monthly intelligence summary published on MIR website and distributed via email to everyone who signed up on the waitlist

**Community:**
- Press embargo lifts: articles go live simultaneously with v1.0 announcement
- v1.0 launch posts on all social channels
- Email to waitlist: "MIR v1.0 is live. Here's how to install. Here's what we found in our first report."
- Product Hunt listing: coordinated with launch day

**Infrastructure:**
- Press day monitoring: dedicated person watching dashboards for signup spikes, API load, submission volume

### Week 15 Deliverables

**Engineering:**
- CLI v1.0.1: immediate post-launch patch addressing any critical issues found in first days of broad use
- Registry v1.0.1: any stability issues from increased load
- API consumer support: respond to developers who are trying to build on the API, fix documentation gaps

**Community:**
- Post-launch retrospective: what the press covered, what the community said, what metrics moved
- Outreach to developers who commented on press articles or social posts expressing interest

**Infrastructure:**
- Cost review: actual hosting costs at current scale vs. budget. Any surprises?

### Week 16 Deliverables

**Engineering:**
- Plugin system v0.1: public beta of the plugin architecture that lets community developers add MIR support to tools not in the official integrations list
- Plugin documentation and example plugin published

**Community:**
- Intelligence summary distribution expansion: email to anyone who downloaded the CLI (with opt-in), syndicate summary to relevant newsletters (request inclusion in TLDR, The Batch, etc.)
- Academic outreach: identify 5-10 AI safety and ML researchers who might want to use MIR data, send personal emails with data access info

**Target at end of Week 16:** 5,000 cumulative submissions, 300 unique weekly contributors, first monthly intelligence summary published and distributed, at least 2 press articles from non-MIR outlets.

### v1.0 Success Criteria

- CLI v1.0.0 ships on schedule
- Monthly intelligence summary gets at least 2 independent press references
- At least 2 developers build something using the public API
- 5,000 cumulative submissions
- Product Hunt launch reaches top 10 in tools category

---

## 6. Weeks 17-20: Growth Push

### Objective

Expand the integration surface. Start provider conversations. Launch the community contributor program. Hit 7,500 cumulative submissions.

### Week 17 Deliverables

**Engineering:**
- GitHub Actions integration: `mir-action` published to GitHub Marketplace. Runs as a CI step; if configured, captures incidents from AI-assisted code review or code generation steps in a pipeline and submits them to MIR with CI context (repo name hashed, branch name, PR number hashed)
- The GitHub Actions integration is a significant surface expansion: developers who have MIR in their CI pipeline get passive submission without active effort

**Community:**
- GitHub Actions launch: post to GitHub community, developer Twitter/X, Hacker News "Show HN" (second post is fine if it's a genuinely new feature)
- Community contributor program announced: two tracks. Code Contributors (GitHub contributors to the CLI repo) and Data Contributors (developers who submit high-quality incidents consistently). Both tracks get recognition on MIR website

**Infrastructure:**
- GitHub Actions integration adds new submission volume, scale testing needed before launch

### Week 18 Deliverables

**Engineering:**
- VS Code extension beta: `mir-vscode` extension published to VS Code Marketplace. Adds MIR submission UI directly in VS Code, works with all supported AI tools running inside VS Code (Copilot, Cursor's VS Code mode, Cody, etc.)
- Extension supports one-click submission from the VS Code command palette

**Community:**
- VS Code extension launch on the VS Code Marketplace and associated communities
- Personal outreach to VS Code extension review sites and developer YouTube channels that cover VS Code extensions

**Infrastructure:**
- VS Code Marketplace submission and review process (can take 1-7 days, plan accordingly)

### Week 19 Deliverables

**Engineering:**
- Second monthly intelligence summary published. More data than the first, more patterns visible. Focus this one on a specific theme, e.g., "Instruction Following: What the Data Shows"
- Registry v1.1: improved search relevance, related incidents surfacing, better category navigation

**Community:**
- First provider outreach: prepare anonymized data samples from the registry to share with 2-3 AI labs. Not a formal partnership pitch yet, just "here's what we're seeing, is this useful to your teams?" Targets: AI safety teams at Anthropic, OpenAI, and Google DeepMind
- Intelligence summary distribution: second summary should reach more people than the first, track growth of distribution list

**Infrastructure:**
- Analytics review: which channels are driving installs? Which submissions channels are growing? Where are new contributors finding MIR?

### Week 20 Deliverables

**Engineering:**
- CLI v1.1.0 candidate: incorporating all community feedback since v1.0 launch. Key improvements based on actual usage patterns
- Plugin ecosystem: first community-built plugins appearing (if the plugin architecture is good, this happens organically). Feature them on MIR website

**Community:**
- Community contributor recognition: first cohort of recognized contributors named on MIR website
- Monthly community call (video, 30 minutes, open to any contributor): product lead presents what's coming, community asks questions. Record and publish

**Target at end of Week 20:** 7,500 cumulative submissions, 400 unique weekly contributors, GitHub Actions and VS Code integrations live, at least 2 provider conversations started.

### Growth Push Success Criteria

- GitHub Actions integration gets at least 50 installs in first week
- VS Code extension gets at least 200 installs in first week
- At least 1 AI lab responds positively to provider outreach
- 7,500 cumulative submissions

---

## 7. Weeks 21-24: Consolidation

### Objective

Harden everything. Publish the first quarterly report. Advance provider conversations. Prepare Phase 2 infrastructure. Hit 10,000 cumulative submissions.

### Week 21 Deliverables

**Engineering:**
- CLI v1.1.0 shipped: final v1.1 based on all community feedback since v1.0
- Infrastructure hardening: database indexes reviewed, slow queries optimized, CDN tuning
- First quarterly intelligence report in production: this is a bigger piece than the monthly summaries. 3,000-5,000 words, multiple charts, trend analysis, model comparison section

**Community:**
- Quarterly report editorial process: data analysis by product lead, draft written, technical review by engineers, editorial review for accuracy and independence
- Distribution plan for quarterly report: email, blog, social, press outreach, academic mailing lists

**Infrastructure:**
- Phase 2 infrastructure requirements drafted: what needs to change before MIR can handle 100K+ submissions and 5,000+ weekly contributors?

### Week 22 Deliverables

**Engineering:**
- Quarterly intelligence report published and distributed
- Registry v1.2: incident comparison view (compare two incidents side by side), improved model version tracking

**Community:**
- Press outreach for quarterly report: this is MIR's biggest content moment so far. Target tech press plus AI-focused outlets
- Academic outreach: share quarterly report with AI safety researchers, ML researchers
- Provider conversations: use the quarterly report as a conversation piece. Follow up with AI labs who responded to week 19 outreach

**Infrastructure:**
- Phase 2 infrastructure plan finalized and budgeted

### Week 23 Deliverables

**Engineering:**
- Phase 2 infrastructure setup begins: database capacity expansion, CDN configuration for 10x traffic
- API v2.0 planning: what the API needs to look like for enterprise consumers (bulk endpoints, webhook notifications for new incidents matching a filter, programmatic access to intelligence summaries)

**Community:**
- Provider partnership conversations advancing: prepare formal partnership proposal for interested AI labs
- Community feedback session: open GitHub Discussions thread on "What should MIR build in Phase 2?" — genuine input gathering

**Infrastructure:**
- Security audit: full external audit of the registry API, submission pipeline, and data storage before Phase 2 scaling begins

### Week 24 Deliverables

**Engineering:**
- Phase 2 infrastructure operational: MIR can handle 10x current load without degradation
- CLI v1.1.1: final Phase 1 patch, all known issues resolved

**Community:**
- Phase 1 retrospective published: honest assessment of what worked, what didn't, what we're changing in Phase 2. This is public and specific, not a marketing piece
- Phase 2 announcement: what's coming in months 7-18, what MIR is building toward

**Infrastructure:**
- Phase 2 budget approved and funded
- Team hiring process started (Phase 2 requires 2-3 new hires)

**Target at end of Week 24:** 10,000 cumulative submissions, 500 unique weekly contributors, quarterly intelligence report published, at least 2 provider partnerships in active conversation, Phase 2 infrastructure ready.

---

## 8. Success Metrics Table

The table below tracks the key metrics that determine Phase 1 success. All metrics are cumulative except weekly submission rate and weekly active contributors, which are measured at the end of each period.

| Metric | Week 4 | Week 8 | Week 12 | Week 16 | Week 20 | Week 24 |
|--------|--------|--------|---------|---------|---------|---------|
| Cumulative submissions | 50 | 500 | 2,500 | 5,000 | 7,500 | 10,000 |
| Weekly submission rate | 15 | 80 | 250 | 350 | 425 | 500+ |
| Unique contributors (ever) | 10 | 50 | 200 | 300 | 400 | 600 |
| Weekly active contributors | 10 | 45 | 150 | 250 | 350 | 500 |
| CLI installs (cumulative) | 20 | 150 | 1,000 | 3,000 | 6,000 | 10,000 |
| GitHub repo stars | 15 | 75 | 400 | 700 | 900 | 1,200 |
| API consumers (third-party) | 0 | 0 | 3 | 5 | 8 | 12 |
| Intelligence summaries published | 0 | 0 | 0 | 1 | 2 | 5 |
| Press mentions (non-MIR outlets) | 0 | 0 | 1 | 3 | 4 | 6 |
| Provider conversations active | 0 | 0 | 0 | 0 | 2 | 2-3 |

**Leading indicators to watch weekly:** CLI install rate (are we growing?), submission-to-install ratio (are installs converting to use?), contributor retention (are people submitting more than once?), submission quality score (are incidents well-formed?).

**Lagging indicators reviewed monthly:** intelligence summary reach, press coverage quality, API consumer count, GitHub community health.

---

## 9. Risk Mitigation

### Risk: Submission Volume Too Low

**Symptoms:** Week 8 comes and MIR has 200 submissions instead of 500. Week 12 comes and the number is 800 instead of 2,500.

**Root causes:** CLI installation friction is too high, the submission flow is too slow or confusing, developers don't trust the privacy model, or the value proposition isn't landing.

**Response:** Don't wait until week 12 to diagnose. If week 8 targets are missed, immediately run a friction audit. Have 5 people who haven't seen the CLI before try to install it and submit an incident on camera. Watch where they get stuck. Fix those points before week 9. Simultaneously, check privacy policy clarity: if developers don't understand what data MIR collects and what stays private, they won't submit. If value proposition isn't landing, publish the available data earlier to demonstrate what MIR produces.

**Backup tactics:** Direct personal outreach to 100 developers known to the MIR team. Offer to demo the tool live in exchange for 30 minutes of real feedback. Get 10 quality submissions from people who trust the team, use those to demonstrate the registry's value.

### Risk: Data Quality Too Low

**Symptoms:** Submissions are coming in but incident descriptions are one sentence, categories are wrong, expected/actual behavior fields are empty. The registry is filling with noise.

**Root causes:** The submission form is too easy to complete poorly. There's no feedback loop for low-quality submissions. Users don't understand what good submissions look like.

**Response:** Implement quality guidance in the CLI: after they fill in description, show them an example of a high-quality description and ask "does yours include this level of detail?" Don't block submission, but prompt for improvement. Publish example incidents prominently in documentation. Add a "quality score" visible to the submitter that gives them feedback on their submission before they confirm. Highlight exceptional submissions in community communications so people know what "good" looks like.

### Risk: Provider Pushback

**Symptoms:** AI labs publicly criticize MIR, claim the data is biased or inaccurate, or pressure enterprise clients to avoid using MIR data.

**Root causes:** MIR incident data is unflattering to specific providers. Providers feel they have no voice in how their models are characterized.

**Response:** MIR's independence is a feature, not a bug. The response to provider criticism is not to soften data but to make the methodology so transparent that criticism of the data requires engaging with specific methodological claims, not vague allegations of bias. Publish the full incident schema, the categorization process, the quality review criteria, and the privacy model. When a provider makes a specific methodological objection, engage with it publicly and specifically. If the objection is valid, fix the methodology and say so. If it's not valid, explain why in detail.

Proactively: give all providers the ability to submit formal responses to intelligence reports that appear in the same document as the report. This is how CVE handles vendor disputes. It doesn't change the data, but it gives providers a legitimate channel for disagreement.

### Risk: Security or Privacy Incident

**Symptoms:** Incident data that was supposed to be anonymized turns out not to be. Session context captures identifiable information. A vulnerability exposes the submission API.

**Root causes:** Insufficient privacy review of captured data, security vulnerabilities in the API, or misconfiguration in the anonymization pipeline.

**Response:** Pre-launch: external security audit before v1.0. Mandatory privacy review for every new data field added to the schema. Penetration testing before each major version. Post-incident: immediate disclosure to affected users, full incident report published publicly within 7 days, independent security review before relaunch.

Prevention is the priority: every engineer on the team understands the privacy model. No captured data goes to the registry without explicit user confirmation. Anonymization is tested, not assumed.

### Risk: Key Team Member Departure

**Symptoms:** One of three Phase 1 team members leaves mid-phase.

**Root causes:** Compensation gaps (non-profit salaries are real constraints), competing opportunities, burnout.

**Response:** Documentation is the insurance policy. Every system, process, and decision is documented from week 1 so no single person is irreplaceable. The GitHub repository is public and well-documented. The architecture is standard enough that a new engineer could be productive quickly. Compensation for Phase 1 team is at market rate for senior developers in a startup context (non-profit compensation doesn't mean below-market for key early staff).

---

## 10. Team and Budget

### Phase 1 Team

**Engineering Lead / Backend (Full-time):** Responsible for registry API, database, data pipeline, infrastructure, security. Must have: production API experience, PostgreSQL, AWS. Nice to have: open-source community experience, AI/ML tooling background.

**Engineering Lead / CLI and Tooling (Full-time):** Responsible for CLI tool, IDE integrations, plugin system, cross-platform testing. Must have: Node.js or TypeScript, VS Code extension development, understanding of Claude Code / Cursor / Aider / Copilot internals. Nice to have: developer tools background, open-source project experience.

**Product Lead / Community (Full-time):** Responsible for product decisions, community growth, communications, press, intelligence summaries, provider outreach. This role does not write code but must be deeply technical enough to understand the registry and make product decisions. Must have: developer background (can read code, has used AI coding tools extensively), writing ability, community experience.

No other full-time hires in Phase 1. Advisory relationships only for legal, finance, and governance.

### Phase 1 Budget (24 Weeks)

| Category | Cost |
|----------|------|
| Engineering Lead (Backend) — 6 months | $90,000 |
| Engineering Lead (CLI) — 6 months | $90,000 |
| Product Lead / Community — 6 months | $75,000 |
| AWS hosting (API, database, CDN, monitoring) | $8,000 |
| Domain, email, tooling subscriptions | $2,000 |
| Legal (501(c)(3) application or fiscal sponsor) | $5,000 |
| Security audit (external) | $10,000 |
| Community and press (events, tools, email platform) | $3,000 |
| Contingency (15%) | $42,000 |
| **Total** | **$325,000** |

Phase 1 funding sources: initial grant funding (Open Philanthropy, Mozilla Foundation, or equivalent AI safety funders), individual major donors from AI safety community, fiscal sponsorship arrangement if 501(c)(3) status is pending.

The $325,000 figure is a lean but realistic budget for three senior people and real infrastructure. It does not cover Phase 2 hiring or infrastructure scaling, which are funded through Phase 2-specific grants and the early enterprise API revenue pipeline.

---

## Cross-References

- **01_Growth_Strategy_Overview.md** — Strategic context for why Phase 1 is structured this way
- **07_Product_Line_Expansion_Roadmap.md** — What gets built after the CLI integrations are stable
- **08_Strategic_Partnerships_Pipeline.md** — Provider outreach strategy referenced in weeks 19-23

---

*MIR — Model Incident Registry | 501(c)(3) Independent Non-Profit*
*The CVE for AI model behavior.*
