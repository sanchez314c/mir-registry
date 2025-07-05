# MIR | Model Incident Registry
## Feature Prioritization Framework

**Document Version**: 1.0
**Last Updated**: March 2026
**Owner**: Product & Engineering

---

## Table of Contents

1. [The Core Tension](#1-the-core-tension)
2. [Impact vs Effort Matrix](#2-impact-vs-effort-matrix)
3. [Scoring System](#3-scoring-system)
4. [Community Input](#4-community-input)
5. [Enterprise Customer Input](#5-enterprise-customer-input)
6. [Mission Alignment Check](#6-mission-alignment-check)
7. [Technical Debt in the Queue](#7-technical-debt-in-the-queue)
8. [Decision Process](#8-decision-process)
9. [Worked Examples](#9-worked-examples)

---

## 1. The Core Tension

MIR is a nonprofit. That means we run leaner than a funded startup, we can't hire our way out of problems, and every engineering hour spent on the wrong feature is one we don't get back.

But being a nonprofit doesn't mean we can ignore what users want. If developers don't find MIR useful enough to install and actually submit incidents, the registry stays empty and the whole mission fails. So we have to balance mission alignment against adoption, and long-term impact against short-term user satisfaction. It's genuinely hard, and pretending it isn't doesn't help anyone.

This framework exists so we can make those trade-offs consistently and transparently. When a contributor asks "why didn't you build X?", we should have a real answer. When an enterprise customer asks why a feature they care about is 6 months out, we should be able to show them the scoring. No black-box decisions, no "we'll think about it."

One important caveat: frameworks are tools, not oracles. This scoring system will produce wrong answers sometimes. Use it as a starting point and a forcing function for honest discussion, not as a way to avoid hard conversations.

---

## 2. Impact vs Effort Matrix

We use a standard 2x2 matrix, but the axis definitions are specific to MIR.

### Impact

Impact has two components, both matter:

**User reach**: How many active users does this affect? A feature that affects every user who runs a search is different from a feature that only matters to enterprise teams running private registries. We look at current affected users but also projected reach as the registry grows.

**Mission advancement**: How much does this feature move MIR's core mission forward? The mission is public accountability for AI model behavior. Features that make incident data richer, more discoverable, or more trustworthy are high mission value. Features that make the dashboard slightly prettier have lower mission value, even if users would appreciate them.

We score the combined impact 1-5. A feature that reaches 80% of users and directly strengthens the registry's integrity scores 5. A feature that reaches 10% of users and is primarily a UX polish thing scores 1-2.

**High impact**: reaches >50% of users OR meaningfully advances the public accountability mission. Both is a 5.

**Low impact**: reaches <20% of users AND is primarily convenience or polish.

### Effort

Effort also has two components:

**Engineering time**: How many engineering hours does this take, start to finish? We estimate using T-shirt sizes: S (under 8 hours), M (1-2 weeks), L (2-4 weeks), XL (1+ months). For anything L or bigger, the estimate has to come from the engineer who would build it, not a product person guessing.

**Ongoing maintenance burden**: Some features are cheap to build and expensive to maintain. An ML-based anomaly detection system for model regression alerts takes a few weeks to build, but it requires continuous tuning, model updates, and monitoring. That ongoing cost has to factor in. Features with high ongoing maintenance burden require a higher impact bar.

We score combined effort 1-5. High effort (5) means XL engineering time plus significant ongoing maintenance. Low effort (1) means S or M engineering time with minimal ongoing work.

### The Four Quadrants

**Quick wins (high impact, low effort)**: Build these first, no debate needed. They're why we keep a "quick wins" label on GitHub. When an engineer is wrapping up a sprint and has a day left, they grab a quick win.

**Big bets (high impact, high effort)**: These are worth doing, but they need a design doc and a champion. The engineer who wants to build it writes a 1-2 page proposal covering the problem, the approach, key trade-offs, and success criteria. The team discusses it before committing. Big bets that don't have a clear success metric aren't ready to prioritize.

**Money pits (low impact, high effort)**: Almost always no. The only exception is if a money pit is blocking something else of higher value, or if we have a dedicated funding source specifically for this work (a grant or a sponsored contribution).

**Fill-ins (low impact, low effort)**: Do these only when someone needs a small task between larger items. Don't sacrifice sprint velocity to hunt for fill-ins. And don't let fill-ins accumulate into a permanent to-do list nobody looks at.

---

## 3. Scoring System

Every proposed feature gets scored before it's considered for a sprint. The scoring happens in GitHub Discussions, attached to the feature request or proposal.

### The Five Dimensions

**1. Mission alignment (1-5)**
Does this make AI model accountability better? A 5 means the feature directly improves the quality, completeness, or trustworthiness of the incident registry. A 1 means it's nice to have but doesn't advance the mission in any real way. A 3 means it helps users interact with MIR but doesn't change what MIR fundamentally does.

Examples:
- Embedding-based deduplication to merge duplicate incident reports: 5. The registry is more trustworthy when the same bug isn't reported 40 times.
- Dark mode for the dashboard: 1. Users might want it, it doesn't affect what MIR is.
- Better CLI error messages with suggested fixes: 3. Reduces friction, helps adoption, but doesn't change the registry data.

**2. User demand (1-5)**
How much have users asked for this? 1 = nobody has asked. 3 = a handful of requests, scattered across different channels. 5 = many people have asked, it's come up repeatedly in feedback calls, it's a top-voted GitHub Issue.

This score is an input, not a veto. High user demand for something that contradicts the mission doesn't automatically win. We note the demand, but mission alignment gets more weight.

**3. Technical feasibility (1-5)**
Can we actually build this well with our current team and codebase? 1 = we'd have to learn something we don't know, we'd have to change core architecture, or we're genuinely uncertain how to approach it. 5 = we know exactly how to build this, we have the skills, the infrastructure is ready.

Low feasibility doesn't mean don't build it. It means don't rush it. A feature with a feasibility score of 2 needs a spike first: a focused time-boxed exploration to reduce uncertainty before committing sprint capacity.

**4. Maintenance burden (1-5)**
How much ongoing work does this create? 1 = near-zero maintenance once shipped (a one-time schema migration, a static content page). 5 = requires continuous work (an ML model that needs retraining, an integration that depends on third-party APIs that change).

Note: in the formula below, maintenance burden is inverted. We subtract it from the total. A score of 5 on maintenance burden reduces the overall score.

**5. Revenue potential (1-5)**
Does this enable or accelerate enterprise sales? 1 = no connection to revenue. 5 = this is a feature enterprise customers are actively waiting for before they sign. This dimension exists because MIR's long-term sustainability depends on enterprise revenue. But it's weighted lower than mission alignment because we're not building the product around enterprise needs.

### The Formula

```
Total = (mission_alignment * 2) + (user_demand * 1.5) + (feasibility * 1) + ((5 - maintenance_burden) * 1) + (revenue_potential * 0.5)
```

Maximum possible score: (5*2) + (5*1.5) + (5*1) + ((5-1)*1) + (5*0.5) = 10 + 7.5 + 5 + 4 + 2.5 = 29

We don't use the score to rank items in strict order. We use it to cluster them into tiers and to surface features that score extremely high or extremely low. A feature that scores below 12 is going to need a very compelling argument to make it into a sprint. A feature that scores above 22 is probably a quick win or a big bet that deserves serious attention.

Mission alignment is weighted at 2x because we are a nonprofit first. Revenue is weighted at 0.5x because we want it in the model but we don't want a single enterprise request to dominate the roadmap.

---

## 4. Community Input

The open source community is one of our most important assets. We want to be genuinely responsive to it while being clear that the mission, not a vote count, drives decisions.

### GitHub Issues and Voting

Feature requests on GitHub use the "feature-request" label and are open for community discussion. Anyone can add a thumbs-up reaction. We track reaction counts. The top-voted open feature requests get a monthly review: the team looks at the top 10 by vote count and checks whether any are ready to score and move into planning.

Votes are transparent and visible, but they're one input, not a ballot. We've seen this create confusion in other open source projects: users vote on something, it gets a lot of thumbs-ups, it doesn't get built for 6 months, and the community feels ignored. We address this by being explicit in every feature request about our reasoning. If something has 200 votes and we're not building it this quarter, we say that and say why.

### Discussion Forums

GitHub Discussions is where we have broader conversations about product direction. We post quarterly roadmap updates here and ask for community feedback before finalizing. This isn't a vote either. It's a way to surface use cases and constraints we might not have considered. A contributor who says "this won't work for my team because we have a private enterprise deployment" might change how we scope a feature, even if we were already planning to build it.

### The Line

Community feedback shapes how we build things more than it shapes what we build. When the community votes hard for feature X, and we agree it's the right thing to build, community input might affect the scope and design. When the community votes hard for feature X and it doesn't align with the mission, we still don't build it. We explain why. We might find a way to partially address the underlying need with something that does align.

We don't design by committee. The product team makes the calls, with input from the community, not permission from the community.

---

## 5. Enterprise Customer Input

Enterprise customers fund our sustainability. Their input matters. But there are clear lines about what that input affects.

### What Enterprise Input Affects

Enterprise customers have direct influence over features in the enterprise tier: private registry instances, SSO/SAML integration, audit trails, role-based access, SLA guarantees, custom data retention policies, and API rate limit tiers. These are features that enterprise customers need and that don't affect the open source core.

Enterprise feedback also carries more weight on performance and reliability features. An enterprise customer running a team of 200 developers on a private MIR instance has useful data about where the system strains. We listen to that.

### What Enterprise Input Does Not Affect

Enterprise customers do not get special weight on core product direction. MIR's public registry, incident taxonomy, scoring model, and data quality standards are mission-critical infrastructure. These are not customizable per customer, and enterprise input doesn't override mission alignment in the scoring formula.

If an enterprise customer wants a feature that would only benefit their deployment and isn't generally useful, we direct them to sponsored development: they fund the work, the code is open source, and we build it on our timeline with our quality standards. We've done this before. It works when the boundaries are clear upfront.

### Sponsored Development Rules

Sponsored features must:
- Pass the mission alignment check (score at least 3)
- Follow MIR's security and architecture standards (no exceptions)
- Be open source (contributed back to the public repo)
- Be scoped and priced before any work starts
- Be documented in the changelog as sponsored by the customer (with their consent)

We don't take sponsored work that creates a conflict of interest. If an enterprise customer wants to fund a feature that would make it harder to criticize their AI products, the answer is no.

---

## 6. Mission Alignment Check

Before any feature gets scored, it goes through a quick gut-check question:

**"Does this make it easier to hold AI models accountable for their behavior?"**

This isn't a formal rubric. It's a forcing function. If the honest answer is "not really, but it's a useful feature," the feature isn't disqualified, but it goes into scoring with the expectation that it'll need strong scores elsewhere to compete.

Some features that pass the gut-check easily:

- Better incident schema fields that capture more context about model failures
- Embedding-based deduplication so the same underlying issue doesn't dilute the registry with noise
- Model health score calculations that make regression visible across versions
- CLI hooks for additional agent tools, expanding the coverage of what gets reported
- API endpoints that let external tools and dashboards query the registry programmatically

Some features that need more scrutiny:

- Dashboard theming and visual customization (useful, popular, not mission-critical)
- CLI history and replay features (developer convenience, marginal mission impact)
- Social features like user profiles and comment threads on incidents (community engagement, but could distract from the registry as authoritative data)

Some features that almost never pass the check:

- Gamification (badges, leaderboards for top submitters). These optimize for submission count, not submission quality. They could actively harm data quality.
- Monetization features that make the public registry less accessible (paywalling search results, rate-limiting free tier aggressively). We're a public interest organization. The data is public.
- AI-generated incident summaries that replace human-written descriptions. We are specifically documenting what AI tools did wrong. Auto-summarizing those reports with AI creates an obvious conflict of interest and reliability problem.

---

## 7. Technical Debt in the Queue

Tech debt isn't a feature, but it competes for the same engineering time. It gets scored too.

Debt items use a different scorecard: risk of not fixing (1-5), developer velocity impact (1-5), and security implications (binary). Details are in the Technical Debt Management doc (see `12_Technical_Debt_Management.md`).

The important interaction here: debt with a security implication always takes priority over any feature, regardless of feature score. A P0 security vulnerability in the codebase gets fixed before a feature that scored 28/29.

Debt without security implications competes with features in sprint planning. We set aside one full sprint every four for dedicated debt work (the "refactor sprint"). Outside of refactor sprints, high-risk debt items can displace medium-scored features when the team judges the risk high enough.

When a new feature request would require building on top of known technical debt, we note that in the scoring discussion. Sometimes the right answer is: "We'll build this, but we need to fix X first or we'll make it worse."

---

## 8. Decision Process

Decisions should be made at the lowest level that makes sense. Not everything needs a full team discussion.

### Under 1 week of estimated effort

The tech lead decides. They should still file a GitHub Discussion or comment on the relevant Issue explaining the decision and the rough reasoning. "Low effort, high mission alignment, moving into next sprint" is a sufficient explanation.

### 1 to 4 weeks of estimated effort

Tech lead and product lead discuss before committing sprint capacity. The conversation should cover: the scoring, any concerns about the approach, whether the feature needs a spike first. The outcome of the conversation is documented in the GitHub Issue or Discussion. We don't have product meetings without written output.

### 4 weeks or more

Full team discussion required, plus a written proposal from the engineer or product person championing the feature. The proposal is 1-2 pages and covers:

- Problem statement: what user problem does this solve?
- Proposed approach: high-level design
- Key trade-offs: what are we giving up? What could go wrong?
- Success criteria: how will we know this worked?
- Scoring breakdown: the five dimensions scored with reasoning

Proposals are posted in GitHub Discussions for at least one week before the decision meeting. This gives async contributors (including community members and part-time contributors) time to weigh in.

### Transparency

All significant prioritization decisions are documented publicly in GitHub Discussions. The goal is that any contributor who wants to understand why we're building what we're building can find a clear answer without asking anyone.

This creates accountability for the team. If we say we're building X because of mission alignment, and then we don't build X for 6 months because a high-value enterprise customer pushed us toward Y, that inconsistency becomes visible. That's a feature, not a bug.

---

## 9. Worked Examples

These are realistic prioritization decisions to show the framework in action.

### Example A: Embedding-Based Deduplication

**Proposed feature**: Use pgvector embeddings to detect near-duplicate incident reports and merge or link them in the registry.

**Scoring**:
- Mission alignment: 5. The registry's credibility depends on data quality. Duplicate incidents inflate counts, make it hard to track genuine frequency, and add noise to model health scores.
- User demand: 3. Several enterprise users have mentioned this, some community members have asked. It's not the top-voted issue but it comes up consistently.
- Technical feasibility: 4. We already have pgvector in the stack. The main work is tuning similarity thresholds and building the merge workflow. No unknown unknowns.
- Maintenance burden: 3 (so we get 2 in the formula). Embedding models need occasional updates. The deduplication threshold might need tuning as the dataset grows. Ongoing but manageable.
- Revenue potential: 3. Enterprise customers care a lot about data quality. This makes the enterprise tier more valuable.

**Total**: (5*2) + (3*1.5) + (4*1) + (2*1) + (3*0.5) = 10 + 4.5 + 4 + 2 + 1.5 = 22

**Decision**: Big bet. High score, moderate-to-high effort (estimated 3 weeks). Moves to proposal stage. Requires a design doc covering the similarity threshold approach and the edge case handling for intentionally similar but distinct incidents.

### Example B: Dark Mode for the Dashboard

**Proposed feature**: Dark mode theme for the dashboard UI.

**Scoring**:
- Mission alignment: 1. Doesn't affect the registry, doesn't advance accountability.
- User demand: 4. Probably the most common cosmetic request we get. Lots of developers prefer dark mode.
- Technical feasibility: 5. Next.js + Tailwind makes this straightforward. Could be a fill-in.
- Maintenance burden: 2 (so we get 3 in the formula). Minor ongoing cost: new components need to support both themes. Not zero but low.
- Revenue potential: 1. No enterprise sales implication.

**Total**: (1*2) + (4*1.5) + (5*1) + (3*1) + (1*0.5) = 2 + 6 + 5 + 3 + 0.5 = 16.5

**Decision**: Fill-in. Score is decent but not because of mission alignment (which scored 1). The high technical feasibility and user demand push it up. This goes into the fill-in pool. We'll build it when an engineer needs a small task between sprints, or when a community contributor wants to take it on. We don't commit sprint capacity to it.

### Example C: AI-Generated Incident Summaries

**Proposed feature**: When a raw incident is submitted, use an LLM to generate a clean plain-language summary for the public registry display.

**Scoring**:
- Mission alignment: 1. Hard no. We're a registry of what AI coding agents did wrong. Using an AI to summarize those reports creates obvious reliability problems and conflict of interest. If the model being summarized is the same model that misbehaved, or a model from the same provider, the summary might minimize the incident. We don't trust AI to accurately characterize AI failures. The mission is documentation and accountability, not convenience.
- User demand: 2. Some users have asked about this, mostly from a "the raw submissions are messy" angle.
- Technical feasibility: 4. Easy to build technically.
- Maintenance burden: 3 (so we get 2 in the formula). LLM API costs, prompt maintenance, model updates.
- Revenue potential: 2.

**Total**: (1*2) + (2*1.5) + (4*1) + (2*1) + (2*0.5) = 2 + 3 + 4 + 2 + 1 = 12

**Decision**: No. The mission alignment score of 1 almost disqualifies it on its own. We explain this publicly in the GitHub Discussion: summarizing AI incidents with AI is a conflict of interest problem, not just a technical question. If users want better-formatted incidents, we improve the submission UX to encourage better structured input at submission time.

### Example D: Anomaly Detection for Model Regression Alerts

**Proposed feature**: Automatically detect when incident submission rates spike for a specific model, and alert subscribers via webhook or email.

**Scoring**:
- Mission alignment: 5. Real-time visibility into model behavior changes is core to what MIR is. This makes the registry actionable, not just archival.
- User demand: 4. Widely requested. Multiple enterprise customers have mentioned it as a feature that would drive adoption on their teams.
- Technical feasibility: 2. We don't have a streaming pipeline yet. This requires real-time incident ingestion, statistical baseline modeling, anomaly detection logic, and a notification dispatch system. Significant architectural work.
- Maintenance burden: 4 (so we get 1 in the formula). Anomaly detection models drift. Baselines change as the registry grows. Notification delivery is operationally complex. High ongoing burden.
- Revenue potential: 5. Enterprise customers specifically want alerting. This is one of the clearest enterprise tier differentiators.

**Total**: (5*2) + (4*1.5) + (2*1) + (1*1) + (5*0.5) = 10 + 6 + 2 + 1 + 2.5 = 21.5

**Decision**: Big bet, second half of the year. Strong mission alignment and revenue potential push the score high despite the technical complexity. But this isn't a sprint decision. It needs a full design doc covering the statistical approach, the infrastructure changes required (streaming vs batch), and the notification system design. We schedule it for Q3, after the core registry architecture has stabilized.

---

*Related documents: [10_Beta_Testing_Strategy.md](10_Beta_Testing_Strategy.md), [12_Technical_Debt_Management.md](12_Technical_Debt_Management.md), [04_Product_Roadmap_12_Month.md](04_Product_Roadmap_12_Month.md)*
