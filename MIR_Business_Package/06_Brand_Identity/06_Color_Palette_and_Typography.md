# MIR — Model Incident Registry
## Color Palette and Typography

**Document:** 06_Color_Palette_and_Typography.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Color System Overview](#1-color-system-overview)
2. [Dark Mode Palette (Primary)](#2-dark-mode-palette-primary)
3. [Light Mode Palette (Secondary)](#3-light-mode-palette-secondary)
4. [Semantic Colors](#4-semantic-colors)
5. [Data Visualization Palette](#5-data-visualization-palette)
6. [Typography System](#6-typography-system)
7. [Type Scale](#7-type-scale)
8. [Usage Rules](#8-usage-rules)

---

## 1. Color System Overview

MIR's color system is built dark-first. Every color has a dark mode value and a light mode equivalent. The system has three layers:

1. **Base colors:** Background, surface, and text colors that form the neutral foundation
2. **Semantic colors:** Purpose-assigned colors for status, severity, and interactive elements
3. **Data visualization colors:** A separate, accessibility-tested palette for charts and data displays

The palette is deliberately restrained. MIR communicates through data, not through chromatic richness. Fewer colors, used consistently, build recognition faster than a complex palette.

---

## 2. Dark Mode Palette (Primary)

These values are the primary canonical colors. Design for dark first.

### Background Colors

| Name | Hex | Use |
|---|---|---|
| Background/Base | `#0D0F12` | Primary page background |
| Background/Surface | `#141619` | Cards, panels, elevated surfaces |
| Background/Elevated | `#1C1F23` | Modals, dropdowns, tooltips |
| Background/Subtle | `#1E2126` | Code blocks, subtle differentiation |

The background family is a very dark blue-black. Not pure black (`#000`), which looks harsh and cheap on screens. The blue undertone is minimal — it reads as near-black but has depth.

### Text Colors

| Name | Hex | Use |
|---|---|---|
| Text/Primary | `#E8EAED` | Primary body text, headings |
| Text/Secondary | `#9AA0A6` | Secondary text, captions, labels |
| Text/Tertiary | `#5F6368` | Disabled states, placeholder text |
| Text/Inverse | `#0D0F12` | Text on light backgrounds |

### Border Colors

| Name | Hex | Use |
|---|---|---|
| Border/Default | `#2D3035` | Standard dividers and borders |
| Border/Subtle | `#23262B` | Very subtle separators |
| Border/Strong | `#3D4248` | Emphasized borders, focus rings base |

### Brand Color (Dark Mode)

| Name | Hex | Use |
|---|---|---|
| Brand/Primary | `#4A9EE0` | Primary interactive elements, links, active states |
| Brand/Secondary | `#2D7BC0` | Hover state for primary |
| Brand/Subtle | `#1A3A52` | Subtle brand-tinted backgrounds |
| Brand/Inverse | `#FFFFFF` | Brand color on dark brand bg |

The brand blue is a technical, slightly desaturated blue. Not vivid/electric (reads as consumer tech). Not navy (reads as corporate finance). A precise, slightly cold blue that feels like something from a terminal or a data display.

---

## 3. Light Mode Palette (Secondary)

Light mode is used for: print documents, formal reports (PDFs), and as a user-selectable option on the website. Not the default.

### Background Colors

| Name | Hex | Use |
|---|---|---|
| Background/Base | `#FFFFFF` | Primary page background |
| Background/Surface | `#F8F9FA` | Cards, panels |
| Background/Elevated | `#F1F3F4` | Elevated surfaces |
| Background/Subtle | `#EAECEE` | Code blocks, subtle differentiation |

### Text Colors

| Name | Hex | Use |
|---|---|---|
| Text/Primary | `#1A1C1E` | Primary body text |
| Text/Secondary | `#5F6368` | Secondary text |
| Text/Tertiary | `#9AA0A6` | Disabled, placeholder |

### Brand Color (Light Mode)

| Name | Hex | Use |
|---|---|---|
| Brand/Primary | `#1A6DB8` | Primary interactive elements (adjusted for light contrast) |
| Brand/Secondary | `#1558A0` | Hover state |

---

## 4. Semantic Colors

These colors carry meaning across the system. They are consistent between dark and light mode (adjusted for contrast).

### Severity Level Colors

MIR's severity levels (P1-P4) each have an associated color. These appear in the registry interface, API responses, and publications.

| Severity | Dark Mode | Light Mode | Meaning |
|---|---|---|---|
| P1 (Critical) | `#E53935` | `#C62828` | Production system broken |
| P2 (Significant) | `#FB8C00` | `#E65100` | Significant degradation |
| P3 (Moderate) | `#FDD835` | `#F9A825` | Quality concern |
| P4 (Minor) | `#43A047` | `#2E7D32` | Minor deviation |

Accessibility check: All severity colors must meet WCAG 2.1 AA contrast requirements against their respective backgrounds. Test with a contrast checker before finalizing.

### System Status Colors

| Status | Dark Mode | Light Mode | Use |
|---|---|---|---|
| Success | `#43A047` | `#2E7D32` | Successful submission, validation passed |
| Warning | `#FB8C00` | `#E65100` | Incomplete data, potential issue |
| Error | `#E53935` | `#C62828` | Failed submission, validation error |
| Info | `#4A9EE0` | `#1A6DB8` | Informational notice |
| Neutral | `#9AA0A6` | `#5F6368` | Inactive, not applicable |

Note: P1 and Error share the same red. P4 and Success share the same green. This is intentional — severity and status use the same semantic color vocabulary.

---

## 5. Data Visualization Palette

Data visualization colors are selected to be:
- Distinguishable from each other by colorblind users
- Sufficient contrast on both dark and light backgrounds
- Ordered from "warm/alert" to "cool/neutral" in a meaningful way

### Primary Data Palette (6 colors)

| Name | Dark Mode Hex | Light Mode Hex | Use |
|---|---|---|---|
| Data/1 | `#4A9EE0` | `#1A6DB8` | Primary series, MIR brand |
| Data/2 | `#E07C4A` | `#B85A1A` | Secondary series |
| Data/3 | `#43C59E` | `#1E8A6E` | Tertiary series |
| Data/4 | `#9B6FE0` | `#6A3DB8` | Quaternary series |
| Data/5 | `#E0C24A` | `#B89A1A` | Quinary series |
| Data/6 | `#E04A7C` | `#B81A52` | Senary series |

Tested for: deuteranopia, protanopia, tritanopia colorblindness types. All 6 colors remain distinguishable for users with common color vision deficiencies.

### Severity Scale (Continuous)

For heat maps or severity distribution charts, a continuous scale from P4 (green) through P1 (red):

`#43A047` → `#FDD835` → `#FB8C00` → `#E53935`

---

## 6. Typography System

### Typeface Selection

**Primary Typeface: Inter**

Inter is a purpose-designed screen typeface with exceptional legibility at small sizes, strong Unicode coverage, and a technical-professional feel. It's open-source (SIL OFL license), free for any use, and widely supported.

Why Inter:
- Designed specifically for screen rendering
- Neutral without being generic (has more character than system fonts)
- Works well at data-dense sizes (10-12px) and headline sizes
- Widely used in developer tooling and technical products (Figma, Linear, Notion all use Inter or close relatives)
- Zero licensing cost

Alternative if a custom feel is needed: **Neue Haas Grotesk Display** (licensed) or **IBM Plex Sans** (open-source, has a distinct technical character)

**Monospace Typeface: JetBrains Mono**

JetBrains Mono is open-source, designed for code readability, has excellent ligature support, and is widely installed in developer environments. It feels native to the context where developers will see MIR's technical content.

Use for: MIR-IDs (e.g., `MIR-2026-00001`), CLI command display, code blocks, technical data fields, inline code references.

Why JetBrains Mono over others:
- More distinctive than Fira Code (which is everywhere)
- Better screen rendering than Courier New
- Open-source, free to use
- Clear developer association

Alternative: **Fira Code** (also excellent, slightly more common) or **Cascadia Code** (Microsoft-developed, well-crafted)

---

## 7. Type Scale

All sizes in px. Line height in unitless ratio (multiply by font size).

| Role | Size | Weight | Line Height | Tracking | Example |
|---|---|---|---|---|---|
| Display | 48px | 600 | 1.2 | -0.02em | Registry header |
| H1 | 36px | 600 | 1.3 | -0.01em | Page title |
| H2 | 28px | 600 | 1.3 | -0.01em | Section heading |
| H3 | 22px | 600 | 1.4 | 0 | Subsection heading |
| H4 | 18px | 600 | 1.4 | 0 | Card heading |
| H5 | 16px | 500 | 1.5 | 0 | Minor heading |
| H6 | 14px | 500 | 1.5 | 0.01em | Label heading |
| Body/Large | 18px | 400 | 1.6 | 0 | Lead paragraph |
| Body/Default | 16px | 400 | 1.6 | 0 | Standard body |
| Body/Small | 14px | 400 | 1.6 | 0 | Secondary text |
| Caption | 12px | 400 | 1.5 | 0.02em | Captions, footnotes |
| Code/Default | 14px | 400 | 1.7 | 0 | Code blocks |
| Code/Small | 12px | 400 | 1.6 | 0 | Inline code |
| Data/Label | 11px | 500 | 1.4 | 0.05em | Data table headers |
| Data/Value | 14px | 400 | 1.4 | 0 | Data table cells |

### MIR-ID Treatment

MIR-IDs get a specific typographic treatment: monospace font, slightly lighter weight than body text, a subtle background highlight in code style. Example: `MIR-2026-00001`

In HTML: `<code class="mir-id">MIR-2026-00001</code>` with specific styling.

---

## 8. Usage Rules

### Typography

- **Don't center body text.** Left-align everything except the logo lockup and display-size single lines.
- **Don't use more than 2 typefaces.** Inter for everything, JetBrains Mono for technical content. Never mix in a third face.
- **Don't exceed 75 characters per line for body text.** Long lines hurt readability. Use max-width constraints.
- **Don't use color for emphasis in body text.** Bold or weight changes for emphasis. Color is for status and data, not emphasis.

### Color

- **Don't use brand blue for severity indicators.** Brand blue is for interactive elements and links. Severity has its own color vocabulary (P1-P4).
- **Don't use more than 3 colors on a single data visualization.** When showing more than 3 series, check that all are distinguishable and necessary.
- **Don't invert semantic color meanings.** Red always means P1/error/critical. Green always means P4/success. Don't use red for anything positive.
- **Always test new color combinations for contrast.** WCAG 2.1 AA minimum for body text (4.5:1 ratio), AA for large text (3:1 ratio).

---

*Related: 04_Visual_Identity_Brief.md | 05_Logo_Design_Brief.md | 10_Brand_Guidelines_Document.md*
