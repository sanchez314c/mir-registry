# MIR Objection Handling Guide

**Organization:** Model Incident Registry (MIR)
**Document:** 08-04 Objection Handling Guide
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [How to Use This Guide](#1-how-to-use-this-guide)
2. [Provider Objections](#2-provider-objections)
3. [Enterprise API Objections](#3-enterprise-api-objections)
4. [Grant and Research Objections](#4-grant-and-research-objections)
5. [Universal Objections](#5-universal-objections)
6. [When to Walk Away](#6-when-to-walk-away)
7. [Cross-References](#7-cross-references)

---

## 1. How to Use This Guide

This guide covers the 15 most common objections across all buyer types. For each, you'll find:
- The real concern behind the stated objection (often different)
- A direct response
- A follow-up question to keep the conversation moving

A few principles for objection handling at MIR:

**Don't oversell.** We're a non-profit registry. If someone's concern is legitimate, acknowledge it. Pretending there are no tradeoffs destroys trust faster than any objection.

**Understand before you respond.** Especially with providers, an objection often covers a different concern. "Legal needs to review this" sometimes means "we're interested but politically nervous." "We have internal evals" sometimes means "we don't understand what you have that's different."

**Some objections are real blockers.** Not every prospect is a good fit. See Section 6 on when to stop pushing.

---

## 2. Provider Objections

### Objection 1: "This will expose our failures publicly"

**Real concern:** They're worried that participating in MIR means accepting that their models will have incidents publicly attributed to them, creating PR or legal liability.

**Response:**

"MIR publishes what's already happening. If your models are failing in ways that users notice, those incidents exist in Reddit posts, GitHub issues, and internal Slack channels at every company using your API. The question is whether there's a structured, accurate record — or just noise.

CVE had the same debate with software vendors in the early 2000s. The vendors who engaged with the process got vendor response capability and accurate records. The ones who didn't got CVE entries without their input.

What MIR publishes looks like a CVE entry: incident type, severity, affected model version, and a structured description. No raw prompts. No user conversations. No proprietary model information. And if there's context you want to add — like 'this was addressed in version X.Y' — that appears in the public record too."

**Follow-up question:** "What specific type of exposure concerns you most? The answer to that might clarify what we should cover in the data sharing agreement."

---

### Objection 2: "We have internal evals. We already know how our models fail."

**Real concern:** They may think MIR is duplicating something they already do, or they don't understand what's different about wild-caught production data vs. benchmark evals.

**Response:**

"Internal evals are excellent for the scenarios you've thought of. That's exactly why you run them. The gap is what you haven't thought of. Production systems encounter input distributions, chained tool calls, and adversarial patterns that no eval team anticipates in full.

We have incidents submitted by engineers at companies using your model in production contexts your team has never seen. Not because your evals are bad. Because the diversity of real-world usage is too large for any internal team to cover.

Think of it the way epidemiologists think about disease surveillance. Hospital records tell you what's severe enough to require treatment. Community surveys tell you what's circulating. Both are necessary. We're the community surveillance."

**Follow-up question:** "Do you have a way of seeing failure patterns from your enterprise customers' production stacks today, outside of formal support tickets?"

---

### Objection 3: "We don't want to set a precedent by participating in external registries."

**Real concern:** Usually political, not technical. They're worried that joining MIR implies endorsement of external accountability mechanisms that could be used against them.

**Response:**

"I understand that concern. But the registry will exist regardless of who participates. The question is whether the data in it reflects your models accurately and includes your perspective.

Anthropic and DeepMind are engaged in this conversation precisely because they've thought through this. The organizations that have the strongest AI safety cultures have the most to gain from a well-run public registry — it distinguishes them from providers who aren't investing in safety.

Non-participation is also a decision with consequences. Incidents will be attributed to your models by people who file them. You won't have vendor response capability. And at some point, a regulator asking about your incident documentation practices will notice you're not in the registry everyone else is using."

**Follow-up question:** "Is this more of a legal concern, a PR concern, or a philosophical one? That'll help me understand what we'd need to address to move forward."

---

### Objection 4: "What stops bad actors from filing false incidents?"

**Real concern:** They're worried that competitors, bad actors, or malicious users could flood the registry with false or misleading incidents to damage their reputation.

**Response:**

"Good question — this is something we've designed around. MIR uses a multi-layer verification system:

First, every incident requires a structured submission with reproducible metadata — model version, timestamp, interaction type. Vague or unverifiable submissions don't pass intake.

Second, incidents go through a classification review before publication. High-severity incidents require corroborating evidence from multiple independent submitters.

Third, providers have vendor response capability. If an incident is mislabeled or inaccurate, you can file an official correction that appears in the record alongside the original incident.

It's worth noting that CVE has dealt with this for 25 years. The model works because the structured taxonomy makes low-quality submissions obvious. Gaming a structured classification system is a lot harder than posting something on Reddit."

**Follow-up question:** "Would it help to walk through the intake validation process in detail? I can show you exactly what a submission looks like before and after review."

---

### Objection 5: "We need legal to review this entire concept before we go further."

**Real concern:** Often not an objection at all — it's a buying signal. It means the technical stakeholder is interested enough to bring in procurement. Handle this carefully.

**Response:**

"Of course. Legal review is appropriate and expected. We've built the data sharing agreement with exactly this in mind.

A few things your legal team will likely focus on: data ownership clauses (you retain ownership of your model information), privacy provisions (no personal data, no raw prompts), audit rights (you can verify what data we have attributed to your models), and incident challenge process (the procedure for disputing inaccurate incident classifications).

I'd suggest two things: First, we can send the legal team our standard agreement template so they have the full document, not just a summary. Second, I'm happy to join a call with your legal team to answer questions directly — it usually speeds things up compared to going through layers of email."

**Follow-up question:** "Who's the right person on your legal team to loop in? And what's a reasonable timeline for their initial review?"

---

### Objection 6: "The incident taxonomy doesn't match how we categorize failures internally."

**Real concern:** Usually comes from technical stakeholders who've looked at the registry. They have a point. Taxonomies are hard.

**Response:**

"You're probably right that there's a mismatch. MIR's taxonomy is version 1.0 — it'll get better as more organizations contribute. That's actually one of the reasons we want providers involved: you have better insight into failure mode categories than we do working from the outside.

Providers who participate have a seat at the taxonomy working group. If your team has a classification framework that's more accurate or useful, that feedback directly improves what the public sees. You're not just a data consumer, you're shaping the standard."

**Follow-up question:** "Can you share what your internal failure taxonomy looks like? Even just the top-level categories would help me understand where the gaps are."

---

## 3. Enterprise API Objections

### Objection 7: "We can just run our own evals. Why pay for this?"

**Real concern:** They think evals and incident tracking are the same thing. They're not.

**Response:**

"Evals tell you how your model performs on scenarios you've anticipated. Incident data tells you how it performs on scenarios you haven't. The gap between those two things is where real production failures live.

Also, your evals only cover your usage patterns. MIR aggregates across hundreds of organizations using the same models. A failure pattern that you'd see once a month, we see dozens of times a week from different teams. That gives you statistical signal you can't generate internally.

Think of it as the difference between your own crash test data and the NHTSA database. Both useful. Very different coverage."

**Follow-up question:** "When you roll out a new model version to production, what's your process for validating it doesn't have worse failure modes than the previous version?"

---

### Objection 8: "Too expensive. We'd rather spend that on our own monitoring."

**Real concern:** Budget, yes. But also possibly they don't have a clear ROI picture for what incident data is worth.

**Response:**

"Let's put it in concrete terms. Professional tier is $2,000 a month. If one prevented production incident per year saves you $25,000 in engineering time, customer compensation, and reputation cost — which is conservative for most companies — the math works out.

The more specific question is: what's the cost of the last model failure your team had to respond to? Not just the engineering hours to fix it. Include customer support time, any SLA credits, and the time spent figuring out if it was the model or your code. That number is usually much higher than people expect."

**Follow-up question:** "What tier of model usage are you running? I want to make sure Starter might actually be enough for where you are right now."

---

### Objection 9: "We have security concerns about the telemetry your CLI tool collects."

**Real concern:** Legitimate. This is a real concern and deserves a real answer.

**Response:**

"This is a fair concern and one we take seriously. Here's exactly what the CLI tool collects:

It collects: model version called, timestamp, interaction category (code generation, Q&A, etc.), error type and severity, and a structured incident description you write.

It does not collect: your source code, prompts, model responses, user identifiers, or any content.

The collection is privacy-by-design. There's no way to reconstruct what you asked the model or what it said. What gets submitted is more like an error log entry than a conversation record.

The CLI is Apache 2.0 open source. Your security team can read every line. We've also had two third-party security audits — I can send the summary reports."

**Follow-up question:** "Would it help to have a call with your security team directly? We can walk through the data flow and answer their specific questions."

---

### Objection 10: "We're already using [competitor/alternative]. Why switch?"

**Real concern:** Status quo bias plus genuine question about differentiation.

**Response:**

"What are you using currently? [Listen to the answer.]

If it's internal monitoring: that's complementary to MIR, not competitive. Your monitoring catches your failures. MIR tells you what others are seeing with the same models.

If it's another external service: worth comparing directly. What does it cover that you're relying on? The main differences with MIR are that we're non-profit (no conflict of interest in how incidents are classified), our data is community-contributed (wider coverage than any single vendor can provide), and our registry is public (so any provider you work with can see and respond to what's attributed to their models).

We're happy to do a side-by-side comparison if that's useful."

---

### Objection 11: "We're not ready to add another vendor/tool right now."

**Real concern:** Real timeline objection. Could be budget cycle, could be team bandwidth, could be a polite "not interested."

**Response:**

"No problem. What timeline would make more sense? I can reach back out in [their timeframe].

In the meantime, the free public registry is available without any account setup. It might be worth bookmarking — when your team has a specific incident to investigate, having the historical context is useful even before you commit to a subscription."

**Follow-up question:** "Is there a specific trigger or milestone that would make this a better conversation? Budget cycle, a specific deployment, a compliance review?"

---

## 4. Grant and Research Objections

### Objection 12: "The scope of MIR's work is too broad for our funding priorities."

**Real concern:** The program officer doesn't see a clean fit with their program's specific goals.

**Response:**

"That's fair feedback — scope is a real issue with grant applications. Would it help to walk through what specific components of MIR's work we'd propose funding?

We can narrow the proposal to a specific research track: taxonomy development, incident classification methodology, privacy-preserving telemetry design, or cross-institutional data sharing protocols. Each of those is a bounded, fundable project.

We're also interested in what your program's current priorities are. If there's a better fit in a specific direction, we'd rather adjust the proposal than submit something that doesn't align."

---

### Objection 13: "MIR isn't academic enough. We fund research, not infrastructure."

**Real concern:** The funder distinguishes between research output (papers, methodology) and operational infrastructure (running a registry).

**Response:**

"The infrastructure is the research in our case. The act of building a shared taxonomy for AI model behavior, validating incident classification at scale, and designing privacy-preserving collection mechanisms are all research problems with publishable outputs.

We've committed to producing at least [X] peer-reviewed papers per year from MIR's work. We also have active partnerships with [research partners] who are co-investigating specific aspects of the incident data. This isn't 'build infrastructure and write a blog post.' It's 'build infrastructure and generate research the community can build on.'"

---

### Objection 14: "We're concerned about data quality and how incidents are verified."

**Real concern:** Researchers specifically need to trust the data quality before they build research on it. This is a legitimate scientific concern.

**Response:**

"This is exactly the right question and we want to answer it properly. Here's our current verification process: [walk through intake, review, corroboration requirements].

The honest answer is that our methodology is version 1.0 and it will improve with research engagement. One of the reasons we're looking for research partners is specifically to help us design better verification processes. If your team has expertise in crowdsourced data quality or annotation methodology, that's directly applicable here.

We'd rather have a research partner who identifies the weaknesses in our process than a funder who doesn't look closely at the data."

---

### Objection 15: "We already have relationships with the AI safety organizations in this space."

**Real concern:** They may fund MIRI, ARC, Redwood Research, etc. They're not sure where MIR fits relative to those.

**Response:**

"MIR's work is complementary to AI safety research organizations, not competitive. Safety research organizations are trying to understand how to build safer systems. MIR is building the incident documentation infrastructure that makes real-world failure data available to everyone, including safety researchers.

A lot of AI safety work today relies on synthetic benchmarks and red-teaming. We're providing wild-caught production data — the actual failure modes that appear when real users push models in ways no one anticipated. That data set doesn't exist anywhere else, and it benefits every organization in the space you're already funding."

---

## 5. Universal Objections

### "We need to think about it / I need to run this by my team."

This is usually genuine, not a brush-off. Give it 1-2 weeks and follow up.

**Response:** "Of course. I'll follow up in [10 days] with [specific thing you offered]. Is there anything specific your team will have questions about? I can prepare materials to make their review easier."

---

### "We're too early / too small for this right now."

**Response:** "Understood. For small teams, the free public registry might still be useful for spot-checking specific models or incidents. If your stack grows or you hit a specific incident you want to investigate, feel free to reach back out. I'll also put you on the list for our quarterly report — it's free and covers the major incident patterns we're tracking."

---

## 6. When to Walk Away

Not every prospect should be converted. Recognize these signals and stop pushing:

**For providers:**
- They've had 3+ calls and keep generating new internal reviews with no progress toward a decision maker
- They explicitly state they want MIR to give them approval rights over incidents attributed to their models (this is a non-starter)
- Legal has been "reviewing" for 6+ months with no specific issues raised

**For enterprise:**
- They want to build their own competing registry using MIR's methodology without contributing back
- After 2 follow-ups post-trial, there's zero engagement

**For grants:**
- The program officer has explicitly said MIR's work doesn't fit their mandate after a full conversation
- The grant requires exclusivity or restrictions on how MIR uses or publishes the funded work

Walking away gracefully matters. A provider who's not ready now might be ready in 18 months when regulatory pressure increases. Leave every conversation with a "come back when" if possible.

---

## 7. Cross-References

- **Deal pipeline stages and when these objections typically surface:** `02_Sales_Process_and_Pipeline.md`
- **Buyer personas and underlying motivations:** `03_Sales_Playbook.md`
- **Data licensing agreement terms to reference in legal objections:** `../10_Legal_and_Compliance/08_Contract_Templates_Overview.md`
- **Privacy policy to send for security/telemetry objections:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
- **IP strategy for open source objections:** `../10_Legal_and_Compliance/05_Intellectual_Property_Strategy.md`
