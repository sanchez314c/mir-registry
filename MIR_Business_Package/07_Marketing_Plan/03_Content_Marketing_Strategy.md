# MIR — Model Incident Registry
## Content Marketing Strategy

**Document:** 03_Content_Marketing_Strategy.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Content Philosophy](#1-content-philosophy)
2. [Content Goals and Audience Mapping](#2-content-goals-and-audience-mapping)
3. [Content Types](#3-content-types)
4. [Content Calendar Framework](#4-content-calendar-framework)
5. [Research Publications (Scorecards)](#5-research-publications-scorecards)
6. [Technical Blog](#6-technical-blog)
7. [Documentation as Content](#7-documentation-as-content)
8. [Newsletter](#8-newsletter)
9. [Distribution Strategy](#9-distribution-strategy)
10. [Content Quality Standards](#10-content-quality-standards)

---

## 1. Content Philosophy

MIR's content is not marketing copy. It's research, documentation, and technical writing that happens to be publicly accessible. The goal is not to persuade people to think well of MIR — it's to give them accurate, useful information about AI model behavior that they can act on.

The side effect of doing this well is that people trust MIR. Trust is built through consistency and accuracy, not through persuasion.

This changes how content is evaluated. The question for any piece of MIR content is not "will this help MIR's brand?" but "is this accurate, complete, and useful to the person reading it?" If it is, the brand effect follows.

---

## 2. Content Goals and Audience Mapping

| Audience | What They Need | Content That Serves Them |
|---|---|---|
| AI developers | Technical validation that MIR is credible; CLI integration guides; interesting findings from the registry | Technical blog, CLI documentation, taxonomy, incident data visualization |
| Researchers | Dataset access, methodology documentation, citable publications | Model Scorecards, taxonomy specification, research data |
| Enterprise AI teams | Evidence that MIR's data is actionable; use case examples; API documentation | Use case posts, API docs, enterprise-focused registry analysis |
| Funders | Proof of impact, organizational credibility, evidence of community adoption | Annual reports, impact metrics, research output, press coverage |
| Press | Interesting angles and specific data to support AI accountability stories | Scorecards, press-ready findings, media kit |

---

## 3. Content Types

### Tier 1: Research Publications

**What:** Quarterly MIR Model Scorecards, annual data reports, and occasional deep-dive papers on specific failure types or trends.
**Purpose:** Scientific credibility, press coverage, research citations, funder evidence
**Frequency:** 1 Scorecard per quarter (4/year), 1+ annual report, occasional deep dives
**Length:** Scorecards: 15-25 pages including data. Deep dives: 5-10 pages.
**Voice:** Academic register. Full methodology. Honest uncertainty ranges.

### Tier 2: Technical Blog Posts

**What:** Analysis of registry data, technical explanations of failure types, commentary on AI model behavior research, taxonomy updates, engineering posts about how MIR is built.
**Purpose:** Developer community building, search presence, demonstrate technical depth
**Frequency:** 2-3 per month
**Length:** 800-2,000 words
**Voice:** Technical but accessible. Specific numbers. No marketing language.

### Tier 3: Documentation

**What:** CLI documentation, API reference, taxonomy specification, contributing guide, incident submission guide.
**Purpose:** Make MIR's products usable; establish methodological credibility
**Frequency:** Ongoing, updated with each major release
**Length:** As needed to be complete
**Voice:** Technical documentation style. Imperative. Precise.

### Tier 4: Newsletter

**What:** Quarterly digest of what's happened in the MIR ecosystem — registry growth, new publications, community news, relevant AI accountability news.
**Purpose:** Keep engaged audience connected between major publications; funder relationship maintenance
**Frequency:** Quarterly (aligned with Scorecard publication)
**Length:** 500-800 words
**Voice:** Slightly more personal than the blog but still direct and informational

### Tier 5: Social Content

**What:** Short-form posts on Twitter/X, LinkedIn, and Mastodon highlighting specific registry findings, new content, events, and relevant industry news.
**Purpose:** Awareness, community engagement, directing traffic to longer content
**Frequency:** 3-5 posts/week
**Length:** Platform-appropriate; Twitter/X 1-3 sentences; LinkedIn 2-4 short paragraphs
**Voice:** Direct, data-forward, no marketing language

---

## 4. Content Calendar Framework

### Monthly Content Rhythm

**Week 1:** Technical blog post (registry data analysis or failure type deep dive)
**Week 2:** Community-facing content (contributing guide update, taxonomy discussion, developer tip)
**Week 3:** Technical blog post (engineering, methodology, or AI model behavior research)
**Week 4:** Any major releases, announcements, or catch-up

### Quarterly Anchor Content

**Q1 (January):** Annual data report + Year 1 retrospective
**Q2 (April):** Q1 Model Scorecard publication
**Q3 (July):** Q2 Model Scorecard publication
**Q4 (October/November):** Q3 Model Scorecard; major conference season content

### Event-Driven Content

- CLI releases trigger: release post + changelog + social announcement
- Major press coverage triggers: share + add context where appropriate
- Registry milestones (1,000 incidents, 5,000 incidents) trigger: milestone post with data summary
- Taxonomy updates trigger: changelog + explanation post

---

## 5. Research Publications (Scorecards)

The MIR Model Scorecard is the highest-value content MIR produces. It should be treated with the same rigor as academic publication.

### Scorecard Structure

1. **Executive Summary** (1 page): Key findings, model summary table, most notable changes from prior quarter
2. **Methodology** (2-3 pages): How incidents were collected, validated, and classified; sample characteristics; limitations
3. **Registry Overview** (2-3 pages): Incident volume, growth trends, submitter geography and demographics (de-identified)
4. **Failure Type Analysis** (3-4 pages): Distribution by failure type; trends vs. prior quarter; notable patterns
5. **Model-Level Analysis** (3-5 pages): Per-model incident rates (for models with sufficient data); severity distribution; notable incidents
6. **Trend Analysis** (2-3 pages): Quarter-over-quarter trends; emerging failure types; notable model version changes
7. **Appendix** (3-5 pages): Full data tables; methodology details; data access information

### Scorecard Production Timeline

- Data collection cutoff: end of quarter
- Analysis and writing: 4-6 weeks
- Internal review (advisory council where relevant): 1-2 weeks
- Publication: 6-8 weeks after quarter end

### Scorecard Distribution

- Published on MIR website (PDF + web version)
- Press embargo release to 15-20 journalists 24 hours before public publication
- Email to newsletter subscribers on publication day
- Social posts highlighting key findings for 3-5 days after publication
- Submission to relevant academic preprint servers (arXiv cs.AI or cs.LG)

---

## 6. Technical Blog

The technical blog is the workhorse content channel. It builds search presence, developer community credibility, and demonstrates that MIR is staffed by people who understand the domain.

### Blog Post Types

**Data analysis posts:** "What 500 directive violation incidents tell us about model instruction-following." Specific, data-driven, cites exact incident counts and percentages.

**Failure type explainers:** "Capability degradation vs. behavioral drift: how MIR distinguishes them and why it matters." Clarifies the taxonomy for developers and researchers.

**Model version comparison posts:** "GPT-4o vs. GPT-4o-mini: incident rate comparison in code generation contexts." Data-based, carefully caveated for sample size.

**Engineering posts:** "How MIR validates incident reports at scale." Shows the technical depth behind the registry.

**Community posts:** "What the taxonomy working group decided about edge cases in refusal classification." Transparent governance in action.

**Reaction posts:** "On the EU AI Act's incident reporting requirements and how MIR's taxonomy maps to them." Topical, relevant to regulatory audience.

### Blog Quality Standards

- Every factual claim cites its source (registry data, academic paper, or primary source)
- Every quantitative claim includes sample size and date range
- Posts reviewed by at least one other person before publication
- No post published under 500 words (anything shorter isn't worth the SEO cost)
- Code blocks formatted properly for technical posts

---

## 7. Documentation as Content

Documentation is often the first thing developers actually read. If the CLI README is poorly written, that's MIR's first impression for thousands of developers.

### Documentation Standards

- CLI README: Must be complete and clear before any public launch. Covers installation, quickstart, configuration, all commands, and integration examples for Claude Code, Cursor, and Aider.
- API documentation: Full reference at docs.mirregistry.org. Auto-generated from OpenAPI spec but supplemented with conceptual guides.
- Taxonomy specification: Published as a versioned PDF and web page. Includes definitions for every category, decision trees for ambiguous cases, and worked examples.
- Contributing guide: How to submit an incident (30 seconds), how to contribute to the CLI, how to participate in taxonomy governance.

Documentation is not a one-time deliverable. It needs to be updated with every significant change, reviewed quarterly, and improved based on support questions (every "how do I..." question is a documentation failure).

---

## 8. Newsletter

The MIR quarterly newsletter maintains connection with the engaged audience between major publications.

### Newsletter Content

- Registry statistics (incident count, growth rate, new models added)
- What published in the last quarter (links to blog posts, Scorecard if applicable)
- Upcoming events (conferences MIR will be at)
- Community news (taxonomy working group updates, contributor recognition)
- One highlight finding from the registry data
- Funder acknowledgment (brief, factual)

### Newsletter Format

Plain text or minimal HTML. Not a designed marketing newsletter. This audience (developers, researchers, funders) reads for content, not presentation.

Length: 400-600 words. Short. Respects the reader's time.

Subject line pattern: "MIR Quarterly Update — Q[n] 2026" — no clickbait, no curiosity-gap tricks.

### List Building

- Email capture on website: one email capture CTA, not multiple intrusive pop-ups
- Email link in CLI README (for updates on major releases)
- Email signup in Scorecard PDFs
- Conference: offer to add anyone interested to the list

Target: 500 subscribers by end of Year 1. Not a large number — but 500 engaged developers, researchers, and funders is exactly the right audience.

---

## 9. Distribution Strategy

Content distribution is about getting the right content to the right people, not maximum impressions.

### For Developer Content

- MIR website (primary)
- GitHub README links to specific posts
- Cross-post to dev.to (technical developer platform with good organic reach)
- Share on Hacker News when content merits it (not every post — only genuinely interesting ones)
- Share on relevant Reddit threads (r/MachineLearning etc.) when directly relevant

### For Research Content (Scorecards)

- MIR website (primary)
- arXiv preprint server
- Email to relevant academic mailing lists
- Direct email to 5-10 researchers who would find it relevant
- Press embargo + release

### For AI Accountability / Policy Content

- MIR website
- LinkedIn (more policy-facing audience)
- AI policy newsletter mentions (request)
- Direct share with relevant policy organizations (Partnership on AI, AI Now, etc.)

### For All Content

- Twitter/X: short summary with link
- LinkedIn: slightly longer context with link
- Mastodon (federated AI community): same as Twitter/X

---

## 10. Content Quality Standards

All MIR content, before publication:

**Accuracy check:**
- All statistics cited with source and date
- All product claims verified against current product state
- All data claims include sample size and date range

**Voice check:**
- No banned language (see 11_Tone_of_Voice_Guide.md)
- No em dashes
- Active voice throughout
- Direct, specific, no hedging on clear findings

**Format check:**
- Headlines are informative, not clickbait
- Code blocks formatted correctly
- Links work and point to current content
- Images (if any) have alt text

**Independence check:**
- Nothing implies a position on AI generally
- Nothing appears to favor or disfavor any specific provider beyond what the data shows
- Any mention of funders is factual and proportionate

---

*Related: 01_Marketing_Strategy_Overview.md | 04_Social_Media_Strategy.md | 05_SEO_Strategy.md | 07_Email_Marketing_Strategy.md*
