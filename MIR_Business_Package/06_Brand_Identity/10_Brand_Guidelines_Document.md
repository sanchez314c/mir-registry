# MIR — Model Incident Registry
## Brand Guidelines Document

**Document:** 10_Brand_Guidelines_Document.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [How to Use These Guidelines](#1-how-to-use-these-guidelines)
2. [Logo Usage](#2-logo-usage)
3. [Color Usage](#3-color-usage)
4. [Typography Usage](#4-typography-usage)
5. [MIR-ID Formatting](#5-mir-id-formatting)
6. [Severity Badge Treatment](#6-severity-badge-treatment)
7. [Data Presentation](#7-data-presentation)
8. [Photography and Imagery](#8-photography-and-imagery)
9. [Common Violations](#9-common-violations)
10. [File Access and Asset Library](#10-file-access-and-asset-library)

---

## 1. How to Use These Guidelines

These guidelines apply to everyone who creates materials for MIR: the founder, designers, contractors, community contributors, and anyone using MIR's name and visual identity.

The guidelines are not suggestions. Consistent visual identity is how MIR builds recognition and credibility over time. When materials look inconsistent, it signals institutional immaturity — which is the opposite of what MIR needs.

When in doubt: use less. A plain, well-typed document with no attempt at visual design is better than an attempt that breaks the guidelines.

---

## 2. Logo Usage

### The Rules

**Always use the approved logo files.** Never recreate the logo from scratch, approximate the typeface, or redraw the symbol. Get the official SVG files from the asset library.

**Minimum clear space:** The logo must always have clear space around it equal to the height of the capital "M" in the wordmark on all four sides. Nothing — text, images, borders, other logos — enters that clear space.

**Minimum size:**
- Horizontal lockup: 120px wide minimum on screen; 1 inch minimum in print
- Symbol only: 24px minimum on screen; 0.25 inch minimum in print
- If the context doesn't allow these sizes, don't use the logo — use text only

**Approved backgrounds:**
- Dark mode: Logo in white or brand blue on the approved dark backgrounds
- Light mode: Logo in dark charcoal or brand blue on white or light surfaces
- No gradients, photographs, or patterned backgrounds behind the logo

**What you can't do:**
- Don't change the logo colors to anything not specified in the color system
- Don't rotate, skew, stretch, or distort the logo in any dimension
- Don't add drop shadows, glows, or any effects
- Don't add outlines, borders, or boxes around the logo
- Don't put the logo on a background with insufficient contrast
- Don't use the symbol without the wordmark in contexts where MIR is not yet widely recognized (external-facing materials in Year 1-2)
- Don't put the logo next to another logo at equal size — MIR's logo leads, partner logos are secondary
- Don't use outdated versions of the logo

### Logo with Tagline

The tagline ("The public record of how AI actually behaves") is an optional addition to the logo lockup. It appears in a lighter weight, smaller size, below the wordmark. It should only be used:
- On the website homepage hero
- In funder presentations (title slide)
- In the media kit

It's too much copy for most other contexts.

---

## 3. Color Usage

### The Hierarchy

1. Use **Background/Base** and **Background/Surface** for the page and card backgrounds. Don't use the brand blue or semantic colors as large background fills.
2. Use **Text/Primary** and **Text/Secondary** for all body and heading text. Never use the brand blue for body text.
3. Use **Brand/Primary** for interactive elements (links, buttons, active states). Not for decoration.
4. Use **Semantic colors** (severity, status) only for their defined purpose. P1 red is for P1 severity. Not for emphasis, not for alerts about unrelated content.
5. Use **Data visualization colors** only in charts and data displays.

### Contrast Requirements

Before using any color combination:
- Body text on background: minimum 4.5:1 contrast ratio (WCAG 2.1 AA)
- Large text (24px+ or 18.67px+ bold) on background: minimum 3:1 contrast ratio
- Interactive elements that convey state: minimum 3:1 against adjacent colors

Use WebAIM's Contrast Checker or similar tool. Don't trust your eye.

### What Breaks the Color Rules

- Using any color not in the defined palette
- Using brand blue as a large background area
- Using P1 red for anything that isn't P1 severity
- Putting dark text on a dark background
- Creating new semantic color meanings without updating the guidelines

---

## 4. Typography Usage

### The Two Typefaces

**Inter** for all body text, headings, UI labels, and non-technical content.
**JetBrains Mono** for MIR-IDs, CLI commands, code blocks, and technical data fields.

No other typefaces. Not "a similar geometric sans-serif." Not "a mono font that was already on my computer." The specific typefaces, every time.

Both typefaces are free and open-source. They can be downloaded at:
- Inter: rsms.me/inter
- JetBrains Mono: jetbrains.com/lp/mono

For web, both are available from Google Fonts with a simple `<link>` tag.

### Type Hierarchy

Use the type scale in 06_Color_Palette_and_Typography.md. Don't invent new sizes outside the scale. If the scale doesn't have a size that fits your need, use the closest defined size.

H1 → H2 → H3 should step down in sequence. Don't use H1 twice on the same page. Don't skip heading levels (H1 directly to H4).

### What Breaks the Typography Rules

- Using a typeface other than Inter and JetBrains Mono
- Using font weight outside the defined range (400-600; don't use 300 or 700+)
- Centering body paragraphs
- Using all caps for body text or long phrases (data labels at very small sizes are an exception)
- Using red or warning colors for regular text emphasis (bold only)

---

## 5. MIR-ID Formatting

MIR-IDs are the identifiers assigned to each incident in the registry. Format: `MIR-YYYY-NNNNN`

Examples: `MIR-2026-00001`, `MIR-2026-12847`

### Formatting Rules

**In print and web documents:** Use JetBrains Mono, with a very subtle background highlight (the Background/Subtle color from the palette). Example: `MIR-2026-00001`

**In running text:** "Incident `MIR-2026-00001` was classified as a P2 directive violation..." — the MIR-ID in monospace, inline with the running text.

**In data tables:** Monospace, left-aligned, consistent width column.

**In the CLI:** ASCII display, monospace, consistent with terminal output formatting.

**Always:** Include the full ID — year and sequence number. Never truncate to just the sequence number. Never omit the "MIR-" prefix.

---

## 6. Severity Badge Treatment

Severity badges appear in the registry interface, API documentation, publications, and anywhere a P1-P4 classification needs to be communicated visually.

### Standard Badge Format

| Severity | Background | Text | Label |
|---|---|---|---|
| P1 | `#E53935` | White `#FFFFFF` | **P1 CRITICAL** |
| P2 | `#FB8C00` | White `#FFFFFF` | **P2 SIGNIFICANT** |
| P3 | `#FDD835` | Dark `#1A1C1E` | **P3 MODERATE** |
| P4 | `#43A047` | White `#FFFFFF` | **P4 MINOR** |

The badge uses: rounded corners (4px radius), 6px horizontal padding, 3px vertical padding, 11px bold text in Inter (not JetBrains Mono for the badge label).

In contexts where color is not available (print grayscale, accessibility override), severity is communicated by text only: "P1 Critical," "P2 Significant," etc.

### Using Severity Badges

Badges appear next to incident listings, in API response examples, in scorecard sections, and in the CLI output.

Don't use severity colors for purposes other than severity. Don't use the P1 red to highlight something important but non-severity-related.

---

## 7. Data Presentation

MIR publishes a lot of data. Tables, charts, incident counts, model scores, trend lines. There are standards for how this data is presented.

### Tables

- Left-align text columns
- Right-align number columns
- Monospace font for numeric data, IDs, and technical values (Inter for labels)
- Use the defined Border/Default for table grid lines
- Header row: slightly different background (Background/Elevated), label text style (11px, 500 weight, 0.05em tracking)
- Alternate row highlighting: subtle (Background/Subtle vs. Background/Surface), not striped aggressively

### Charts and Graphs

- Use the data visualization palette from 06_Color_Palette_and_Typography.md
- Include axis labels, clearly legible at 12px
- Include a legend for any chart with more than one data series
- Show confidence intervals or sample size when publishing trend analysis
- Don't use 3D charts. Ever. They distort data perception.
- Don't use pie charts for more than 4 categories. Use bar charts.
- Always include the data source and date range in the chart caption

### Citing Data

When publishing findings from the registry: always include the date range of the data, the number of incidents in the sample, and any filtering applied. "Based on 847 incidents submitted between January 1 and March 31, 2026, covering directive violation failure types across 12 model versions."

Don't publish findings without sample size context. Don't use absolute numbers without rate context when rate is more meaningful. "47 incidents" means less than "47 incidents out of 1,247 total, a 3.8% rate."

---

## 8. Photography and Imagery

### What Photography MIR Uses

**Founder headshot:** Professional, simple background, confident. Not a casual selfie.
**Team photos:** If/when MIR has a team, professional photos consistent in style.
**No stock photography of generic people or AI concepts.** The generic person-looking-at-laptop and the swirling-data-sphere are banned. They communicate nothing.

### Illustration and Icons

If illustration is used, it should be:
- Technical and precise (diagrammatic, not decorative)
- Consistent with the monochrome or limited-palette brand
- Functional (explaining something, not decorating)

Icon style: clean, geometric, minimal. No filled illustration-style icons. No emojis in formal materials. A single-weight, clear icon set (Heroicons, Lucide, or similar) for UI and documentation.

---

## 9. Common Violations

These are the most frequent ways the brand gets broken. Check for these in any MIR material before publishing.

**Visual:**
- Logo stretched or recolored
- Third typeface introduced
- Severity colors used for non-severity purposes
- Charts without axis labels or data source
- 3D charts
- Stock photography

**Written:**
- "Leverage," "utilize," "robust," "seamless," "cutting-edge," "comprehensive"
- Em dashes in any external-facing text
- Enthusiasm about AI in general
- Adversarial framing ("exposing," "calling out," "fighting")
- Vague impact claims without specific numbers

**Structural:**
- Publishing findings without sample size or date range
- MIR-IDs not in monospace format
- Tagline used in contexts where it doesn't fit (casual Slack messages, internal docs)

---

## 10. File Access and Asset Library

All approved brand assets are stored at: **[ASSET LIBRARY LOCATION — to be established at brand identity launch]**

The asset library includes:
- All logo variations in SVG, PNG (1x, 2x), and PDF
- Color swatches in ASE (Adobe), CSS custom properties file, and Figma/Sketch color styles
- Type specimen files
- Component kit (Figma)
- Document templates (Google Docs, Microsoft Word, PDF)
- Presentation template (Google Slides, PowerPoint)
- Email header template

Access is provided to anyone working on MIR materials. Request access from Jason or the designated brand manager.

**Current version:** Always use files from the current version folder. Check the version number against this document's header. If they don't match, request updated files before proceeding.

---

*Related: 04_Visual_Identity_Brief.md | 05_Logo_Design_Brief.md | 06_Color_Palette_and_Typography.md | 11_Tone_of_Voice_Guide.md*
