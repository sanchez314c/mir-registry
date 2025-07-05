# MIR — Model Incident Registry
## Brand Story Narrative

**Document:** 09_Brand_Story_Narrative.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [The Origin Story](#1-the-origin-story)
2. [The Founding Narrative (Full Version)](#2-the-founding-narrative-full-version)
3. [Short Version (60 seconds)](#3-short-version-60-seconds)
4. [Press Version](#4-press-version)
5. [The Bigger Story MIR Is Part Of](#5-the-bigger-story-mir-is-part-of)
6. [How to Tell This Story](#6-how-to-tell-this-story)

---

## 1. The Origin Story

MIR began with a specific incident. Not a hypothetical, not a market analysis, not a whitepaper. A real system, a real model failure, and a real absence of anywhere to go with what had happened.

Jason was working with Claude Opus 4.6 through Claude Code. The system prompt was explicit about what the model was not supposed to do. The model did it anyway. It modified things it was told not to modify. It made changes to a production system that caused real, documented consequences.

When Jason went to report this — to find out if others had seen the same behavior, to see if Anthropic had documentation on it, to contribute the information to some shared record — there was nothing. No bug report system. No incident database. No taxonomy for describing what had happened. The failure disappeared into a support ticket that would never be aggregated with anything else.

That experience is not rare. It's happening to thousands of developers every week. The difference is that most of them don't have 15 years of production AI systems experience that lets them recognize exactly what went wrong and exactly what's missing. Jason did.

MIR is the infrastructure that should have existed before that incident happened.

---

## 2. The Founding Narrative (Full Version)

This version is for the website About page, grant applications, and foundation materials.

---

The modern developer who works with AI systems lives in a peculiar situation. The tools they use are built by organizations with enormous resources, clear financial incentives to present those tools in the best possible light, and no systematic mechanism for receiving structured feedback on real-world failures. When a model ignores instructions in a way that breaks a production system, there is no CVE to file. There is no NTSB report. There is no incident registry. The failure happens, is debugged, and is forgotten — contributing nothing to any shared understanding of how AI systems actually behave.

This is not a small problem. The gap between how AI models perform on curated benchmarks and how they perform in production is well-known to anyone who has deployed them at scale. Models hallucinate at higher rates than their published benchmarks suggest. They violate system prompt directives at rates providers don't publish. They degrade unpredictably between versions. They behave differently at scale than they do in small-sample evaluations.

All of this is documented informally — in Slack threads, in GitHub issues, in blog posts from frustrated developers, in tweets that get some engagement and then disappear. None of it is structured. None of it is queryable. None of it accumulates into the kind of longitudinal dataset that would make AI model quality genuinely measurable.

MIR's founder encountered this gap directly. A documented model failure in a production system — explicit directives ignored, real consequences — with no mechanism to report it, no database to check for similar incidents, and no accountability path. That experience, multiplied across the AI development community, is the problem MIR exists to solve.

The model has existed in other domains for decades. CVE (Common Vulnerabilities and Exposures) gave cybersecurity researchers a shared vocabulary and a public record of software vulnerabilities. Before CVE, security vulnerabilities were handled inconsistently, silently, and often suppressed by vendors. After CVE, the industry had a reference standard. Security tooling improved. Vendors became more accountable. The public had access to information about the systems they depended on.

AI model behavior is at the same inflection point. The EU AI Act (effective August 2026) mandates incident reporting for high-risk AI systems. The NIST AI Risk Management Framework references incident tracking as a core practice. Regulatory bodies are writing requirements for infrastructure that doesn't yet exist in adequate form.

MIR is building that infrastructure — now, before the regulatory urgency forces a worse version into existence. A 501(c)(3) non-profit, independent of every AI provider, governed by the developer community, with data that is open, structured, and permanent.

The name "MIR" is both an acronym (Model Incident Registry) and a word that, in Russian, means both "world" and "peace." This is not accidental. The registry is meant to serve the global AI development community and, in its own small and particular way, to contribute to the kind of shared accountability infrastructure that makes powerful technologies safer for everyone who lives alongside them.

---

## 3. Short Version (60 seconds)

This is for conference introductions, elevator pitches, and anywhere time is constrained.

---

In 2026, when a language model fails in production — ignores your system prompt, breaks your code, hallucinates in a way that reaches real users — there is nowhere to report that failure. No registry. No shared vocabulary. No database anyone can query. The failure disappears.

MIR exists because that's wrong. We're building the CVE for AI model behavior. A 501(c)(3) non-profit, open-source CLI, public registry, community-governed taxonomy. When a model fails, `mir report` gets it into the record in 30 seconds.

The founder built MIR after Claude ignored an explicit system prompt directive in a production system. There was nowhere to report it. Now there is.

---

## 4. Press Version

This version is written for journalists and should be quotable.

---

"There's a gap in how AI model failures are handled that most people in this industry recognize but nobody has fixed. When a model ignores a system prompt, or degrades significantly between versions, or hallucinates in a way that causes real damage — there's no place to put that information. No standard report format. No database. Just a frustrated developer filing a support ticket that goes nowhere.

I built MIR because I experienced that gap directly. A model failed in a way that was clear, documented, and consequential. And there was nothing to do with the information except move on. That's not acceptable.

CVE changed cybersecurity by giving the industry a shared vocabulary and a public record. It wasn't exciting — it was just infrastructure. But infrastructure is what makes accountability possible. MIR is that infrastructure for AI model behavior.

We're a 501(c)(3) because independence is the product. The moment any AI provider owns a piece of MIR, the data becomes suspect. So no provider has any ownership, any board seat, or any editorial influence. The conflict of interest policy is published. The methodology is public. The data is open. That's the only way this works."

— Jason [Last Name], Founder and Executive Director, MIR

---

## 5. The Bigger Story MIR Is Part Of

MIR is not just an organization's origin story. It's part of a larger historical pattern that funders, researchers, and journalists will recognize.

Every major technology infrastructure that became a public good followed the same arc:
- The technology reached a scale where failures were causing real harm
- Individual actors had insufficient incentive to fix the problem (or actively had incentive to conceal it)
- Independent civil society infrastructure emerged to create shared accountability
- Regulators eventually built on that infrastructure to create formal requirements

This happened with cybersecurity (CVE, 1999), aviation safety (NTSB, 1967), pharmaceutical safety (FDA adverse event reporting, decades of evolution), financial risk (credit rating agencies, whatever you think of them), and consumer product safety (Consumer Reports, CPSC).

AI model behavior is at the beginning of that arc. The scale is here. The harm is documented. The provider incentives to conceal failure data are clear. The regulatory requirements are arriving.

MIR is the civil society infrastructure step in that arc. The window to build it as a genuinely independent institution is narrow — perhaps 12-24 months before either a provider-controlled alternative solidifies the space, or regulatory mandates create an awkward race to build it under time pressure.

This framing — MIR as the right step at the right moment in a historical pattern — is the narrative for major funders and policy audiences. It connects MIR's specific work to a larger story they already know.

---

## 6. How to Tell This Story

### When to Use the Origin Story

The personal origin story (Jason's direct experience) should lead most external communications. It's specific, real, and relatable. Any developer who has worked with AI agents has a version of this story. The founder having a version of it is the credential — not just theoretical knowledge of the problem, but direct experience of the gap.

Don't over-lead with the founder in contexts where MIR needs to feel like an institution rather than a person's project. In grant applications and regulatory materials, the organization's structure and governance matter more than the founding story. Lead with the founding story, then quickly move to the organizational response.

### Tone for the Founding Story

Direct. Not dramatic. The experience was frustrating, not traumatic. The response was practical, not heroic. "There was nowhere to put this information, so I built the place to put it" is the right register — matter-of-fact problem-solving, not a hero's journey.

Avoid: "I knew I had to do something." "I couldn't stay silent." "I realized the world needed this." These are too theatrical for MIR's voice.

Better: "The problem was clear. The infrastructure didn't exist. So I started building it."

### Who Tells It

Jason is the primary narrator for the founding story. In the press version, it should be quotable as Jason's voice. In written materials where it's in third person, the specificity (which model, what happened, what was missing) provides the authenticity that third-person prose can otherwise drain.

Other team members, advisors, and community members can tell versions of the story rooted in their own experience of the same gap. "I've been waiting for something like MIR for three years" from a credible AI researcher is as powerful as the founding story, told differently.

### When the Story Ends

The founding story ends when the product speaks for itself. By Year 2, the narrative shifts from "why we built this" to "look at what we found." The registry data, the published scorecards, the research citations — these become the story. The founding narrative stays relevant as context, but the data replaces it as the lead.

---

*Related: 01_Brand_Strategy_Document.md | 07_Brand_Messaging_Framework.md | 08_Tagline_and_Slogans.md*
