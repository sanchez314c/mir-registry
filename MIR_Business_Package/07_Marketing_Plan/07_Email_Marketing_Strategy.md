# MIR — Model Incident Registry
## Email Marketing Strategy

**Document:** 07_Email_Marketing_Strategy.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Email's Role for MIR](#1-emails-role-for-mir)
2. [List Architecture](#2-list-architecture)
3. [Email Types and Cadence](#3-email-types-and-cadence)
4. [List Building Strategy](#4-list-building-strategy)
5. [Technical Setup](#5-technical-setup)
6. [Email Content Standards](#6-email-content-standards)
7. [Metrics](#7-metrics)

---

## 1. Email's Role for MIR

Email is MIR's highest-trust, most direct communication channel. Unlike social media (algorithm-dependent, noisy) or press (third-party dependent), email delivers directly to people who opted in to hear from MIR.

For a technical non-profit with a small but engaged audience, email is disproportionately valuable. A 500-person email list of AI developers, researchers, and foundation program officers is worth more than 5,000 Twitter followers of a mixed audience.

Email serves three specific functions for MIR:
1. **Research distribution:** Getting Scorecards and major publications directly to people who will read and act on them
2. **Funder relationship maintenance:** Keeping major donors and foundation contacts updated without requiring them to actively seek out MIR content
3. **Community retention:** Keeping engaged developers connected to MIR between their active use periods

Email is not a growth channel for MIR. It's a retention and relationship channel.

---

## 2. List Architecture

MIR maintains two separate email lists from the start:

### List 1: MIR Research and Updates (Public Newsletter)

Open to anyone who wants MIR's research updates. Collected via:
- Website signup form
- CLI README email signup link
- Scorecard PDF download prompt
- Conference business cards

Content: quarterly newsletter, major publication announcements, significant registry milestones

Expected composition: developers, researchers, journalists, policy staff, engaged supporters

Year 1 target: 500 subscribers

### List 2: MIR Stakeholder Communications (Private, Curated)

Manually managed list of: board members, major donors, foundation program officers, strategic partners, advisory council members.

Content: quarterly impact reports, major organizational news, grant updates, board-relevant communications. More personal and direct than the public newsletter.

Not a broadcast newsletter — personal emails from Jason to small groups or individuals, organized through a list for consistency.

Year 1 target: 50-100 people

### What Not to Do

- Don't buy or rent email lists
- Don't add people without explicit opt-in (this violates CAN-SPAM and GDPR)
- Don't combine the public newsletter and stakeholder lists
- Don't send more frequently than the stated cadence without a very good reason

---

## 3. Email Types and Cadence

### Public Newsletter — Quarterly

**Send time:** Within 2 weeks of Scorecard publication (Q1: April, Q2: July, Q3: October, Q4: January)

**Content:**
- Registry statistics (incidents this quarter, total, growth rate)
- Summary of new publications (Scorecard highlights, blog posts)
- Upcoming events (conferences, community calls)
- Community spotlight (contributor recognition with permission)
- One specific finding from the registry data (with a number)
- Brief funding acknowledgment (factual, not promotional)

**Format:** Plain text or minimal HTML. Short. 400-600 words. One clear CTA (usually "read the full Scorecard").

**Subject line examples:**
- "MIR Q1 2026 — 1,247 incidents, first Scorecard, what we learned"
- "MIR Quarterly Update: Registry hits 5,000 incidents"
- "Q2 2026 Model Scorecard is out"

### Major Release Announcements — As Needed

When CLI has a major version release or the registry adds a significant new feature, a brief announcement email to the public list is appropriate. Not more than once per quarter for releases.

Format: Even shorter than the newsletter. 150-250 words. What changed, why it matters, link.

### Research Publication Alerts — As Published

When a Scorecard or significant research publication goes live, a brief announcement to the public list. This is separate from the quarterly newsletter — it's a timely "it's out" notification.

Subject: "MIR Q1 2026 Model Scorecard: Now Published"
Body: 100-150 words with 2-3 key findings and a link.

### Stakeholder Impact Reports — Quarterly (Private)

Personal email from Jason to the stakeholder list covering: organizational progress, grant pipeline updates, what the money has accomplished, what's coming next.

This is more personal than the public newsletter. It includes context that funders and major donors need that doesn't belong in a public communication (grant status, board decisions, upcoming asks).

Format: Personal email, not designed newsletter. From Jason's email. 500-800 words. No template.

---

## 4. List Building Strategy

### Website Signup

A single, clear email signup form on the website. Not a pop-up (intrusive, annoys developers). A well-placed CTA section on the homepage, blog, and Scorecard pages.

Form fields: Email address. That's it. Optional: "What do you use MIR for?" (dropdown: developer, researcher, funder, policy). No first name required — keeps friction low and signals that MIR isn't building a marketing database.

### CLI README

A brief note in the README: "For quarterly research updates and registry milestones, sign up at mirregistry.org/updates." Developers who found value in the CLI are exactly the right audience for the newsletter.

### Scorecard Downloads

If Scorecards are offered as PDF downloads (they should also be web-viewable without a download), an optional email field to receive future Scorecards. Don't require email for download — that's a friction barrier that reduces research use. Make it optional.

### Conference

At any conference appearance, have a signup sheet (paper or QR code to a form) for people who want MIR updates. Follow up within a week with a personal email from Jason.

### What Not to Do

- Don't create an email gate for public registry access
- Don't require email for CLI download
- Don't use dark patterns to collect emails (pre-checked boxes, opt-out rather than opt-in)

---

## 5. Technical Setup

### Email Service Provider

For Year 1, choose a provider that:
- Handles under 1,000 subscribers without cost or minimal cost
- Sends clean, deliverable email (good reputation with ISPs)
- Provides unsubscribe management automatically (CAN-SPAM compliance)
- Doesn't look like a corporate marketing tool to recipients

Recommended for Year 1: **Substack** (free under subscriber threshold, clean format, public-facing, good for newsletters) or **Buttondown** (developer-focused, clean API, markdown-based, minimal).

Not recommended: Mailchimp (fine technically but screams "marketing email"), HubSpot (overkill), Klaviyo (overkill).

### Deliverability

- Set up SPF, DKIM, and DMARC records for mirregistry.org
- Use a subdomain for sending (mail.mirregistry.org) to protect the main domain
- Warm up the sending domain gradually (don't blast 500 emails from a new domain on day 1)
- Monitor bounce rates and unsubscribe rates

### GDPR and CAN-SPAM Compliance

- All subscribers must explicitly opt in (no purchased or scraped lists)
- Every email includes an unsubscribe link
- Unsubscribe requests processed within 10 days (automated with proper setup)
- Privacy policy on the website covers email collection
- For EU subscribers: explicit consent language on the signup form

### List Hygiene

- Remove hard bounces immediately (invalid email addresses)
- Remove soft bounces after 3+ consecutive fails
- Quarterly cleanup of subscribers who haven't opened in 12+ months (with a re-engagement email before removal)

---

## 6. Email Content Standards

Email follows the same tone and voice standards as all MIR content (see 11_Tone_of_Voice_Guide.md). Additional email-specific guidance:

**Subject lines:** Specific and informational. Tell them what's in the email. No: "This quarter's news from MIR!" Yes: "MIR Q1 2026 — 1,247 incidents analyzed, here's what we found."

**Preview text:** Use the preview text field (the line that appears after the subject in most email clients). Make it substantive. Don't leave it blank or let it default to "View in browser."

**From name and address:** From "MIR (Model Incident Registry)" or "Jason from MIR" for the public newsletter. From Jason's name directly for stakeholder emails.

**Plain text:** Always generate a plain text version alongside HTML. Some email clients or preferences only show plain text. MIR's content reads well in plain text.

**Images:** Minimal. If any, include alt text. Don't rely on images to convey essential information — many email clients block images by default.

**One clear CTA per email:** The newsletter should have one primary action ("Read the full Scorecard"). The release announcement should have one action ("Download the CLI"). Don't stack multiple calls to action.

---

## 7. Metrics

Track per email send and monthly:

| Metric | Good Benchmark | Notes |
|---|---|---|
| Open rate | 40%+ | Developer/technical audiences open at higher rates than B2C |
| Click rate | 5-10% | Per email; varies by content type |
| Unsubscribe rate | Under 0.5% per send | Higher means content is misaligned with subscriber expectations |
| Bounce rate | Under 2% | Higher indicates list quality issues |
| List growth rate | 5-10% per month (Year 1) | |

For context: industry average open rates for technology non-profits are around 25-30%. Technical audiences who specifically opted in to a focused newsletter should exceed that. If open rates drop below 30%, the content or cadence needs adjustment.

Don't optimize for opens at the expense of content quality. An open rate of 50% on a 500-person list (250 people reading) is more valuable than 25% on a 5,000-person list (1,250 readers who are less engaged and less aligned with MIR's mission).

---

*Related: 03_Content_Marketing_Strategy.md | 07_PR_and_Media_Relations_Plan.md | 10_Referral_and_Contributor_Recognition.md*
