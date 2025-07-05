# MIR | Model Incident Registry
## Technical Debt Management

**Document Version**: 1.0
**Last Updated**: March 2026
**Owner**: Engineering

---

## Table of Contents

1. [Philosophy](#1-philosophy)
2. [Debt Tracking Protocol](#2-debt-tracking-protocol)
3. [Debt Categories](#3-debt-categories)
4. [Refactor Sprints](#4-refactor-sprints)
5. [API Deprecation Policy](#5-api-deprecation-policy)
6. [API Breaking Changes Policy](#6-api-breaking-changes-policy)
7. [Dependency Management](#7-dependency-management)
8. [Security Patches](#8-security-patches)
9. [Open Source Considerations](#9-open-source-considerations)
10. [Debt Metrics](#10-debt-metrics)

---

## 1. Philosophy

Technical debt is a loaded term. Engineers use it to mean everything from "this code is ugly" to "this thing will bring down production someday." Those are very different problems and they deserve different responses.

The useful framing is that debt is a trade-off, not a mistake. When we shipped the first version of the incident submission pipeline without a retry queue, that was a deliberate choice. We needed something working faster than a production-grade message queue would take to implement. We knew we'd pay for it later. The shortcut was the right call at the time.

What makes debt toxic isn't taking shortcuts. It's taking shortcuts silently. Untracked debt is the dangerous kind because nobody knows it exists until something breaks. The engineer who wrote the code that skips retry logic is gone, the original trade-off reasoning is lost, and the person who inherits it has no context for how risky it actually is.

Our approach is simple: document every deliberate shortcut, give it a risk level, and have a plan to fix it. Not necessarily a date. Not necessarily this quarter. But a written acknowledgment that it exists, why it exists, and what the path forward looks like.

This also means we don't treat refactoring as optional or heroic. It's maintenance. The same way you change the oil in a car not because something is visibly broken but because not doing it will break something eventually.

---

## 2. Debt Tracking Protocol

Every intentional shortcut gets a GitHub Issue with the `tech-debt` label before the code ships. Not after. Not "we'll file it eventually." Before.

The issue must contain five things:

**What the shortcut is.** Not vague, not generic. Specific. "The incident submission endpoint does not retry on database write failures. If the write times out, the CLI gets a 200 response but the incident is silently dropped." That's a useful description. "Database error handling is incomplete" is not.

**Why we took it.** The original context. "We needed to ship the beta submission flow in two days and the retry queue infrastructure wasn't ready. We made a deliberate call to use synchronous writes with a best-effort error response rather than block on a proper retry implementation." This matters. The next engineer who reads this issue deserves to know this was a choice, not an oversight.

**What the correct solution looks like.** A brief description of the right approach. "The correct solution is an async write pipeline with a message queue (we're already using SQS in other parts of the stack). The submission endpoint should enqueue the incident, return 202 Accepted to the CLI, and have a background worker that handles retries, dead-letter handling, and confirmed delivery to the registry."

**Estimated effort to fix.** T-shirt size. "This is a 2-3 week effort including the queue integration, worker implementation, dead-letter monitoring, and CLI-side handling for 202 responses."

**Risk level if we don't fix it.** High / Medium / Low, with a brief explanation. "High. Under normal load this rarely triggers. Under load spikes during a major model release or incident cluster, write timeouts increase significantly and we will silently lose submissions. For a registry whose entire value proposition is completeness, this is a serious reliability risk."

No issue filed? It didn't happen. If an engineer takes a shortcut without filing the issue, that's a code review flag: the PR doesn't merge until the debt issue is filed.

---

## 3. Debt Categories

We track debt in five categories. Each one has different risk profiles and different remediation approaches.

### Infrastructure Debt

Scaling workarounds, missing monitoring, insufficient alerting, manual processes that should be automated, cloud resource configurations that work now but won't under load. Infrastructure debt is often the most dangerous because it's invisible until it isn't.

Examples at MIR: running the taxonomy engine as a cron job instead of a proper event-driven pipeline. Using a single Postgres instance without read replicas. No distributed tracing across the CLI-to-API-to-database path. These are all things we shipped knowing we'd need to fix them.

Infrastructure debt gets a "will this cause an outage?" risk assessment. If the answer is "yes, probably, once we hit X scale," it's high priority regardless of how inconvenient the timing is.

### Code Quality Debt

Missing tests, copy-paste code that should be a shared utility, functions that do too many things, variable names that made sense in a 2am coding session and make no sense now, error handling that swallows exceptions and logs nothing. This is the most common type of debt and also the most easily accumulated in a fast-moving project.

Code quality debt directly affects contributor experience in an open source project. A codebase full of untested, poorly named, hard-to-follow code discourages outside contributions. Contributors who can't understand the code can't fix bugs in it. Contributors who can't run the tests can't verify their changes don't break anything.

We track this category with a specific focus on test coverage. Our target is 80% line coverage across the TypeScript codebase and the Rust CLI. Any new code that ships without tests is code quality debt by definition.

### Architectural Debt

Wrong abstractions, missing layers, components that have too many responsibilities, tight coupling that should be loose coupling, data that lives in the wrong place. Architectural debt is the hardest to fix because changing architecture means changing behavior, and changing behavior at scale requires careful coordination.

The most common architectural debt pattern in a project like MIR is services that started small and got features added until they became a mess. The incident processing pipeline is particularly prone to this: it started as a simple write operation and will accumulate deduplication logic, taxonomy classification, embedding generation, anomaly detection, and more. Without deliberate architectural boundaries, that pipeline becomes untestable and fragile.

Architectural debt items get flagged when they're blocking other work. If we can't add the anomaly detection feature cleanly because the processing pipeline is too tangled, the architectural debt that caused the tangle becomes high priority.

### Dependency Debt

Outdated packages, deprecated API usage, libraries that are no longer maintained, transitive dependencies with known vulnerabilities, packages that were fine at version 1.x and became problematic at version 3.x. This category is mostly managed automatically (see Dependency Management below) but requires human judgment for major version updates and orphaned packages.

We also track dependencies where we're using a library for one small thing and could replace it with a few lines of native code. Dependencies have a cost: they add to install size, they introduce security exposure, they require maintenance attention. A dependency we added for convenience that has since grown into a liability gets refactored out.

### Documentation Debt

Missing API documentation, stale architecture diagrams, getting started guides that assume knowledge the reader doesn't have, inline code comments that describe what the code does instead of why, changelog entries that are too vague to be useful. Documentation debt is easy to deprioritize because it doesn't break anything immediately. But it creates a compounding burden: every undocumented thing is either a support question waiting to happen or a contribution that won't arrive because the contributor didn't know where to start.

We treat documentation debt with the same tracking rigor as code debt. Missing docs for a public API endpoint gets a GitHub Issue the same day the endpoint ships, not when someone complains about it.

---

## 4. Refactor Sprints

Every fourth sprint is a refactor sprint. That works out to roughly every 8 weeks given our 2-week sprint cadence.

Refactor sprints have one rule: no new features. We address existing debt, improve test coverage, clean up code, update dependencies, and fix documentation gaps. That's it. If a P0 security issue or P0 data loss bug appears during a refactor sprint, we handle it. Otherwise, the sprint is debt-only.

This is non-negotiable. Not under deadline pressure, not for a conference demo, not because an enterprise customer is waiting on a feature. We have watched too many projects commit to "we'll refactor it later" and then never find a later. The refactor sprint is the forcing mechanism that makes later a real calendar date.

### Refactor Sprint Planning

Two weeks before a refactor sprint, the team reviews the open `tech-debt` issues sorted by risk level. We identify the items to tackle, estimate the work, and scope the sprint. We don't try to fix everything. We prioritize:

1. High-risk debt items (ones that could cause an outage, data loss, or security exposure)
2. Debt that is actively blocking feature work
3. Debt that affects contributor experience (test coverage, documentation, code clarity)
4. Everything else

We also review test coverage reports before the sprint and identify specific modules or files with low coverage. During the sprint, at least one person works on test coverage for whichever area is lowest.

### Refactor Sprint Output

At the end of a refactor sprint, we publish a brief summary in the changelog: what debt was addressed, what was the risk reduction, what's still outstanding and why we didn't get to it. This keeps the team honest about whether the refactor sprint was actually used for debt or if it quietly became a feature sprint.

### When Teams Push Back on Refactor Sprints

There will be pressure to skip a refactor sprint. The conversation usually sounds like: "We're so close to shipping X. Can we push the refactor sprint back by one sprint?"

The answer is no, with an explanation: if we push it back once, we'll push it back again. The value of the policy is its unconditional nature. The moment it becomes negotiable, the negotiation never stops.

If the team genuinely believes a specific piece of work is more urgent than any of the open debt items, that's a conversation about reprioritizing the debt items in the queue, not about skipping the sprint. Maybe some of the planned refactor work can move to a future sprint and we use part of the current refactor sprint for the urgent work. But we don't cancel the sprint.

---

## 5. API Deprecation Policy

When we need to remove or change a public API endpoint, we follow a structured process. Surprises are not okay. Developers who build on MIR's API need predictable behavior.

### Announcing Deprecation

When an endpoint is marked for deprecation, the response headers start including a `Sunset` header with the planned removal date, and a `Link` header pointing to the migration guide. These are standard HTTP deprecation headers.

Simultaneously, we update the API documentation to mark the endpoint as deprecated, add a banner to the endpoint's documentation page, and publish a blog post or changelog entry explaining why the endpoint is being deprecated and what developers should use instead.

We don't deprecate anything without a migration path ready. If the replacement isn't built yet, we don't deprecate the old thing yet.

### The Migration Guide

The migration guide is a first-class document, not a footnote. It should cover:

- What the old endpoint does and what it's being replaced with
- Side-by-side API comparison (request and response schema changes)
- Code examples in TypeScript (matching the MIR CLI), Python, and curl
- Common gotchas: places where the behavior is subtly different even if the schema looks similar
- A clear deadline with no ambiguity

### Deprecation Window

Endpoints stay live for a minimum of 6 months after deprecation is announced, even if the replacement is ready. 6 months is enough time for developers who are paying attention. It's also enough time to show up on their backlog even if they're slow to upgrade.

If the endpoint has significant usage at the 6-month mark (more than 5% of API traffic), we evaluate whether to extend the window. We don't extend as a default, but we don't remove a heavily-used endpoint right on schedule if we know it will break a significant number of integrations.

### Removal

When the endpoint is finally removed, it returns a 410 Gone with a response body that includes a link to the migration guide. Not a 404 (which implies the endpoint never existed), not a 301 redirect to the new endpoint (which might silently break things). A 410 that explicitly says "this endpoint is gone, here's what to do."

---

## 6. API Breaking Changes Policy

A breaking change is anything that requires callers to update their code to continue functioning. This includes:

- Removing an endpoint
- Removing a field from a response
- Changing the type or format of a field
- Changing the semantics of a parameter without changing its name
- Changing authentication requirements
- Adding required parameters to existing requests

It does not include:
- Adding new optional fields to responses (callers should handle unknown fields)
- Adding new endpoints
- Improving performance or error messages

### Before Version 1.0

Pre-1.0, minor version bumps can include breaking changes. This is what semantic versioning says, and we follow it. Pre-1.0 means we're still figuring out the right API shape. We document every breaking change in the changelog and increment the minor version, but we don't require a 6-month deprecation window.

This window is short. We aim to reach 1.0 within 12-18 months of the public launch.

### Post-1.0

After 1.0, breaking changes only happen in major versions. The process is:

**RFC and design doc.** The change is proposed in a GitHub Discussion with a full explanation of why the current behavior is wrong, what the new behavior will be, and what the migration path looks like. The RFC stays open for 30 days for community feedback.

**Community feedback period.** 30 calendar days, not business days. We actively solicit feedback from known API users. We reach out directly to enterprise customers who use the affected endpoints. We don't treat this as a formality. If the community raises a legitimate objection, we address it.

**Migration guide written before deprecation is announced.** The migration guide and code examples are complete before we tell anyone the old behavior is going away. We don't announce deprecation and then write the migration guide.

**6-month deprecation period.** The old behavior stays live and supported.

**Major version bump.** The breaking change ships in a major version. We don't include multiple breaking changes in one major version release as a strategy to "batch" them. Each major version should represent a manageable upgrade for existing users.

### Additive Changes Are Free

We add new fields to API responses, new optional parameters, and new endpoints whenever we need to without waiting for a major version. These changes are backwards-compatible by design. We communicate them via changelog, but they don't require any migration process.

---

## 7. Dependency Management

### Automated Updates with Renovate

We run Renovate for automated dependency updates. Renovate opens PRs on a schedule. The PR includes the changelog diff and links to any known breaking changes.

Our Renovate config sets different merge policies by update type:

**Security updates** (any package, any version bump where the update fixes a CVE): merge within 48 hours if tests pass. If tests fail, fix them and merge immediately. Security updates don't wait.

**Patch updates** (e.g., `1.2.3` to `1.2.4`): merge automatically if all tests pass. No human review needed.

**Minor updates** (e.g., `1.2.x` to `1.3.0`): reviewed weekly by the on-call engineer. Check for unexpected behavior changes in the changelog. Merge if nothing alarming, defer to next week for discussion if something needs attention.

**Major updates** (e.g., `1.x` to `2.0`): require manual review by the engineer most familiar with how we use that dependency. Read the migration guide. Check for any usage patterns in our codebase that would be affected. Test thoroughly on a branch before merging.

### Version Pinning Policy

**In applications** (the agent server, the dashboard, CLI binary): we pin exact versions. `"express": "4.18.2"`, not `"^4.18.2"`. Exact versions mean reproducible builds. The lock file commits to the repo.

**In libraries** (npm packages that other people install): we use version ranges. If we publish the MIR TypeScript SDK as an npm package, we specify peer dependencies with ranges to give consumers flexibility. We pin nothing in the published package.json except for packages with a history of breaking minor releases.

### Orphaned and Abandoned Packages

Any dependency that hasn't had a release in 18+ months gets flagged for review. Abandoned packages don't get security updates. If we're using an abandoned package for something that touches user data, authentication, or network requests, we replace it. If we're using it for something lower-risk like a color utility, we evaluate whether to replace it, vendor it, or find an actively maintained alternative.

### Auditing

We run `npm audit` in CI on every PR. Any high or critical vulnerability blocks merge. Any moderate vulnerability generates a warning and a 7-day deadline to address it. Low severity findings are logged but don't block.

---

## 8. Security Patches

Security patches take priority over everything. No sprint planning, no impact vs effort matrix, no scoring. If there's a known vulnerability in our code or a critical CVE in a dependency, we fix it and ship.

### Our Code

If we discover a vulnerability in MIR's own code:

- **Critical** (CVSS 9+, unauthorized data access, remote code execution, privilege escalation): fix and release within 24 hours of confirmation. If the fix isn't ready in 24 hours, take the affected surface offline until it is.
- **High** (CVSS 7-8.9, significant data exposure, authentication bypass): fix within 72 hours.
- **Medium** (CVSS 4-6.9, limited exposure, requires specific conditions): fix within 1 week.
- **Low** (CVSS below 4): fix in the next regular sprint.

We publish a security advisory for critical and high vulnerabilities after the fix is deployed, following coordinated disclosure norms. We don't disclose before the patch is live.

### Responsible Disclosure

We maintain a security contact email (`security@mir.dev`) and publish a security policy in the GitHub repo (SECURITY.md). We commit to acknowledging reports within 48 hours and to coordinated disclosure: the reporter agrees not to publish before we've shipped a fix, and we credit them in the advisory.

We do not offer a bug bounty program currently. That's a financial decision. We acknowledge in the SECURITY.md that we can't pay for reports and encourage responsible disclosure regardless.

### Dependencies

We subscribe to GitHub's Dependabot alerts and to CVE feeds for our primary dependencies. When a CVE appears that affects a package we use:

- Check whether our usage pattern is actually affected (some CVEs are exploitable only in specific usage contexts we don't have)
- If affected: update immediately regardless of sprint status. Renovate makes this fast because the dependency update infrastructure is already in place.
- If unaffected: document why we're not affected in the GitHub Issue created by Dependabot, and close it. We don't leave unreviewed security alerts open.

---

## 9. Open Source Considerations

Technical debt in an open source project has consequences that go beyond just our own team's velocity.

### Contributors See Everything

Every messy module, every function with unclear naming, every missing test is visible to anyone who reads our code. That matters because it shapes whether contributors want to contribute. A codebase that looks like it was thrown together discourages outside work, even if all the important functionality is correct. Contributors make a judgment call about whether working with a codebase is worth their time, and code quality is a significant input.

We don't hold ourselves to perfect code. We hold ourselves to code that an experienced engineer can read, understand, and modify without being confused. That's a different bar and a more achievable one.

### Missing Tests Mean Unsafe Contributions

The biggest open source debt problem isn't messy code. It's missing tests. When a contributor opens a PR to fix a bug, how do they know they haven't broken something else? If we have good test coverage, they run the tests, they see nothing failed, they have reasonable confidence. If we have 40% coverage, they make a change and pray.

Missing tests don't just slow us down. They actively discourage contributors who care about quality, and they make it easier to accidentally accept a PR that breaks something. This is why test coverage is one of the explicit outputs of our refactor sprints.

### Documentation Is Part of the Product

For an open source project, the docs are as important as the code. A contributor who can't understand the architecture can't make architectural changes. A developer who can't find the getting started guide can't use the project. We treat documentation debt with the same priority as code debt.

Specifically, we maintain:

- **Architecture overview** (`docs/architecture.md`): updated when the architecture changes, not quarterly
- **Contributing guide** (`CONTRIBUTING.md`): covers local setup, testing, PR process, code style, and how we make decisions
- **API reference**: auto-generated from code annotations, but the annotations must be accurate
- **Incident schema reference**: human-written, reviewed quarterly

Any doc that becomes stale gets a `documentation` GitHub Issue filed against it when the staleness is noticed. "Noticed the architecture doc still references the old sync submission pipeline" is a valid issue.

### First-Time Contributor Experience

We maintain a set of "good first issue" labels on GitHub Issues. These are tasks where:

- The scope is small and well-defined
- The correct approach is clear (either obvious or explained in the issue)
- The change doesn't require deep familiarity with the codebase
- A test should accompany the change (so the contributor learns our testing patterns)

We review the "good first issue" pool monthly. Issues that have been sitting open for 3+ months without a contributor either get removed from the pool (maybe they're harder than they look) or get more detailed setup instructions added.

When a first-time contributor opens a PR, they get a review within 3 business days. Not a merge, necessarily. But a review, feedback, and a clear path to merge. First-time contributors who wait 2 weeks for any response don't become repeat contributors.

---

## 10. Debt Metrics

We track these and review them in the retrospective before each refactor sprint.

### Open Tech Debt Issues by Risk Level

A count of open `tech-debt` labeled issues broken down by risk level (High / Medium / Low). This is our primary debt inventory metric. A growing high-risk count is a warning sign even if the total count stays flat.

We target: High risk issues open for more than 2 refactor sprints should be rare. If we have more than 3 high-risk debt items that have survived multiple sprints without being addressed, something is wrong with our prioritization.

### Test Coverage Percentage

We track line coverage weekly via CI reports. Stored in a simple time-series: date, coverage percentage, module breakdown. We're targeting 80% overall and 70% minimum for any single module. A module below 70% gets flagged in refactor sprint planning.

We also track coverage trends, not just absolute values. A module that was at 75% coverage and is now at 60% means tests were skipped during recent development. That's a regression and it gets attention.

### Dependency Freshness

The average age of our dependencies, measured as months since the latest installed version was released. This is a rough proxy for how current our stack is. A score above 18 months average means we're falling behind. Below 6 months means we're either doing a good job keeping up or we're merging updates without adequate review.

We compute this monthly: pull the installed versions from package-lock.json, query npm for each package's release date, compute the mean. It's not a perfect metric but it gives a useful trend line.

### Time Since Last Refactor Sprint

This one is a check on the process itself. If the last refactor sprint was more than 10 weeks ago, something has broken down. We track the calendar date of the last refactor sprint and surface it in team standups when it starts getting stale.

### Debt Burn Rate

Count of tech debt issues closed per refactor sprint vs opened between sprints. If we're closing 5 per sprint and opening 8, the pile is growing. If we're closing 8 and opening 3, we're making progress. We aim for a neutral or negative trend over any 6-month window. Aggressive debt creation followed by aggressive paydown in refactor sprints is fine. Persistent growth without paydown is not.

---

*Related documents: [11_Feature_Prioritization_Framework.md](11_Feature_Prioritization_Framework.md), [10_Beta_Testing_Strategy.md](10_Beta_Testing_Strategy.md), [08_Security_and_Compliance_Framework.md](08_Security_and_Compliance_Framework.md), [09_DevOps_and_Infrastructure_Plan.md](09_DevOps_and_Infrastructure_Plan.md)*
