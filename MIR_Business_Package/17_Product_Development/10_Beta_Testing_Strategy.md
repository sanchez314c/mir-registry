# MIR | Model Incident Registry
## Beta Testing Strategy

**Document Version**: 1.0
**Last Updated**: March 2026
**Owner**: Product & Engineering

---

## Table of Contents

1. [Philosophy](#1-philosophy)
2. [Phase 1: Closed Alpha](#2-phase-1-closed-alpha)
3. [Phase 2: Public Beta](#3-phase-2-public-beta)
4. [GA Criteria](#4-ga-criteria)
5. [Feedback Collection and Triage](#5-feedback-collection-and-triage)
6. [Bug Severity and Response Times](#6-bug-severity-and-response-times)
7. [Beta Metrics](#7-beta-metrics)
8. [Timeline Summary](#8-timeline-summary)

---

## 1. Philosophy

Beta testing at MIR isn't a formality before launch. It's the most important learning phase we have.

The product we're building asks developers to change their workflow. They install a CLI hook into their AI coding agent sessions, that hook captures structured data about model behavior, and that data gets submitted to a public registry. Every step in that chain has friction: installation friction, trust friction, habit friction. None of that shows up in unit tests. It only shows up when real developers try to use the thing.

That's what beta is for. We're not primarily hunting bugs (though we'll find plenty). We're testing whether the product actually fits into how developers work. Does the CLI hook feel invasive or invisible? Does the incident schema make sense when you're in the middle of a coding session and something goes wrong? Do developers feel like submitting an incident is worth three minutes of their time?

Those questions can't be answered internally. We need external users, real codebases, real workflows, real friction points. The beta program is how we get that data before we burn through any remaining goodwill with a bad launch.

One other principle worth naming: we respect beta testers' time. They're doing us a favor. We communicate clearly, respond to feedback publicly, and show them when their input actually changed something. Beta testers who feel ignored stop giving feedback. Beta testers who see their suggestions shipped become advocates.

---

## 2. Phase 1: Closed Alpha

**Duration**: 4 weeks
**Target size**: 20 developers
**Access**: Private npm package, invite-only

### 2.1 Selection Criteria

We're not looking for 20 people who are enthusiastic about MIR. We're looking for 20 people who will give us accurate signal. That means:

**Active AI coding agent users.** They should be using Claude Code, Cursor, Aider, or Copilot regularly, at least several hours a week. People who tried one of these tools once and moved on don't have the right context to evaluate friction in a daily workflow.

**Mix of experience levels.** About a third should be senior engineers (5+ years), a third mid-level (2-5 years), and a third relatively junior (under 2 years). Senior engineers will catch architectural issues and have strong opinions about CLI ergonomics. Junior engineers will surface onboarding gaps that everyone else stopped noticing.

**Mix of agent tools.** At least 5 Claude Code users, 5 Cursor users, 3-4 Aider users, 3-4 Copilot users. Each tool has different hook points, different session structures, different failure modes. We need coverage across all four from day one.

**Willingness to give structured feedback.** Not everyone is good at this. In the application (a short form), we ask candidates to describe one thing that annoyed them about a dev tool in the last 6 months. Vague answers ("it was slow") are a disqualifier. Specific answers ("the autocomplete in Cursor would trigger during string literals and I couldn't figure out how to disable it for that context") are what we're looking for.

**Geographic diversity where possible.** Not a hard requirement, but useful because error reporting behavior and incident schema comfort vary by engineering culture. A mix of US, European, and Asian developers helps surface cultural assumptions baked into our UX copy.

### 2.2 What We're Testing

The closed alpha has four specific things it needs to answer:

**CLI installation success rate.** Does `npm install -g @mir/cli` work cleanly across different Node versions, OS versions, and shell configurations? We care about: install errors, post-install hook failures, PATH issues, permission errors. We expect imperfect results and that's fine. That's why we're running alpha.

**Hook integration without workflow disruption.** When a developer runs `mir hook install --agent claude-code`, does the hook attach correctly? Does it survive agent restarts? Does it add any noticeable latency to the agent session? Does it break anything? The hook has to be invisible during normal use. If developers feel it, something's wrong.

**Incident schema intuitiveness.** When something goes wrong in a session and a developer decides to report it, is the schema obvious? The CLI will surface a structured form (tool type, severity, description, reproduction steps, model version). Does that feel natural given what they just experienced? Are we asking for the right fields? Are we asking for fields in the right order? Are any fields confusing?

**Submission rate.** This is the honest gut-check question: do they actually bother? An installation success rate of 100% means nothing if developers install the CLI and never submit a single incident. Tracking whether alpha testers submit incidents (and how often) tells us whether the reporting experience is low enough friction to become a habit.

### 2.3 Alpha Structure

Each of the 20 testers gets:

**A private npm package.** Not published to the public registry. This lets us iterate fast without worrying about breaking public API contracts. We can push updates daily during alpha without version ceremony.

**A dedicated Discord channel.** One channel for all 20 testers, not 20 separate DMs. We want testers to talk to each other. Shared frustrations surface faster when people can say "yeah me too." Positive feedback clusters the same way. The team monitors this channel and responds within a few hours during business hours.

**A weekly 15-minute feedback call.** Mandatory for the first two weeks, optional for weeks three and four. These aren't demos or support sessions. They're structured interviews: what did you do this week, what worked, what didn't, what's the one thing you'd change? We record with consent and review recordings as a team. 15 minutes is short enough that busy engineers will actually show up. We ask specific questions rather than open-ended "any feedback?" because open-ended questions produce vague answers.

**Direct Slack or Discord DM access to one engineer.** Not a support bot, not a help doc. A human. Alpha testers hit walls that aren't in the docs yet. They need to be able to ask "is this supposed to work like this?" quickly. If they have to file a GitHub Issue and wait, they'll move on and we'll miss the signal.

### 2.4 Alpha Feedback Loop

Weekly feedback calls go through a consistent format: tester walks through what they used that week, we ask three specific probing questions, we show them one thing we built based on prior feedback ("here's what changed based on what you told us last week"). Showing the loop closed is critical for maintaining tester engagement across four weeks.

All issues discovered during alpha are logged in a private GitHub repo. We triage within 24 hours. Before each weekly call, we send testers a summary of what was fixed since their last call.

At the end of week four, we run a 30-minute structured interview with each tester: overall impressions, what would have to be true for them to keep using this after beta ends, and one thing we should fix before opening the public beta. These are recorded, transcribed, and synthesized into a pre-beta findings doc that the whole team reads.

---

## 3. Phase 2: Public Beta

**Duration**: 8 weeks
**Target size**: 500 developers
**Access**: Invite-only via waitlist

### 3.1 Waitlist and Invite Flow

The waitlist collects: email address, which AI coding agents the applicant uses (multi-select), how long they've been using them (range), and optionally their GitHub username.

We batch invites weekly, approximately 60-70 invites per week. Earlier on the waitlist doesn't guarantee an earlier invite. We prioritize to maintain the agent tool mix from alpha: roughly proportional to market share but with intentional overweighting of Aider and Copilot relative to their share, since those are less well-covered in our internal testing.

Each invite email contains the install instructions, a link to the getting started guide, and a direct link to the Discord community. It does not contain a sales pitch. Developers invited to a beta don't want to be sold to. They want to know how to get started.

### 3.2 What We're Testing at Scale

The public beta answers different questions than alpha. By now the basic functionality should work. What we're testing:

**Submission rate at scale.** Does it hold up when we have 500 users instead of 20? Is the rate consistent across agent tools, or does it collapse for one specific integration? Low submission rate from Cursor users specifically might mean the Cursor hook has friction we didn't catch in alpha.

**Data quality.** Are the submissions actually useful? A submission with "the AI gave a wrong answer" and nothing else is noise. We need reproduction steps, model version, session context. What percentage of submissions include enough information to be actionable? If it's low, the schema or the CLI UX needs work.

**API stability.** 500 active CLI users will generate real load. We'll see failure patterns that didn't show up in alpha. We track error rates by endpoint, submission success rates, and timeout patterns. The submission pipeline especially needs to hold up, because a CLI that silently drops submissions will destroy trust fast.

**Dashboard usability.** Public beta is the first time real external users interact with the dashboard at mir.dev. We want to see whether people can find what they're looking for without help. We'll track: time to first search, search abandonment rate, pages with high exit rates (people leaving before finding what they need), and support requests that could have been self-served.

**Documentation gaps.** Support requests during public beta are a direct map to where the docs are missing or wrong. We track every support request by category. Any category with more than 5 requests in a week gets a doc fix that week.

### 3.3 Feedback Mechanisms at Scale

Weekly 15-minute calls don't scale to 500 people. Instead:

**In-app feedback widget.** A small persistent button in the dashboard and a CLI command (`mir feedback`) that opens a simple form: category (bug, UX issue, feature request, other), description, email (optional). This creates a low-friction path for feedback that doesn't require going to GitHub.

**GitHub Issues for bug reports.** All confirmed bugs go here. We provide a bug report template that captures: OS, Node version, agent tool and version, CLI version, what happened, what was expected, reproduction steps. Bugs without reproduction steps get a "needs-info" label and a 7-day response window before they're closed.

**Discord community.** Open to all public beta users. Monitored by the team, but we intentionally step back from moderating heavily. We want the community to answer each other's questions where possible. A healthy open source community is one where power users help newcomers.

**Monthly NPS survey.** Two questions: "How likely are you to recommend MIR to a colleague? (0-10)" and "What's the one thing that would most improve your experience?" Sent via email at week 4 and week 8. We publish the aggregate NPS score and the top themes from the open-ended responses in our public changelog. This signals that we're listening and builds trust with the community.

### 3.4 Beta Iteration Cadence

During public beta, we ship updates on a weekly cadence. We don't ship daily (too disruptive for users who are testing), and we don't hold updates for two weeks (too slow). Weekly gives us enough time to cluster related fixes into coherent releases.

Each weekly release includes a changelog entry that categorizes changes as: bugs fixed, UX improvements, docs updates, and infrastructure improvements. Users know what changed and why.

---

## 4. GA Criteria

We don't graduate from beta based on a calendar date. We graduate when specific measurable criteria are met. All of these need to be sustained for at least 4 consecutive weeks, not just hit once.

### 4.1 Installation and Reliability

**CLI install success rate: >90%**. Measured by the install telemetry we ship with the CLI (opt-out, documented in our privacy policy). "Success" means the CLI installed, the hook attached to at least one agent, and a successful health check completed.

**CLI crash rate: <1%**. Crashes per session. We define "crash" as an unhandled exception that kills the CLI process. Graceful error handling (caught errors, user-friendly messages) doesn't count as a crash.

**Hook failure rate: <2%**. The hook can fail to attach, fail to capture session data, or fail to prepare a submission. Any of these counts. This is measured separately from the CLI crash rate because hook failures are often silent.

### 4.2 Adoption

**Submission rate: >100 submissions per week sustained**. Not just on a good week. Four consecutive weeks above that threshold. This tells us the product is becoming a habit for at least some users, not just something people try once.

**Submission quality: >60% of submissions include reproduction steps**. Raw count of submissions is meaningless if the data is unusable. Reproduction steps are the single most important quality signal. If we're below 60%, the CLI needs to do more to prompt users for this information.

### 4.3 Performance

**API p99 latency: <500ms** for all core endpoints (incident submission, incident search, model health score retrieval). Measured on production infrastructure, not local or staging. We use a percentile rather than an average because averages hide tail latency.

**API error rate: <0.5%** for 4xx and 5xx responses combined, excluding intentional validation errors (422s from malformed submissions are expected and don't count toward this metric).

**Dashboard initial load: <3 seconds** on a standard broadband connection. Measured with Lighthouse on production. Core Web Vitals all green.

### 4.4 Data Integrity

**Zero data loss incidents.** This is a binary pass/fail. A single verified data loss incident (a submitted incident that didn't make it into the database) is a GA blocker regardless of all other metrics. MIR's entire value depends on the registry being complete and trustworthy.

### 4.5 Documentation

**Documentation completeness score from beta testers: >75%**. At the end of public beta, we survey beta testers with a short documentation review: "For each of these tasks, did you find clear documentation?" (5-point scale, 10 tasks). We need to score 3.75 or above on average across all tasks. Tasks in the survey are things like: "Install the CLI and attach a hook," "Submit your first incident," "Search the public registry," "Understand the incident schema fields."

If any single task scores below 3.0, it's a GA blocker for that specific doc section regardless of overall score.

---

## 5. Feedback Collection and Triage

### 5.1 Collection Channels

Feedback flows in from several places. Each channel serves a different purpose.

The **in-app feedback widget** captures quick impressions in context. Someone is looking at the dashboard, something confuses them, they click the widget and tell us. This is the highest-signal channel for UX issues because the feedback is captured right at the moment of friction.

**GitHub Issues** are for bugs and feature requests that need tracking and discussion. We ask users to use the issue templates. Issues without templates or with too little information get a "needs-info" label and a 7-day response window. If we don't hear back, we close with a note explaining why.

**Discord** is for discussion and community support. Not every Discord message is actionable feedback. A lot of it is users helping each other, asking questions, sharing what they've built. The team monitors to catch patterns: if three different users in a week are confused by the same thing, that's a signal worth acting on even if no one filed a formal bug.

The **monthly NPS survey** captures the overall pulse. Individual NPS scores aren't that interesting. The trends are. A declining NPS during public beta is an early warning sign. The open-ended "what would most improve your experience?" responses are the most valuable part of the survey.

### 5.2 Triage Process

All feedback gets triaged within 48 hours. The triage team is whoever is on call that week (we rotate). Triage means: categorize the feedback (bug, UX issue, feature request, docs gap, support question), assign a severity (P0-P3 for bugs, priority High/Medium/Low for everything else), route to the right person or backlog.

In-app feedback goes into a Notion database with a status workflow: New, Triaged, In Progress, Done, Won't Fix. We close out Notion items weekly. Anything marked "Done" should have a public changelog entry or GitHub PR linked.

Feature requests get an extra step: before adding to the backlog, we check whether it's already in the backlog (to avoid duplicates), run the mission alignment gut-check from the Feature Prioritization Framework (see `11_Feature_Prioritization_Framework.md`), and note the number of independent users who have requested the same thing.

### 5.3 Closing the Loop

Every beta tester who files a bug that we fix gets a direct notification: "The issue you reported in week 3 has been fixed in version X.Y.Z." We don't rely on them finding the changelog. We close the loop directly.

Feature requests that make it into the sprint get a comment on the GitHub Issue: "We're building this in the current sprint, expected in release X." Feature requests that go to the backlog get acknowledged with our reasoning. Feature requests that we're not going to build get a clear explanation. We don't leave issues open indefinitely without a response.

This matters because open source projects live and die on contributor trust. Developers who feel their feedback is heard become contributors. Developers who file issues into a void don't come back.

---

## 6. Bug Severity and Response Times

### P0: Data Loss or Security

**Definition**: Any issue that causes submitted incident data to be lost, corrupted, or exposed to unauthorized parties. Also includes any security vulnerability that could compromise user data or allow unauthorized access to the registry.

**Response**: Immediate. Drop what you're doing. The on-call engineer owns the P0 from detection to resolution. If the fix requires a hotfix deploy, we do it. If we need to take the service down briefly, we do it. We communicate on Discord and the status page within 30 minutes of confirming the P0. We publish a post-mortem within 48 hours of resolution.

**Resolution target**: Under 4 hours from confirmation to deployed fix.

### P1: Core Flow Broken

**Definition**: A bug that prevents users from completing a primary workflow: CLI install, hook attachment, incident submission, registry search, or model health score access. Users can't work around this without abandoning the task entirely.

**Response**: Fix this sprint. If it's reported early in the sprint cycle, it gets pulled into the current sprint immediately. If it's reported late, it ships in the next weekly release. The engineer who triaged it gives the reporter an ETA within 24 hours.

**Resolution target**: Fixed and shipped within 5 business days.

### P2: Annoying With a Workaround

**Definition**: A bug that degrades the experience but doesn't block the user completely. They can get the job done, but it's frustrating or takes extra steps. Examples: incorrect sort order in search results, error messages that are technically accurate but unhelpful, minor rendering issues in the dashboard.

**Response**: Next sprint. These get batched and addressed in sprint planning. We look for P2s that cluster around the same component or feature, because a cluster of P2s often indicates a bigger underlying problem worth a more thorough fix.

**Resolution target**: Fixed within 2 sprints (approximately 4 weeks).

### P3: Cosmetic or Nice-to-Have

**Definition**: Visual issues, polish gaps, documentation typos, missing convenience features that no one is waiting on. These don't affect functionality.

**Response**: Backlog. P3s are good starter issues for open source contributors. We label them "good first issue" on GitHub and link to the contributing guide. Many P3s get fixed by contributors rather than the core team.

**Resolution target**: No defined SLA. Gets done when it gets done, or when a contributor picks it up.

---

## 7. Beta Metrics

We track these weekly throughout the beta program. Published internally to the full team every Friday.

### 7.1 Adoption Metrics

**Daily active CLI users (DAU)**. Distinct users who ran at least one CLI command that day. We count command invocations, not install count. A user who installed but never ran the CLI doesn't count.

**Submission rate**. Total incident submissions per week. We track this as an absolute number and as a ratio of submissions per active user. The ratio is more meaningful: if DAU grows but submissions per user drops, adoption isn't translating to usage.

**Submission quality score**. Percentage of submissions that meet minimum quality criteria: description longer than 50 characters, at least one tag selected, model version populated, and either reproduction steps filled in or a session transcript attached. We score each field and average them. This isn't a perfect quality measure but it's a practical proxy.

**Hook attachment rate**. Percentage of users who installed the CLI and successfully attached at least one hook within 24 hours of install. This is the strongest signal for whether the getting started experience works. A user who installs but doesn't attach a hook has stalled somewhere in the flow.

### 7.2 Technical Metrics

**API error rate by endpoint**. We break this down by endpoint because a spike in one endpoint is meaningful; a spike in everything at once usually points to infrastructure.

**Submission pipeline success rate**. End-to-end: from CLI submission to confirmed write in the registry. This specifically catches silent failures that wouldn't show up in API error rate (the API might return 200 but the background processing job fails).

**CLI crash rate**. Unhandled exceptions per session. Tracked by agent tool type because crashes often cluster around one specific integration.

**p99 API latency**. Tracked weekly, trending over time. A gradual increase in p99 latency during beta is an early signal of scaling issues before they become user-visible.

### 7.3 Community and Support Metrics

**New GitHub Issues filed per week**. We track this separately for bugs vs feature requests. A high bug rate is bad. A high feature request rate is actually good signal that people are engaged enough to want more.

**Support request volume**. Messages to Discord's #support channel plus direct email inquiries that are support-related (not press, not partnerships). We categorize these by topic weekly. High volume on one topic means a doc gap.

**NPS score**. Collected at week 4 and week 8 of public beta. We aim for NPS >40 before GA. Below 30 is a signal that something is fundamentally wrong with the experience.

**Discord weekly active members**. Not just join count. How many members sent at least one message this week? This is a proxy for community health. A large Discord with nobody talking is not a healthy community.

---

## 8. Timeline Summary

| Phase | Duration | Size | Key Goal |
|---|---|---|---|
| Closed Alpha | 4 weeks | 20 developers | Validate core flow works |
| Alpha retrospective | 1 week | Core team | Synthesize findings, fix blockers |
| Public Beta | 8 weeks | 500 developers | Validate adoption and data quality |
| GA evaluation | 1 week | Core team | Check all GA criteria |
| GA launch | Week 15 | Public | Full public launch |

The retrospective week between alpha and beta isn't optional. We need that time to fix issues found in alpha before 500 people encounter them. Skipping it to hit a date produces a worse beta and worse data.

GA evaluation is similarly non-negotiable. We don't launch until we've verified all GA criteria are met for 4 consecutive weeks. If criteria aren't met at week 14, we extend public beta. No calendar-driven launches.

---

*Related documents: [11_Feature_Prioritization_Framework.md](11_Feature_Prioritization_Framework.md), [12_Technical_Debt_Management.md](12_Technical_Debt_Management.md), [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md)*
