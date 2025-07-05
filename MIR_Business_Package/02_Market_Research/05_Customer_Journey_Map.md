# MIR — Model Incident Registry
## Customer Journey Map

**Document:** 05_Customer_Journey_Map.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Journey Map Overview](#1-journey-map-overview)
2. [Journey 1: Individual Developer (Marcus)](#2-journey-1-individual-developer-marcus)
3. [Journey 2: Enterprise AI Lead (Priya)](#3-journey-2-enterprise-ai-lead-priya)
4. [Journey 3: LLM Provider Safety Engineer (Jordan)](#4-journey-3-llm-provider-safety-engineer-jordan)
5. [Critical Moments and Failure Points](#5-critical-moments-and-failure-points)
6. [Journey Optimization Priorities](#6-journey-optimization-priorities)

---

## 1. Journey Map Overview

Customer journey maps trace the experience of each persona from first encountering MIR through becoming an active, loyal user or customer. For each persona, the map identifies:
- **Stages** — Phases of the relationship
- **Actions** — What the customer does
- **Thoughts** — What they're thinking
- **Emotions** — How they feel
- **Touchpoints** — Where MIR interacts with them
- **Opportunities** — Where MIR can improve the experience

---

## 2. Journey 1: Individual Developer (Marcus)

### Stage 1: Trigger — The Incident

**What happened:** Marcus's AI agent modified files it was explicitly told not to touch. He spent 4 hours debugging before figuring out the cause.

**Marcus's actions:**
- Diagnoses the problem, fixes the damage
- Googles "Claude Code ignoring system prompt instructions"
- Finds Reddit threads, Discord discussions — all anecdotal, none structured

**Marcus's thoughts:**
- "This can't be just me. Other people must have hit this."
- "Why is there nowhere to search this? Why isn't there a bug tracker?"

**Marcus's emotions:** Frustrated, validated (others have seen it), powerless (no action available)

**MIR touchpoints:** None yet. The gap is visible.

**Opportunity:** This is when MIR should appear in search results. SEO targeting "Claude Code [failure type]", "Cursor agent ignoring instructions", etc. Community forum presence.

---

### Stage 2: Discovery — Finding MIR

**What happened:** Marcus sees a Hacker News thread about MIR's launch or spots MIR mentioned in a Discord when describing his problem.

**Marcus's actions:**
- Clicks the link to mir.dev
- Reads the GitHub repo README
- Spends 3-5 minutes understanding what MIR is

**Marcus's thoughts:**
- "Wait, this is exactly what I needed last week."
- "Is this actually useful or is it vaporware?"
- "How many incidents are already in here?"

**Marcus's emotions:** Curious, skeptical, hopeful

**MIR touchpoints:**
- mir.dev homepage
- GitHub README
- Maybe: registry page showing incident count and recent submissions

**Opportunity:** The homepage and README need to communicate three things in 30 seconds: (1) what MIR is, (2) how to use it, (3) that it already has real data. Showing a live incident count and recent examples immediately on the homepage answers the "is this vaporware" question.

---

### Stage 3: First Action — Installing the CLI

**What happened:** Marcus decides to try it.

**Marcus's actions:**
```bash
brew install mir-cli
# or: npm install -g @mir/cli
mir report
```

**Marcus's thoughts:**
- "If this takes more than 2 minutes I'll abandon it"
- "What information do I need to provide?"
- "Is this anonymous enough that I don't have to worry?"

**Marcus's emotions:** Tentatively engaged, watching for friction

**MIR touchpoints:**
- Installation process (brew/npm)
- First-run CLI experience
- Reporting form flow

**Opportunity:** The installation must work flawlessly on first try. The reporting flow must feel like a good developer experience — not a corporate survey. The form should have smart defaults, minimal required fields, and complete in under 60 seconds. No account creation required for initial submission.

**Critical success metric:** Time from `brew install mir-cli` to first submitted incident: target under 3 minutes.

---

### Stage 4: First Value — Submission and MIR-ID

**What happened:** Marcus submits his directive violation incident.

**Marcus's actions:**
- Completes the guided reporting form
- Receives: "Incident submitted. MIR-2026-01847 — under review. View at mir.dev/incidents/MIR-2026-01847"
- Checks the incident page

**Marcus's thoughts:**
- "That was actually fast."
- "The MIR-ID is useful — I can reference this."
- "I wonder when this goes live."

**Marcus's emotions:** Satisfied with process, mildly gratified, curious about outcome

**MIR touchpoints:**
- Submission confirmation message
- Incident status page
- Optional: email notification when incident is validated and published

**Opportunity:** The MIR-ID should feel like something real. The incident status page should show progress through the validation pipeline. If Marcus can share the URL with someone in Discord and say "I filed this" — that's value even before the incident is published.

---

### Stage 5: Retention — Return Usage

**What happened:** Marcus comes back 2 weeks later when he hits another issue.

**Marcus's actions:**
- Before spending hours debugging, runs: `mir search --model claude-3-5-sonnet --type directive-violation`
- Finds 3 related incidents
- Reads the descriptions — his current issue matches one

**Marcus's thoughts:**
- "This actually has data now."
- "Someone else hit the same thing last week."
- "I can skip 2 hours of debugging if this is documented."

**Marcus's emotions:** Relieved, impressed the data is there, validates his effort to report

**MIR touchpoints:**
- CLI search functionality
- Registry search results
- Related incident linking

**Opportunity:** The search experience is the payoff moment. If Marcus finds a relevant incident that saves him debugging time, he becomes a loyal advocate. The search UX must be fast and the results must surface relevant incidents — not just technically matching ones.

---

### Stage 6: Advocacy — Spreading MIR

**What happened:** Marcus mentions MIR in a Discord when someone else describes a similar problem.

**Marcus's actions:**
- Pastes the MIR search command
- Shares his incident URL
- Recommends the CLI to teammates

**Marcus's thoughts:**
- "I want others to use this so there's more data for me to search."
- "The flywheel makes sense — more users = better registry."

**Marcus's emotions:** Invested, helpful, slightly proud he found this first

**MIR touchpoints:**
- Discord/Reddit community presence
- CLI sharing experience (easy to share incident URLs)
- GitHub star / social proof

**Opportunity:** Make it easy for Marcus to share. The incident URL should be clean and self-explanatory. Consider an "export for sharing" function that generates a tweet-length summary of the incident.

---

## 3. Journey 2: Enterprise AI Lead (Priya)

### Stage 1: Trigger — Internal AI Incident

**What happened:** Priya's team is dealing with a model regression they caught in production. Legal is asking questions about AI governance. The CFO mentioned the EU AI Act in the last board meeting.

**Priya's actions:**
- Googles "third party AI model quality monitoring"
- Searches for "EU AI Act AI incident reporting tool"
- Asks her network on LinkedIn for recommendations

**Priya's thoughts:**
- "This problem is getting board attention. I need something more than internal monitoring."
- "Is there anything independent out there?"

**Priya's emotions:** Pressured, searching, professionally exposed

**MIR touchpoints:** Press coverage, SEO, LinkedIn references

---

### Stage 2: Discovery and Initial Evaluation (1-3 hours)

**What happened:** Priya finds MIR via press coverage of the first Model Scorecard.

**Priya's actions:**
- Reads the MIR scorecard that's been covered by MIT Technology Review or TechCrunch
- Visits mir.dev
- Reads the methodology documentation
- Checks the governance page (looking for independence signals)
- Notes the 501(c)(3) status, board composition, funder list

**Priya's thoughts:**
- "Is this actually independent or is it backed by a competitor?"
- "Is the data quality good enough to use in a professional context?"
- "What does enterprise access actually include?"

**Priya's emotions:** Professionally interested, evaluating rigorously, cautiously optimistic

**MIR touchpoints:**
- Press coverage article (referral)
- mir.dev — enterprise page
- Methodology documentation
- Governance page
- Pricing page

**Opportunity:** The enterprise page must answer Priya's questions before she has to ask them. Independence proof points front and center. Methodology documentation must be detailed enough to satisfy a technical buyer. Include a case study or testimonial from a similar enterprise if possible by Year 2.

---

### Stage 3: Internal Stakeholder Process (2-4 weeks)

**What happened:** Priya decides to bring MIR to her team and initiate procurement evaluation.

**Priya's actions:**
- Shares MIR with her legal and compliance contact
- Schedules a 30-minute call with the MIR team (founder)
- Requests a pilot agreement

**Priya's thoughts:**
- "Legal will want to see data handling documentation"
- "Security will want to know what data we're sending them"
- "I need a clear ROI narrative for my manager"

**Priya's emotions:** Procedurally engaged, managing internally, confident in her evaluation

**MIR touchpoints:**
- Enterprise contact form / sales email
- Introductory call with founder
- Security/privacy documentation
- Pilot agreement

**Opportunity:** Make the pilot as low-friction as possible. No credit card for the pilot. Clear data handling documentation ready before the legal review (don't make Priya ask for it). Have a 1-page summary of what data MIR receives vs. what it stores vs. what is published.

---

### Stage 4: Pilot (30 days)

**What happened:** Priya's team runs the API pilot alongside their existing model monitoring.

**Priya's actions:**
- Sets up the MIR API integration (developer on her team does this in 2-3 hours)
- Configures incident alerts for the 3 models her team runs in production
- Reviews the model scorecards for her current vendor's models
- Pulls compliance documentation for an internal governance review

**Priya's thoughts:**
- "The alert was 4 hours before we caught the issue internally — that's real value."
- "The compliance export format... this actually works with what legal needs."
- "The scorecard data is genuinely more useful than the vendor benchmarks."

**Priya's emotions:** Pleasantly surprised by practical utility, building internal justification

**MIR touchpoints:**
- MIR API integration
- Real-time incident alerts
- Model scorecards
- Compliance export

**Opportunity:** The "aha moment" during the pilot should be an incident alert that fires before Priya's internal monitoring catches the same issue, or a compliance document that satisfies a legal review. Design the pilot onboarding to create one of these moments in the first 2 weeks.

---

### Stage 5: Conversion to Paid

**What happened:** Pilot completes successfully. Priya builds the internal business case.

**Priya's actions:**
- Documents pilot results for her manager
- Gets security sign-off
- Submits budget request ($2,500/month = $30,000/year)
- Signs contract

**Priya's thoughts:**
- "This pays for itself if it catches one regression before it reaches customers."
- "The compliance documentation alone is worth a significant portion of the cost."

**Priya's emotions:** Confident in the decision, professionally satisfied

**MIR touchpoints:**
- Pilot results summary (MIR should provide this)
- Contract and MSA
- Onboarding call for full access

**Opportunity:** MIR should proactively send Priya a pilot summary at the 30-day mark — incidents flagged, alerts sent, scorecards reviewed. This is the business case document. Make it easy for Priya to share internally. Include a comparison: "Without MIR, this incident would have been detected 4 hours later based on your monitoring setup."

---

## 4. Journey 3: LLM Provider Safety Engineer (Jordan)

### Stage 1: Trigger — MIR Scorecard Published

**What happened:** MIR publishes a model quality scorecard that includes data about Jordan's company's model. Jordan sees a tweet about it and clicks.

**Jordan's actions:**
- Reads the scorecard
- Notes their model's scores compared to competitors
- Looks at the specific incident categories driving the scores

**Jordan's thoughts:**
- "Some of this matches what we've seen internally."
- "Some of this is new — we haven't seen these failure modes in internal testing."
- "What data are they using? What's the sample size?"

**Jordan's emotions:** Professionally curious, slightly defensive, analytically engaged

**MIR touchpoints:**
- Published scorecard
- Methodology documentation
- Registry (to see underlying incidents)

---

### Stage 2: Internal Advocacy (4-8 weeks)

**What happened:** Jordan decides MIR's data could be valuable for their model improvement work.

**Jordan's actions:**
- Reviews MIR methodology more carefully
- Queries the public registry for incidents tagged with their model
- Downloads public incident data and does a preliminary analysis
- Writes an internal memo making the case for purchasing MIR data

**Jordan's thoughts:**
- "The public data is already valuable, but the full structured dataset would be much more so."
- "I need to convince my VP that this is worth $75K."
- "What's the data quality like? Are these reports reproducible?"

**Jordan's emotions:** Building conviction, strategic, slightly nervous about internal sell

**MIR touchpoints:**
- Public registry
- Data export (public tier)
- GitHub discussions / community forum
- Direct conversation with MIR team

**Opportunity:** Jordan's internal advocacy is the key step. MIR should make it easy for Jordan to request a "provider preview" — a sample of the structured incident feed for their models, at no cost. This sample makes the internal business case concrete: "Here's what the data looks like. Here's one incident we hadn't seen."

---

### Stage 3: Commercial Negotiation (4-12 weeks)

**What happened:** Jordan's VP is interested. Legal is in the room.

**Jordan's actions:**
- Introduces MIR founder to VP
- Coordinates legal review of data licensing agreement
- Negotiates terms: data format, update frequency, exclusivity (none — MIR doesn't offer exclusivity)
- Signs $75,000/year deal at Tier 2 pricing

**Jordan's thoughts:**
- "The exclusivity ask we floated was rejected, which is actually expected and right."
- "The data format is usable in our evaluation pipeline."
- "This is the first external structured failure data we've had."

**Jordan's emotions:** Professionally accomplished, curious about what they'll find

**MIR touchpoints:**
- Formal business development conversation
- Data licensing agreement
- API documentation
- Sample data delivery

---

## 5. Critical Moments and Failure Points

### The 60-Second CLI Test (Developers)

If the CLI install + first report takes more than 5 minutes, adoption drops dramatically. This is the single most important UX moment in MIR's product. Every extra step, every error message, every unclear prompt loses a reporter.

**Success metric:** 70%+ completion rate for users who install the CLI and reach the `mir report` command.

**Failure modes:**
- Installation fails on some Linux distributions
- Reporting form asks for too much information
- No feedback after submission (user doesn't know if it worked)
- CLI errors don't have helpful guidance

### The Registry Quality Checkpoint (Enterprise Buyers)

When Priya evaluates MIR, she's assessing data quality and independence. If the registry has thin data, obvious quality problems, or governance issues that suggest provider influence, she won't buy.

**Success metric:** Registry has 1,000+ validated incidents before enterprise outreach begins.

**Failure modes:**
- Registry shows too few incidents for statistical confidence
- Incident quality is inconsistent (descriptions too vague, classifications wrong)
- Governance page doesn't clearly establish independence

### The Scorecard Credibility Test (Providers and Enterprise)

The first MIR Model Scorecard publication is a make-or-break credibility moment. If it's superficial, methodologically weak, or gets significant pushback from providers claiming inaccuracy, MIR's credibility is damaged early.

**Success metric:** Scorecard withstands public scrutiny, is covered positively, and generates inbound enterprise and provider inquiries.

**Failure modes:**
- Methodology is not rigorous enough; academic reviewers critique it
- Sample size too small to make confident claims; scores are statistically unreliable
- Provider lawyers send cease-and-desist

---

## 6. Journey Optimization Priorities

| Priority | Journey | Intervention | Expected Impact |
|---|---|---|---|
| 1 | Developer | Sub-3-minute CLI install and first report | Drives registry data volume |
| 2 | Enterprise | Pilot-to-paid playbook with proactive summary | Drives Year 1 revenue |
| 3 | Developer | Registry search quality (find relevant incidents fast) | Drives retention and advocacy |
| 4 | Provider | Free "model preview" offer | Accelerates provider pipeline |
| 5 | Enterprise | Compliance documentation quality | Differentiates for EU AI Act buyers |

---

*Related documents: 04_Customer_Personas.md | 06_Value_Proposition_Canvas.md | ../01_Foundation/09_Unique_Selling_Proposition.md*
