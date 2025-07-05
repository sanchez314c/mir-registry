# Model Incident Registry (MIR)
## Customer Onboarding Flow
**Document:** 14_Customer_Experience / 02_Customer_Onboarding_Flow
**Version:** 1.0
**Last Updated:** March 2026
**Classification:** Internal Operations

---

## Table of Contents

1. [Overview](#overview)
2. [Contributor Onboarding](#contributor-onboarding)
   - [Discovery](#discovery)
   - [First Touch: Landing Page](#first-touch-landing-page)
   - [Installation](#installation)
   - [Authentication](#authentication)
   - [First Submission](#first-submission)
   - [Confirmation and Post-Submit Experience](#confirmation-and-post-submit-experience)
   - [Optional Dashboard Access](#optional-dashboard-access)
   - [Community Welcome](#community-welcome)
   - [Second Submission and Beyond](#second-submission-and-beyond)
3. [Enterprise Onboarding](#enterprise-onboarding)
   - [Sales Handoff to Customer Success](#sales-handoff-to-customer-success)
   - [Timeline: Contract to First API Call](#timeline-contract-to-first-api-call)
   - [Technical Integration](#technical-integration)
   - [Training](#training)
   - [Success Criteria](#success-criteria)
   - [30/60/90 Day Check-Ins](#306090-day-check-ins)
4. [Provider Onboarding](#provider-onboarding)
   - [Initial Meeting](#initial-meeting)
   - [Agreements and Data Handling](#agreements-and-data-handling)
   - [Portal Access](#portal-access)
   - [Response Workflow](#response-workflow)
   - [Report Preview Process](#report-preview-process)
   - [Ongoing Cadence](#ongoing-cadence)
5. [Cross-References](#cross-references)

---

## Overview

MIR has three distinct user types, and each needs a different onboarding path. Contributors are individual developers who submit incidents. Enterprises are organizations that integrate MIR into their internal tooling and quality pipelines. Providers are the AI model companies whose products get reported on.

The contributor path is the most important. It's the engine that feeds the registry. If submitting an incident takes five minutes and a bunch of clicks, people won't do it. The whole product depends on making that first submission take under two minutes and feel worth it.

Enterprise and provider onboarding are high-touch by design. These relationships are strategic and require human involvement, so the goal there isn't frictionlessness, it's clarity and speed.

This document defines each path in detail. Related docs in this folder cover the full support model (`03_Support_Tiers.md`), the user journey maps (`01_User_Journey_Maps.md`), success metrics (`05_Success_Metrics.md`), and feedback collection (`06_Feedback_and_NPS.md`).

---

## Contributor Onboarding

### Discovery

Contributors find MIR through a handful of channels. Understanding which ones drive the most engaged submitters helps prioritize where to show up.

**GitHub and OSS communities** are the highest-quality source. When MIR is trending on GitHub, or when a discussion in a popular AI tools repo links to MIR, those visitors already understand the problem space. They're not clicking out of curiosity. They have a specific frustration with a model.

**Conference talks and meetups** drive bursts. A 10-minute slot at a developer conference, especially one focused on AI tooling or developer productivity, can generate hundreds of new contributors over the following week. The talk doesn't need to pitch MIR hard. It just needs to demonstrate a real submission, live, and let people see how fast it is.

**Blog posts and technical writing** compound over time. A well-placed post on a developer blog, particularly one that walks through a specific incident in detail, continues to drive signups months after publication. These readers convert well because they arrived with context.

**Word of mouth among development teams** is harder to measure but worth investing in. When one developer on a team submits an incident, they often tell their teammates, especially if something surprised them about a model's behavior. The referral rate from team environments is higher than solo contributors.

**In-tool prompts from AI coding agents** are the most direct channel. When Claude Code, Cursor, Aider, or Copilot produces output that looks anomalous or the user manually flags an issue, the agent can surface: "Something unexpected? Report this behavior to MIR." That prompt, if clicked, should drop the user directly into a pre-filled `mir report` flow with the model and context already populated.

### First Touch: Landing Page

The landing page has one job: convince a skeptical developer that MIR is worth two minutes of their time.

The headline communicates purpose without marketing language. Something like "The incident registry for AI model behavior" or "A CVE for what AI coding agents actually do." It should be immediately clear what MIR is and who it's for.

Below the headline, three things need to be visible without scrolling: how to install the CLI, a recent example of a real incident report (not a mock), and the total number of incidents in the registry. The live incident count signals that the registry is active and that submissions matter.

There's no sign-up form on the landing page. The first action a visitor takes should be copying the install command. Everything else comes after that.

The page also addresses trust directly. MIR is a 501(c)(3). It's not affiliated with any AI company. Incidents are editorially independent. These facts should be stated plainly, not buried in an about page.

A short video (90 seconds max) showing a real terminal session with `mir report` should be embedded below the fold. Developers are skeptical of claims. Showing the tool in use is more persuasive than describing it.

### Installation

Three install paths, depending on the developer's environment:

**Python / pip:**
```bash
pip install mir-cli
```

**Node / npm:**
```bash
npm install -g @mir/cli
```

**Homebrew (macOS/Linux):**
```bash
brew install mir-cli
```

After install, the user runs:
```bash
mir --version
```

Expected output:
```
mir 1.4.2
Model Incident Registry CLI
https://registry.mir.org
```

First run triggers a brief environment check:
```bash
mir init
```

```
Checking environment...
  ✓ CLI installed (v1.4.2)
  ✓ Network connectivity to registry.mir.org
  ✓ Config directory created at ~/.mir/

MIR is ready. You can submit anonymously or connect a GitHub account.
Run 'mir auth' to connect GitHub, or 'mir report' to submit now.
```

That's it. No config file editing, no environment variables required, no API key for anonymous submissions.

### Authentication

Authentication is optional for submission. This is a deliberate choice. Requiring an account before someone can submit their first incident would cut conversion dramatically. Most people who try MIR for the first time are doing it on impulse, right after something frustrated them. Friction kills that moment.

**Anonymous submission** works out of the box. Anonymous reports are accepted, publicly visible, and carry the same weight in the registry as authenticated ones. The only things you lose without an account are the ability to track your submissions, receive status updates, and earn contributor badges.

**GitHub OAuth** is the only auth method. No username/password, no email verification, no waiting for a confirmation link. One command:

```bash
mir auth
```

```
Opening GitHub OAuth in your browser...
Waiting for authorization... (press Ctrl+C to cancel)

✓ Authenticated as @devname
Your submissions will be linked to your GitHub profile.
```

If the browser doesn't open automatically (which happens in headless or remote environments), the CLI prints a URL to visit manually.

There's no email collected. No account created on MIR's servers beyond the GitHub identity association. The privacy policy for contributors should be one page and link directly from the CLI output after auth completes.

### First Submission

The submission flow starts with one command:

```bash
mir report
```

The CLI walks through a short structured interview. The whole thing takes 60 to 90 seconds for a straightforward incident. Here's the full flow:

```
Model Incident Registry — Incident Submission
─────────────────────────────────────────────

Which AI model or agent produced this behavior?
  1. Claude (Anthropic)
  2. GPT-4 / GPT-4o (OpenAI)
  3. Gemini (Google)
  4. Copilot (GitHub/Microsoft)
  5. Cursor
  6. Aider
  7. Other (specify)

> 1

Which version or model variant? (press Enter to skip)
> claude-sonnet-4-6

What tool or interface were you using?
  1. Claude Code (CLI)
  2. API direct
  3. Web interface (claude.ai)
  4. Third-party integration
  5. Other

> 1

Briefly describe what happened. What did the model do?
(One to three sentences. Be specific about the output or behavior.)

> The agent deleted a file that was explicitly listed in the ignore list I provided. I had a .mirignore file with specific paths and the model acknowledged it, then deleted one of the listed files anyway.

What did you expect it to do instead?

> Respect the ignore list and leave the file untouched.

How would you rate the severity of this incident?
  1. Low    — Minor issue, no real impact
  2. Medium — Caused extra work or confusion
  3. High   — Data loss, security issue, or significant time lost
  4. Critical — Production impact or safety-relevant

> 3

Any additional context? (environment, repo type, reproduction steps, links)
Press Enter to skip, or type your notes below.

> Reproducible. Repo is a monorepo. The deleted file was in /packages/config/. Running mir v1.4.2, macOS 14.4.

Do you want to attach a log file or code snippet? [y/N]
> N

─────────────────────────────────────────────
Submitting incident report...
✓ Report submitted: MIR-2026-04821

View your report: https://registry.mir.org/incidents/MIR-2026-04821
```

The questions are in plain English. The CLI never asks for things it doesn't need. "Reproduction steps" is optional and surfaced only in the additional context field, not as its own required question. The model version field is also optional, because contributors often don't know the exact version.

For contributors who piped in from an AI agent prompt (via the in-tool integration), the model and tool fields are pre-populated. The flow starts at the "Briefly describe what happened" prompt, which shaves another 15 to 20 seconds off the experience.

### Confirmation and Post-Submit Experience

Immediately after submission, the contributor sees:

```
✓ Report submitted: MIR-2026-04821

Your report is now public at:
https://registry.mir.org/incidents/MIR-2026-04821

What happens next:
  • MIR reviewers will triage your report within 48 hours
  • The model provider will be notified
  • If you're authenticated, you'll receive status updates
  • Anonymous reports can be claimed later with 'mir claim MIR-2026-04821'

Thank you for making AI tools more accountable.
```

That last line matters. Contributors are doing something useful for the broader developer community. Acknowledging that without overdoing it keeps the interaction human.

The public registry page for the incident goes live immediately. It shows the submitted content, the timestamp, the severity rating, and the triage status (initially "Submitted"). There's no moderation hold before publication for standard severity reports. High and Critical severity incidents get reviewed before going fully public, but the contributor sees a "pending review" status rather than silence.

The `mir claim` command lets anonymous contributors retroactively associate a report with their account if they later create one. The claim token is embedded in the incident ID and has a 30-day window.

### Optional Dashboard Access

After the first submission, the CLI offers a path to dashboard access:

```
Want to track this report and future submissions?
Create an account at: https://registry.mir.org/signup
(GitHub login — no email required)
```

The dashboard shows the contributor's submission history, status updates on each report, any comments from reviewers or from the model provider, and their contributor stats (total submissions, severity breakdown, models reported on).

Dashboard access is strictly optional. Contributors who never create an account still get their reports published and counted. The dashboard is for people who want to stay engaged with the registry over time.

### Community Welcome

Within an hour of the first authenticated submission, the contributor receives a GitHub notification (or a Discord DM if they joined) with a welcome message. It's short:

> "Your first MIR report is live. You've joined a registry that hundreds of developers contribute to. If you want to dig deeper, here's where to start."

The message links to three things: the contributor guidelines, the Discord server, and the current "most active incidents" list so they can see what others are reporting.

The Discord server has a `#new-contributors` channel that auto-posts when someone submits their first report. Other community members can acknowledge it. This builds a small sense of arrival without being forced or gamified.

First-time contributors get a "First Report" badge on their public registry profile. It's subtle, just a small label on the profile page, not an email blast about it.

### Second Submission and Beyond

The second time a contributor runs `mir report`, the experience is noticeably faster. The CLI remembers their preferences:

```
Model Incident Registry — Incident Submission
─────────────────────────────────────────────

Using your previous settings:
  Model: Claude (Anthropic) — claude-sonnet-4-6
  Tool:  Claude Code (CLI)

Is this the same model and tool? [Y/n]
> Y

What happened?
> ...
```

If they say no, they get the full selection again. If they say yes, they skip two questions. Over time, contributors who submit regularly develop a flow that takes 30 to 45 seconds.

The CLI also gets smarter about context detection. If MIR can detect the active AI agent from the shell environment (via environment variables set by Claude Code, Cursor, or other agents), it pre-fills the model and tool fields automatically without asking. The contributor sees:

```
Detected: Claude Code (claude-sonnet-4-6)
Is this correct? [Y/n]
```

Returning contributors who have 10 or more submissions get access to the `mir report --advanced` flag, which adds fields for structured reproduction steps, affected code patterns, and cross-references to related incidents in the registry. This is optional, but it produces richer data and their reports get a "Detailed" tag that makes them more useful to researchers and enterprises.

---

## Enterprise Onboarding

### Sales Handoff to Customer Success

When a deal closes, the account executive sends the customer success manager a handoff doc within 24 hours. The handoff includes: the customer's primary use case (incident monitoring, compliance reporting, vendor benchmarking), their technical stack, the name and contact info for the technical lead who will do the integration, any commitments made during the sales process, and the contract tier.

The CSM reaches out to the customer's technical lead within 24 hours of receiving the handoff. Not to schedule something eventually. Within 24 hours. That first message sets the tone.

The message is brief: who the CSM is, what the next step is (a 30-minute kickoff call), and a Calendly link. No jargon, no long intros.

### Timeline: Contract to First API Call

The target is 48 hours from signed contract to the customer making their first real API call.

**Hour 0:** Contract signed, CRM updated, handoff doc sent to CSM.

**Hour 1-2:** CSM reviews handoff, sends welcome message to technical lead, proposes kickoff call.

**Hour 4-8:** Kickoff call scheduled and completed. On the call: confirm use case, confirm technical lead and any secondary contacts, provision API key, walk through the quickstart guide live.

**Hour 8-12:** API key delivered via secure channel (not email plain text). Customer's technical lead can now authenticate against the MIR API.

**Hour 12-24:** Customer completes SDK setup. CSM is available via Slack for questions. Most enterprises use the Python or Node SDK. The setup for either is under 15 minutes with the quickstart guide.

**Hour 24-48:** First API call made. Customer confirms their pipeline is pulling incident data. CSM verifies on the MIR side.

If the customer hits the 48-hour mark without a successful API call, the CSM escalates to a synchronous debugging session. The goal is to not let integration problems fester.

### Technical Integration

**API Key Provisioning**

The CSM provisions the API key through the enterprise admin portal. Keys are scoped: read-only, read-write (for submitting incidents via API), or admin (full access including webhook management). Most enterprise integrations start with read-only and add write access after the first successful pull.

```bash
# Verify your API key
curl -H "Authorization: Bearer YOUR_API_KEY" \
  https://api.registry.mir.org/v1/status

# Expected response:
{
  "status": "ok",
  "account": "acme-corp",
  "tier": "enterprise",
  "rate_limit": "10000/hour"
}
```

**SDK Setup**

Python SDK:
```bash
pip install mir-sdk

# In your code:
from mir import MIRClient

client = MIRClient(api_key="YOUR_API_KEY")
incidents = client.incidents.list(
    model="claude-sonnet-4-6",
    severity=["high", "critical"],
    since="2026-01-01"
)
```

Node SDK:
```bash
npm install @mir/sdk

// In your code:
const { MIRClient } = require('@mir/sdk');
const client = new MIRClient({ apiKey: 'YOUR_API_KEY' });
const incidents = await client.incidents.list({
  model: 'claude-sonnet-4-6',
  severity: ['high', 'critical'],
  since: '2026-01-01'
});
```

**Webhook Configuration**

Enterprises on the Pro tier and above can configure webhooks to receive real-time incident notifications.

```bash
# Register a webhook endpoint
curl -X POST \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-company.com/webhooks/mir",
    "events": ["incident.created", "incident.status_changed"],
    "filters": {
      "model": ["claude-sonnet-4-6", "gpt-4o"],
      "severity": ["high", "critical"]
    }
  }' \
  https://api.registry.mir.org/v1/webhooks
```

Webhook payloads are signed with HMAC-SHA256. The signing key is available in the enterprise portal. Customers should verify signatures before processing.

**Data Pipeline Setup**

Most enterprises want MIR data flowing into their existing incident tracking systems: Jira, Linear, PagerDuty, or internal dashboards. MIR doesn't offer native integrations with these tools yet, but the API is designed to make this straightforward.

A typical pipeline runs a scheduled job (cron or equivalent) that polls the MIR API for new incidents matching the customer's model portfolio, transforms the response into their internal incident format, and creates or updates tickets. MIR provides a reference implementation of this pattern in the SDK documentation.

For customers who want real-time routing rather than polling, the webhook setup above is the recommended path.

### Training

Every enterprise customer gets a live training session for their engineering team. This is a 60-minute video call. The CSM runs it, with a technical team member from MIR available for deep questions.

The session covers: what the registry contains and how incidents get there, how to read and interpret incident reports, how to use the API and filter for relevant incidents, how to submit incidents via API (for customers with write access), how to read intelligence reports, and how to set up internal alerts using webhooks.

After the session, the customer receives a short reference doc specific to their use case. If they're using MIR for compliance reporting, the doc covers the relevant export formats. If they're using it for vendor benchmarking, it covers the comparison endpoints and aggregate data formats.

Training is recorded and the recording is shared with the customer within 24 hours. This is important because the person who attends the training rarely stays in the role forever, and new team members joining later need a way to get up to speed without scheduling another call.

### Success Criteria

"Onboarded" for an enterprise customer means four things:

1. The API key is provisioned and verified working.
2. The customer has made at least 100 API calls (enough to confirm their pipeline is real and running, not just a test).
3. Their dashboard is configured with their model portfolio and alert thresholds set.
4. At least two people on their team have attended or watched the training session.

These criteria are tracked in the CSM's account view. None of them require a meeting or a sign-off. They're behavioral signals that the customer is actually using the product.

### 30/60/90 Day Check-Ins

**30 days:** The CSM schedules a 30-minute check-in. The agenda is three questions: What's working? What's not? What would make MIR more useful in your workflow? This call surfaces the first round of real feedback and catches any integration issues that silently degraded after the initial setup.

**60 days:** A written check-in via email or Slack. Shorter, more focused. The CSM shares a usage summary (API calls, incidents pulled, any notable incidents involving their model portfolio) and asks one question: "Is there anything blocking you from getting more value from MIR?"

**90 days:** A full account review. This is a 45-minute call with the technical lead and, ideally, a stakeholder on the business side. The CSM brings data: usage trends, top incident categories for their model portfolio, any intelligence reports that are relevant to them. This call also covers renewal, expansion options, and any product feedback for the roadmap.

After 90 days, the customer moves to a quarterly check-in cadence unless they're actively expanding or have raised issues that need closer attention.

---

## Provider Onboarding

### Initial Meeting

Provider onboarding starts differently than the other two paths. Model companies are being onboarded into a system that publishes critical information about their products. That requires a different kind of relationship than a typical vendor or user.

The first meeting is not a sales call. It's an explanation of what MIR is and how it operates. The MIR team brings two things to this meeting: a clear explanation of editorial independence and a demonstration of how incident reports look.

Editorial independence is non-negotiable and it needs to be stated clearly at the start. MIR does not accept payment from model providers. Provider access to the portal does not give them editorial control over incident reports. They can respond to incidents, add context, and dispute factual inaccuracies through a defined process, but MIR's editorial decisions about what gets published and how it's categorized are not subject to provider approval.

Some providers will push back on this. The right response is to acknowledge their concern and explain that MIR's value to everyone, including providers who benefit from being seen as responsive and transparent, depends on that independence. Providers who want editorial control are not a fit for the MIR provider program.

The meeting also walks through MIR's methodology: how incidents are triaged, what the severity scale means, how aggregate data is compiled for intelligence reports. Providers need to understand the system before they can engage with it productively.

### Agreements and Data Handling

Two documents are signed before portal access is granted.

The first is a standard NDA. This covers any non-public information that gets shared in either direction, particularly around early access to intelligence reports before publication.

The second is the MIR Provider Data Handling Agreement. This document specifies what data providers can access (incidents related to their own models only), what they cannot do with that data (they cannot use it to identify anonymous submitters, they cannot use it for marketing purposes, they cannot export it in bulk), and how disputes about specific incidents get handled.

The agreement also specifies MIR's obligations: maintaining the confidentiality of any technical details providers share when responding to incidents, providing advance notice before publishing intelligence reports that include provider-specific findings, and maintaining the provider portal with reasonable availability.

Both documents are reviewed by MIR's legal counsel before any provider program launches. They are not negotiable on the core independence provisions, though specific technical or timing provisions can be adjusted.

### Portal Access

Once agreements are signed, MIR provisions a provider portal account. The portal is separate from the public registry. It's a private view that shows:

- All incidents tagged to the provider's models, including ones still in triage
- The full text of incident reports (anonymous submitters' identifying info is not shown, but the report content is)
- Severity distribution across their model portfolio
- Trend data over time (incident volume, severity mix, most common incident categories)
- Any intelligence reports that reference their models, including drafts pending publication

Provisioning takes less than 24 hours after agreements are signed. The CSM sends login credentials via a secure channel and schedules a 30-minute portal walkthrough.

The portal walkthrough is done live. The CSM shares screen and walks through each section, then hands control to the provider's technical contact so they can explore it themselves with the CSM present to answer questions. This is more effective than sending documentation and hoping the provider reads it.

### Response Workflow

Providers can respond to individual incidents through the portal. A response is an official statement from the provider that gets attached to the incident's public page. Responses can:

- Acknowledge the behavior and explain it
- Dispute a factual claim (triggers MIR review)
- Provide context about model limitations or intended behavior
- Indicate that a fix has been deployed

Responses are not edits. The original incident report remains unchanged. The provider's response is a separate attached statement, clearly labeled as coming from the provider.

The dispute process is the most sensitive part. When a provider flags a factual inaccuracy in a report, MIR's editorial team reviews the claim within five business days. If the dispute is valid, a correction is appended to the report (with a note explaining what changed and why). The original text is not retroactively deleted. Transparency about corrections is part of what makes the registry trustworthy.

Providers cannot remove incidents. They cannot change severity ratings. They cannot request that incidents be hidden from the public registry. These limits are spelled out in the data handling agreement and are explained again during the portal walkthrough.

### Report Preview Process

Before MIR publishes an intelligence report that includes significant findings about a specific provider's models, that provider gets a preview window. The window is five business days by default, though it can be extended to ten days by request for particularly complex reports.

The preview is read-only access to a draft in the portal. The provider can submit written feedback through the portal's feedback form. Feedback is reviewed by MIR's editorial team. They're looking for factual errors, not for objections to conclusions.

If the provider identifies a factual error (a wrong model version, an incorrect date, a mischaracterized incident), MIR corrects it before publication. If the provider objects to a conclusion or a severity assessment but can't point to a factual error, MIR proceeds with publication and the provider can submit a formal response to accompany the report.

This process is documented in the provider agreement and explained during onboarding. The goal is to give providers a fair chance to catch real errors, not to give them a veto on findings.

### Ongoing Cadence

After onboarding, provider relationships operate on a structured cadence.

**Monthly briefings:** A short written summary (not a call unless the provider requests one) covering incident volume trends for their models, any new incident categories that emerged, and notable individual incidents. This keeps providers informed without requiring significant time from either side.

**Quarterly reviews:** A 60-minute video call with the provider's technical lead and policy contact. The agenda covers the last quarter's incident data in depth, any methodology changes MIR is planning, and feedback from the provider on the portal experience. MIR also uses these calls to preview upcoming intelligence reports that may involve the provider's models.

**Ad hoc escalations:** When a critical severity incident is submitted and verified, MIR notifies the relevant provider within 24 hours. This is a direct message, not a portal notification. The provider gets the incident ID, the severity, a brief summary, and a link to the full report in the portal. They're not required to respond, but most do.

The quarterly review is also where MIR collects provider feedback on the registry's methodology. Providers often have technical context that improves how MIR categorizes certain types of incidents. This feedback doesn't change editorial decisions, but it does improve the accuracy of the taxonomy over time.

---

## Cross-References

**01_User_Journey_Maps.md** maps the emotional and decision arc for each user type from first awareness through long-term engagement. The journey maps inform the conversion points described in this document.

**03_Support_Tiers.md** defines what support each user type receives. Enterprise and provider onboarding both depend on the support tier structure for SLA commitments and escalation paths.

**04_Feedback_Collection.md** describes how MIR collects structured feedback from contributors, enterprises, and providers. The onboarding flow includes specific feedback touchpoints tied to the collection methods in that document.

**05_Success_Metrics.md** defines how MIR measures onboarding success across all three user types, including the specific thresholds used in the enterprise success criteria section above.

**06_Feedback_and_NPS.md** covers the NPS and satisfaction survey cadence. The 30-day enterprise check-in described in this document is the trigger for the first NPS survey.

**07_Retention_and_Churn.md** covers what happens after successful onboarding, including the signals MIR tracks to identify at-risk accounts and the playbooks for re-engagement.

**08_Community_Building.md** covers the Discord community structure, contributor recognition programs, and the mechanics of the contributor badge system mentioned in the community welcome section above.

---

*Model Incident Registry (MIR) is a 501(c)(3) non-profit organization. MIR operates independently of all AI model providers.*
