# MIR — Model Incident Registry
## Visual Identity Brief

**Document:** 04_Visual_Identity_Brief.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Brief Overview](#1-brief-overview)
2. [Design Objectives](#2-design-objectives)
3. [Mood and Reference](#3-mood-and-reference)
4. [Key Design Principles](#4-key-design-principles)
5. [What to Avoid](#5-what-to-avoid)
6. [Deliverables Required](#6-deliverables-required)
7. [Usage Contexts](#7-usage-contexts)
8. [Review and Approval Process](#8-review-and-approval-process)

---

## 1. Brief Overview

This brief is for a designer producing MIR's visual identity system. It covers the design intent, reference points, constraints, and required deliverables.

MIR is a 501(c)(3) non-profit that operates the public registry for AI model failures. Our audience is primarily technical: AI developers, engineers, researchers, and enterprise AI governance teams. Secondarily: foundation program officers, policymakers, and journalists.

The visual identity needs to communicate: independent authority, technical precision, and institutional permanence. It should feel like something a skeptical senior engineer would trust, not something a startup built to raise VC money.

---

## 2. Design Objectives

### Primary Objective: Technical Credibility

The identity should communicate that MIR is a serious technical institution, not a startup or an advocacy organization. When a developer lands on the website or sees MIR mentioned in a GitHub README, the visual treatment should feel consistent with the kind of technical infrastructure they already trust.

Reference feel: less like a SaaS product, more like the documentation site for a major open-source project (Python docs, Rust book, or the PostgreSQL documentation site). Clean, organized, function-first.

### Secondary Objective: Institutional Permanence

MIR is building something meant to last decades, not years. The identity should not look trendy or dated in two years. Avoid design elements that will read as "2026 startup" in 2030.

Reference feel: think of organizations that have been around for 20-30 years and still look appropriate and credible. MITRE, IEEE, the Linux Foundation.

### Tertiary Objective: Dark Mode Credibility

MIR's default presentation is dark mode. Developers work in dark mode terminals and dark IDEs. A dark-first design signals that MIR was built for technical users, not adapted for them.

The light mode version exists for print, formal documents, and accessibility. But the canonical presentation is dark.

---

## 3. Mood and Reference

### Describe the Mood in One Word: Authoritative

Supporting descriptors: precise, minimal, data-forward, technical, institutional, monospace-accented.

### Positive References (what to aim for)

**Bloomberg Terminal:** Dense information architecture, technical precision, dark mode, monospace elements, everything has a function. The aesthetic is data-forward, not decorative.

**MITRE/CVE website:** Institutional, clean, not exciting, trusted. Looks like it's been there a long time and will keep being there.

**Academic journal layout:** White space used deliberately to create hierarchy. Typography doing the heavy lifting. No decorative elements.

**Tailwind CSS documentation site:** Clean, well-organized technical documentation that developers actually enjoy using. Good information hierarchy. Dark mode executed well.

**Cloudflare's design system (dark version):** Technical credibility, strong information hierarchy, confident without being flashy.

### Negative References (what to avoid)

**OpenAI's website:** Too beautiful. Too aspirational. MIR is not selling a dream of AI, we're documenting its failures.

**Startup SaaS homepages with gradients and illustrations:** Trendy in 2023-2026, will look dated quickly. Not what a serious technical institution should look like.

**Activist/advocacy design:** High-contrast, urgent, protest-poster aesthetics are right for advocacy. Wrong for neutral scientific measurement.

**Stock-photo-heavy design:** No images of people looking at laptops, no AI-generated abstract imagery. Data visualization and actual product screenshots only.

---

## 4. Key Design Principles

### 1. Function determines form

Every design element should have a reason to exist. Decorative elements that don't communicate anything should be removed. If in doubt, cut it.

### 2. Dark mode is default

The primary color palette is built for dark backgrounds. The light mode palette is derived from the dark palette, not the other way around.

### 3. Monospace as accent

Monospace typography is used for: MIR-IDs (like MIR-2026-00001), code snippets, CLI commands, technical data fields. This is a typographic accent that signals technical authenticity. It should be distinctive but not overwhelming.

### 4. Data is the design

On dashboards, reports, and data views: the data is the hero. Typography, spacing, and layout exist to make the data readable and navigable. Not to be beautiful around the data.

### 5. Restraint in color

A limited color palette. Color is used for:
- Status and severity signals (P1 incidents get a different treatment than P4)
- Navigation and interactive elements
- Data visualization

Color is not used for decoration.

---

## 5. What to Avoid

**Gradients:** Unless used for data visualization (a color scale showing severity), gradients don't belong in MIR's identity.

**Rounded corners on everything:** Some rounding is fine. Excessive rounding reads as friendly and consumer-oriented, which is not MIR's register.

**Illustrations or icons in a cute style:** No illustrated characters, no emoji-style icons. Technical iconography (clean, functional, symbol-based) is fine.

**Abstract AI imagery:** No neural network visualizations, no brain-like abstractions, no glowing sphere of AI potential. MIR is about real data, not the idea of AI.

**Photography of people:** Not appropriate for technical documentation. If photography is ever used (press materials, about page), it should be direct: founder headshot, team photos. No stock imagery.

**Excessive animation:** Subtle transitions are fine. Animations that call attention to themselves are not.

**Non-technical metaphors:** The identity should not metaphorically suggest "seeing," "eyes," "watchdogs," or similar imagery that implies surveillance or adversarial monitoring. MIR is a registry, not a watchdog.

---

## 6. Deliverables Required

### Phase 1 (Launch)

1. **Logo system:**
   - Primary logo (logotype with or without symbol)
   - Dark background version
   - Light background version
   - Favicon (16px, 32px, 64px, 180px Apple touch)
   - Social avatar (1:1 ratio)
   - AI-generated versions prohibited — hand/vector crafted only

2. **Color palette:**
   - Primary colors (dark mode)
   - Primary colors (light mode / document mode)
   - Semantic colors: severity levels (P1-P4), success, warning, error, neutral
   - Data visualization palette (accessible, color-blind-safe)

3. **Typography system:**
   - Primary typeface (body and headings)
   - Monospace typeface (for MIR-IDs, code, technical fields)
   - Type scale (sizes and line heights for H1-H6, body, caption, code)

4. **Basic component set:**
   - Buttons (primary, secondary, ghost)
   - MIR-ID badge treatment
   - Severity level badges (P1-P4)
   - Data table style
   - Card style (for incident summaries)

5. **Document template:**
   - PDF/print style for reports and scorecards
   - A4 and Letter sizes
   - Header, footer, section styling

### Phase 2 (Within 90 days of launch)

6. **Social media templates:** LinkedIn, Twitter/X card formats
7. **Presentation template:** Slides for conference talks and funder meetings
8. **Email header:** For funder communications and community newsletters

---

## 7. Usage Contexts

The identity will be used across:

| Context | Primary Format | Notes |
|---|---|---|
| Website | Web (dark mode default, light toggle) | Data-heavy pages; registry interface |
| CLI | Terminal output | ASCII-art logo acceptable; MIR-IDs should be monospace-formatted |
| GitHub repository | GitHub README, contribution guide | Works within GitHub's light/dark modes |
| Research publications | PDF (print-optimized, light mode) | Scientific paper layout |
| Social media | Static images, no animation | LinkedIn posts, Twitter/X cards |
| Conference slides | Presentation slides | Dark mode preferred for conference presentations |
| Press materials | PDF and web | Press release, media kit |

---

## 8. Review and Approval Process

**Step 1:** Designer provides initial concepts (3 directions) covering: logo exploration and one sample data screen per direction

**Step 2:** Review with Jason (founder). Narrow to 1-2 directions with specific feedback.

**Step 3:** Designer develops chosen direction to full system (logo + colors + typography + 3 sample screens)

**Step 4:** Final review and approval. Any significant changes require a new review round.

**Step 5:** Designer delivers all files in: SVG, PNG (retina), PDF, web-optimized versions. Fonts licensed for web and print use.

**Timeline target:** Complete Phase 1 deliverables within 6 weeks of brief delivery. Budget: $2,500-$5,000 for a designer who works with technical organizations. This is a non-profit rate — brief clearly for the mission and the audience.

---

*Related: 05_Logo_Design_Brief.md | 06_Color_Palette_and_Typography.md | 10_Brand_Guidelines_Document.md*
