# MIR — Model Incident Registry
## SEO Strategy

**Document:** 05_SEO_Strategy.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [SEO Context and Philosophy](#1-seo-context-and-philosophy)
2. [Keyword Strategy](#2-keyword-strategy)
3. [Technical SEO](#3-technical-seo)
4. [Content SEO](#4-content-seo)
5. [Domain Authority Building](#5-domain-authority-building)
6. [Local and Programmatic SEO Opportunities](#6-local-and-programmatic-seo-opportunities)
7. [SEO Metrics](#7-seo-metrics)

---

## 1. SEO Context and Philosophy

SEO for MIR is about being findable when someone searches for something MIR can actually help with. Not about ranking for high-volume keywords to drive mass traffic — MIR's audience is specific, technical, and doesn't find tools through generic search.

The primary SEO value is owning the terms that directly describe what MIR is and does, plus ranking for specific queries that developers and researchers will use when looking for something like MIR.

SEO is a long-term investment. Year 1 builds the technical foundation and content base. Real search ranking comes in Year 2-3 as domain authority grows through backlinks, citations, and consistent content publication.

---

## 2. Keyword Strategy

### Primary Keywords (Own these)

These are the terms MIR should rank first for. Some are new enough that there's minimal existing competition.

| Keyword | Intent | Competition | Priority |
|---|---|---|---|
| "AI model incident registry" | Navigational to new concept | Very low | Highest |
| "AI model failure database" | Informational | Low | Highest |
| "AI incident reporting" | Informational | Low-Medium | High |
| "AI model failure tracking" | Informational | Low | High |
| "model incident registry" | Navigational | Very low | Highest |
| "MIR registry" | Navigational | Very low (until established) | Highest |

For primary keywords: MIR should be the result. These terms don't have established sites occupying them today. Build content and structure to own them from day one.

### Secondary Keywords (Target these)

These have more existing content and competition but are highly relevant.

| Keyword | Intent | Competition | Priority |
|---|---|---|---|
| "AI model failures" | Informational | Medium | High |
| "LLM failures production" | Informational | Low-Medium | High |
| "AI directive violation" | Informational | Low | High |
| "AI model capability degradation" | Informational | Low | High |
| "AI behavior incident taxonomy" | Informational | Very low | High |
| "AI safety incident database" | Informational | Medium | Medium |
| "LLM benchmark vs production" | Informational | Low | Medium |

### Long-Tail Keywords (Blog and documentation SEO)

These are specific queries that blog posts and documentation can rank for:

- "how to report AI model failure"
- "claude code directive violation"
- "gpt-4 failing to follow instructions production"
- "AI model behavior drift between versions"
- "EU AI Act incident reporting requirements"
- "NIST AI RMF incident tracking"
- "how to track AI model quality over time"
- "AI model regression detection"

Long-tail keywords bring smaller but higher-intent traffic. Someone searching "how to report Claude Code directive violation" is exactly MIR's target user.

---

## 3. Technical SEO

### Site Architecture

- Clean URL structure: `/registry`, `/incidents/MIR-2026-00001`, `/taxonomy`, `/scorecards/2026-q1`, `/docs`
- Every page has a unique, descriptive `<title>` tag (not just "MIR" on every page)
- Every page has a unique, relevant `<meta description>` (~155 characters)
- Canonical URLs set for any duplicate content
- Sitemap.xml generated and submitted to Google Search Console
- robots.txt configured to allow indexing of public content and block admin/API endpoints

### Performance

Google uses page speed as a ranking factor. Targets:
- Time to first contentful paint: under 1.5 seconds
- Largest contentful paint: under 2.5 seconds
- Cumulative layout shift: under 0.1

Technical stack should prioritize performance. Server-side rendering or static generation for content pages. No heavy client-side JS rendering for the content pages (registry interface can be client-rendered; blog and docs should be static).

### Schema Markup

Use structured data (JSON-LD) for:
- Organization schema (on homepage): name, URL, logo, social profiles
- Article schema (on blog posts): headline, author, datePublished, description
- Dataset schema (on registry pages): describes the incident database

Dataset schema is especially valuable for researcher discovery and for Google Dataset Search.

### Mobile

Mobile-responsive design is required. Google indexes mobile-first. The site should work well on mobile even though the primary audience uses desktop for technical work.

### HTTPS and Security

HTTPS required from day one. Proper SSL certificate. Security headers (HSTS, CSP, X-Frame-Options). These affect SEO and they're just good practice.

---

## 4. Content SEO

### Content That Earns Rankings

**Landing pages for primary keywords:**
- `/registry` page: Optimized for "AI model incident registry" and related
- `/about` page: Optimized for brand and "what is MIR" queries
- `/taxonomy` page: Optimized for "AI incident taxonomy" and methodology queries
- `/docs/cli` page: Optimized for "AI failure reporting tool" and CLI-related queries

**Blog posts targeting long-tail queries:**

Each blog post should be written to rank for a specific query, not just to be interesting. The query should appear naturally in the title, first paragraph, and throughout the post.

Example: A post titled "Directive Violation: The Most Common AI Model Failure Type in 2026" targets the long-tail queries "directive violation AI" and "AI model directive violation" while also being genuinely useful content.

**Taxonomy pages:**
Each of the 7+ failure types in the taxonomy should have its own page with a full explanation. These pages rank for failure-type-specific queries and link to relevant incidents in the registry.

### Internal Linking

Link generously between related content. Blog posts should link to:
- The specific taxonomy category they discuss
- Related incidents in the registry
- The CLI documentation
- The Scorecard that contains related data

Strong internal linking distributes page authority and helps Google understand content relationships.

### Content Freshness

The registry grows continuously — this is fresh content that Google values. The blog post cadence of 2-3 posts/month builds topical authority over time.

Scorecards published quarterly provide regular, substantial, citable content that earns backlinks from researchers and press.

---

## 5. Domain Authority Building

Domain authority is built through backlinks from credible sources. MIR can earn these through:

**Academic citations:** When researchers cite MIR's taxonomy or Scorecards in academic papers, they often include a link. arXiv preprints frequently link to external sources. These are the highest-quality backlinks possible.

**Press coverage:** Every press article about MIR links to mirregistry.org. Tech journalism backlinks carry significant authority.

**GitHub:** The CLI README links to the website and documentation. GitHub itself is a high-authority domain; links from GitHub to mirregistry.org are valuable.

**Open source directories:** List MIR on Open Source Alternatives, OSINT framework directories, and other open-source discovery platforms.

**Partnership links:** When MIR has formal relationships (fiscal sponsor, academic partners, funder acknowledgments), those organizations may link to MIR from their websites.

**Government/regulatory links:** If MIR's work is referenced in any regulatory document, technical standard, or government publication, those backlinks are extremely high-authority.

The fastest path to domain authority for MIR: publish the first Scorecard, get it into arXiv, and have 3-5 journalists cover it with links. A single Wired article can deliver more SEO value than six months of technical blog posts.

---

## 6. Local and Programmatic SEO Opportunities

### Programmatic Pages

The registry itself is an SEO opportunity. Each incident has its own URL (`/incidents/MIR-2026-00001`). Each model has its own page (`/models/gpt-4o`). If these pages are publicly indexable and have useful content (the incident details, related incidents, model aggregate stats), they can rank for specific long-tail queries like "GPT-4o directive violation production" or "Claude Opus 4.6 capability degradation."

This is programmatic SEO — the database content itself generates hundreds of indexed pages. Requires:
- Public URLs for all incidents (no login required for public incidents)
- Reasonable page templates with proper meta tags
- Enough content per page to be useful (not just stub pages)

This should be planned into the registry architecture from the beginning — retroactively adding SEO structure to a database is much harder than designing for it.

### API Documentation SEO

Developers searching for API documentation often find tools through search. API docs hosted on MIR's domain (docs.mirregistry.org or mirregistry.org/docs) can rank for queries like "AI incident API," "model failure API," and developer-intent queries.

---

## 7. SEO Metrics

Track monthly in Google Search Console and analytics:

| Metric | Year 1 Target | Notes |
|---|---|---|
| Indexed pages | 500+ | Registry pages + blog + docs |
| Organic search traffic | 2,000+ monthly visits | Primarily long-tail |
| "AI model incident registry" ranking | Position 1-3 | Should be achievable quickly with low competition |
| "AI incident reporting" ranking | Position 1-10 | More competitive |
| Backlinks from high-authority domains | 20+ | Press, academic, GitHub, org sites |
| Domain Authority (Ahrefs/Moz) | 20+ | Starts at 0; grows with backlinks |

Year 2 realistic targets: 10,000+ monthly organic visitors, DA 35+, ranking in top 3 for all primary keyword targets.

SEO is compounding. Year 1 plants seeds. Year 2-3 sees the return. Don't expect dramatic organic traffic in the first 6 months — focus on technical foundation, content quality, and backlink-earning publication.

---

*Related: 03_Content_Marketing_Strategy.md | 08_PR_and_Media_Relations_Plan.md | 15_Launch_Campaign_Plan.md*
