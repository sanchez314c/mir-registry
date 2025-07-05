# MIR — Model Incident Registry
## Logo Design Brief

**Document:** 05_Logo_Design_Brief.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Brief Summary](#1-brief-summary)
2. [What the Logo Must Do](#2-what-the-logo-must-do)
3. [Design Directions to Explore](#3-design-directions-to-explore)
4. [Typography Approach](#4-typography-approach)
5. [Symbol Exploration](#5-symbol-exploration)
6. [What the Logo Must Not Do](#6-what-the-logo-must-not-do)
7. [Logo Variations Required](#7-logo-variations-required)
8. [Evaluation Criteria](#8-evaluation-criteria)

---

## 1. Brief Summary

MIR (Model Incident Registry) needs a wordmark or combined logo (symbol + wordmark) that communicates technical authority, institutional independence, and permanence. The primary presentation is dark mode (light mark on dark background).

The name "MIR" is three uppercase letters. The full name "Model Incident Registry" may appear as a subtitle in some contexts but the primary mark is the abbreviation.

Note: MIR is also the Russian word for both "world" and "peace," and the name of the Russian space station. These connotations are incidental but not problematic. The designer does not need to engage with them or avoid them.

---

## 2. What the Logo Must Do

**Work at small sizes.** The logo appears in favicons (16px), GitHub profile images, CLI output formatting, and social avatars. It must be readable and recognizable at 16px square.

**Work in both dark and light contexts.** Primary use is dark mode. Secondary use in print documents and formal materials is light mode (dark mark on light background).

**Look credible without looking corporate.** This is a non-profit that technical people need to trust. "Credible" here means: not trendy, not generic, not startup-ish. It should look like it was designed once, well, and will stay this way for 20 years.

**Stand alone without the tagline.** The three-letter mark "MIR" should be distinctive enough to function as a standalone identifier. You shouldn't need to see the full name to recognize it over time.

**Avoid AI cliches.** No neural network nodes, no brain shapes, no abstract glowing spheres of digital potential. MIR is about real incident data, not the promise of AI.

---

## 3. Design Directions to Explore

The designer should propose at least two of these three directions as initial concepts:

### Direction 1: Strong Wordmark Only

The three letters M-I-R, treated typographically to be distinctive. Potential treatments:
- A custom or heavily modified letterform — particularly the "I" as a vertical bar or data marker
- Tight tracking with a deliberate grid
- A subtle interruption or mark within one letter (a dot, a slash, a break) that suggests "incident" or "report" without being literal
- Monospace or terminal-adjacent typography that signals developer tooling

This direction bets on typography being distinctive enough without a separate symbol. Works well for organizations that develop strong text-mark recognition over time (IBM, MITRE).

### Direction 2: Symbol + Wordmark

A minimal symbol paired with the MIR wordmark. Symbol concepts to explore:

**The register mark / logbook:** A small grid or form structure — the idea of a record being entered. Not a table or spreadsheet (too literal), but a minimal abstraction of a structured record.

**The incident marker:** Like a pin or a flag on a data trace — a minimal, geometric representation of something being marked for attention. Think: a vertical line with a small marker at the top, set against or integrated with the letterform.

**The break or interruption:** A continuous element that has a defined break in it — symbolizing a failure or anomaly in an otherwise continuous system. This could be a line with a gap, a circle with a missing segment, or a data trace with a clear discontinuity.

**The registry mark:** A simple geometric that suggests cataloging — a few stacked horizontal lines, a grid of dots, an orderly arrangement that implies structure and record-keeping.

Avoid: eyes, magnifying glasses, shields, robot icons, brain shapes, lightbulbs.

### Direction 3: Typographic Mark with Structural Accent

The wordmark "MIR" treated with a strong baseline, underline, or structural element that grounds it and gives it weight. The structural element is functional (creates visual stability) not decorative (doesn't just look nice for no reason).

Examples of this approach: the horizontal bar in FactSet's logo, the structural lines in Bloomberg's identity when it was most functional.

---

## 4. Typography Approach

### For the Wordmark

Explore typefaces in these categories:

**Geometric sans-serif, slightly technical:** Typefaces like Euclid Circular, Neue Haas Grotesk, or similar — clean, geometric, confident without being casual. Look for something with optical character that reads as purposeful rather than friendly.

**Monospace or mono-inspired:** Using a monospace typeface (or a typeface that references monospace conventions) directly for the wordmark ties MIR visually to the CLI and terminal contexts where developers spend time. This is higher risk (can look too casual) but if executed well, is very distinctive.

**Custom letterforms:** If the designer has the capability, a custom ligature or modification to a base typeface can make MIR's wordmark distinctive without the cost of a fully custom typeface.

### For Supporting Typography

The logo system includes guidance for supporting typography. See 06_Color_Palette_and_Typography.md for the full type system. The wordmark typeface should be compatible with the system type choices.

---

## 5. Symbol Exploration

If pursuing Direction 2, the symbol should meet these criteria:

**Reads at 16px.** Test the symbol at favicon size before committing. Many symbols that look good at 300px look like a smudge at 16px.

**Has geometric precision.** Organic or hand-drawn symbol styles are not appropriate for MIR. Clean geometry on a visible grid.

**Doesn't require color to work.** The symbol should be recognizable in a single color. Color adds to it; color isn't required for it.

**Has at least one meaning that connects to what MIR does.** The symbol doesn't need to be literal (a broken robot would be literal). But it should have at least one interpretive reading that connects to structured incident recording, measurement, or anomaly detection.

**Isn't taken.** Check that the symbol doesn't look like the logo of a major existing organization, especially in tech and security. Logos that could be confused with CISA, NIST, IEEE, or any major AI company are out.

---

## 6. What the Logo Must Not Do

**Look like a security company logo.** Shields, locks, and "protection" imagery position MIR as a security tool, which it isn't. We document model behavior failures; we don't protect against them.

**Look like an AI company logo.** Abstract orbiting shapes, neural-inspired geometries, and gradient spheres are the visual language of AI companies. MIR is not an AI company; it measures AI companies.

**Use gradients as a core element.** Gradients in logos look current in 2026 and dated in 2030. The logo should not rely on gradient for its identity.

**Be playful or friendly.** No rounded-corner excess, no warm color associations, no visual puns or humor. This is a serious technical institution.

**Be hard to reproduce in one color.** The logo will appear in black on white paper, in white on dark terminals, in a single color on conference badges. It must work in one color.

**Require a large size to be readable.** If the logo requires 150px or more to be legible, it fails the use-case test.

---

## 7. Logo Variations Required

The following variations are needed as deliverables:

| Variation | Use Case |
|---|---|
| Primary (dark bg, full color) | Website header, presentations, primary brand usage |
| Reversed (light bg, full color) | Print documents, formal reports, email header |
| Monochrome dark (white on dark) | Watermarks, single-color print on dark |
| Monochrome light (black on light) | Grayscale print, fax, single-color contexts |
| Symbol only (square) | Favicon, social avatar, app icon, GitHub profile |
| Horizontal lockup (symbol + wordmark) | Website, documents |
| Vertical stacked (symbol above wordmark) | Square social cards, badge |
| Wordmark only (no symbol) | Contexts where symbol would be too small |

All variations delivered in: SVG (vector, infinitely scalable), PNG at 1x and 2x (72dpi web and 144dpi retina), PDF (print-ready).

---

## 8. Evaluation Criteria

Final logo selection is evaluated against:

1. **Small-size test:** Does it read at 16px favicon size? 32px? 64px?
2. **Dark/light test:** Does it work on both dark and light backgrounds without modification?
3. **One-color test:** Does it work in a single color (black or white)?
4. **Distinctiveness test:** Could you pick MIR's logo out of a lineup of 20 tech organization logos?
5. **Credibility test:** Would a skeptical senior engineer, shown this logo, consider MIR a credible technical institution?
6. **Longevity test:** Will this look appropriate and non-dated in 2035?
7. **AI-cliche test:** Does it look like every other AI company logo from 2022-2026?

A logo that passes all seven tests is the right logo.

---

*Related: 04_Visual_Identity_Brief.md | 06_Color_Palette_and_Typography.md | 10_Brand_Guidelines_Document.md*
