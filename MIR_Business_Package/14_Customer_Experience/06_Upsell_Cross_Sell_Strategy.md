# Expanded Access and Deeper Engagement Strategy

**Organization:** Model Incident Registry (MIR)
**Document:** 14-06 Expanded Access and Deeper Engagement Strategy
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [How MIR Thinks About This](#1-how-mir-thinks-about-this)
2. [Upgrade Paths by Segment](#2-upgrade-paths-by-segment)
   - [Free Developer to Enterprise Team](#21-free-developer-to-enterprise-team)
   - [Enterprise Standard to Enterprise Premium](#22-enterprise-standard-to-enterprise-premium)
   - [Enterprise to Intelligence Reports](#23-enterprise-to-intelligence-reports)
   - [One-Time Report Buyer to Annual Subscriber](#24-one-time-report-buyer-to-annual-subscriber)
   - [Provider Partnership Tier Expansion](#25-provider-partnership-tier-expansion)
3. [Trigger Signal Definitions](#3-trigger-signal-definitions)
4. [Pricing Psychology for a Non-Profit](#4-pricing-psychology-for-a-non-profit)
5. [Conversion Metrics and Targets](#5-conversion-metrics-and-targets)
6. [Anti-Patterns: What MIR Must Never Do](#6-anti-patterns-what-mir-must-never-do)
7. [Outreach Playbook](#7-outreach-playbook)
8. [Cross-References](#8-cross-references)

---

## 1. How MIR Thinks About This

The word "upsell" doesn't fit here. Upselling implies you found someone comfortable and pushed them toward spending more money. That's not what's happening when MIR offers deeper access to a team that's already contributing incidents.

The right framing is expanded access. A developer who's been submitting reports for three months and whose company just ran MIR in their CI pipeline has grown past what the free tier can support. They're not being sold to. They're being shown a door that's already relevant to them.

This matters because the tone of every upgrade conversation depends on it. If the BD team treats expansion conversations like sales calls, they'll alienate the exact users MIR needs most: the technical community that keeps the registry credible. If they treat these conversations as genuine check-ins ("hey, we noticed your team is using this heavily, here's what we built for teams like yours"), the conversion rate goes up and the relationship gets stronger.

There's also a real funding dimension. MIR's paid tiers directly fund the public mission. Every enterprise team that pays for a Professional subscription is subsidizing the free CLI for individual developers. That story is worth telling honestly, because many of MIR's users actually care about it.

Consumer Reports has run on a membership model for 80+ years. MITRE runs on government and enterprise contracts while keeping CVE free. These are the reference models. Paid tiers add depth and service. The core data stays free. No exceptions.

---

## 2. Upgrade Paths by Segment

### 2.1 Free Developer to Enterprise Team

This is the highest-volume expansion path. Most enterprise teams start because one or two developers discovered MIR individually, found it useful, and started using it without telling anyone. Then the usage spreads organically.

**What triggers this path:**

The clearest signals are organizational, not individual. The same company domain appearing on 10 or more reports in a single month from different users suggests the tool has spread informally. CLI activity in CI/CD pipelines (identifiable because the user-agent string or submission metadata shows automated vs. interactive use) means MIR has moved from personal exploration to team infrastructure. Multiple API key requests from the same email domain over a 60-day window is the strongest signal of all.

None of these signals are intrusive to detect. They're all visible from submission metadata and API logs. No tracking beyond what MIR already does.

**The conversation:**

This should be a short, friendly note. Not a sales pitch. Something like:

> "We noticed your team at [Company] has been active on MIR over the past few months. Five different contributors from your organization have submitted reports, and a couple of those look like they're coming from automated pipelines. We built some team features that might be worth a look: shared dashboards, bulk submission endpoints, export capabilities. Happy to set up a quick call, or just send you the details if that's easier."

The goal of this message isn't to close a deal. It's to start a conversation. The person who receives it is probably a developer, not a procurement officer. They'll be skeptical of anything that feels like a vendor email. Keep it short, be specific about what you noticed (not creepy-specific, just "we can see multiple contributors from your domain"), and make the ask low-stakes.

**What they get at the Team tier ($200/month):**

Shared dashboard showing all submissions from their organization, bulk submission API endpoints, CSV/JSON export, up to 5 team member seats, and 25,000 API calls per month. Community Slack support. No SLA.

Full feature table in `../04_Financial_Package/03_Pricing_Tiers_and_Packages.md`.

**The mission angle:**

Enterprise pricing funds the free tier for individual developers. That's worth saying once, directly, without making it feel like guilt-tripping. Most engineering teams at mission-aligned companies (AI startups, developer tools companies, AI safety-focused orgs) will respond well to this. Large enterprises care less about the mission framing and more about the service level.

**Conversion target:**

2 to 3 percent of organizations with 5 or more individual contributors, measured at 90 days after the trigger signal fires. That translates to roughly 1 conversion per 40 qualifying organizations identified. Year 1 target: 10 to 20 new Team tier customers through this path.

---

### 2.2 Enterprise Standard to Enterprise Premium

This path is about service level, not features. The Professional tier has everything most teams need. The Enterprise tier is for organizations where a 24-hour email SLA isn't fast enough and where compliance requirements demand audit logging and SSO.

**What triggers this path:**

Repeated custom report requests beyond the included analyst hours. API call volume approaching the 100,000/month Professional tier ceiling on a regular basis. Direct requests for SLA guarantees ("we need to know this is 99.9%, not 99.5%"). Mentions of compliance reviews, SOC 2, HIPAA, or similar. A new team member joining who has "governance" or "compliance" in their title.

Any inbound request for a feature that's only on the Enterprise tier (SSO, audit logging, unlimited users, dedicated Slack channel) is the most direct signal possible.

**The conversation:**

This one can be more direct because the customer is already paying. A check-in during a quarterly review, or in response to a specific request, is the right venue.

> "Based on what you're asking for, you're running into the ceiling of the Professional tier. The Enterprise tier gets you [specific thing they asked about], plus dedicated Slack support and the higher SLA. Given your team size and the compliance review you mentioned, it's probably worth a look. The jump is from $750 to $2,500/month, so about 3x, but it includes unlimited users which matters if you're expanding."

The price jump from Professional ($750/month) to Enterprise ($2,500/month) is significant. Don't hide it. Customers who need Enterprise will pay it if the value is clear. Customers who don't need it will appreciate the honesty and stay on Professional without resentment.

**Conversion target:**

15 to 20 percent of Professional customers who generate 3 or more custom report requests in a quarter, or who directly request an Enterprise-only feature. Measured at 60 days after the trigger. Year 2 target: 10 to 15 Professional-to-Enterprise conversions.

---

### 2.3 Enterprise to Intelligence Reports

Intelligence reports are a separate product. They're not an add-on to the API subscription. They're for a different job: not "monitor our usage of AI tools" but "help us decide which AI models to use and how to think about the space."

This path is less common but higher value. A single intelligence report purchase is $5,000 to $15,000 depending on scope. An annual intelligence subscription is $40,000 to $60,000 per year. These are decisions made by strategy and leadership teams, not engineering teams, even though the engineering team might surface the need.

**What triggers this path:**

Questions about broader model trends ("what are you seeing across providers, not just our submissions"). Requests for data that goes beyond their own usage ("can we get the industry benchmark data?"). Explicit mentions of model selection, vendor evaluation, or AI strategy reviews. Someone on their team attending a MIR event or reading a published MIR report and asking about getting more.

**The conversation:**

This one often starts with the technical contact and needs to end with a strategic buyer. The BD team's job is to help the technical contact make the internal case.

> "That's actually a separate product we offer. Our intelligence reports compile incident patterns across all models and providers, with trend analysis and model comparison data. It sounds like what you're trying to answer is less about monitoring your own usage and more about which direction the market is moving. Is there someone on your strategy or procurement side who owns that kind of evaluation?"

The key is not to try to close this with the engineering contact. They can be a champion, but they're not the buyer.

**Full Intelligence Report product details:** `07_Intelligence_Report_Buyer_Journey.md`

**Conversion target:**

5 to 8 percent of Enterprise API customers generating broad-trend questions over a 6-month window. Year 2 target: 3 to 5 Enterprise-to-Intelligence-Report conversions. Year 3 target: 8 to 12.

---

### 2.4 One-Time Report Buyer to Annual Subscriber

Some organizations will buy a single intelligence report without any prior relationship with MIR. A procurement team running a vendor evaluation, a VC firm doing due diligence on AI companies, a law firm tracking AI regulation. They find the report, buy it, use it, and that's the relationship unless someone follows up.

**The follow-up cadence:**

Day 0: Order confirmation. Straightforward, no upsell.
Day 7: Delivery receipt and short check-in. "Let us know if you have questions about anything in the report."
Day 30: One genuine follow-up. "How was the report useful? We're working on the Q3 edition now. Happy to share a preview section if it's relevant to what you were looking at."
Day 60: If no response, one more note about the annual subscription with a specific discount offer, then stop.

No more than 3 outbound touches total. After that, let the annual renewal prompt do the work.

**The offer:**

Annual intelligence subscription covers all quarterly reports plus monthly data briefs plus historical data access. Priced at a discount vs. buying reports individually. If the single report cost $8,000, the annual subscription at $40,000 is 5 reports effectively "free" compared to individual purchase pricing, assuming they'd buy 4 per year otherwise.

Frame it around the historical data access, which is genuinely valuable and not available any other way. A single report gives you Q2 2026. The annual subscription gives you Q2 2026 plus everything back to launch, which is what you need if you're doing trend analysis.

**Conversion target:**

10 to 15 percent of one-time report buyers converting to annual within 90 days of first purchase. This is a realistic target given that anyone who bought a single report has already demonstrated willingness to pay and relevance of the product.

---

### 2.5 Provider Partnership Tier Expansion

AI model providers (Anthropic, OpenAI, Google DeepMind, Mistral, Cohere, and others) have a distinct expansion path because their relationship with MIR is structurally different from enterprise API customers. They're both buyers of data and subjects of that data. That creates interesting dynamics.

**The tier structure:**

Basic access to incidents about their models is free and part of the public mission. Providers can always see what's been reported about them. That's not negotiable. The paid tiers add services on top of that foundation.

**Standard Partnership ($75,000/year):**
Early access to quarterly reports before public release. Monthly incident exports with detailed taxonomy. Methodology consultations (understanding how MIR classifies incidents). Provider dashboard with trend visualization specific to their models. See `../04_Financial_Package/03_Pricing_Tiers_and_Packages.md` for the full feature breakdown.

**Premium Partnership ($200,000/year):**
Custom benchmarking against anonymized peer data. Priority response window when a new incident pattern affecting their models emerges. Co-branded research opportunities (where MIR and the provider publish joint analysis). Dedicated data feed for CI/CD integration.

**Certification Program (custom pricing, typically $50,000 to $150,000/year):**
The "MIR Certified" designation for models that meet defined quality thresholds. This is the highest-value offering for providers because it's external validation they can use in marketing. It's also the most sensitive offering because it creates the appearance of paid endorsement. The certification methodology must be fully public, the evaluation process must be independent, and the badge must be clearly time-limited with defined renewal criteria. Providers pay for the audit process, not the badge. The badge is only awarded if the model actually qualifies.

**What triggers tier expansion for providers:**

Requesting information about getting incidents classified differently is a yellow flag, not an expansion signal. Genuine expansion signals: asking about faster data access, requesting custom reports beyond what their current tier includes, asking questions about the certification program, growing from one model family to multiple.

**Conversion target:**

Provider tier expansion is long-cycle. Expect 6 to 12 months from first tier to second tier. Year 1 is about getting 1 to 2 providers into any paid tier. Year 2 target: 2 to 3 provider tier upgrades across the existing base.

**Provider partnership details:** `08_Provider_Relationship_Framework.md`

---

## 3. Trigger Signal Definitions

This section defines the specific behavioral signals that should route into the expansion workflow. These are observable from existing data, no additional tracking required.

**Organization footprint signals (Free to Team):**

- 3 or more unique user email addresses from the same domain submitting reports in a 30-day window
- Any submission metadata indicating automated/CI environment (non-interactive session, headless CLI flags)
- 2 or more API key requests from the same domain within 60 days
- Free tier API limit (1,000 calls/month) hit for 2 consecutive months by the same account

**Service ceiling signals (Team to Professional, or Professional to Enterprise):**

- API call volume exceeding 80% of tier limit for 2 consecutive months
- Private incident tracking exceeding 80% of monthly limit for 2 consecutive months
- 3 or more requests to BD or support for analyst time beyond what's included
- Any inbound request for a feature exclusive to the next tier up
- Any mention of compliance, audit, SOC 2, HIPAA, FedRAMP in support tickets or sales conversations

**Intelligence signals (Enterprise to Reports):**

- Any question directed to support or BD about cross-provider trends
- Any explicit mention of "model selection," "vendor evaluation," or "AI strategy"
- Any request for data beyond the account's own submissions
- Executive-level contact (VP/Director/C-suite) engaging with MIR content or attending events

**Report-to-subscription signals:**

- Single report purchase with company domain matching Fortune 1000, consulting firm, law firm, or VC/PE firm
- Follow-up question after report delivery indicating active use
- Second report inquiry within 90 days of first purchase

All signals should be logged in the CRM with the trigger type and date. The BD team reviews the trigger queue weekly. See `../08_Sales_Strategy/06_CRM_Setup_and_Workflow.md` for how these route in the CRM.

---

## 4. Pricing Psychology for a Non-Profit

Getting the framing right matters more than the specific price points. MIR's pricing conversations fail when they feel like any other SaaS vendor pushing upgrades. They succeed when they're honest about what money does and what it's for.

**What's always free:**

The public registry. The CLI tool. All submitted incidents. Basic read-only API access. The ability to search, export, and use public data. This is the mission and it doesn't cost anything to access. Saying this clearly and early in every conversation removes the suspicion that MIR is going to eventually lock down the public data.

**What costs money, and why:**

Team features cost money because they require infrastructure, support staff, and engineering work. Intelligence reports cost money because they require analyst time, data science work, and writing. Provider partnerships cost money because they include dedicated staff time, faster data processing, and custom deliverables. These aren't artificial paywalls. They're real services with real costs.

**The mission link:**

"Your subscription funds independent AI accountability" is true and it's worth saying. But say it once, at the right moment, not as a guilt trip. The right moment is when a customer is close to a decision and the mission resonates with their organization's values. Engineers at AI safety companies will care. Procurement officers at Fortune 500 banks probably won't and don't need to.

**Reference models worth citing:**

Consumer Reports has been trusted for 80+ years precisely because it's member-funded and doesn't take advertising. MITRE keeps CVE free while running on government and enterprise contracts. These models prove that independence and sustainability can coexist. MIR is following an established playbook, not inventing a new one.

**Transparency commitment:**

MIR should publish an annual breakdown of where revenue comes from: what percentage is enterprise API subscriptions, what percentage is data licensing, what percentage is grants, what percentage is research partnerships. This isn't required, but it builds trust and it's the kind of thing that differentiates a genuine mission-driven org from one that just claims to be mission-driven.

---

## 5. Conversion Metrics and Targets

These targets are conservative for Year 1, more aggressive by Year 3. The registry needs critical mass before expansion conversations make sense at scale.

**Year 1:**

| Path | Qualifying Events | Target Conversion | Resulting Customers |
|------|-------------------|-------------------|---------------------|
| Free to Team | ~400 orgs with 5+ contributors | 2.5% | 10 |
| Team to Professional | ~10 Team customers | 20% | 2 |
| Professional to Enterprise | ~2 Professional customers | 0% (not enough base) | 0 |
| One-time report to annual | ~10 report buyers | 10% | 1 |
| Provider tier upgrade | 1-2 providers in any tier | 0% (too early) | 0 |

**Year 2:**

| Path | Qualifying Events | Target Conversion | Resulting Customers |
|------|-------------------|-------------------|---------------------|
| Free to Team | ~2,000 orgs with 5+ contributors | 2.5% | 50 |
| Team to Professional | ~60 Team customers | 20% | 12 |
| Professional to Enterprise | ~12 Professional customers | 17% | 2 |
| Enterprise to Reports | ~2 Enterprise customers | 10% | 0-1 |
| One-time report to annual | ~30 report buyers | 13% | 4 |
| Provider tier upgrade | 3-5 providers in Standard | 20% | 1 |

**Year 3:**

| Path | Qualifying Events | Target Conversion | Resulting Customers |
|------|-------------------|-------------------|---------------------|
| Free to Team | ~8,000 orgs with 5+ contributors | 2.5% | 200 |
| Team to Professional | ~250 Team customers | 20% | 50 |
| Professional to Enterprise | ~50 Professional customers | 20% | 10 |
| Enterprise to Reports | ~10 Enterprise customers | 15% | 2 |
| One-time report to annual | ~80 report buyers | 15% | 12 |
| Provider tier upgrade | 5-8 providers across tiers | 25% | 2 |

**Key leading indicators to track weekly:**

Organizations generating 3+ trigger signals without being in the expansion workflow (this represents expansion opportunities that are being missed). Time from trigger signal to first outreach (target: under 7 days). Time from first outreach to first response (this is a quality signal for outreach messaging). Time from first response to tier change decision (indicates deal complexity and objection patterns).

Full KPI definitions and tracking methodology: `../15_Metrics_and_Reporting/01_KPI_Dashboard_Design.md`

---

## 6. Anti-Patterns: What MIR Must Never Do

These aren't guidelines. They're hard limits. Violating any of them would damage the thing that makes MIR worth paying for in the first place: its independence and credibility.

**Never gate critical safety data.**

If an organization is using a model with a known, high-severity incident pattern, that information is public. It doesn't get held back for paid subscribers. Any scenario where a free-tier user can't access incident data that affects their safety decisions is a scenario where MIR has failed its mission. The paid tiers add depth and convenience. They don't restrict safety information.

**Never pressure individual developers to pay.**

An individual developer who's been submitting incidents for a year is a community member, not a sales target. They get the same access they've always had. They get thanked, not pitched. If they want to upgrade because their team grew, they'll ask. If they don't ask, leave it alone.

**Never let a paid provider influence editorial decisions.**

This one needs to be structural, not just cultural. Providers should not have access to incident classification workflows. They should not be able to request that specific incidents be reviewed or reclassified through any channel that isn't public. The vendor response feature (where providers can submit official responses to incidents about their models) is the full extent of provider influence on the public record, and those responses are clearly labeled as vendor-submitted.

This doesn't mean MIR can't fix classification errors. It means that the process for flagging and correcting errors must be the same regardless of who's asking.

**Never create tiered access to incidents by provider.**

Every incident in the public registry is equally visible to everyone. There's no scenario where Anthropic gets to see incidents about OpenAI before they're public, or vice versa. Provider-specific data in the paid data licensing tiers is the provider's own incident data plus anonymized aggregate benchmarking. It's not preferential access to competitor information.

**Never make free users feel like second-class citizens.**

The product experience for a free-tier user should be excellent. The free CLI should work well. The public registry search should be fast and useful. Community support channels should be active and helpful. If MIR treats free users like a problem to be converted, the community will notice, and the community is the registry.

---

## 7. Outreach Playbook

The following templates are starting points. BD team should adapt them based on what they know about the specific account.

**Template A: Free-to-Team outreach (multi-user signal)**

Subject: Your team at [Company] on MIR

> Hi [Name],
>
> I noticed a few of your colleagues have been submitting incidents to MIR over the past couple months. Looks like it's spread organically, which is great to see.
>
> We built some team features that might be useful once you hit a certain level of activity: shared dashboards, bulk submission endpoints, export capabilities. It's $200/month and goes toward keeping the free tier running for individual developers.
>
> Happy to set up a quick call if you're curious, or just send you the details. Either way, thanks for contributing to the registry.
>
> [Name]

**Template B: Professional-to-Enterprise outreach (feature request signal)**

Subject: Re: [their request]

> Hey [Name],
>
> That feature ([specific thing they asked for]) is actually on our Enterprise tier. I know that's a jump from Professional, so let me break down whether it actually makes sense for your situation.
>
> [2-3 sentences about what else they'd get that's relevant to their use case.]
>
> Worth a 20-minute call to walk through it? Or I can just send you the comparison doc if that's easier.

**Template C: One-time report follow-up (30 days post-delivery)**

Subject: How was the [Q2 2026] report?

> Hi [Name],
>
> It's been about a month since we delivered the [report name]. Wanted to check in and see if it was useful for what you were working on.
>
> We're finishing the Q3 edition now, and there are a couple of sections that might be particularly relevant given your focus on [area from original purchase context]. Happy to share a preview if you're interested.
>
> Also worth mentioning: we do offer an annual subscription that covers all four quarterly reports plus monthly data briefs and historical data access. If you're going to end up buying multiple reports anyway, the math usually works out. Not a push, just flagging it since a few one-time buyers have asked about it.

---

## 8. Cross-References

**Within this folder (14_Customer_Experience):**

- `01_Customer_Journey_Map.md` - Full funnel view of how users move from awareness to active contributor to paying customer
- `02_Onboarding_Experience.md` - First 30 days after CLI install and after paid tier activation
- `03_Support_Tier_Definitions.md` - What support level each tier gets and how to staff it
- `04_Community_Building_Strategy.md` - The free developer community that feeds the expansion pipeline
- `05_Retention_and_Churn_Prevention.md` - What to do when expansion customers show churn signals
- `07_Intelligence_Report_Buyer_Journey.md` - Dedicated playbook for the report buyer segment
- `08_Provider_Relationship_Framework.md` - Full provider partnership lifecycle from first conversation to Premium tier

**Other sections:**

- **Pricing tier details:** `../04_Financial_Package/03_Pricing_Tiers_and_Packages.md`
- **Revenue model:** `../04_Financial_Package/02_Revenue_Model_Detail.md`
- **Sales pipeline stages:** `../08_Sales_Strategy/02_Sales_Process_and_Pipeline.md`
- **CRM workflow:** `../08_Sales_Strategy/06_CRM_Setup_and_Workflow.md`
- **KPI tracking:** `../15_Metrics_and_Reporting/01_KPI_Dashboard_Design.md`
- **Mission and values (for framing conversations):** `../01_Foundation/02_Mission_Vision_Values.md`

---

*Document prepared by: Jason (Founder/CTO)*
*Review cycle: Quarterly, or when pricing tiers change*
*Status: Working draft, pre-launch*
