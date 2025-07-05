# MIR Sales Playbook

**Organization:** Model Incident Registry (MIR)
**Document:** 08-03 Sales Playbook
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [How to Use This Playbook](#1-how-to-use-this-playbook)
2. [Provider Persona: CTO / VP Engineering at LLM Providers](#2-provider-persona)
3. [Enterprise Persona: AI Platform Teams and ML Engineers](#3-enterprise-persona)
4. [University / Research Persona: AI Safety Researchers and PI Leads](#4-research-persona)
5. [Email Sequences](#5-email-sequences)
6. [Meeting Frameworks](#6-meeting-frameworks)
7. [Demo Flow](#7-demo-flow)
8. [Cross-References](#8-cross-references)

---

## 1. How to Use This Playbook

This playbook covers the three main buyer types for MIR. For each, you'll find:
- Who they are and what they actually care about
- The pitch framing that works for them
- Email templates for cold outreach, follow-up, and check-ins
- A meeting framework for discovery and demo calls

The plays here are starting points. Customize based on the specific person and organization. The best BD work at MIR will feel like a conversation between colleagues in the AI field, not a sales pitch.

One rule: **never pretend MIR is something it isn't.** We're a non-profit registry. We're not a vendor, not a competitor, and not a regulator. The moment a prospect senses we're overselling or hiding something, we lose the trust that makes us valuable in the first place.

---

## 2. Provider Persona

### Who They Are

The primary contact at LLM providers is typically a CTO, VP of Engineering, or Head of Safety/Alignment. At smaller providers (Mistral, Cohere), you may deal directly with a co-founder.

**Target companies:** OpenAI, Anthropic, Google DeepMind, Mistral, Cohere, Meta AI, Stability AI, Together AI, Inflection

**Names to research before outreach:**
- OpenAI: Sam Altman (CEO), but your real contact is a VP of Engineering or Head of Deployment
- Anthropic: Dario Amodei (CEO), Daniela Amodei (President), Chris Olah (safety research) - this is our most likely early partner
- Google DeepMind: Demis Hassabis (CEO), but target product/safety VPs for licensing conversations
- Mistral: Arthur Mensch (CEO) - small team, direct outreach works
- Cohere: Aidan Gomez (CEO) - enterprise-focused, receptive to B2B conversations

### What They Actually Care About

Providers are under enormous pressure from multiple directions:
- Enterprise customers demanding reliability SLAs
- EU AI Act and emerging US regulations requiring incident documentation
- Academic and press criticism after high-profile model failures
- Employees who care deeply about AI safety and want the company to demonstrate it

They **don't** want:
- Public embarrassment
- Liability
- A third party that could be subpoenaed

They **do** want:
- External validation that they take safety seriously
- Better data about how their models fail in the wild (internal evals don't catch everything)
- To stay ahead of regulatory requirements
- Proof that they're engaging with the AI safety ecosystem

### The Pitch

Don't open with licensing. Open with the shared mission.

**Core framing:** "MIR is the CVE database for AI model behavior. We're building it as a public good, the same way the security community built CVE. The question isn't whether this registry exists - it will exist, with or without any single provider's participation. The question is whether it's built with your input and reflects accurate information about your models."

**The participation angle:** "Providers who work with us get vendor response capability - the ability to add official context to any incident attributed to their model. That's how CVE works with software vendors. It means the public record includes your perspective, not just the person who filed the incident."

**The regulatory angle:** "EU AI Act Article 62 requires providers to report serious incidents to authorities. We're building the infrastructure that makes that process organized. Being part of MIR now means you have a documentation trail when regulators come asking."

**The data angle:** "We see incidents you don't. Enterprise teams using your API in production hit edge cases your internal evals never cover. We can surface those patterns to you in a structured way."

### What They'll Push Back On

See `04_Objection_Handling_Guide.md` for full responses. Top objections:
1. "This exposes our failures publicly"
2. "We have internal evals"
3. "We don't want to set a precedent by participating in external registries"
4. "What's to stop bad actors from gaming the incident database?"
5. "We need legal to review this entire concept before we go further"

The most important thing to establish early: MIR publishes aggregated, structured data. We do not publish raw prompts, user conversations, or proprietary model internals. The data we publish looks like a CVE entry - incident type, affected model version, severity classification, and a description. Not a transcript.

---

## 3. Enterprise Persona

### Who They Are

At larger companies, you're talking to an AI Platform Lead, ML Engineering Manager, or (increasingly) an AI Governance / Risk lead. At smaller companies, it might be the CTO or Head of Engineering directly.

**Target companies (Year 1-2):**
- Companies that have had public model failures (GitHub Copilot incidents, Salesforce Einstein issues, etc.)
- Regulated industries: financial services, healthcare, legal tech
- High-volume AI users: customer service platforms, coding assistant integrations, content tools
- AI-native startups that care about reliability

**Target roles:**
- AI Platform Lead / Head of AI Infrastructure
- ML Engineering Manager
- Head of AI Governance or AI Risk (newer role, growing fast)
- CTO at AI-native companies under 200 people

### What They Actually Care About

**The main pain:** Model failures in production are expensive. A model starts hallucinating or producing wrong outputs, and by the time it gets escalated, there's already customer damage. They want earlier warning.

**Secondary pain:** When they upgrade to a new model version, they don't know what changed in terms of failure modes. The provider's release notes don't cover edge cases.

**Tertiary pain (growing):** Their security and compliance teams are asking about AI risk documentation. They don't have good answers. MIR gives them something to point to.

### The Pitch

**Core framing:** "MIR is like a flight data recorder for AI. When your model does something unexpected, you want to know if it's just you or if other teams are seeing the same thing. Our registry tells you that in real time."

**The "signal you don't have" angle:** "You run your own evals. You monitor your production traffic. But you don't see what's happening in every other organization using the same model. We aggregate that signal. When a new incident pattern emerges, you hear about it before it hits your users."

**The version upgrade angle:** "Before you roll out GPT-5 or Claude 4 to your production stack, check MIR. See what incident patterns have been filed against that version. Make an informed decision, not a blind one."

**The compliance angle:** "If your security team is building out AI governance documentation, MIR's incident history is auditable evidence that you're monitoring model quality. We're not just useful operationally. We're part of your risk documentation."

### Practical Demo Path

For enterprise, the best sales motion is trial first, then talk pricing. The product does the work.

1. Give them API keys
2. Walk them through 3 queries relevant to their model stack
3. Ask them to run their own query and see what comes up
4. Follow up in 1 week: "What did you find? What would make this more useful?"

The trial converts when they find something genuinely useful - usually a pattern they didn't know about. That's the moment to talk pricing.

---

## 4. Research Persona

### Who They Are

AI safety researchers, NLP researchers studying model behavior, CS faculty with graduate students working on reliability and alignment topics. Also policy researchers at think tanks.

**Target institutions:** MIT CSAIL, Stanford HAI, Berkeley CHAI, CMU LTI, Oxford Future of Humanity Institute, ETH Zurich, Alan Turing Institute

**Target roles:** PI (Principal Investigator), Assistant/Associate/Full Professor, Postdoctoral Researcher with independent grant funding, PhD students with fellowship funding

### What They Actually Care About

- **Data.** Real-world incident data is hard to get. Most research uses synthetic benchmarks or curated datasets. Wild-caught incident data from production systems is genuinely valuable and hard to replicate.
- **Publications.** Everything flows from publication count and citation count. If working with MIR can produce 1-2 papers per year, that's valuable to them.
- **Funding.** Getting research funding is hard. If MIR can direct grant money toward a research partnership, that's directly useful.
- **Mission alignment.** Many AI safety researchers chose that field because they believe the stakes are high. Working with MIR fits their values.

### The Pitch

**Core framing:** "We have something most AI researchers don't: real-world failure data from production systems. Not a benchmark, not a synthetic dataset. Actual incidents, with structured metadata, at scale. We want to make that available to researchers who can help us understand what it means."

**The collaboration angle:** "We're not looking for consultants. We're looking for co-investigators. You bring the research rigor, we bring the data. Papers come out with your name and MIR's. Funding can flow both ways - we can direct research partnership dollars to your lab, and you can write MIR's work into grant applications."

**The access angle:** "Full database access, no rate limits, for research purposes. We just need co-authorship on publications that use the data, and a commitment to share findings with the MIR community."

**What MIR gets:** Academic credibility, better taxonomy (researchers can help us classify incidents more rigorously), citations that build registry authority, and talent (PhD students often become future hires or advisors).

### Email Approach

Cold email to a researcher works if it's specific. Reference their recent paper. Show you've read their work. Connect MIR's data directly to a question they've published on.

Don't send generic "we'd like to partner" emails to department mailing lists. Find the specific researcher whose work intersects with what MIR has, and write them a 4-sentence email that proves you know their work.

---

## 5. Email Sequences

### Sequence A: Provider Cold Outreach

**Email 1 (Day 1):**
```
Subject: MIR — incident registry for AI model behavior

[Name],

I'm reaching out about MIR (Model Incident Registry), which we're building as open infrastructure for tracking AI model behavior in production — similar to what CVE is for software vulnerabilities.

We have [X] incidents in the registry now across [N] model families, including [brief relevant example].

A few providers have already started working with us on vendor response capability — the ability to add official context to incidents attributed to their models. I'd like to show you what we have for [Provider]'s models and talk about what participation looks like.

Would 30 minutes work in the next two weeks?

[Signature]
```

**Email 2 (Day 10, if no response):**
```
Subject: Re: MIR — following up

[Name],

Following up on my note from last week. MIR's registry now covers [X] incidents and we're seeing [brief trend/insight relevant to their models].

I know this lands in a busy inbox. If this isn't the right time or person, I'm happy to find a better fit — just let me know.

[Signature]
```

**Email 3 (Day 21, final follow-up):**
```
Subject: Last note on MIR

[Name],

Last note on this one. We published our first quarterly incident report last week — I've linked it here [link]. [Provider]'s models appear in a few of the patterns we're tracking.

If you'd like to see the full data or discuss vendor response options, I'm here. If not, no worries.

[Signature]
```

---

### Sequence B: Enterprise Trial Nurture

**Welcome email (Day 1, automated):**
```
Subject: Your MIR API access is ready

[Name],

Your trial API keys are in the attached doc. Rate limit is 1,000 queries during the trial period.

Three things worth trying first:
1. Query incidents by model name: /incidents?model=gpt-4-turbo
2. Get severity scores for a model version: /scores?model=claude-3-sonnet&version=20240229
3. Set up a webhook for new incidents matching your model stack

If you hit anything confusing, reply here. I check this.

[Signature]
```

**Day 7 check-in:**
```
Subject: How's the MIR trial going?

[Name],

You've been on the trial for a week. Wanted to check in — are you finding anything useful? Any questions about the data?

We're adding [new feature/dataset] next week. Happy to walk you through it if useful.

[Signature]
```

**Day 21 upgrade prompt:**
```
Subject: Your MIR trial wraps up in 9 days

[Name],

Your trial period ends [date]. Based on your usage, it looks like [you've made X queries / you haven't gotten started yet].

[If active:] You've been querying [model families]. Professional tier ($2K/mo) removes the query limit and adds webhook alerts for new incidents on those models. Worth a 20-minute call to see if it makes sense?

[If inactive:] Happy to set up a 20-minute walkthrough if you'd like to see the most useful queries for your stack before the trial ends.

[Signature]
```

---

### Sequence C: Research Cold Outreach

```
Subject: MIR data access for research on [their specific topic]

[Name],

I read your recent paper on [specific paper title]. The section on [specific finding/methodology] is directly relevant to what we're building at MIR.

We're running the Model Incident Registry — a production incident database for AI model behavior, structured like CVE. We have [X] incidents with taxonomy tags across [N] dimensions. We're offering full research access to labs working on model reliability and safety.

We're especially interested in partnerships where the research produces published findings that can improve MIR's taxonomy. We can also direct research partnership funding to your lab in exchange for co-authorship.

Would you be open to a 20-minute call to look at the data?

[Signature]
```

---

## 6. Meeting Frameworks

### Discovery Call Framework (30 minutes)

Use this for any first call where you don't have a clear signal on what they want.

**Minutes 1-5:** Setup
- Brief MIR intro (2 minutes max, they'll have read something before the call)
- "Before I get into what we're doing, I want to understand what brought you to this call"
- Let them talk

**Minutes 5-15:** Their situation
- "What does your current approach to model incident tracking look like?"
- "When a model produces unexpected output in production, what's the process?"
- "How are you thinking about regulatory requirements around AI incident documentation?"
- Listen for: pain, process gaps, who else is involved in decisions

**Minutes 15-25:** MIR's relevance
- Based on what they said, connect MIR to 1-2 specific things they mentioned
- "You mentioned [X]. Here's how teams are using MIR to address that..."
- Offer a specific next step: data sample, demo, trial access

**Minutes 25-30:** Close for next step
- "What would be most useful as a next step — should I send you a data sample, or would a demo of the API be better?"
- Confirm timeline and who else needs to be involved

---

### Demo Call Framework (45 minutes)

Use this when the prospect is ready to see the product.

**Minutes 1-5:** Context check
- Confirm who's on the call and their role
- "What are you most hoping to see today?"

**Minutes 5-20:** Registry demo
- Start with incident search — enter a model name they use
- Show taxonomy: incident type, severity, affected version, description
- Show vendor response (if a provider): "This is what it looks like when OpenAI or Anthropic adds official context to an incident"
- Show trend view: incident volume over time, severity distribution

**Minutes 20-30:** API demo (for enterprise)
- Run 2-3 queries live in their tech stack (Python is usually easiest)
- Show the webhook configuration
- Show the quality score endpoint

**Minutes 30-40:** Questions
- Let them probe
- Be honest about what we don't have yet

**Minutes 40-45:** Next steps
- Provider: "What would it take to move toward a data review of your model portfolio?"
- Enterprise: "We can extend your trial or move straight to a Starter subscription — what works better?"
- Research: "Want to see the full database schema? I can set up research-level access this week."

---

## 7. Demo Environment Setup

Before every demo:
- Pre-load queries relevant to the prospect's model stack
- Have a browser tab open with the public registry
- Have a terminal ready for API demo queries
- Prepare 2-3 interesting incidents to show (pick things relevant to their use case)

For provider demos: show them incidents attributed to their models specifically. This lands harder than general registry browsing.

For enterprise demos: look up what models they're using publicly (Firecrawl their engineering blog, check their job postings) and pre-run queries on those models.

For research demos: load incidents that intersect with their published research topics.

---

## 8. Cross-References

- **Pipeline stages and conversion criteria:** `02_Sales_Process_and_Pipeline.md`
- **How to handle "no" and common pushback:** `04_Objection_Handling_Guide.md`
- **Proposal documents to send after demo:** `05_Proposal_and_Quote_Templates.md`
- **CRM automation for email sequences:** `06_CRM_Setup_and_Workflow.md`
- **Priority account engagement plans (who to call first):** `10_Key_Accounts_Strategy.md`
