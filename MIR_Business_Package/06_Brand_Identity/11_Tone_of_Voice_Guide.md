# MIR — Model Incident Registry
## Tone of Voice Guide

**Document:** 11_Tone_of_Voice_Guide.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [What Tone of Voice Is](#1-what-tone-of-voice-is)
2. [MIR's Tone Defined](#2-mirs-tone-defined)
3. [The Tone Dials](#3-the-tone-dials)
4. [Banned Words and Phrases](#4-banned-words-and-phrases)
5. [Preferred Language](#5-preferred-language)
6. [Tone in Specific Content Types](#6-tone-in-specific-content-types)
7. [Editing Checklist](#7-editing-checklist)

---

## 1. What Tone of Voice Is

Tone of voice is how MIR sounds in words. Not what we say — that's messaging. How we say it.

Two organizations can describe the same product with the same facts and sound completely different. Consumer Reports and a car manufacturer both publish data about vehicles. The same car, the same fuel economy numbers, the same crash test ratings. But one sounds like a scientist reviewing evidence, the other sounds like someone with something to sell.

MIR's tone is the scientist. Not cold or robotic — but precise, evidence-based, and comfortable with complexity. We say what the data shows. We don't editorialize beyond it.

---

## 2. MIR's Tone Defined

**In one sentence:** MIR sounds like a knowledgeable engineer who respects the reader's time and intelligence, and who says what the data shows without embellishment.

**Tone attributes:**
- Direct: Gets to the point. Skips preamble.
- Precise: Uses the right word, not the approximate word. Avoids vague superlatives.
- Honest: Acknowledges uncertainty where it exists. Doesn't oversell.
- Calm: Not excitable in either direction. Not enthusiastic, not alarmed.
- Technical when needed: Uses domain vocabulary correctly. Doesn't simplify to the point of inaccuracy.
- Respectful of the reader: Assumes intelligence. Doesn't over-explain.

---

## 3. The Tone Dials

Think of tone as having several dials, each with a range. Here's where MIR sits on each:

### Formal ←――|――→ Casual

MIR sits at about 60% formal. Technical documentation is more formal. Developer community posts are slightly more casual. Press releases are formal. Nothing is either extreme.

More formal: grant applications, regulatory reports, board communications, legal documents
More casual: GitHub README, blog posts for developers, conference talks

### Warm ←――|――→ Cool

MIR is cool. Not cold — not dismissive or robotic. But not warm in the way a consumer product or a nonprofit serving vulnerable communities would be warm. We don't write to comfort people. We write to inform them.

There's a difference between warmth and respect. MIR is respectful of the reader's time and intelligence. That's different from being warm.

### Certain ←――|――→ Uncertain

Calibrated certainty. On things the data clearly shows: state it with confidence. On things with small samples or high variance: acknowledge the uncertainty specifically. Don't hedge on solid findings. Don't project confidence on weak ones.

"In this sample of 847 incidents, directive violations represent 23% of all submitted incidents." — confident, qualified by sample
"We believe directive violations may be somewhat more common than other failure types." — not MIR's voice; too hedged on a clear finding

### Serious ←――|――→ Light

MIR is serious. This doesn't mean humorless — a dry observation about the absurdity of having no incident reporting infrastructure in 2026 is appropriate. But humor is occasional and dry, never forced. MIR's subject matter is real failures with real consequences. We don't treat that lightly.

---

## 4. Banned Words and Phrases

These words and phrases are not used in any MIR external communications. They either sound like marketing, signal AI-generated content, or contradict MIR's positioning.

### AI-Writing Tells
- em dashes (—) — use commas, periods, or rewrite the sentence
- "Furthermore" or "Moreover" — just say "also" or start a new sentence
- "It's worth noting that" — delete it and say the thing
- "Delve into" or "dive into" — say "look at" or "examine"
- "In order to" — just say "to"

### Marketing Speak
- "Leverage" — say "use"
- "Utilize" — say "use"
- "Robust" — say "reliable" or describe what's reliable about it
- "Seamless" — deleted; means nothing
- "Cutting-edge" — say "new" or "current" or just describe what it is
- "Comprehensive" — say "full" or "complete" or describe what's actually included
- "State-of-the-art" — say "latest" or just describe what it does
- "Best-in-class" — say "the best" or describe the specific advantage
- "End-to-end" — say "full" or "complete"
- "Streamline" — say "simplify" or "speed up"
- "Empower" — say what you actually enable people to do
- "Ecosystem" (when not about nature) — say "community" or "space" or cut it
- "Landscape" (when not about land) — say "space" or "market"
- "Paradigm" — no
- "Synergy" — absolutely not
- "Cutting-edge" — see above
- "Transform" — say what actually changes, specifically
- "Disruption" or "disruptive" — we're building infrastructure, not disrupting anything

### Activism Words (not MIR's register)
- "Fight" or "fighting" (as in "fighting AI companies")
- "Expose" or "exposing" (sounds adversarial)
- "Hold accountable" as an active verb MIR performs — the data creates accountability; MIR publishes the data
- "Movement" — we're building infrastructure, not running a campaign

### Overclaiming
- "The world's first..." — verify it's actually true before claiming it; if true, cite the evidence
- "Game-changer" — let others say this; don't self-apply
- "Unprecedented" — only if it actually is; prove it

---

## 5. Preferred Language

Alternatives to the banned terms and other preferred choices:

| Instead of... | Say... |
|---|---|
| Leverage | Use |
| Utilize | Use |
| Robust | Reliable, solid, [specific quality] |
| Seamless | [Just describe how it works] |
| Cutting-edge | New, current, modern |
| Comprehensive | Full, complete, [specific scope] |
| Streamline | Simplify, speed up, reduce |
| Transform | Change [specifically how] |
| Ecosystem | Community, space, field |
| Furthermore | Also, and, [start new sentence] |
| In order to | To |
| Significant (overused) | [Use a number]; if vague, say "notable" |
| It's worth noting that | [Delete — just say the thing] |
| We believe | [State it directly or acknowledge uncertainty specifically] |

### Preferred ways to describe MIR's work

- "Documents" not "tracks" (tracking sounds surveillance-y)
- "Registry" not "database" (registry is more authoritative)
- "Incident" not "bug" or "error" (incident is our taxonomy term)
- "Failure" not "problem" or "issue" (precise)
- "Developer" or "engineer" not "user" (respects their expertise)
- "Non-profit" not "nonprofit" (our style preference: hyphenated)
- "501(c)(3)" not just "non-profit" when legal status matters

---

## 6. Tone in Specific Content Types

### Technical Documentation (CLI, API, taxonomy)

Most concise. Active voice. Numbered steps. Imperative verbs ("Run `mir report`", "Include the failure type field").

No personality. No jokes. No encouragement. ("You did it!" after a successful command is not MIR's voice.)

### Blog Posts and Technical Articles

More conversational within the core tone. First person is fine ("We looked at the Q1 data and found..."). Can acknowledge complexity and uncertainty more directly.

Appropriate: "The Q1 data shows something we didn't anticipate: 47 incidents that don't fit cleanly into any of our current taxonomy categories."

Not appropriate: "We're SO excited to share our Q1 analysis! The data is absolutely fascinating and we think you're going to love what we found!"

### Press Releases

Third person. Formal. Lead with the news, not background. Specific numbers. One quote from Jason, written in his voice (see examples in 09_Brand_Story_Narrative.md).

No exclamation marks. No "thrilled to announce." "MIR today published its first quarterly Model Scorecard, analyzing 1,247 incidents submitted between January and March 2026."

### Social Media

Short. Specific. Link to the actual data or post.

Good: "Q1 Scorecard is out. Directive violations are 23% of all incidents. Claude Opus 4.6, GPT-4o, and Gemini 1.5 Pro account for 68% of reports. Read: [link]"

Not good: "We're absolutely thrilled to share our very first quarterly analysis of the MIR registry! We've been working so hard on this and can't wait for you to see what we found! 🎉 #AIAccountability #MIR #AIModels"

### Conference Talks (Slides and Scripts)

More conversational than formal documents. First person. Can use "we" freely. Dry humor is acceptable.

Slides: Minimal text. If a slide needs more than 20 words, it probably needs to be two slides or needs to be said, not shown.

---

## 7. Editing Checklist

Before any MIR content goes external, check:

**Clarity:**
- [ ] Is every sentence clear on first reading?
- [ ] Is there anything that could be misunderstood?
- [ ] Are all technical terms defined or assumed-known for this audience?

**Precision:**
- [ ] Are all numbers specific (not "many" or "significant")?
- [ ] Are claims qualified with sample size, date range, or confidence level where relevant?
- [ ] Are any claims made that aren't backed by cited evidence?

**Tone:**
- [ ] Is there any banned language (see Section 4)?
- [ ] Is the tone appropriate for this content type and audience (see Section 6)?
- [ ] Does it sound like a knowledgeable engineer, not a press release?

**Independence:**
- [ ] Does anything in this content imply a position on whether AI is good or bad?
- [ ] Does anything editorialize beyond what the data shows?
- [ ] Does anything sound adversarial toward specific providers when it shouldn't?

**Voice:**
- [ ] No em dashes?
- [ ] No sentence starting with "It's worth noting that..."?
- [ ] No "Furthermore" or "Moreover"?
- [ ] No exclamation marks in formal content?

If all checkboxes pass, the content is ready to publish.

---

*Related: 03_Brand_Personality_and_Voice.md | 07_Brand_Messaging_Framework.md | 10_Brand_Guidelines_Document.md*
