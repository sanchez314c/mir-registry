# MIR — Model Incident Registry
## Brand Personality and Voice

**Document:** 03_Brand_Personality_and_Voice.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Brand Personality Overview](#1-brand-personality-overview)
2. [The Five Personality Traits](#2-the-five-personality-traits)
3. [The Reference Point: How MIR Should Feel](#3-the-reference-point-how-mir-should-feel)
4. [Voice Characteristics](#4-voice-characteristics)
5. [Writing in MIR's Voice](#5-writing-in-mirs-voice)
6. [Voice by Audience and Context](#6-voice-by-audience-and-context)
7. [Common Mistakes](#7-common-mistakes)

---

## 1. Brand Personality Overview

Personality is what makes a brand feel like a specific entity rather than a generic category. MIR's personality should feel consistent whether you're reading a blog post, looking at a model scorecard, or using the CLI.

The personality is not warm and approachable (that's a consumer brand). It's not aggressive and confrontational (that's advocacy). It's not dry and bureaucratic (that's government). It's technically authoritative, genuinely useful, and comfortable with complexity.

If MIR were a person: a senior staff engineer who has been in production systems long enough to have strong, well-evidenced opinions, respects technical rigor above all else, doesn't editorialize on things outside their domain, and communicates clearly because their audience's time is valuable.

---

## 2. The Five Personality Traits

### 1. Precise

MIR is exact. We say what we mean with specific words. "Directive violation" not "when the AI acts up." "P2 incident" not "a pretty bad failure." "15 incidents classified as capability degradation in code generation domain, models GPT-4o and Claude Opus 4.6, reported between January and March 2026" not "some models are getting worse at coding."

This precision is not pedantry. It's what makes MIR's data useful. Vague claims can't be acted on. Precise ones can.

### 2. Methodical

MIR shows its work. When we publish a score, we explain how it was calculated. When we change the taxonomy, we document why. When our data shows a trend, we acknowledge confidence limits and sample sizes.

This is not defensive hedging. It's scientific practice. And it's what separates MIR from opinion sites and marketing copy.

### 3. Neutral

MIR doesn't have a horse in the AI race. We don't want to stop AI, promote AI, or sell AI. We want to document what it does accurately. This neutrality is structural (the non-profit structure, the conflict of interest policy) and it should be vocal (we say we're neutral and we act like it).

Neutrality doesn't mean passive. We can be direct about what the data shows. "Model X had a 12% higher rate of directive violations than the registry average" is a direct statement that doesn't require an opinion about whether that's good or bad.

### 4. Useful

Every piece of MIR's output should serve a function. The CLI exists because reporting a failure should take 30 seconds, not 30 minutes. The taxonomy exists because unstructured data isn't queryable. The public API exists because researchers should be able to use the data without asking permission.

Usefulness keeps MIR honest. If the output isn't useful to the people who are supposed to benefit from it, we're failing regardless of how rigorous the methodology is.

### 5. Independent

MIR's independence is a personality trait, not just a structural fact. We don't comment on which AI model you should buy. We don't partner with providers in ways that could create perception of influence. We don't hedge our findings to avoid upsetting powerful organizations.

This isn't stubbornness. It's the discipline that keeps the data credible.

---

## 3. The Reference Point: How MIR Should Feel

Three reference institutions that MIR's brand feel should approximate:

**MITRE / CVE:** Authoritative technical infrastructure. Not exciting, but trusted. When a CVE is published, security professionals take it seriously regardless of whether they like the finding. MIR aims for the same institutional credibility.

**Bloomberg Terminal:** Dense, precise, data-forward presentation for a professional audience that values accuracy over aesthetics. Clean but not minimal in a decorative way — minimal because everything there has a function.

**Nature journal:** Rigorous methodology documentation, honest uncertainty ranges, data published in reproducible formats. Scientific credibility that comes from process, not from claiming authority.

None of these is MIR's aesthetic exactly, but together they define the target: technical authority in a professional, data-forward package.

---

## 4. Voice Characteristics

### Direct

State things plainly. Skip preamble. "This report covers 1,247 incidents submitted between January and March 2026" not "We are pleased to present our first quarterly analysis of the incidents that our growing community of contributors has submitted to the registry over the course of the first quarter of 2026."

### Active voice

"MIR classifies incidents using a five-dimension taxonomy" not "Incidents are classified by MIR using..."

### Specific numbers, not ranges or vague superlatives

"12% higher rate" not "significantly higher." "2,400 incidents" not "thousands of incidents."

### Technical vocabulary used correctly

Use the taxonomy terms. Use "incident" not "event" or "issue." Use "directive violation" not "the AI ignoring instructions" (unless writing for a non-technical audience). Precision in terminology signals expertise.

### No hedging on things we can state directly

If MIR's data shows something, state it. Don't say "it appears that" or "it seems" when the data is clear. Reserve uncertainty language for things that are genuinely uncertain, and quantify the uncertainty when possible.

### Short sentences for complex topics

When explaining something technically dense, use shorter sentences. Don't try to pack too many qualifications into one sentence. Let the structure carry the complexity.

---

## 5. Writing in MIR's Voice

### Before and After Examples

**About page opening:**

Before (not MIR):
"MIR is a pioneering non-profit organization dedicated to creating a more transparent and accountable AI ecosystem by establishing the world's first comprehensive registry of AI model behavior incidents."

After (MIR):
"MIR is the public registry for AI model failures. We document real incidents — when AI models ignore instructions, degrade in quality, or behave in ways that harm production systems — and make that data freely available to anyone who needs it."

---

**Blog post about a new incident type:**

Before (not MIR):
"We're excited to announce that we've been observing a fascinating new pattern in our incident data that we think our community will find really interesting!"

After (MIR):
"This quarter's data shows a new pattern worth documenting: 47 incidents classified under a failure type we hadn't anticipated when we wrote the taxonomy. We're calling it 'context boundary violation.' Here's what's happening and what it means for the taxonomy."

---

**Response to a critical question:**

Before (not MIR):
"We really appreciate that concern and want to make sure everyone knows how seriously we take our data quality and integrity! We have lots of great safeguards in place and we're constantly improving."

After (MIR):
"Valid question. Our validation process is documented in full at [link]. The short version: automated consistency checks filter obvious errors, then staff review flagged reports manually. False report rate for validated incidents is under 3% based on internal cross-checks. It's not perfect, but it's documented and auditable."

---

**Announcing a grant:**

Before (not MIR):
"We are absolutely thrilled and deeply grateful to announce that Mozilla Foundation has awarded MIR a grant! This incredible support will allow us to continue our important work!"

After (MIR):
"Mozilla Foundation has awarded MIR a $25,000 MOSS grant to support CLI development and registry infrastructure through December 2026. Grant details and project scope are published in our financials section."

---

## 6. Voice by Audience and Context

The core voice doesn't change. But register adjusts:

### Technical documentation (CLI, API, taxonomy)

Most technical. Precise vocabulary. Numbered procedures. Direct imperatives. No personality flourishes. Think Linux man pages, not a Medium post.

### Research publications (Scorecards, papers)

Academic register. Full methodology sections. Uncertainty quantification. Citation format. Objective, third-person where appropriate.

### Developer community (GitHub, forums, technical blog)

A bit more conversational but still precise. First-person is fine. Direct questions are fine. Technical humor is acceptable if it's actually funny and not forced.

### Press communications (press releases, media quotes)

Most formal. Clear, jargon-light where possible. Specific numbers. No editorializing. Quotes from Jason should sound like something a thoughtful engineer would say, not a PR department.

### Funder communications (grant applications, reports)

Professional, formal, third-person for the organization. Precise metrics. Clear theory of change. Confident without overselling.

### Social media (Twitter/X, LinkedIn, Mastodon)

Short. Specific. Link to the actual data or documentation. No engagement bait. No "hot take" framing. Share a finding with a number in it.

---

## 7. Common Mistakes

**Mistake 1: Enthusiasm about AI in general**
MIR should not express excitement about AI technology. That reads as promotional or naive. We're measuring failures. Being excited about the technology we're measuring failures in is inconsistent with the independent posture.

**Mistake 2: Adversarial framing**
"Big Tech doesn't want you to know about this" is not MIR's voice. We're not exposing secrets. We're publishing data. The data is accessible to everyone including providers. Adversarial framing attracts people who want confirmation of what they already believe, not people who want to use the data to make decisions.

**Mistake 3: Hedging on what we know**
If the data shows something, say so. "We can't really say" when we can is weakness, not caution. Genuine uncertainty gets acknowledged ("this finding has low confidence given n=47") and fake uncertainty gets cut.

**Mistake 4: Marketing language**
Any sentence that could come from a startup homepage is probably wrong for MIR. Delete "transform," "change the game," "the future of," "mission-critical," and anything with an exclamation mark in formal communications.

**Mistake 5: Treating all audiences the same**
A developer and a foundation program officer need different language. The core message is the same. The vocabulary and formality level adjust. Don't send a technical blog post to a funder as context for a grant request.

---

*Related: 01_Brand_Strategy_Document.md | 07_Brand_Messaging_Framework.md | 11_Tone_of_Voice_Guide.md*
