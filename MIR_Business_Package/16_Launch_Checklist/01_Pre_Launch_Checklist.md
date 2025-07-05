# MIR | Model Incident Registry
## Pre-Launch Checklist

**Document**: 01 — Pre-Launch Checklist
**Version**: 1.0
**Classification**: Internal Operations
**Last Updated**: 2026-03-14
**Owner**: Launch Lead

> Everything that must be verified, built, tested, and signed off before MIR goes public. Nothing ships until every item on this list has a name next to it and a date it was confirmed.

---

### Table of Contents

1. [Product Readiness](#1-product-readiness)
2. [Legal and Compliance](#2-legal-and-compliance)
3. [Communications and Brand](#3-communications-and-brand)
4. [Operations and Support](#4-operations-and-support)
5. [Security and Abuse Prevention](#5-security-and-abuse-prevention)
6. [Final Go/No-Go Gate](#6-final-gono-go-gate)

---

## 1. Product Readiness

### CLI Tool (v1 Public Beta)

The CLI is the front door. If it doesn't work cleanly on first install, we lose developers permanently. There are no second chances with developer tools.

**Installation and Setup**

The CLI must install cleanly via `npm install -g @mir/cli`, `pip install mir-cli`, and `brew install mir`. Each package manager install needs to be tested on fresh machines (not dev boxes with pre-existing dependencies). The setup wizard (`mir init`) must detect the user's coding agent (Claude Code, Cursor, Aider, Copilot) and configure hooks automatically. If auto-detection fails, the manual config flow must be clear enough that a developer can complete it in under 2 minutes without reading docs.

**Core Functionality**

Incident capture must work in all four supported agents. The structured data schema needs to collect: model identifier, provider, timestamp, incident type (hallucination, incorrect code, security vulnerability introduced, refusal, instruction violation), severity (1-5), reproduction steps, and the user's free-text description. Every submission must be validated locally before hitting the API. The CLI should reject malformed data with a clear error message, not a stack trace.

**Submission Pipeline**

The CLI talks to the registry API over HTTPS. Auth is via API key generated at registration. Submissions must queue locally if the network is down and retry automatically. Rate limiting on the client side: max 50 submissions per hour per user (prevents accidental loops). Offline mode must store incidents in `~/.mir/queue/` and flush on next successful connection.

**Testing Checklist**

- [ ] Fresh install tested on macOS (Intel + ARM), Ubuntu 22.04/24.04, Windows 11 (WSL2 and native)
- [ ] All four agent integrations tested end-to-end with real incidents
- [ ] Offline queue tested: disconnect, submit 10 incidents, reconnect, verify all arrive
- [ ] Uninstall is clean (no orphaned config files, daemons, or cron jobs)
- [ ] `mir --version`, `mir --help`, `mir status` all return correct output
- [ ] Error messages are human-readable, not raw exception dumps

### Registry API

The API is the backbone. It must handle submissions, serve the public dashboard, and support bulk queries for researchers.

**Endpoints Verified**

- `POST /api/v1/incidents` — submit incident (authenticated)
- `GET /api/v1/incidents` — public query with pagination, filtering by model, provider, severity, date range
- `GET /api/v1/incidents/{id}` — single incident detail
- `GET /api/v1/stats` — aggregate stats (total incidents, by model, by type, trending)
- `GET /api/v1/health` — health check for monitoring
- `POST /api/v1/auth/register` — user registration
- `POST /api/v1/auth/token` — API key generation

**Performance Baselines**

The API must handle 100 concurrent submissions without degradation. P95 response time under 500ms for submissions, under 200ms for reads. Load test with 10x expected launch day traffic (we're planning for 1,000 submissions on day one, so test with 10,000). The health endpoint must respond in under 50ms always.

- [ ] All endpoints tested with valid and invalid inputs
- [ ] Rate limiting active: 50 submissions/hour per API key, 1000 reads/hour per IP
- [ ] API documentation published (OpenAPI/Swagger)
- [ ] Database can handle 100K incidents without query degradation
- [ ] Backup and restore procedure tested

### Public Dashboard

The dashboard is how the world sees MIR's data. It needs to be fast, clear, and honest.

- [ ] Landing page loads in under 2 seconds on 3G
- [ ] Incident browser with search, filter, sort works correctly
- [ ] Model comparison view shows incidents by model with proper normalization
- [ ] Individual incident pages display all structured data plus free-text
- [ ] Stats page shows real-time aggregate numbers
- [ ] Mobile responsive (not perfect, but usable)
- [ ] No placeholder content, lorem ipsum, or "coming soon" sections

---

## 2. Legal and Compliance

### Corporate Formation

The 501(c)(3) application is the foundation of MIR's credibility as an independent authority. Without it, we're just another startup with opinions.

- [ ] 501(c)(3) application filed with IRS (Form 1023 or 1023-EZ)
- [ ] State incorporation completed (Delaware preferred)
- [ ] EIN obtained
- [ ] Board of directors confirmed (minimum 3 members, at least 1 with AI safety credentials)
- [ ] Bylaws drafted and approved by board
- [ ] Registered agent assigned
- [ ] D&O insurance policy active
- [ ] Bank account opened, signatories confirmed

### Legal Documents (Public-Facing)

Every one of these must be reviewed by legal counsel. Not written by an LLM and published. Actually reviewed.

**Terms of Service** must cover: acceptable use of the CLI and registry, prohibition on submitting fabricated incidents, user responsibility for accuracy, MIR's right to moderate and remove submissions, limitation of liability, dispute resolution process, data licensing (submitted incidents become part of the public registry under CC-BY-4.0).

**Privacy Policy** must cover: what data we collect (email, API key, incident data, basic analytics), what we don't collect (no telemetry from the user's codebase, no model outputs, no source code), data retention policy (incidents are permanent public record, account data retained for account lifetime plus 90 days), GDPR compliance for EU users (right to delete account data, but submitted incidents remain as they're public record attributed to anonymous IDs).

**Contributor License Agreement** for anyone submitting code to the open-source CLI. Standard Apache-style CLA.

- [ ] Terms of Service reviewed by attorney, published at mir.dev/terms
- [ ] Privacy Policy reviewed by attorney, published at mir.dev/privacy
- [ ] CLA template ready for GitHub contributors
- [ ] Cookie consent banner (if applicable) implemented
- [ ] DMCA takedown procedure documented (in case providers claim incident reports violate IP)

### Intellectual Property

- [ ] "Model Incident Registry" trademark search completed
- [ ] MIR logo and brand assets have clear ownership
- [ ] Open-source license confirmed for CLI (Apache 2.0 recommended)
- [ ] Registry data license confirmed (CC-BY-4.0 for public data)

---

## 3. Communications and Brand

### Press Kit

The press kit gets assembled once and sent to every journalist who covers the launch. It must be self-contained. Journalists won't email back asking for a higher-res logo.

**Kit Contents**

The press kit needs: a one-page fact sheet (what MIR is, why it exists, who runs it, launch timeline), founder/leadership bios with headshots (300dpi minimum), the MIR logo in SVG, PNG (transparent and white background), and dark/light variants, 3 approved screenshots of the dashboard and CLI, a FAQ document covering the 10 questions every journalist will ask (see below), and embargoed press release with the lift time clearly marked.

**FAQ Must Address**

How is MIR different from existing AI benchmarks? (Benchmarks test capabilities. MIR tracks real-world failures.) Who funds MIR? (Initial grants, moving toward foundation funding. No provider money.) Can providers game the registry? (Moderation pipeline, anomaly detection, community flagging.) What stops people from submitting fake incidents? (Multi-layer validation, reputation scoring, automated pattern detection.) Does MIR have legal authority? (No. MIR is an independent registry, like CVE. Authority comes from data quality and community trust.)

- [ ] Press kit assembled as downloadable ZIP on mir.dev/press
- [ ] Embargo agreements sent to 15+ target journalists
- [ ] Press release finalized, reviewed by board member
- [ ] Spokesperson identified and media-trained (at least 2 people who can do interviews)

### Website

- [ ] mir.dev domain active with SSL
- [ ] Landing page clearly explains what MIR is in 10 seconds
- [ ] "Get Started" button leads to CLI install instructions
- [ ] Dashboard accessible from main nav
- [ ] About page with team, mission, board members
- [ ] Blog section with at least 1 launch post drafted
- [ ] Contact page with actual response commitment (e.g., "we respond within 48 hours")

### Social Media

- [ ] Twitter/X account: @ModelIncidents (or closest available)
- [ ] GitHub organization: github.com/model-incident-registry
- [ ] LinkedIn company page created
- [ ] First 10 tweets pre-written (launch announcement, CLI demo thread, "why we built this" thread)
- [ ] Social media response guidelines written (who responds, tone, what not to engage with)

---

## 4. Operations and Support

### Support System

We will get support requests on launch day. If we can't respond within 24 hours, we'll lose early adopters who would have become champions.

**Channels**

GitHub Issues is the primary support channel for the CLI. A `support@mir.dev` email for general inquiries. Discord server for community discussion (optional for launch, recommended within 30 days). No phone support. Ever.

**Response SLAs**

Critical bugs (CLI crashes, data loss, security issues): respond within 4 hours, fix within 24 hours. Feature requests and non-critical bugs: acknowledge within 48 hours. General questions: respond within 48 hours.

- [ ] GitHub issue templates created (bug report, feature request, incident dispute)
- [ ] Email forwarding configured, at least 2 people receive support@mir.dev
- [ ] On-call rotation established for launch week (minimum 2 people)
- [ ] Canned responses drafted for common questions
- [ ] Escalation path documented: support → engineering → leadership

### Runbook

See [02_Launch_Day_Runbook.md](02_Launch_Day_Runbook.md) for the full launch day operations plan.

- [ ] Runbook reviewed by all team members
- [ ] Contact list current (phone numbers, not just email)
- [ ] War room setup confirmed (physical or virtual)
- [ ] Monitoring dashboards accessible to all on-call staff

### Infrastructure

- [ ] Production environment deployed and stable for at least 7 days before launch
- [ ] Database backups running (hourly during launch week, daily after)
- [ ] CDN configured for dashboard and static assets
- [ ] DNS propagation confirmed (check from multiple regions)
- [ ] SSL certificates valid with auto-renewal configured
- [ ] Logging and alerting active (error rate, latency, disk usage, memory)

---

## 5. Security and Abuse Prevention

### Penetration Testing

A public registry that accepts user submissions is a target. We need to know where the holes are before attackers do.

- [ ] External pen test completed by third party (not internal team)
- [ ] All critical and high findings remediated
- [ ] Medium findings documented with remediation timeline
- [ ] Pen test report stored securely, summary shared with board

### Rate Limiting and Abuse Prevention

**Submission Abuse**

Rate limits on the API (50 submissions/hour/key). Anomaly detection for bulk submissions from single accounts. Automated flagging for submissions with identical or near-identical text. New accounts are rate-limited more aggressively for the first 7 days (10 submissions/hour). Captcha or proof-of-work challenge after hitting rate limits.

**Data Quality**

Automated validation: schema compliance, minimum description length (50 characters), valid model identifier, reasonable timestamp (not future-dated, not more than 90 days old). Human moderation queue for flagged submissions. Community flagging system (report button on each incident). Reputation scoring: accounts with consistently validated submissions get higher trust scores, submissions from high-trust accounts skip moderation queue.

**Account Abuse**

Email verification required. Disposable email domains blocked. One API key per account (additional keys require manual approval). Account suspension for repeated policy violations.

- [ ] Rate limiting tested under load
- [ ] Abuse detection rules configured and tested
- [ ] Moderation queue UI built and accessible to moderators
- [ ] Community flagging system functional
- [ ] Account suspension workflow documented and tested
- [ ] Incident response plan for security breaches written (see [04_Contingency_Plans.md](04_Contingency_Plans.md))

### Data Protection

- [ ] Database encrypted at rest
- [ ] All API traffic over TLS 1.2+
- [ ] API keys hashed in storage (never stored plaintext)
- [ ] PII minimized in incident data (no names, emails, or code snippets in submissions)
- [ ] Data export functionality works (GDPR right to portability)
- [ ] Account deletion actually deletes account data (not soft-delete)

---

## 6. Final Go/No-Go Gate

This is the last checkpoint before we flip the switch. See [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md) for the full criteria.

### Mandatory (All Must Pass)

| Item | Status | Verified By | Date |
|------|--------|-------------|------|
| CLI installs and submits on all 3 OS | | | |
| API handles 10x expected load | | | |
| Dashboard loads and displays data correctly | | | |
| Privacy policy and ToS published | | | |
| 501(c)(3) application filed | | | |
| Pen test critical/high findings resolved | | | |
| Press kit assembled and embargoes sent | | | |
| On-call rotation staffed for launch week | | | |
| Runbook reviewed by all team members | | | |
| Database backup and restore tested | | | |

### Recommended (Should Pass, Won't Block)

| Item | Status | Notes |
|------|--------|-------|
| Discord server configured | | Can launch without |
| Blog post published | | Can publish day-of |
| All medium pen test findings fixed | | Timeline acceptable |
| Mobile dashboard fully polished | | Usable is enough |

The Launch Lead and one board member must both sign off before the go decision is made. If any mandatory item fails, launch is postponed. No exceptions. See the contingency plans for how to handle a delayed launch.

---

*Cross-references: [02_Launch_Day_Runbook.md](02_Launch_Day_Runbook.md) | [04_Contingency_Plans.md](04_Contingency_Plans.md) | [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md)*

---

**MIR | Model Incident Registry**
*The CVE for AI Model Behavior*
