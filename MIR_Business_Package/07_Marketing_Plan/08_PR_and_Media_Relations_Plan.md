# MIR — Model Incident Registry
## PR and Media Relations Plan

**Document:** 08_PR_and_Media_Relations_Plan.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Press Strategy Overview](#1-press-strategy-overview)
2. [Target Publications and Journalists](#2-target-publications-and-journalists)
3. [Story Angles](#3-story-angles)
4. [Press Release Templates](#4-press-release-templates)
5. [Launch Press Strategy](#5-launch-press-strategy)
6. [Ongoing Press Relationship Management](#6-ongoing-press-relationship-management)
7. [Responding to Press Inquiries](#7-responding-to-press-inquiries)
8. [Crisis Communications](#8-crisis-communications)
9. [Media Kit Contents](#9-media-kit-contents)

---

## 1. Press Strategy Overview

Press coverage is the highest-leverage marketing activity for MIR. A single article in Ars Technica or MIT Technology Review reaches tens of thousands of exactly the right people — developers, researchers, funders, and policymakers — with more credibility than any direct marketing MIR could do.

The strategy is targeted, not broad. Not a press release to 200 journalists. Direct, relevant pitches to 15-20 specific writers who cover AI accountability, developer tools, or AI safety. These journalists are more likely to write the story, and the stories they write are higher-quality.

Year 1 press targets:
- 3+ articles in significant publications (Ars Technica, The Verge, MIT Technology Review, IEEE Spectrum, or equivalent) by end of Year 1
- 5+ newsletter mentions in AI-focused newsletters (Import AI, TLDR AI, AI Snake Oil, etc.)
- 1+ appearance on an AI-focused podcast with meaningful reach

These targets are realistic. MIR has a genuine story: the first public registry for AI model failures, non-profit, open-source, with real data. That's a story that hasn't been written yet.

---

## 2. Target Publications and Journalists

### Tier A: Primary Targets

**Ars Technica — AI Coverage**
Strong technical journalism. Reader base includes senior engineers and researchers. AI coverage is substantive. Pitches need genuine technical depth.
Target writers: Research current AI beat writers. Look for bylines on AI model reliability or AI safety stories.

**MIT Technology Review**
Widely read by researchers, policy staff, and tech executives. Strong interest in AI governance and accountability. High credibility transfer for funders.
Target: AI coverage beat. Also the "The Download" newsletter (brief but high reach).

**The Register**
UK-based but global reach among IT professionals and developers. Known for skeptical, technically accurate AI coverage. Good fit for MIR's critical-data angle.

**IEEE Spectrum**
Engineering audience. Long-form pieces on AI reliability and safety. Slower turnaround but high credibility with technical and academic audiences.

**Wired**
Consumer-adjacent but strong technical depth. Covers AI safety and accountability. Larger general audience than Ars Technica.

### Tier B: Strong Secondary Targets

**VentureBeat (AI coverage)**
Business-focused but covers AI safety and enterprise AI. Good for reaching enterprise AI governance teams.

**The Information (if accessible)**
Subscription-based, expensive, but widely read by AI company executives and investors. Worth pitching if there's a connection.

**Protocol AI (if still running)**
AI policy and governance coverage.

**Axios AI+ or Axios Technology**
Short-form, high-reach, newsletter format. Good for quick data announcements.

### Tier C: Newsletters (High Value, Often Overlooked)

These newsletters often have smaller audiences than major publications but higher engagement and more targeted readers:

**Import AI (Jack Clark):** ~20,000 subscribers, all serious AI researchers. Getting a mention here is more valuable than many mainstream media articles.

**AI Snake Oil (Arvind Narayanan and Sayash Kapoor, Princeton):** Academic-adjacent, critical of AI overhype. Perfect fit for MIR's evidence-based positioning.

**TLDR AI:** 500,000+ subscribers of varying AI engagement. Worth pitching for link inclusion.

**The Gradient:** Academic/research-focused. Longer-form pieces.

**Ahead of AI (Sebastian Raschka):** ML research-focused newsletter.

### Podcast Targets

**Latent Space:** Developer-focused AI podcast. Highly regarded. A feature episode here would be significant.
**Practical AI:** More accessible AI discussion. Good general reach.
**The TWIML AI Podcast:** Research-focused, strong academic audience.
**Weights & Biases podcast:** Developer tooling community.

---

## 3. Story Angles

Different stories for different journalists and moments:

### The Founding Story Angle (Launch)

"The developer who built the CVE for AI after a model broke his production system."

Human interest angle. Works for general tech journalism. Lead with Jason's direct experience, explain the gap, explain MIR as the response. This is the launch story.

### The Data Story Angle (Ongoing)

"Our registry data shows [specific finding]. Here's what it means."

For data journalists and AI accountability writers. Lead with the most interesting finding from the registry, explain what it means for developers, provide the full data in the Scorecard. Leads with news, not narrative.

### The Regulatory Angle

"The EU AI Act requires AI incident reporting. This is the only independent registry ready to receive it."

For policy journalists and regulatory-focused outlets. Frame MIR as civil society infrastructure that makes regulatory requirements implementable. Time this to EU AI Act news hooks.

### The Infrastructure Angle

"The CVE program prevented estimated billions in cybersecurity harm. This organization is building the same thing for AI."

For tech journalism and long-form pieces. The historical analogy resonates with technology journalists who know the CVE story. Pitch for feature-length pieces in MIT Technology Review or Wired.

### The Research Angle

"Independent data on AI model quality that doesn't come from the providers selling the models."

For research journalists and academic publications. Frame MIR as a scientific resource and the Scorecard as a research contribution.

---

## 4. Press Release Templates

### Template A: Product/Registry Launch

---

**FOR IMMEDIATE RELEASE**

**MIR (Model Incident Registry) Launches First Independent Public Registry for AI Model Behavior Failures**

*Open-source CLI and public database brings CVE-style incident tracking to AI model quality*

[CITY], [DATE] — MIR (Model Incident Registry), a new 501(c)(3) non-profit, today launched the first independent public registry for documenting AI model behavior failures in production environments.

The MIR registry tracks real-world failures of AI language models — including cases where models ignore explicit instructions, degrade in quality between versions, or produce harmful output — using a community-governed incident taxonomy. The organization's open-source CLI tool allows developers to report incidents in under 30 seconds, directly from their existing AI coding agent workflows.

"When an AI model fails in production, there's currently no place to report it," said Jason [Last Name], Founder and Executive Director of MIR. "No standard vocabulary, no database, no accountability. We're building the infrastructure that should have existed before AI systems reached this scale."

MIR is incorporated as a 501(c)(3) non-profit with no ownership by any AI provider. The registry, CLI tool, and incident taxonomy are publicly accessible at mirregistry.org.

**About MIR (Model Incident Registry)**
MIR is an independent non-profit that operates the public registry for AI model behavior failures. Founded in 2026, MIR's mission is to make AI systems accountable through independent measurement. mirregistry.org

**Contact:**
[Name]
[Email]
[Phone]

---

### Template B: Scorecard/Research Publication

---

**FOR IMMEDIATE RELEASE**

**MIR Releases Q1 2026 Model Quality Scorecard: Analysis of 1,247 AI Model Behavior Incidents**

*First independent quarterly analysis of real-world AI model failures across 18 model versions*

[CITY], [DATE] — MIR (Model Incident Registry) today published its first quarterly Model Quality Scorecard, analyzing 1,247 incident reports submitted by AI developers between January 1 and March 31, 2026.

Key findings from the Q1 Scorecard:
- Directive violations — cases where models ignored explicit instructions — represented 23% of all incidents
- Code generation domain had the highest incident rate among all domains tracked
- [Third specific finding with a number]

The Scorecard is available at mirregistry.org/scorecards/2026-q1.

[Quote from Jason with specific finding or methodology context]

**About MIR (Model Incident Registry)**
[Standard boilerplate]

---

---

## 5. Launch Press Strategy

### Pre-Launch (May-July 2026)

**Month 1 (May):** Begin monitoring which journalists are covering AI reliability and accountability. Follow them, engage genuinely with their content.

**Month 2 (June):** Reach out personally to 5-7 top-priority journalists with an early heads-up: "I'm building something you might be interested in. Would you like an advance look before we launch publicly in August?" No pitch — just an offer.

**Month 3 (July):** For journalists who responded positively, provide briefings: background on the problem, early registry data (under embargo), the founding story. Help them write their story before the launch.

### Launch Week (August 2026)

**Day -7:** Send embargo press release to all journalists who received early briefings. Embargo lifts on launch day.

**Day 0 (Launch):** Public launch. Press release lifts. HN post goes live. Social announcements go out.

**Day 0-3:** Monitor for coverage. Respond immediately to any journalist questions. Share any published articles via social.

**Week 2:** Thank journalists who covered the launch. Follow up with those who didn't with any additional context or data.

### Post-Launch

Don't disappear after the launch. The Scorecard publication in November is the next major press moment. Maintain relationships with journalists who covered the launch with occasional data updates and relevant findings.

---

## 6. Ongoing Press Relationship Management

Press relationships are built over time, not through single pitches.

**Quarterly:** Review which journalists are covering AI accountability and model quality. Add new names. Engage genuinely with their content when you have something substantive to add.

**Monthly:** Share relevant data findings with 2-3 journalists on an informal basis (no press release — just "thought you might find this interesting"). Journalists who get useful data regularly become allies.

**Reactively:** When a major AI incident happens (public model failure, provider update that changes behavior, regulatory announcement), reach out within 24 hours with relevant MIR data that supports the story.

**Never:** Pester journalists with irrelevant pitches. Send press releases about minor milestones. Ask journalists to cover something that isn't a real story. Mass BCC press release blasts.

---

## 7. Responding to Press Inquiries

When a journalist contacts MIR:

**Response time:** Within 24 hours for any inquiry. Within 4 hours for breaking news time-sensitive requests.

**Who responds:** Jason for all substantive inquiries. Not a communications contractor or PR agency in Year 1 — MIR's credibility is in the founder's direct voice.

**What to provide:**
- On-the-record statements that can be quoted
- Specific data from the registry relevant to their story
- Background context on MIR's methodology
- Contact information for relevant researchers or experts who can add context

**What to avoid:**
- Off-the-record conversations that create ambiguity about what can be used
- Speculative statements about provider intentions or behavior beyond what the data shows
- Comments on individual provider controversies beyond "here's what our data shows"

**Embargo agreements:** Honor embargoes strictly. An embargo violation ends the relationship with that outlet.

---

## 8. Crisis Communications

### What Counts as a Crisis

- A significant data accuracy error discovered in a published Scorecard
- A provider publicly threatening legal action against MIR
- Evidence that the validation process failed significantly (e.g., organized false reporting detected)
- A board or governance dispute that becomes public
- MIR's systems compromised (security incident)

### Crisis Protocol

**Step 1:** Assess severity and scope before responding publicly. Take 2-4 hours to gather facts, not 2-4 minutes to tweet.

**Step 2:** Consult legal counsel (non-profit attorney) and board chair before any significant public response.

**Step 3:** Communicate factually. What happened, what MIR knows, what MIR is doing about it, what it means for the registry. No speculation. No defensiveness.

**Step 4:** Update publicly as more information is available. Don't go silent.

**Step 5:** After the immediate crisis is resolved: conduct a review, document lessons learned, and if the issue affected the registry's accuracy, publish a correction with methodology changes.

### Data Accuracy Errors

If a significant error in published Scorecard data is identified:
- Publish a correction on the Scorecard page immediately
- Issue a correction via social media and email to the newsletter list
- Contact any journalists who cited the incorrect data
- Explain in the correction what changed, why it happened, and what process change prevents it going forward

Transparency about errors builds more trust than the error loses. Covering up errors destroys it.

---

## 9. Media Kit Contents

The MIR media kit is available at mirregistry.org/press. It includes:

- **Organization Overview:** 2-3 page PDF describing MIR, its mission, structure, and programs
- **Founder Biography:** Jason's background, 200-word and 50-word versions
- **Logo Files:** SVG, PNG in standard sizes, both dark and light versions
- **Fact Sheet:** Key statistics (registry incident count, models covered, CLI downloads, founding date)
- **FAQs:** Common journalist questions answered (see 05/14_Funder_FAQ_Document.md for the base — adapt for press)
- **Sample Incident (anonymized):** An example of what a registry incident looks like, with taxonomy classification
- **Press Contact:** Email and phone for press inquiries
- **Recent Press Coverage:** Links to any previous coverage

Keep the media kit updated. Outdated statistics or stale facts undermine credibility in a journalist's hands.

---

*Related: 01_Marketing_Strategy_Overview.md | 03_Content_Marketing_Strategy.md | 15_Launch_Campaign_Plan.md*
