# MIR | Model Incident Registry
### Donor Update Template
**Classification:** Internal | Template
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

## Table of Contents

1. [Template Overview](#template-overview)
2. [The Monthly Update Template](#the-monthly-update-template)
   - Header Section
   - Key Metrics
   - Wins This Period
   - Challenges and Learnings
   - Impact Story
   - Financial Summary
   - Coming Next Month
   - Asks
   - Team Update
3. [Best Practices for Updates](#best-practices-for-updates)
4. [Quarterly vs Monthly Differences](#quarterly-vs-monthly-differences)

---

## Template Overview

MIR sends updates on two cadences. Major donors (gifts of $25,000 or more) get a monthly update. All donors get a quarterly update. That's it. No exceptions, no "we'll send when we have news" flexibility.

Why it matters: funders who feel informed stay engaged. Funders who feel forgotten don't renew. A short, honest update sent on time builds more trust than a polished annual report sent six months late. The goal isn't to impress, it's to keep donors in the loop so they feel like partners, not ATMs.

Monthly updates should take 15 minutes to read. Quarterly updates can go a bit deeper, 20-25 minutes. Both should feel like a note from a colleague you trust, not a press release.

Reference the metrics dashboard at `05_Traction_Metrics_Dashboard.md` to populate the key metrics table. Reference `04_Financial_Model_Summary.md` and `08_Use_of_Funds_Narrative.md` for the financial summary section.

---

## The Monthly Update Template

> **How to use this:** Copy the section below the divider. Replace all bracketed fields. The example content is filled in as if it's Month 6 of operations (September 2026). Delete this instruction block before sending.

---

---

# MIR | Model Incident Registry
## Monthly Update: September 2026
**Sent to:** Major Donors (Gifts $25K+)
**From:** [Founder Name], Executive Director
**Date:** October 3, 2026

**This month:** CLI downloads hit 5,000 and we published our first Model Quality Report.

---

### Key Metrics

| Metric | August 2026 | September 2026 | 6-Month Target | Status |
|---|---|---|---|---|
| Total submissions | 1,840 | 2,290 | 2,500 by Dec | On track |
| CLI downloads (cumulative) | 3,900 | 5,050 | 5,000 by Dec | **Ahead** |
| API calls (monthly) | 12,400 | 18,700 | 15,000/mo by Dec | **Ahead** |
| Media mentions | 2 | 6 | 4/month avg | **Ahead** |
| Runway (months) | 14 | 13 | 18 by Dec | Behind |

---

### Wins This Period

**We published our first Model Quality Report.** The September report covers three major coding models across 14 task categories, drawing on 2,290 verified submissions. It's live at modelincidentregistry.org/reports and has been cited by two AI safety researchers already. Getting that first report out was a milestone we'd been working toward since day one, and the quality came out better than we expected. Several developers wrote to say they used the data to justify switching models in their CI pipeline.

**CLI downloads crossed 5,000 cumulative, ahead of schedule.** September had our biggest single-month download spike, 1,150 new installs. Most came from two sources: a post on Hacker News that hit the front page on September 12th, and a mention in the Pragmatic Engineer newsletter. We're seeing strong retention, about 60% of users who install the CLI submit at least one incident within the first two weeks.

**We signed a data-sharing MOU with the Center for AI Safety.** This is a non-exclusive, non-commercial agreement. They get access to our anonymized incident dataset for research purposes. We get a credible institutional partner to name in grant applications and press materials. The relationship took four months to close. Worth it.

---

### Challenges and Learnings

Our biggest stumble this month was the v0.4.2 CLI release. We pushed a change to the submission flow on September 8th that introduced a bug affecting Windows users. About 340 users hit an error on submission and got no feedback, just a silent failure. We caught it four days later from a spike in failed API calls. We pushed a hotfix, notified affected users, and got most of them to resubmit. But we lost some submissions permanently and the experience was bad. We're adding integration tests for Windows-specific paths before any future releases.

The runway situation is worth flagging. We're at 13 months, and our December target was 18. Two grant applications we expected to close in Q3 are still pending. One funder pushed their decision to Q1 2027. We're not in danger, but we need to close at least one of the pending applications before December to stay on track. See the financial section for more detail.

---

### Impact Story

A developer named Priya reached out to us on September 19th. She's a senior engineer at a healthcare startup that uses AI coding assistants to generate internal tooling. In August, she started noticing that one of the models they use was occasionally generating SQL queries with subtle logic errors, the kind that pass linting and tests but return wrong results in edge cases.

She installed the MIR CLI, submitted four incidents over two weeks, and then searched our registry to see if others had reported similar patterns. They had. Seven other developers had flagged the same model for the same category of error, all in the previous 60 days. That cluster gave her enough evidence to bring to her CTO. They switched models for that task category and haven't seen the error since.

She sent us a note: "I couldn't have made that case with one incident. The registry gave it weight."

That's the thing we're building. One report is anecdote. A hundred reports with consistent structure is evidence.

---

### Financial Summary

See `04_Financial_Model_Summary.md` for full detail. Summary as of September 30, 2026:

| Item | Amount |
|---|---|
| Cash on hand | $312,000 |
| Monthly burn rate | $24,100 |
| Current runway | 13.0 months |
| Pending grants (not yet closed) | $185,000 |

We expect to close one of the two pending grants in October. If both close, runway extends to 19 months. If neither closes before December, we'll need to accelerate fundraising in Q1 2027. We'll address this directly in the quarterly update.

---

### Coming Next Month

1. Publish October Model Quality Report, expanding coverage to five models (up from three).
2. Launch public API beta. We have 12 organizations on the waitlist. First batch gets access October 15th.
3. Close at least one of the two pending grant applications.
4. Ship v0.5.0 CLI with improved submission UX and Windows integration tests in place.

---

### Asks

We have three specific asks this month.

**Introductions.** We're trying to get in front of two foundations: Mozilla Foundation's Technology Fund and Patrick J. McGovern Foundation. If you have a contact there, a warm intro is worth more than a cold application.

**Amplification.** The Model Quality Report is live. If you're active on LinkedIn or in AI/developer communities, sharing it helps. We don't need a big post, just a signal boost to your network.

**Feedback.** We're redesigning the registry search interface in November. If you've looked at the public registry and found it confusing, we'd love 15 minutes on a call to hear what didn't work.

---

### Team Update

We hired our first part-time community manager, Alex Chen, starting October 1st. Alex comes from the open-source infrastructure space and will focus on developer community engagement and CLI adoption. This was planned in our year-one hiring roadmap.

No other changes.

---

*Thank you for your support. MIR exists because funders like you took a bet on infrastructure that takes time to build. We don't take that lightly.*

*Questions? Reply to this email or schedule time: [calendar link]*

---

---

> **End of template.** Everything above the second divider pair is the sendable update. Everything below is guidance.

---

## Best Practices for Updates

**Keep it under two pages.** If your update is running long, cut the wins section first. Donors don't need every detail, they need the signal. If something genuinely requires more space, link to a document rather than pasting it inline.

**Send on time.** Monthly updates go out in the first week of the following month. Quarterly updates go out within 10 days of quarter end. Late updates signal disorganization. If you're going to be late, send a one-line note saying so and give a new date. Then hit that date.

**Be honest about bad news.** Funders find out eventually. When they find out from you first, with your framing and your plan, they trust you more. When they find out from someone else, or from your silence, trust breaks. The CLI bug story in this template is an example: it happened, it was your fault, here's what you learned.

**Include one human story.** Every update should have one specific person, one specific problem, one specific outcome. It doesn't need to be long. Four short paragraphs is plenty. The Priya story in this template works because it's concrete and it shows why the registry matters to real people, not just to researchers.

**Make asks specific.** "Any support you can offer" is not an ask. "An intro to the Mozilla Foundation Technology Fund contact you mentioned in May" is an ask. Specific asks get responses. Vague asks get polite non-responses.

**Thank donors by name in the quarterly.** Monthly updates go to a small enough group that you can personalize the opening. Quarterly updates go to everyone. Either way, name-checking your major donors in the opening paragraph costs nothing and signals that they're not just names on a list.

**One person owns this.** Don't let the update become a committee document. One person drafts it, one person reviews it, it goes out. If it needs five rounds of edits, it's too long.

---

## Quarterly vs Monthly Differences

Quarterly updates go to your full donor list, not just major donors. They're also the place for more strategic reflection. Here's what's different:

**Deeper financial review.** Monthly updates show a four-line summary. Quarterly updates include a more complete financial picture: actuals vs budget for the quarter, grant pipeline status, any changes to the 18-month model. Reference `04_Financial_Model_Summary.md` and `08_Use_of_Funds_Narrative.md` for the source data.

**Impact assessment.** Don't just report this quarter's numbers, compare them to last quarter and to your original projections. Are you growing at the rate you said you would? If not, explain why and what's changed. Donors who gave based on your original projections deserve to know if those projections were off and by how much.

**Strategic direction check-in.** Once a quarter, take 2-3 paragraphs to zoom out. What have you learned in the past 90 days that changed how you think about the problem or the approach? This is where you can flag a pivot in thinking before it becomes a pivot in action. It builds confidence that you're paying attention.

**Thank-yous.** The quarterly update is where you name every donor, acknowledge any new gifts, and explicitly connect their support to something specific that happened. Not "your support makes our work possible" but "the $15,000 gift from the Schmidt Futures seed fund covered the legal costs of our 501(c)(3) application, which closed in July."

**Format.** Monthly updates work as plain email. Quarterly updates can be a short PDF attachment if your donor base prefers it, but only if you can keep the design clean and the file small. A well-formatted markdown email is often better than a designed PDF that took three hours to produce.

---

*Cross-references: `05_Traction_Metrics_Dashboard.md` (metrics), `04_Financial_Model_Summary.md` (financials), `08_Use_of_Funds_Narrative.md` (funds narrative)*

*Version history: v1.0 March 2026, initial template.*
