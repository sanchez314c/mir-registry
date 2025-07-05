# MIR // Model Incident Registry
### People & Culture: Onboarding Process
---

## Table of Contents

1. [Onboarding Philosophy](#1-onboarding-philosophy)
2. [Before Day 1 (Pre-boarding)](#2-before-day-1-pre-boarding)
3. [Day 1](#3-day-1)
4. [Week 1](#4-week-1)
5. [Month 1](#5-month-1)
6. [Role-Specific Onboarding Tracks](#6-role-specific-onboarding-tracks)
7. [Onboarding Buddy Program](#7-onboarding-buddy-program)
8. [Onboarding Checklist Template](#8-onboarding-checklist-template)
9. [90-Day Check-in](#9-90-day-check-in)

---

## 1. Onboarding Philosophy

New hires should ship something real in their first 30 days. Not a toy project, not a "getting to know the codebase" exercise. A real contribution that goes into production.

This is how you learn. The first month is about building context through doing, not reading docs for two weeks. We've found that people who ship early tend to ramp faster, ask better questions, and integrate into the team more naturally. Reading docs in isolation doesn't tell you what matters. Touching the actual work does.

We're a small, remote-first team. There's no "settling in" period where you can stay invisible. But there's also no hazing. The expectation isn't perfection on Day 30. It's that you've engaged with real work, gotten real feedback, and have a clear picture of how things actually function here.

---

## 2. Before Day 1 (Pre-boarding)

Getting someone's first day right starts before they ever log in. Here's what we handle on our end before you start.

**Logistics.** Your laptop is ordered and shipped to arrive 2-3 days before your start date. This gives you time to do initial setup without burning Day 1 on waiting for a machine to boot up. If something goes wrong with shipping, your buddy or manager will reach out ahead of time.

**Accounts.** By your start date, you'll have access to: Google Workspace (company email and Drive), Slack, GitHub (org membership and relevant repos), Notion, and 1Password. If any of these don't work on Day 1, that's something we failed, not you.

**Welcome email.** You'll get an email from one of the co-founders before you start. It covers your first week schedule, who your onboarding buddy is, and an open invitation to ask anything before you begin. No formalities, just context.

**Paperwork.** The employee handbook goes out for review before Day 1. Payroll and benefits enrollment forms come via our PEO. Get these done before you start if you can. They're not exciting, but they matter.

**Buddy assignment.** You'll know who your onboarding buddy is before Day 1. They're someone on your team but not your manager. Expect a short intro message from them in the days before you start.

---

## 3. Day 1

**Morning.** You start with a welcome call with both co-founders. It's 30 minutes, casual, no agenda. They'll share some mission context and you can ask anything. After that, your onboarding buddy helps you get your development environment set up and verifies you have access to everything you need. If something's broken or missing, fix it now.

**Afternoon.** Read the architecture doc and the incident taxonomy. These are the two most important documents for understanding what MIR is and how the system is built. They're not long. Read them closely.

By end of Day 1, you should have your first PR merged. It can be tiny: fix a typo, update a doc, add a test. The point isn't to prove anything. It's to confirm the toolchain actually works for you, that you can get from "idea" to "merged" without hitting a wall somewhere.

If you hit a wall on Day 1, that's important information. Surface it. Don't sit on it.

---

## 4. Week 1

The goal by Friday is a clear mental map: you understand the overall architecture, you know where things live in the codebase, and you've merged at least 2-3 PRs.

You'll do 30-minute 1-on-1s with everyone on the team this week. These are casual. No prep required. Get to know people, ask what they're working on, ask what's been hard lately. These conversations do more for your onboarding than any document.

Attend all regular meetings as an observer. You don't need to contribute yet. Just watch how decisions get made, what gets discussed, what doesn't.

Spend time going through recent GitHub PRs. This is one of the fastest ways to understand what the team is actually building right now and how code reviews work here. Look at open PRs, look at recently merged ones. Read the comments.

Your onboarding buddy will pair-program with you on a real feature or bug fix this week. Not a demo. Actual work. This is where the architecture docs turn into something real.

---

## 5. Month 1

By the end of Month 1, you should own something. Not shadow it, not assist on it. Own it.

For engineers, that means picking something from the roadmap or backlog, scoping it, building it, and shipping it. It doesn't have to be a large feature. It has to be real and in production.

For non-technical roles, the same principle applies with different deliverables. A grants writer submits a first draft of an application. A DevRel hire publishes a first piece of content. The output varies by role but the expectation is the same: you've produced something that didn't exist before you got here.

You'll have a weekly 1-on-1 with your manager every week this month. The focus is two questions: are you blocked, and do you have what you need? These aren't status updates. They're there to clear the path.

You'll also have a monthly check-in with a co-founder. This is informal. They want to know how it's going from your perspective, not just your manager's.

At 30 days, there's a quick conversation to see how it's going and make any course corrections before habits form. This isn't a review. It's a checkpoint.

---

## 6. Role-Specific Onboarding Tracks

### Backend Engineer

Your first task is getting the local dev environment running and the CLI tool hooked up to a test instance. From there, dig into the incident data model. Understanding how incidents are structured, classified, and stored is the foundation for everything else. The goal for Month 1 is to ship a real feature or fix to the CLI or API. Something that goes through code review and gets merged. By the end of Month 1 you should be able to work independently on backend tasks without needing someone to explain the codebase to you.

### Frontend Engineer

Set up the dashboard locally and trace the data flow from API to UI. Understanding how incident data moves from the backend to what the user sees is the core skill here. The goal for Month 1 is to ship a meaningful improvement to the dashboard. This could be a new view, a fix to something broken, or a UX improvement that came out of user feedback. You should also understand the incident search and visualization pipeline well enough to work on it without hand-holding.

### Data Scientist

Get read-only access to the production database and run the existing analysis notebooks. Before you change anything, understand what we already have. Study the scoring methodology closely, because that's the thing you'll be improving. The goal for Month 1 is to produce one piece of analysis or one concrete improvement to the scoring model. It doesn't have to be a breakthrough. It has to be grounded in real data and defensible.

### DevRel / Community Manager

Start by auditing the current docs and the contributor experience end-to-end. Go through it like a new user would. File issues for every gap you find. In parallel, get into the community: respond to issues for a week, attend at least one community call, and get a feel for who our contributors are and what they need. Publish one blog post or tutorial in Month 1. Something useful, not promotional.

### Grants Writer

Read every existing grant application and its outcome before writing a word. Understand what's worked, what hasn't, and why. Meet with the CEO early to understand the funding strategy and our current priorities. From there, identify 3-5 grant opportunities that are a real fit. Submit a first application draft in Month 1. The goal is a draft that's ready for review, not a final submission.

---

## 7. Onboarding Buddy Program

Every new hire gets a buddy. The buddy is on the same team but is not the new hire's manager. That separation matters. People ask different questions when they're not worried about being evaluated.

Buddy responsibilities are concrete. Help the new hire with setup on Day 1. Be available for "dumb" questions, which are usually the most important ones. Pair-program with them in Week 1. Check in over a casual virtual lunch once a week for the first month, no agenda, just a real conversation.

In terms of time commitment: expect around 5 hours in Week 1 and about 2 hours a week after that for the rest of Month 1. It's a real commitment. Don't agree to be a buddy if you're already underwater.

Buddies volunteer. Nobody gets assigned to this against their will. And because it's real work and real time, being a buddy is recognized in performance reviews. If you've helped someone ramp well, that counts.

---

## 8. Onboarding Checklist Template

Use this as a living document during onboarding. The hiring manager and buddy both have a copy. Mark items complete as they happen.

**Pre-boarding (completed before Day 1)**

- [ ] Laptop ordered and shipping confirmed
- [ ] Google Workspace account created
- [ ] Slack account created and added to relevant channels
- [ ] GitHub org membership and repo access granted
- [ ] Notion access granted
- [ ] 1Password account created
- [ ] Welcome email sent by CEO with first week schedule
- [ ] Employee handbook sent for review
- [ ] Payroll enrollment forms sent via PEO
- [ ] Benefits enrollment forms sent via PEO
- [ ] Onboarding buddy assigned and introduced
- [ ] Buddy sends intro message to new hire

**Day 1**

- [ ] Welcome call with co-founders completed
- [ ] Dev environment set up with buddy
- [ ] All system access verified (Google, Slack, GitHub, Notion, 1Password)
- [ ] Architecture doc read
- [ ] Incident taxonomy read
- [ ] First PR opened and merged

**Week 1**

- [ ] 1-on-1 introductions with all team members scheduled and completed
- [ ] Attending all regular team meetings
- [ ] Reviewed recent GitHub PRs (merged and open)
- [ ] Pair-programming session with buddy on real work
- [ ] 2-3 PRs merged by Friday
- [ ] Overall architecture understood
- [ ] Clear mental map of where things live in the codebase

**Month 1**

- [ ] Owns a real project, feature, or deliverable
- [ ] Weekly 1-on-1s with manager happening
- [ ] Monthly check-in with co-founder completed
- [ ] Real contribution shipped to production (or equivalent for non-technical roles)
- [ ] 30-day checkpoint conversation with manager completed
- [ ] Benefits enrollment finalized
- [ ] Employee handbook acknowledgment signed

---

## 9. 90-Day Check-in

At 90 days, we do a more formal review. By this point the onboarding period is over and you should be operating as a full member of the team, not ramping.

The 90-day check-in covers a few things. How is the new hire performing relative to what we expected? Are there gaps in skills or context that need to be addressed? Are there concerns on either side that haven't been surfaced? Is the role still the right fit for what the person actually wants to do?

This is a two-way conversation. The new hire gets equal time to share feedback about the team, the role, and anything they'd change about how onboarding went. We take that seriously. If onboarding was confusing or something didn't work, we want to know so we can fix it for the next person.

After the 90-day check-in, you're fully integrated. The regular performance review cycle applies from here forward.

---

*See [06_Employee_Handbook_Outline.md](06_Employee_Handbook_Outline.md) for the handbook new hires receive before Day 1.*

*See [08_Performance_Review_Framework.md](08_Performance_Review_Framework.md) for what happens after onboarding ends.*
