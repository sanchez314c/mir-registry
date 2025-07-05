# MIR | Model Incident Registry
## Launch Day Runbook

**Document**: 02 — Launch Day Runbook
**Version**: 1.0
**Classification**: Internal Operations
**Last Updated**: 2026-03-14
**Owner**: Launch Lead

> This is the hour-by-hour operational plan for launch day. Every team member should have this document open. If something isn't covered here, escalate to the Launch Lead.

---

### Table of Contents

1. [Launch Day Overview](#1-launch-day-overview)
2. [Team Roles and Contacts](#2-team-roles-and-contacts)
3. [Pre-Launch Morning (T-4 to T-0)](#3-pre-launch-morning-t-4-to-t-0)
4. [Launch Hour (T-0)](#4-launch-hour-t-0)
5. [Post-Launch Monitoring (T+1 to T+8)](#5-post-launch-monitoring-t1-to-t8)
6. [End of Day Wrap-Up (T+10 to T+12)](#6-end-of-day-wrap-up-t10-to-t12)
7. [Handling the First 1,000 Signups](#7-handling-the-first-1000-signups)
8. [Incident Response Playbooks](#8-incident-response-playbooks)
9. [Communication Templates](#9-communication-templates)

---

## 1. Launch Day Overview

**Launch Date**: TBD (Month 3 target)
**Press Embargo Lifts**: 9:00 AM ET
**Public Announcement**: 9:00 AM ET (simultaneous with embargo lift)
**War Room**: Active from 6:00 AM ET to 9:00 PM ET

The launch is a single coordinated moment. Press embargo lifts, social posts go out, the website goes live with the "Get Started" button enabled, and the CLI package is published to npm/PyPI/Homebrew. Everything happens at 9:00 AM ET. Not 9:01. Not 8:55.

The goal for day one: 500 registered users, 200 CLI installs, 100 validated incident submissions. These are targets, not requirements. If we hit 50 installs and they all work perfectly, that's a better day than 500 installs with a broken submission pipeline.

---

## 2. Team Roles and Contacts

| Role | Primary | Backup | Phone | Slack Handle |
|------|---------|--------|-------|-------------|
| **Launch Lead** | TBD | TBD | TBD | @launch-lead |
| **Engineering On-Call** | TBD | TBD | TBD | @eng-oncall |
| **Infrastructure** | TBD | TBD | TBD | @infra |
| **Comms/PR** | TBD | TBD | TBD | @comms |
| **Community/Support** | TBD | TBD | TBD | @support |
| **Board Liaison** | TBD | TBD | TBD | @board |

**Escalation order**: Support → Engineering On-Call → Launch Lead → Board Liaison

**War Room Channel**: #mir-launch-war-room (Slack/Discord, created 48 hours before launch)

All phones on, charged, and set to loud. No "Do Not Disturb" until the Launch Lead calls end of day.

---

## 3. Pre-Launch Morning (T-4 to T-0)

### T-4 Hours (5:00 AM ET) — Infrastructure Final Check

The Engineering On-Call runs the full system verification. This is not a quick glance at dashboards. This is a methodical walkthrough.

**System Health Verification**

Run the health check suite against production. Every endpoint must return 200. Database connections confirmed. Redis/cache layer responding. CDN serving static assets. SSL certificates valid. Check disk space, memory usage, and CPU on all servers. If anything is above 70% utilization before launch, investigate and resolve before proceeding.

**Monitoring Confirmation**

Open all dashboards and confirm data is flowing: error rate tracking, latency percentiles, submission pipeline status, registration rate, API response times. Set up a dedicated browser window or TV with the monitoring dashboards. It stays open all day.

**Final Smoke Test**

One team member installs the CLI from scratch on a clean machine (not a dev box). Register a new account. Submit a test incident. Verify it appears in the dashboard. This entire flow must work end-to-end. If it doesn't, the launch does not proceed.

```
Checklist:
[ ] All API endpoints return 200
[ ] Database healthy, connections under limit
[ ] Monitoring dashboards active and displaying data
[ ] CDN serving dashboard and docs
[ ] CLI smoke test passed on clean machine
[ ] Status page shows all green
```

### T-2 Hours (7:00 AM ET) — Team Assembly

**War Room Opens**

All team members check into the war room channel. Confirm status: "online and ready" from every role listed in Section 2. If someone doesn't check in, the backup for that role activates immediately. No waiting.

**Communications Staging**

The Comms lead confirms: press release is queued and ready to send at 9:00 AM. Social media posts are scheduled (Twitter, LinkedIn). The blog post is in draft mode on the website, ready to publish. All embargo contacts have been reminded via email the night before. Press Kit download link is working.

**Support Staging**

GitHub issue templates are live. The support@mir.dev inbox is monitored. Canned responses are loaded and ready. The Community/Support person has the FAQ document open and has read it twice.

```
Checklist:
[ ] All team members checked in
[ ] Press release queued
[ ] Social posts scheduled for 9:00 AM ET
[ ] Blog post ready to publish
[ ] Support channels open and staffed
[ ] FAQ reviewed by support team
```

### T-30 Minutes (8:30 AM ET) — Final Go/No-Go

The Launch Lead calls the final go/no-go. This is a 10-minute call, not a 45-minute discussion.

Each role lead gives a one-word status: **GO** or **NO-GO** with a one-sentence explanation if no-go.

If all GO: proceed to launch.
If any NO-GO: Launch Lead makes the call. See [04_Contingency_Plans.md](04_Contingency_Plans.md) for delay procedures.

The decision is final. Once GO is called, we do not second-guess. We execute.

---

## 4. Launch Hour (T-0)

### 9:00 AM ET — Simultaneous Launch

These actions happen within a 5-minute window. The Launch Lead coordinates via war room channel.

**Minute 0-2: Engineering**
- Flip the "maintenance mode" flag to OFF on the public dashboard
- Enable the "Get Started" button on mir.dev
- Publish CLI packages: `npm publish`, PyPI upload, Homebrew tap update
- Confirm all three package managers show the new version

**Minute 0-2: Communications (simultaneous)**
- Send press release to distribution list
- Publish blog post
- Trigger scheduled social media posts (if not auto-scheduled)
- Email announcement to beta waitlist

**Minute 2-5: Verification**
- Engineering: Monitor registration rate, first submission arrivals, error rates
- Comms: Confirm press release delivered, check social post engagement
- Support: Watch GitHub issues and email for first contact
- Launch Lead: Watch all channels, confirm no fires

**Minute 5: First Status Report**

Launch Lead posts to war room: "Launch live. Systems: [status]. First registrations: [count]. Any issues: [yes/no]."

From this point forward, status updates every 30 minutes until T+4, then hourly until end of day.

---

## 5. Post-Launch Monitoring (T+1 to T+8)

### Monitoring Cadence

| Time | Engineering Check | Comms Check | Support Check |
|------|-------------------|-------------|---------------|
| Every 15 min (first 2 hours) | Error rates, latency, submission pipeline | Social mentions, press coverage | Incoming issues, email volume |
| Every 30 min (hours 2-4) | Same plus database growth rate | Engagement metrics, journalist follow-ups | Issue triage, response times |
| Every hour (hours 4-8) | System resource usage trending | Daily press roundup | Open issue count, common themes |

### Key Metrics to Watch

**Green (healthy)**: Error rate under 1%, P95 latency under 500ms, registration flow completing, submissions arriving and validating, no infrastructure alerts.

**Yellow (watch closely)**: Error rate 1-5%, latency 500ms-2s, registration failures above 5%, submission validation rejecting more than 20% of attempts (might indicate a CLI bug, not just bad data).

**Red (act immediately)**: Error rate above 5%, latency above 2s, any endpoint returning 500s consistently, database connection pool exhaustion, submission pipeline backed up or stalled.

If status hits Yellow, Engineering On-Call investigates and reports to Launch Lead within 15 minutes. If status hits Red, see Section 8 for incident response.

### Social Media Monitoring

The Comms lead monitors Twitter, LinkedIn, Hacker News, Reddit (r/programming, r/MachineLearning, r/artificial), and any press coverage. The goal is awareness, not engagement with every mention. Respond to direct questions. Don't argue with critics. If someone influential posts about MIR (positive or negative), flag it in the war room immediately.

**Things to retweet/amplify**: Genuine positive experiences, interesting first incidents reported, researchers or notable developers signing up.

**Things to not engage with**: "This is useless," "CVE already exists," provider employees dismissing MIR. Let the work speak. Engaging with trolls on launch day is a waste of energy.

If a major publication runs a negative or inaccurate story, the Comms lead drafts a response and the Launch Lead approves before it goes out. No one else responds publicly.

---

## 6. End of Day Wrap-Up (T+10 to T+12)

### 7:00 PM ET — Day One Debrief

The Launch Lead runs a 30-minute debrief. Every role lead answers three questions:

1. What went well?
2. What went wrong or almost went wrong?
3. What needs to happen tomorrow morning?

### Day One Report

The Launch Lead writes a one-page report for the board covering:

- Total registrations
- Total CLI installs (by platform)
- Total incidents submitted
- Total incidents validated
- System uptime percentage
- Notable press coverage
- Notable issues or incidents
- Plan for tomorrow

This report goes to the board by 9:00 PM ET on launch day.

### Night Coverage

Someone must be reachable overnight. Not actively monitoring, but able to respond to a PagerDuty alert within 30 minutes. Set infrastructure alerts for: API down, error rate above 10%, database disk above 90%, any security alert.

The Engineering On-Call carries the pager overnight. If they need to hand off, they explicitly transfer to the backup and confirm in the war room channel.

---

## 7. Handling the First 1,000 Signups

The first 1,000 users define whether MIR gets traction or fades into "oh yeah, I saw that launch." Here's how to handle them well.

### Registration Flow

Registration should take under 60 seconds. Email, password, confirm email, generate API key. That's it. No onboarding survey. No required profile completion. No "tell us about your company" form. Get them to a working CLI as fast as possible.

After registration, the user should see: their API key, a one-line install command, and a link to the quickstart guide. Three things. Not a dashboard tour, not a product walkthrough, not a welcome email series (those can come later).

### First Submission Experience

The first submission is the moment that determines whether someone becomes a regular contributor or uninstalls the CLI. The CLI should confirm the submission with a link to the public incident page. "Your incident MIR-2026-0001 is live at mir.dev/incidents/MIR-2026-0001." Immediate feedback. The user should be able to see their contribution within 30 seconds of submitting.

If submissions require moderation, the confirmation message should say so: "Submitted. Your incident will appear in the registry after review, usually within 2 hours." Do not leave users wondering if their submission went into a black hole.

### Scaling Triggers

If registrations hit 500/hour: pre-scale the registration service, check email delivery rate (mass signups can trigger spam filters on confirmation emails).

If submissions hit 200/hour: check moderation queue capacity, verify database write performance, confirm the validation pipeline isn't bottlenecking.

If dashboard traffic hits 10K concurrent: verify CDN is caching properly, check origin server load, consider enabling a static snapshot fallback.

---

## 8. Incident Response Playbooks

### Playbook A: API Goes Down

**Severity**: Critical
**Response time**: Immediate

1. Engineering On-Call confirms outage (not just a monitoring blip)
2. Post to status page: "We're aware of an issue affecting the API. Investigating now."
3. Check in order: load balancer, application servers, database, DNS
4. If fix is under 15 minutes, fix it. If longer, communicate ETA on status page
5. Comms posts to social: "We're experiencing some growing pains. Working on it. The CLI queues submissions locally, so nothing is lost."
6. Post-fix: verify all endpoints, confirm queued submissions are processing
7. Update status page: "Resolved."
8. Post-mortem within 24 hours

### Playbook B: Submission Pipeline Stalled

**Severity**: High
**Response time**: 15 minutes

1. Check validation service health
2. Check database write latency
3. Check queue depth (if using async processing)
4. If queue is growing but not draining: restart workers, investigate blocked transactions
5. Monitor for 15 minutes after fix to confirm flow
6. If submissions were lost: communicate to affected users, re-request submissions

### Playbook C: Coordinated Spam Attack

**Severity**: High
**Response time**: 30 minutes

See [04_Contingency_Plans.md](04_Contingency_Plans.md), Section 2 for the full spam/abuse response plan. Short version:

1. Enable emergency rate limits (10 submissions/hour globally, 2/hour for new accounts)
2. Pause new registrations if necessary
3. Flag and quarantine suspicious submissions (don't delete, quarantine)
4. Investigate source patterns
5. Implement targeted blocks
6. Restore normal rate limits once attack subsides

### Playbook D: Press Coverage is Negative or Inaccurate

**Severity**: Medium
**Response time**: 1 hour

1. Comms lead reads the full article (not just the headline)
2. Identify specific factual errors vs. editorial opinions
3. For factual errors: draft a polite correction, send to journalist directly (not on social media)
4. For opinions: do not respond publicly on launch day unless the take is actively harmful and spreading
5. Launch Lead approves all public responses
6. Brief the board if coverage is significantly negative

---

## 9. Communication Templates

### Status Page Update (Issue Detected)

```
Title: [Service] experiencing [issue type]
Body: We're currently investigating an issue with [specific service].
[What's affected: submissions / dashboard / registrations].
The CLI stores submissions locally, so no data will be lost.
We'll update this page every 30 minutes until resolved.
```

### Status Page Update (Resolved)

```
Title: [Service] issue resolved
Body: The issue with [service] has been resolved as of [time].
All systems are operating normally. Queued submissions are being processed.
We'll publish a post-mortem within 24 hours.
```

### Social Media (Launch Announcement)

```
MIR is live. The Model Incident Registry is an open, public database of
AI model failures reported by developers in the field.

Install the CLI. Report what you see. Help us build the safety record
AI development needs.

mir.dev
```

### Social Media (Issue Acknowledgment)

```
We're seeing some bumps as the first wave of signups comes in.
Working on it now. Your CLI queues submissions locally,
so nothing is lost. Back shortly.
```

### Email to Beta Waitlist

```
Subject: MIR is live

The Model Incident Registry is now open.

You signed up for the waitlist, so you're getting first access.
Install the CLI, submit your first incident, and help us build the
public record of AI model behavior.

Get started: mir.dev/quickstart

Thanks for believing in this before it existed.

— The MIR Team
```

---

*Cross-references: [01_Pre_Launch_Checklist.md](01_Pre_Launch_Checklist.md) | [04_Contingency_Plans.md](04_Contingency_Plans.md) | [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md)*

---

**MIR | Model Incident Registry**
*The CVE for AI Model Behavior*
