# MIR | Model Incident Registry
## Contingency Plans

**Document**: 04 — Contingency Plans
**Version**: 1.0
**Classification**: Internal Operations
**Last Updated**: 2026-03-14
**Owner**: Executive Director

> Things will go wrong. The question isn't whether, it's when and how badly. This document covers the six most likely failure scenarios and the specific response plan for each. Every team member should read this before launch day. When a crisis hits, you shouldn't be reading this for the first time.

---

### Table of Contents

1. [Infrastructure Overload](#1-infrastructure-overload)
2. [Coordinated Spam and Registry Abuse](#2-coordinated-spam-and-registry-abuse)
3. [Provider Legal Threat](#3-provider-legal-threat)
4. [Key Engineer Departure](#4-key-engineer-departure)
5. [Grant Funding Falls Through](#5-grant-funding-falls-through)
6. [Data Quality Scandal](#6-data-quality-scandal)
7. [Additional Scenarios](#7-additional-scenarios)

---

## 1. Infrastructure Overload

### The Scenario

Traffic exceeds capacity. This could happen on launch day (Hacker News front page, viral tweet, major publication), or gradually as the submission rate outgrows the infrastructure. Symptoms: API response times spike above 2 seconds, 502/503 errors from the load balancer, database connection pool exhaustion, submission pipeline backing up.

### Severity Levels

**Level 1 (Degraded Performance)**: Latency up but everything still works. Users notice it's slow but can still submit and browse. Action: investigate and fix within 2 hours.

**Level 2 (Partial Outage)**: Some endpoints failing. Maybe submissions work but the dashboard is down, or new registrations fail but existing users can submit. Action: fix within 1 hour, communicate on status page.

**Level 3 (Full Outage)**: Nothing works. API returning errors across the board. Action: all-hands response, fix within 30 minutes or failover.

### Response Plan

**Immediate (first 15 minutes)**

The Engineering On-Call assesses which level we're at. Post to the status page with honest information: "We're experiencing higher than expected traffic. [What works / what doesn't]. Investigating." Do not say "brief interruption" if you don't know how long it will take.

**Short-term stabilization (15-60 minutes)**

If it's a traffic spike, enable rate limiting at the infrastructure level (not just application level). Reduce API response payloads (skip optional fields). Put the dashboard behind a CDN cache with a 1-minute TTL so origin doesn't get hammered. If the database is the bottleneck, enable read replicas if available, or add connection pooling. If it's a specific endpoint, consider temporarily disabling non-critical endpoints (stats, comparison views) to preserve submission and registration capacity.

**Medium-term fix (1-24 hours)**

Scale horizontally: add application server instances. Scale vertically if horizontal isn't ready: bump to bigger instances. If the database is the bottleneck and can't be scaled quickly, implement a write queue (accept submissions into a fast queue, process into the database asynchronously). This changes the user experience (submissions won't appear instantly) but keeps the system accepting data.

**Prevention (post-incident)**

Load test at 10x the peak traffic that caused the incident. Set up auto-scaling with triggers at 70% capacity. Implement circuit breakers so a failing component doesn't cascade. Document the incident, share the post-mortem publicly (transparency builds trust).

### Communication Templates

See [02_Launch_Day_Runbook.md](02_Launch_Day_Runbook.md), Section 9 for status page and social media templates.

Key message to always include: "The CLI stores submissions locally. Nothing is lost. Your data will sync when we're back."

---

## 2. Coordinated Spam and Registry Abuse

### The Scenario

Someone (or a group) decides to flood the registry with fake incidents. Motivations could range from trolling to deliberate sabotage by someone who doesn't want a public record of model failures. The attack could be obvious (thousands of identical submissions) or subtle (realistic-looking but fabricated incidents designed to poison the dataset).

This is MIR's existential risk. If the data can't be trusted, MIR is worthless. Our response must be fast and decisive, but also careful. Overreacting (deleting legitimate submissions) is almost as damaging as underreacting.

### Detection

**Automated detection signals:**
- Submission rate from a single API key exceeds 10x normal
- Multiple API keys submitting near-identical text
- Submissions with timestamps clustered within minutes from accounts created the same day
- Submissions that pass schema validation but fail semantic checks (e.g., incident description is lorem ipsum, model identifiers are gibberish)
- Unusual geographic concentration from disposable VPN endpoints

**Human detection signals:**
- Community members flagging suspicious incidents
- Social media posts bragging about or coordinating an attack
- Journalists asking "are these submissions real?"

### Response Plan

**Phase 1: Confirm and Contain (first 30 minutes)**

Confirm the attack is real, not just a burst of legitimate activity. Check submission content quality, not just volume. If confirmed, enable emergency rate limits immediately:

- New accounts (created in last 7 days): 2 submissions/hour
- All accounts: 10 submissions/hour
- Disable bulk submission API if one exists

Do not disable registrations unless the attack vector is mass account creation. Shutting out legitimate users during an attack is handing the attacker a win.

**Phase 2: Quarantine (30 minutes to 2 hours)**

Move suspicious submissions to a quarantine state. They're not deleted (we might be wrong) and they're not public (they might be fake). Quarantined incidents show as "under review" if accessed directly but don't appear in search results, stats, or the dashboard.

Identify the attack pattern. Is it one account? A botnet? A coordinated group? The pattern determines the response:

- Single account: suspend the account, quarantine its submissions, done
- Multiple accounts from same IP range: block the IP range, quarantine submissions
- Distributed attack with varied IPs: rely on content-based detection (semantic similarity, timing patterns, account age)

**Phase 3: Clean Up (2-24 hours)**

Review quarantined submissions. Legitimate ones get released. Confirmed spam gets permanently flagged (not deleted, flagged with reason). Publish a transparency report: "We detected and quarantined N spam submissions. Here's what happened and how we responded."

If the attack was sophisticated enough to get fake incidents into the public registry before detection, issue a data quality advisory. Mark affected incidents as "under review." Communicate clearly: "We identified potentially fabricated incidents submitted between [time] and [time]. These are being reviewed. Affected incident IDs: [list]."

**Phase 4: Harden (1-7 days)**

Based on the attack vector, implement additional defenses:
- If account creation was the vector: add email verification delay (account active 24 hours before submission allowed)
- If content quality was the vector: enhance the semantic validation pipeline
- If volume was the vector: implement progressive rate limiting (rates decrease with submission velocity)
- Consider adding proof-of-work challenges for high-velocity submitters

### The Nuclear Option

If the attack is severe enough to undermine trust in the entire dataset and can't be contained with the above measures, temporarily take the public registry offline. Display a message: "The registry is temporarily offline while we address a data integrity issue. The CLI continues to queue submissions locally. We'll be back within [timeframe]."

This is a last resort. Taking the registry offline signals to the world that MIR can be knocked down. But publishing data people can't trust is worse. Use this option only if the board agrees it's necessary.

---

## 3. Provider Legal Threat

### The Scenario

An AI model provider sends a cease-and-desist letter or threatens legal action. The claim could be: defamation (incident reports are "false and damaging"), trade secret violation (incident data reveals model behavior they consider proprietary), trademark infringement (using their model name in incident reports), or tortious interference (MIR's data causes customers to choose competitors).

This is a when, not an if. At least one provider will be unhappy with their data in a public failure registry. The question is whether they express that unhappiness through lawyers or through PR.

### Preparation (Before Launch)

**Legal counsel retained.** MIR must have an attorney experienced in nonprofit law, First Amendment / free speech issues, and tech sector disputes. This person should review the terms of service, privacy policy, and the general concept of MIR before launch. They don't need to be on retainer full-time, but they need to be reachable within 24 hours.

**Insurance.** D&O insurance covers board members. General liability insurance for the organization. Consider media liability insurance specifically for the data publication risk.

**Data practices designed for defensibility.** Every incident in the registry is user-submitted, structured data with a factual basis. MIR doesn't editorialize in the database. MIR doesn't say "Model X is bad." MIR says "User Y reported that Model X produced [specific behavior] at [time]." This is the crucial distinction. We're a registry, not a reviewer.

### Response Plan

**Hour 1: Don't Panic, Don't Respond**

Receive the letter. Read it carefully. Forward it to legal counsel. Do not respond to the provider. Do not post about it on social media. Do not discuss it publicly. Do not remove any data from the registry. Do not change anything about the product.

**Day 1: Legal Assessment**

Legal counsel assesses the merit of the claims. Most C&Ds are intimidation tactics with no legal basis. The key questions:

Is there an actual legal claim here? (Usually no. Factual reporting about product behavior is protected speech in most jurisdictions.) Are they actually going to sue, or is this posturing? (Look at the law firm. A top-tier litigation firm means they might be serious. A general corporate counsel letter is usually posturing.) What do they actually want? (Usually: remove specific incidents, stop collecting data about their model, or add a "response" mechanism.)

**Day 2-7: Strategic Response**

If legal counsel says the claims have no merit (most likely outcome): draft a polite, firm response declining to remove data and explaining MIR's legal position. Factual user reports about product behavior are protected speech. MIR is a platform for user reports, similar to a consumer review site.

If legal counsel identifies a legitimate concern (less likely, but possible): address the specific concern without compromising the mission. For example, if we're inadvertently publishing information that could constitute a trade secret (like specific model weights or training data details embedded in an incident report), we can redact that specific content without removing the incident.

**Communication Strategy**

If the legal threat becomes public (leak, journalist finds out): get ahead of the story. Publish a statement: "MIR received a legal communication from [provider]. We're reviewing it with our counsel. MIR remains committed to maintaining an open, factual registry of AI model behavior. No data has been removed."

If we're actually sued: this becomes a First Amendment / free speech case. There are organizations that will help. EFF, ACLU, Reporters Committee for Freedom of the Press. Reach out immediately. This is also a major fundraising moment. People rally behind underdogs being sued by big tech companies.

**What We Never Do**

We never remove data because a provider asks nicely or threatens loudly. If data is factually wrong, we have a correction process. If data is spam, we have a moderation process. But we do not remove accurate user reports because the subject of those reports doesn't like them. That's the whole point of MIR.

---

## 4. Key Engineer Departure

### The Scenario

The lead engineer (or one of a very small engineering team) leaves. In early-stage nonprofits, this can be catastrophic. One person often holds most of the systems knowledge, deployment access, and architectural context.

### Prevention (Before It Happens)

**Bus factor of 2, minimum.** No system, deployment, or process should depend on a single person. This means:

Every critical system must have at least two people with admin access and operational knowledge. Production deployment procedures must be documented well enough that someone who wasn't involved in building the system can follow them. Infrastructure credentials must be stored in a shared secret manager, not in someone's personal password manager.

**Documentation as insurance.** The deploy script should be documented. The architecture should be documented. The "why" behind non-obvious decisions should be documented. Not because documentation is fun, but because it's cheaper than rebuilding institutional knowledge from scratch.

**Competitive compensation.** Early-stage nonprofit doesn't mean below-market pay. If the engineering team is significantly underpaid, they will leave. Budget for competitive salaries in grant applications. This is an operational cost, not a nice-to-have.

### Response Plan (When It Happens)

**Week 1: Stabilize**

Immediately audit what the departing person has access to. Rotate all credentials they had access to. Ensure deployment and operations can continue. If the departing person is willing, schedule knowledge transfer sessions (minimum 3 hours, ideally spread over 2-3 days). Record these sessions. Document everything they say that isn't already written down.

**Week 2-4: Assess and Recruit**

Assess: what was this person doing that nobody else can do? That's the urgent hire. Post the role immediately. For a nonprofit, emphasize mission and impact in the job posting, not just compensation. Reach out to the advisory board for referrals. Consider contracting for the interim (a known-good freelancer covering critical functions while the full-time search runs).

**Ongoing: Prevent Recurrence**

Every time someone leaves, it should be less painful than the last time. After each departure, update documentation to cover gaps discovered during transition. Add the newly identified single-point-of-failure areas to the "bus factor" audit.

---

## 5. Grant Funding Falls Through

### The Scenario

The primary grant application is rejected, or a promised grant is delayed. For a nonprofit that depends on grants for operational funding, this can mean the difference between continuing operations and shutting down.

### Prevention (Diversify Early)

Never depend on a single funding source. By month 6, MIR should have at least three active grant applications or funding relationships. The target: no single funder represents more than 40% of the operating budget.

**Funding mix targets for year 1:**
- Foundation grants: 60%
- Individual donations (including founding team contributions): 20%
- In-kind contributions (donated infrastructure, volunteer time): 15%
- Enterprise data subscriptions (if launched): 5%

### Response Plan

**Immediate (funding gap confirmed)**

Calculate the runway. How many months can MIR operate at current spend? If the answer is less than 6 months, this is a critical situation. If it's less than 3 months, this is an emergency.

**Short-term (1-2 weeks)**

Reduce non-essential spending immediately. Freeze any planned hires. Reduce infrastructure to the minimum needed to operate (smaller instances, fewer replicas, longer retention before scaling). Do not reduce engineering headcount unless absolutely necessary. The product is the thing that makes the next grant application compelling.

**Medium-term (1-3 months)**

Accelerate alternative funding applications. Apply to every relevant foundation identified in the [30/60/90 plan](03_Post_Launch_30_60_90_Day_Plan.md). Launch a public fundraising campaign if appropriate (GoFundMe, Open Collective, GitHub Sponsors). Reach out to the advisory board for emergency introductions to potential funders.

If the intelligence reports are generating attention, approach organizations that want sponsored research (with strict conflict-of-interest rules: funders don't get to influence findings).

**Emergency (runway under 3 months)**

The board must be briefed immediately. Options to discuss:

Wind down gracefully: open-source everything, publish all data, archive the registry as a static dataset. This preserves the work even if the organization can't continue.

Merge with an existing organization: an established AI safety nonprofit might want to absorb MIR as a program rather than see it die. This preserves the mission but sacrifices independence.

Bridge funding from board members: personal loans or donations from board members to cover 2-3 months while applications are pending. This is a last resort and puts board members in a difficult position.

The Executive Director must communicate honestly with the team about runway. Surprises about funding are the fastest way to lose good people.

---

## 6. Data Quality Scandal

### The Scenario

A researcher, journalist, or AI provider discovers that a significant portion of MIR's data is low-quality, fabricated, or systematically biased. Maybe someone finds that 30% of incidents against a specific model were submitted by a single person with an obvious grudge. Maybe an analysis shows that MIR's validation pipeline missed a large batch of spam that corrupted the stats. Maybe a research paper uses MIR data and finds it unreliable.

This is the scenario that kills MIR's credibility permanently if handled poorly.

### Prevention

**Transparency by default.** Every moderation action is logged. Every data quality metric is public. Every methodology is documented. If someone wants to audit MIR's data, they should be able to. Not because they asked, but because we built it that way from the start.

**Continuous quality monitoring.** Weekly data quality report (internal): what percentage of submissions passed automated validation, what percentage were moderated, what percentage were rejected, what were the rejection reasons, are there patterns in low-quality submissions?

**Anti-gaming measures.** The submission pipeline should track behavioral signals: submission velocity, account age, diversity of models reported on, consistency of severity ratings, free-text quality. Accounts that submit only against one model, or submit at suspiciously regular intervals, get flagged for review.

### Response Plan

**Hour 1: Assess the claim**

Is the claim accurate? This is the first and most important question. Don't get defensive. Don't rush to dismiss it. Pull the data. Run the analysis. If someone says "30% of incidents against Model X are from one account," check if that's true. If it is, own it.

**Day 1: Determine scope**

How much of the dataset is affected? Is this a narrow problem (one bad actor, one time period) or a systemic issue (the validation pipeline has a blind spot)? The scope determines the response.

**Narrow problem (isolated bad data):**
- Quarantine affected incidents
- Publish a data quality advisory: "We identified N incidents submitted by [account/pattern] that did not meet our quality standards. These have been quarantined. Affected incident IDs: [list]."
- Recalculate any stats or reports that included the bad data
- Publish corrected stats

**Systemic problem (validation pipeline failure):**
- This is more serious. Acknowledge the problem publicly and immediately
- "We've identified a gap in our data validation process that allowed [description] to enter the registry. We're conducting a full audit."
- Run a full dataset audit. Flag or quarantine all incidents that fail updated quality checks
- Publish the audit results, even if they're embarrassing. Especially if they're embarrassing
- Update the validation pipeline to prevent recurrence
- Publish a detailed post-mortem

**Day 7-30: Rebuild trust**

Invite external researchers to audit the dataset. Publish the methodology for the audit so it's reproducible. Implement the stronger quality measures identified during the post-mortem. Consider establishing a Data Quality Advisory Committee with external members who have no financial interest in MIR's success.

### The Key Principle

Transparency is the only path to recovering credibility. Hiding a data quality problem, downplaying it, or getting defensive about it will end MIR. Owning it, fixing it, and showing your work gives MIR a chance to come back stronger. People forgive honest mistakes. They don't forgive cover-ups.

---

## 7. Additional Scenarios

### Launch Delay

If the pre-launch checklist (see [01_Pre_Launch_Checklist.md](01_Pre_Launch_Checklist.md)) can't be completed on time, postpone the launch rather than launching with incomplete prerequisites. Communicate to press contacts early: "We're pushing the launch by [X weeks] to ensure [reason]. New date: [date]." A short, explained delay is far better than a botched launch.

### Negative Press on Launch Day

Don't engage in a back-and-forth. Publish a factual response if there are errors. Otherwise, let the work speak. The first intelligence report (day 90) is the best rebuttal to "this is useless" criticism.

### Competitor Launches Similar Product

This validates the problem space. Focus on what makes MIR different: nonprofit independence, open data, community-driven. Don't trash the competitor. The market for AI accountability is big enough for multiple players.

### Team Conflict

In a small team under launch pressure, conflicts happen. The Executive Director mediates. If the conflict involves the Executive Director, the board chair mediates. Resolve conflicts within 48 hours. Unresolved interpersonal issues destroy small teams faster than any external threat.

### Security Breach (User Data Exposed)

Invoke incident response immediately. Notify affected users within 24 hours (72 hours maximum per GDPR if EU users affected). Engage a forensic security firm. Publish a full disclosure within 7 days. Offer credit monitoring if PII was exposed. This will be expensive and painful, but delayed or incomplete disclosure is always worse.

---

*Cross-references: [01_Pre_Launch_Checklist.md](01_Pre_Launch_Checklist.md) | [02_Launch_Day_Runbook.md](02_Launch_Day_Runbook.md) | [05_Success_Criteria_and_Go_No_Go.md](05_Success_Criteria_and_Go_No_Go.md)*

---

**MIR | Model Incident Registry**
*The CVE for AI Model Behavior*
