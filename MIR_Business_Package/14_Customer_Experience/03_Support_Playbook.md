# Model Incident Registry (MIR)
## Support Operations Playbook
**Document:** 14_Customer_Experience/03_Support_Playbook.md
**Version:** 1.0
**Last Updated:** March 2026
**Owner:** Head of Customer Success
**Classification:** Internal Operations

---

## Table of Contents

1. [Overview and Philosophy](#1-overview-and-philosophy)
2. [Support Tier Definitions](#2-support-tier-definitions)
   - 2.1 Community Support (Free)
   - 2.2 Standard Support (Enterprise)
   - 2.3 Premium Support (Enterprise Premium)
3. [Escalation Paths and Criteria](#3-escalation-paths-and-criteria)
4. [Data Quality Incident Response](#4-data-quality-incident-response)
5. [Politically Sensitive Reports](#5-politically-sensitive-reports)
6. [Common Support Scenarios and Scripts](#6-common-support-scenarios-and-scripts)
7. [Support Tooling and Metrics](#7-support-tooling-and-metrics)
8. [Templates and Canned Responses](#8-templates-and-canned-responses)

---

## 1. Overview and Philosophy

MIR's mission is to be the independent authority on AI model behavior quality. That mission shows up in support, too. How we handle complaints, disputes, and corrections says as much about our credibility as the registry data itself.

A few principles that govern every support interaction:

**Editorial independence is non-negotiable.** Support staff cannot modify registry data, reclassify incidents, or remove reports based on customer pressure. That process runs through the editorial board, and it runs on evidence, not complaints. Support's job is to route disputes correctly, not to resolve them in favor of whoever's complaining loudest.

**Fast triage beats slow perfection.** A 24-hour first response acknowledging a ticket is almost always more valuable than a perfect answer 3 days later. Acknowledge first. Solve second.

**Data correction is a feature, not a bug.** When someone identifies genuinely bad data in the registry, that's valuable. Treat those tickets with priority. An inaccurate incident report damages MIR's credibility far more than pulling it does.

**Protect submitters.** MIR's registry only works if developers trust that submitting an incident won't expose them to retaliation. When a support ticket suggests a submitter is being pressured, that escalates immediately, no exceptions.

This playbook covers support operations end to end, from a community member asking a basic CLI question to a legal team at a major AI provider demanding incident removal. The procedures here apply to the entire support team.

Related documents: `01_Onboarding_Guide.md` covers the new user journey. `02_Community_Guidelines.md` covers Discord and forum conduct standards. `04_Feedback_Loop_Process.md` covers how support tickets feed back into product development. `05_Churn_Analysis_Framework.md` covers when to treat a support failure as a retention risk.

---

## 2. Support Tier Definitions

### 2.1 Community Support (Free)

**Who it's for:** Individual developers, researchers, open-source contributors, students. Anyone using MIR without an enterprise contract.

**Channels:**
- Discord: `discord.gg/mir-registry` (primary real-time channel)
- GitHub Issues: `github.com/model-incident-registry/mir-cli`
- Community Wiki: `wiki.modelincidentregistry.org`

**Response time:** Best effort. No SLA. MIR staff monitors these channels and will step in for critical issues, but day-to-day responses come from community moderators and active contributors.

**What community support covers:**
- CLI installation and configuration questions
- Basic authentication troubleshooting
- How to submit an incident report
- Understanding incident classifications
- Feature requests and bug reports

**What community support does not cover:**
- API access issues (enterprise feature)
- Billing (none at this tier)
- Custom data requests
- Priority data corrections

**Moderator responsibilities:** Community moderators are trained volunteers with elevated Discord permissions. They handle basic questions, enforce community guidelines (see `02_Community_Guidelines.md`), and escalate to MIR staff when they hit something outside their authority. Moderators do not have access to registry editing tools. Moderators do not commit to timelines on behalf of MIR.

**Staff monitoring cadence:** At least one MIR staff member checks Discord once per business day and GitHub Issues twice per week. For issues marked `critical` or `security`, the on-call staff member responds within 4 hours regardless of tier.

### 2.2 Standard Support (Enterprise)

**Who it's for:** Organizations with an active enterprise contract. Typically companies integrating MIR data into their AI governance workflows, procurement tools, or compliance systems.

**Channel:** Email to `support@modelincidentregistry.org`

**Response time:** First response within 24 hours on business days (Monday through Friday, 9am to 6pm US Eastern). Tickets received after 3pm ET on Friday are treated as received Monday morning.

**What standard support covers:**
- API access, authentication, and rate limit questions
- Data interpretation and classification questions
- Integration help (webhook setup, API client configuration)
- Billing and contract questions
- Filing formal data quality disputes
- General "how does this work" questions about the registry

**What standard support does not cover:**
- Custom report generation
- Priority escalation for data corrections
- Dedicated account management
- Calls or video meetings (email only at this tier)

**Handled by:** Customer success team. Tier 1 staff handle initial response and resolution for the majority of tickets. Engineering gets looped in for API bugs. Editorial board for formal data disputes.

**Ticket lifecycle:** Open -> Acknowledged (within 24h) -> In Progress -> Resolved -> Closed. Tickets auto-close after 7 days of no customer response. Customer gets one email before close with a 48-hour warning.

### 2.3 Premium Support (Enterprise Premium)

**Who it's for:** High-volume API users, organizations where MIR data feeds into critical decision-making, and partners with formal agreements. This tier requires a separate premium support addendum to the enterprise contract.

**Channels:**
- Dedicated Slack channel (one per account, shared workspace)
- Email to `support@modelincidentregistry.org` (with priority queue routing)
- Phone escalation: direct line to named account manager

**Response time:** 4 hours during business hours (9am to 6pm ET, Monday through Friday). Named account manager available for urgent issues outside those hours with best-effort response.

**What premium support covers (everything in Standard, plus):**
- Named account manager with quarterly business reviews
- Custom report requests (model performance summaries, time-range exports, sector-specific filtering)
- Priority data correction queue, reviewed within 48 hours rather than the standard 2-week queue
- Early access to new features and API versions before general release
- Joint roadmap discussions, one per quarter
- Onboarding assistance for new team members at the customer org
- Phone escalation for urgent issues

**Quarterly business reviews:** 30-minute video call. Account manager reviews API usage trends, discusses upcoming registry changes, collects structured feedback. Notes get filed in the customer record. Action items tracked to completion. See `06_Account_Management_Handbook.md` for QBR agenda template.

**Named account manager assignment:** One account manager per account. Backup assigned for PTO coverage. Customer is introduced to backup during onboarding.

---

## 3. Escalation Paths and Criteria

Support runs four tiers internally. These map to severity, not support plan. A free-tier community user with a security bug report goes straight to Tier 3.

### Escalation Ladder

**Tier 1: Community Moderators and Tier 1 Support Staff**

Handles: Standard questions, basic troubleshooting, how-to, onboarding. Anything solvable with the knowledge base.

Does not handle: Anything requiring access to registry editing tools, billing systems, or decisions about data correctness.

**Tier 2: Senior Support and Customer Success**

Escalate from Tier 1 when:
- The issue requires registry access or data tools
- A formal data quality dispute is filed
- A customer is threatening churn or legal action
- The ticket has been open more than 48 hours without resolution
- A billing dispute involves more than one billing cycle

Response target after escalation: 4 hours.

**Tier 3: Engineering**

Escalate from Tier 2 when:
- There's a confirmed API bug or data pipeline error
- Security vulnerability is reported
- Data corruption is suspected in the registry
- A webhook or integration issue can't be diagnosed without server-side investigation

Response target after escalation: 2 hours for security issues, 24 hours for all others.

When engineering picks up a ticket, they own communication back to the customer. Support does not relay messages between the customer and engineering.

**Tier 4: Leadership**

Escalate from Tier 3 when:
- Legal counsel needs to be involved
- A provider is threatening litigation over a report
- A security incident has PR implications
- A formal regulatory inquiry arrives (GDPR data subject request, government inquiry, etc.)
- Media is involved

Response target: Immediate. Leadership is paged for Tier 4 escalations. No waiting for business hours.

### Escalation Decision Tree

```
Incoming ticket
    |
    Is it a security issue?
    YES -> Page Tier 3 immediately, log in incident tracker
    NO
    |
    Is it a legal/PR/regulatory issue?
    YES -> Escalate to Tier 4 immediately
    NO
    |
    Is it a data quality dispute?
    YES -> Tier 2 review within 24h, start triage process (Section 4)
    NO
    |
    Can Tier 1 resolve with knowledge base?
    YES -> Resolve and close
    NO -> Escalate to Tier 2
```

### Escalation Documentation Requirements

Every escalation requires a handoff note in the ticketing system with: summary of the issue, what was already tried, customer sentiment assessment (calm / frustrated / threatening), and any commitments already made to the customer. Never escalate a ticket without this note. Engineering and leadership should not have to read an entire ticket thread to understand what's happening.

---

## 4. Data Quality Incident Response

When someone reports bad data in the registry, that's a high-priority situation. Inaccurate data erodes trust in MIR as an independent authority. The process here is thorough but has a clear resolution path.

### Step 1: Initial Triage (Tier 2, within 24 hours)

When a data quality report comes in, the first job is categorization. Four types:

**Duplicate:** The same behavior has already been logged as a separate incident. Check by model name, behavior description, and date range. If it's a duplicate, merge the records, notify the original submitter, and close the new report. Notify the reporter with a link to the existing incident.

**Miscategorization:** The incident is real, but the severity, behavior type, or model attribution is wrong. Common example: a hallucination categorized as a tool misuse. Or an incident attributed to the wrong model version. These get flagged for editorial review.

**Incomplete:** The submission is missing required fields or the reproduction steps can't be followed. Contact the submitter for clarification. If no response in 7 days, the report moves to `pending-review` status, not rejected.

**Fabricated or unverifiable:** The submitter can't provide reproduction data, the behavior can't be replicated, or the log data doesn't match the claim. These are handled carefully, detailed below.

### Step 2: Flag and Hold

While under review, the incident report gets flagged in the registry with a `under-review` tag. This is publicly visible. It does not mean the report is wrong, it means it's being checked. This transparency is intentional. Users querying the registry can filter by review status.

### Step 3: Editorial Review

The editorial board reviews flagged incidents with a simple standard: can this report be substantiated by the submitted evidence? They don't relitigate whether the behavior is good or bad. They evaluate whether the data supports the classification.

Editorial board turnaround: 5 business days for standard queue, 48 hours for premium tier escalations.

### Step 4: Resolution Paths

**Correction:** Data is updated. Submitter is notified. Parties who filed the dispute are notified. Change log entry is added to the incident record. The incident stays in the registry.

**Retraction:** The report is removed. This only happens if the incident was fabricated, unverifiable after good-faith attempts, or submitted in violation of terms of service. Retracted reports are not deleted from the database. They move to a non-public archived state. The submitter is notified with the reason.

**Upheld:** Dispute rejected. The original report stands. The disputing party is notified with a brief explanation of what evidence was reviewed. No further appeal within 90 days unless new evidence is provided.

### When to Pull a Report (Retraction Criteria)

Retraction is rare and the bar is high. Do not retract based on pressure. Retract only when:

- Submitter fabricated or materially misrepresented data (confirmed, not alleged)
- Report was submitted using falsified credentials or a sock puppet account
- The underlying system logs show a fundamentally different behavior than what was reported
- A court order requires removal (this goes to Tier 4/Legal before any action)

If someone is asking support to pull a report and the reason is "it makes us look bad," that is not a retraction trigger. Log the complaint, send the dispute template (Section 8), route to editorial.

### Communication Templates for Corrections

See Section 8 for full templates. Summary of what every correction notice must include: what was changed, why, when, and who can be contacted with further questions.

---

## 5. Politically Sensitive Reports

Some of the hardest support tickets involve reports that criticize an AI provider who is also a customer or partner. This section covers how to handle those without compromising editorial independence.

### The Core Problem

A provider's developer relations team files a support ticket: "Your report on [Model X] is inaccurate and damaging our reputation. We'd like it removed." Meanwhile, that provider is paying for a premium enterprise API subscription.

Support's job is to handle this without creating editorial conflict of interest.

### The Firewall Policy

Support staff cannot modify, reclassify, or remove incident reports. Full stop. This applies even if the requestor is a paying customer, a partner, or has a relationship with MIR leadership. Support's role is routing and communication, not editorial decisions.

This firewall protects everyone. It protects MIR's credibility. It protects support staff from pressure campaigns. And honestly, it protects the providers too, because it means the data they do get into the registry has been vetted independently.

### Initial Response Protocol

When a ticket comes in that is clearly a provider complaint about their own incident data:

1. Acknowledge receipt within the SLA for their tier.
2. Do not validate or invalidate the complaint substantively. The response is neutral.
3. Explain the dispute process clearly.
4. Log the ticket as `provider-complaint` in the ticketing system.
5. Notify the Head of Customer Success and the editorial board lead simultaneously, as an FYI, not for approval.

If the provider escalates, gets aggressive, or mentions legal action, escalate to Tier 4 immediately. Do not continue engaging substantively at the support level.

### Template Responses for Provider Complaints

See Section 8 for full templates. The short version: "We take data quality seriously. Here's how our dispute process works. Here's where to submit your evidence." That's it. No apologies, no commitments about outcomes, no editorial opinions.

### Legal Review Triggers

Escalate to Tier 4 and loop in legal counsel if any of the following appears in a provider complaint ticket:

- Explicit mention of legal action, lawsuit, or counsel
- Defamation or libel language
- Requests for submitter identity information
- Formal cease and desist language
- Government or regulatory body involvement

When legal is looped in, support pauses all outbound communication on that ticket until cleared. This is non-negotiable.

### Editorial Board Escalation

For substantive disputes (not legal threats, just "we think your data is wrong"), the dispute goes to the editorial board following the same process as Section 4. The fact that the disputing party is a customer doesn't change the process. It might speed up the queue if they're premium tier, but it doesn't change the standard.

The editorial board operates independently of the business team. Customer success does not sit on the editorial board. This separation is structural, not just policy.

---

## 6. Common Support Scenarios and Scripts

### Scenario: "My submission was rejected"

**Context:** A developer submitted an incident report through the CLI and received a rejection notice.

**Common causes:**
- Missing required fields (reproduction steps, model version, timestamp)
- Log data not attached or in unsupported format
- Behavior doesn't meet minimum severity threshold (informational/cosmetic issues are outside scope)
- Duplicate of an existing report
- Submitted against an unsupported model or version

**Support response flow:**

First, pull up the rejection record in the registry. Every rejection generates an internal log with the reason code. Do not ask the customer to re-explain what happened, look it up.

Acknowledge the frustration. Rejections feel personal, especially for developers who spent time reproducing an issue. Keep the response warm but get to the practical quickly.

Explain the specific reason. Vague rejection responses generate follow-up tickets. Be specific.

If it's fixable, tell them exactly what to fix. Link to the relevant section of the contributor guide. If the CLI has a `mir validate` command (roadmap item), walk them through it.

If it's a duplicate, link to the existing report. Explain they can add corroborating data to the existing report via the `mir corroborate` command.

**Script:**

> Hi [Name], thanks for submitting. I pulled up your report and can see it was rejected because [specific reason]. Here's what you'd need to fix to get it accepted: [specific steps]. If you run into trouble, reply here and we'll help you get it through. If you believe the rejection was a mistake, you can file a formal review request at [link].

### Scenario: "I can't authenticate"

**Context:** Developer can't get `mir auth` to work. CLI returns an auth error.

**Troubleshooting sequence:**

1. Confirm they're on the latest CLI version: `mir --version`
2. GitHub OAuth issues: clear tokens and re-authenticate. `mir auth logout` then `mir auth login`
3. Check whether their GitHub account meets the minimum contribution threshold (spam prevention, new accounts with no history are rate-limited)
4. Corporate GitHub: some orgs block OAuth redirect URIs. They may need to whitelist `auth.modelincidentregistry.org` with their IT team
5. Proxy or firewall: enterprise networks sometimes block the OAuth flow. Check with `mir auth login --verbose` for detailed error output
6. Token expiry: session tokens expire after 30 days. Most clients auto-refresh, but if the refresh token is also expired, full re-auth is required

**Script:**

> Let's get you sorted. What version of the CLI are you running (`mir --version`)? Also, what exact error message are you seeing? Most auth issues fall into a few buckets and once I know the error I can point you straight to the fix.

### Scenario: "The API is returning errors"

**Context:** Enterprise customer's integration is getting error responses.

**Common error codes and what they mean:**

| Code | Meaning | Fix |
|------|---------|-----|
| 401 | Invalid or expired API key | Rotate key in dashboard, update in client config |
| 403 | Valid key, insufficient permissions | Check tier limits, contact support for scope review |
| 429 | Rate limit exceeded | Back off and retry with exponential backoff, check tier limits |
| 422 | Malformed request body | Validate against API schema at `docs.modelincidentregistry.org/api` |
| 500 | Server error | Check status page at `status.modelincidentregistry.org`, report if ongoing |
| 503 | Maintenance window | Status page will show estimated duration |

For 500/503 errors that aren't reflected on the status page, escalate to Tier 3 immediately with the customer's API key (masked), request timestamp, and any response body.

**Script:**

> Can you share the error code and, if possible, the full response body? Also, when did this start? The error code will tell us most of what we need to know. If you're seeing 500s that aren't on our status page, I want to get engineering looking at this quickly.

### Scenario: "I want my data removed"

**Context:** A user wants their submitted incident reports removed, or wants their account and associated data deleted.

**Privacy and GDPR handling:**

MIR separates two things: the incident report data (which is part of the public registry record) and the submitter's personal data (which is stored separately and can be deleted independently).

Deleting a submitter's personal data (name, email, GitHub username) does not delete the incident report. The report becomes attributed to "anonymous contributor." This satisfies GDPR right to erasure because the personal data is gone, but the incident data was submitted voluntarily to a public registry as a contribution.

Exception: if the report itself contains personal data about the submitter (some detailed reproduction logs might), those specific fields can be redacted on request.

Full account deletion (personal data removal + anonymization of all submissions) is handled by the privacy team, not support. Support's job is to acknowledge the request, provide the privacy request form link, and set expectations on timeline (30 days per GDPR).

For requests that include "delete the incident report itself," route to editorial using the standard dispute process. Regret is not a retraction criterion.

**Script:**

> I've noted your request. For account and personal data deletion, here's the form to submit a formal privacy request: [link]. We process these within 30 days. Your submitted incident reports will remain in the registry attributed to "anonymous contributor," since they were submitted as public contributions. If you believe a specific report should be reviewed for removal, that goes through our data quality dispute process here: [link].

### Scenario: "I disagree with an incident classification"

**Context:** Someone thinks a report's severity, category, or model attribution is wrong.

This could be the submitter who thinks MIR was too lenient, a third party who thinks MIR was too harsh, or a provider. The process is the same regardless.

Route to the formal dispute process. Do not make editorial judgments in the support ticket. Don't say "yeah that does seem miscategorized" and don't say "actually MIR's process is solid." Neutral, process-focused.

**Script:**

> Classification disputes go through our editorial review process. Here's how it works: [brief summary]. You'll submit your case at [link] with supporting evidence. The editorial board reviews it within 5 business days. They're independent from the support and business teams, so the review is based entirely on the evidence. Let me know if you have questions about what evidence to include.

### Scenario: "A provider is pressuring me to remove my report"

**Context:** A developer says they've been contacted by an AI provider asking them to retract their MIR submission.

This is a whistleblower protection scenario. Treat it with urgency.

Immediate steps: Acknowledge the situation with genuine seriousness. Do not minimize it. Escalate to Tier 4 and the Head of Customer Success immediately, even outside business hours if necessary. Do not ask the submitter to "just reply to the provider and explain." Do not offer any advice on how to handle the provider contact.

What MIR can do: advise the submitter of their rights, document the pressure campaign, and in serious cases, make MIR's whistleblower protection policy publicly visible as a deterrent. MIR does not have legal authority over the provider, but it can make retaliation expensive reputationally.

What MIR cannot do: legally protect the submitter from provider action. Be honest about this. Don't overstate MIR's authority.

**Script:**

> This is serious and I'm not going to treat it lightly. I'm escalating this right now to our leadership team. In the meantime: you are not obligated to respond to the provider. Your submission to MIR was made under our contributor terms, and we stand behind it. Someone from our team will be in touch within a few hours. Is there anything you've already said or agreed to with the provider that I should know about?

---

## 7. Support Tooling and Metrics

### Ticketing System

MIR uses Zammad (open-source) as the primary ticketing system. All support emails to `support@modelincidentregistry.org` flow into Zammad automatically. Discord and GitHub Issues are monitored manually and significant issues are mirrored into Zammad for tracking.

Zammad is self-hosted on MIR infrastructure. Backups run nightly. Access is role-based: Tier 1 staff can read and respond to tickets but cannot access customer API keys or billing data. Tier 2 and above have broader access.

Tagging taxonomy (all tickets get at least one tag):

- `auth` - Authentication issues
- `api-error` - API responses and integration problems
- `data-dispute` - Classification or content disputes
- `provider-complaint` - Complaint from an AI provider about their data
- `privacy` - Data removal or GDPR requests
- `billing` - Contract and payment issues
- `rejection` - Submission rejection questions
- `whistleblower` - Submitter pressure/retaliation reports
- `security` - Security vulnerabilities or concerns
- `feature-request` - Product feedback

### Knowledge Base

MIR's public knowledge base lives at `help.modelincidentregistry.org`. It's maintained in a Git repository (`github.com/model-incident-registry/help-docs`) and published via a static site generator. Support staff can submit PRs to add or update articles. The Head of Customer Success reviews and merges.

Articles are linked directly from Zammad canned responses. When creating a new canned response that references a help article, create the article first.

Knowledge base review cycle: quarterly audit. Articles that haven't been updated in 6 months get flagged for review. Articles with high ticket volume suggest the documentation isn't clear enough, flag those for rewrite.

### Metrics Tracking

The support team tracks these metrics weekly, reported to leadership monthly:

**Volume:**
- Total tickets opened by channel (email, Discord escalations, GitHub)
- Tickets by tag
- New vs. returning contacts

**Speed:**
- First response time by tier (target: community best-effort, standard 24h, premium 4h)
- Resolution time by ticket type
- Escalation rate (% of tickets that go above Tier 1)

**Quality:**
- Post-resolution CSAT score (1 to 5 scale, sent automatically after close)
- Tickets reopened within 7 days of close (indicates bad resolution)
- Escalations that result in policy or product changes

**Editorial:**
- Data quality disputes opened per month
- Dispute outcomes (correction / retraction / upheld)
- Provider complaints received

Monthly metrics report goes to the leadership team and is referenced during quarterly reviews with premium customers when relevant. See `08_NPS_and_Satisfaction_Surveys.md` for how CSAT data feeds into broader satisfaction tracking.

---

## 8. Templates and Canned Responses

### T-01: Standard Acknowledgment (All Tiers)

> Hi [Name], thanks for reaching out. I've received your message and I'm looking into it. You can expect a full response from me by [date/time based on tier SLA]. If this is urgent, let me know and I'll flag it for faster review.

### T-02: Submission Rejection (Fixable)

> Hi [Name], your incident report for [model name] was reviewed and returned because [specific reason]. To get it accepted, you'll need to [specific action]. Here's the relevant section of the contributor guide: [link]. Once you've updated the submission, resubmit with the same session ID and it'll go back into the review queue.

### T-03: Submission Rejection (Duplicate)

> Hi [Name], we've already captured this behavior in an existing report: [link to existing incident]. Your submission adds corroboration, which is valuable. You can add your evidence to the existing report using `mir corroborate [incident-id]`. Thanks for taking the time to document this.

### T-04: Data Quality Dispute Acknowledgment

> Hi [Name], I've logged your data quality dispute for incident [ID]. Here's what happens next: our editorial board will review the evidence within [5 business days / 48 hours for premium]. They operate independently and evaluate disputes based on the supporting evidence, not on who's asking. You'll receive their decision by email. If you have additional evidence to submit before they complete the review, reply here.

### T-05: Data Correction Notification (to affected parties)

> **Registry Correction Notice**
>
> Incident ID: [ID]
> Date of Correction: [date]
>
> Following an editorial review, the following change was made to this incident record: [description of change, specific and factual].
>
> The reason for this correction: [brief explanation].
>
> If you have questions about this correction, contact support@modelincidentregistry.org with the incident ID in the subject line.

### T-06: Provider Complaint (First Response)

> Hi [Name], thanks for reaching out. We take data quality seriously and have a formal process for reviewing disputes about registry content. Here's how it works: [link to dispute process].
>
> To submit a dispute, provide the incident ID, the specific claim you believe is inaccurate, and supporting evidence. The editorial board reviews all disputes independently.
>
> I'm not able to modify registry content through the support channel, but I can make sure your dispute gets into the right queue. Let me know if you'd like help submitting it.

### T-07: Legal Escalation Hold Notice (Internal Note, Not Sent to Customer)

> LEGAL HOLD: This ticket contains content that may require legal review. Do not send further outbound communication until cleared by legal counsel or Tier 4 leadership. Ticket paused. Notified: [names]. Date/time: [timestamp].

### T-08: Whistleblower Acknowledgment

> Hi [Name], I hear you and I'm taking this seriously. I've escalated this to our leadership team right now. You don't need to do anything on your end right now, and you're not obligated to respond to any further contact from the provider. Someone from MIR will reach out to you directly within a few hours.
>
> Your submission is documented and is part of the public record. We stand behind the integrity of our registry.

### T-09: Privacy / Data Removal Request Acknowledgment

> Hi [Name], I've received your request to remove your personal data from MIR's systems. Here's the formal request form to start that process: [link]. We process these within 30 days in compliance with GDPR.
>
> For context: removing your personal data doesn't remove incident reports you've submitted. Those become attributed to "anonymous contributor" since they're part of the public registry. If you'd like a specific report reviewed for removal, that's a separate process through our dispute system: [link].

### T-10: CSAT Survey (Auto-sent on Ticket Close)

> Hi [Name], your support ticket [ID] has been resolved. How'd we do?
>
> Rate your experience: 1 (poor) to 5 (great)
> [link to one-question survey]
>
> Any other feedback? Reply to this email. We read every response.

---

*For escalation contacts and on-call schedules, see the internal ops wiki (access required). For account management procedures, see `06_Account_Management_Handbook.md`. For how support feedback flows into product decisions, see `04_Feedback_Loop_Process.md`. For community conduct standards referenced in Section 2.1, see `02_Community_Guidelines.md`.*

---

**Document Owners:** Head of Customer Success, VP of Operations
**Review Cycle:** Quarterly, or after any Tier 4 escalation
**Next Review:** June 2026
