# MIR | Model Incident Registry
## Sprint and Release Planning

**Document Type:** Engineering Process
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Engineering

---

## Table of Contents

1. [Sprint Structure](#sprint-structure)
2. [Sprint Ceremonies](#sprint-ceremonies)
3. [Release Cadence](#release-cadence)
4. [Open Source Release Process](#open-source-release-process)
5. [Branch Strategy](#branch-strategy)
6. [Issue Tracking and Prioritization](#issue-tracking-and-prioritization)
7. [Definition of Done](#definition-of-done)
8. [Emergency Release Process](#emergency-release-process)
9. [Changelog Management](#changelog-management)

---

## Sprint Structure

MIR runs two-week sprints. That's it. Not three weeks, not one week. Two weeks is long enough to ship something meaningful and short enough to catch direction mistakes before they compound.

The sprint week pattern is:

- **Monday, Week 1:** Sprint planning. New sprint starts.
- **Tuesday through Thursday, Week 1:** Execution. Async standups in Discord.
- **Friday, Week 1:** End of first week. No ceremony, just a gut-check message in Discord: blockers, concerns, anything that needs attention.
- **Monday through Thursday, Week 2:** Execution continues.
- **Friday, Week 2:** Sprint review at 2pm. Retrospective immediately after. Sprint ends.
- **Weekend:** Nothing. The team rests.

The team is distributed. Most synchronous communication happens in a 2-hour overlap window that everyone commits to. Planning and retrospectives require live attendance. Everything else is async-first.

**Capacity planning:**

Each sprint starts with a capacity check. Everyone estimates their available hours after accounting for PTO, personal commitments, and expected non-sprint work (support, on-call, meetings). We don't assume 100% availability. We don't plan to 100% capacity. We plan to 75% of actual hours and leave slack for the unexpected.

Velocity is tracked as story points completed per sprint. We use a simple Fibonacci scale: 1, 2, 3, 5, 8, 13. Anything estimated at 13 gets broken down before it enters a sprint. Stories above 8 are a warning sign that we haven't thought it through enough.

---

## Sprint Ceremonies

### Sprint Planning (Monday, Week 1 | 90 minutes max)

**Who's required:** Engineering lead, all engineers, product lead.

**Input:** Prioritized backlog from GitHub Issues + Linear milestone. Capacity estimates from each engineer.

**What happens:**

1. Product lead presents the sprint goal in one sentence. Not a list of features. A single outcome. Example: "After this sprint, a developer can submit an incident from the CLI and see it in the registry."
2. Engineers pull stories from the top of the backlog. Each story gets a point estimate. If there's disagreement, we talk for two minutes and pick a number. We don't debate indefinitely.
3. Sprint backlog is locked. Nothing gets added mid-sprint without removing something of equal or greater size.
4. Sprint goal is posted in the `#current-sprint` Discord channel. Everyone has it visible.

**Output:** Sprint backlog committed in Linear. Sprint goal documented. No ambiguity about what we're building.

**What doesn't happen in planning:** Design debates about future features. Architecture decisions not needed for this sprint. Anything that should have been a pre-sprint refinement session.

### Daily Standup (Async | posted by 10am local time)

We don't do synchronous standups. The team is distributed and the 15-minute daily sync ritual wastes more time than it saves. Instead, everyone posts a standup update in Discord by 10am their local time, using this format:

```
Done: [what I completed since last update]
Doing: [what I'm working on today]
Blocked: [anything blocking me, or "nothing"]
```

If someone posts "Blocked: waiting on design for the confirmation modal," that's a signal for the design lead to respond that day, not at the next planning meeting.

The engineering lead reads all standups every morning. If two days pass without a blocker being resolved, it becomes a synchronous conversation.

### Sprint Review (Friday, Week 2 | 60 minutes max)

**Who's required:** Engineering lead, all engineers, product lead. Stakeholders and community members are welcome but optional.

**What happens:**

1. Demo everything that met the Definition of Done. Live demos only. Screenshots are not a demo.
2. Engineers present their own work. No proxies.
3. Stakeholders ask questions. Product lead captures feedback.
4. Anything not completed gets triaged: carry it forward, descope it, or understand why it missed.
5. Sprint velocity is recorded.

**What this isn't:** A status report read-out. If we're just reporting that we did the things we said we'd do, the meeting isn't adding value. The value is in the demo, the feedback, and the honest accounting of what didn't make it.

For the open source community, the sprint review output is a brief post in GitHub Discussions: what shipped, what's next, what's on the table for community input. We do this every sprint, no exceptions. It's how we stay credible as an open source project.

### Retrospective (Friday, Week 2 | 45 minutes max)

Immediately after the sprint review. Same attendees.

We use the Start/Stop/Continue format. Nothing fancy.

- **Start:** Things we should start doing that we haven't tried yet.
- **Stop:** Things we're doing that aren't working.
- **Continue:** Things that are working and should keep happening.

Each person contributes one item per category. We vote on the most important themes. The engineering lead captures action items with owners and due dates. Action items that don't get done by the next retro get called out.

Retrospective notes are kept in a shared doc (not public). Patterns that repeat across multiple retros get escalated to process changes.

---

## Release Cadence

MIR has four types of releases, each with its own schedule and process.

### CLI Patches (Weekly)

Bug fixes and minor improvements to the `mir` CLI. These ship every Tuesday if there's anything to ship. If there's nothing to ship, we skip the week without announcement.

Patch releases follow semver: `1.0.0` to `1.0.1`. No breaking changes. No new features. Just fixes.

The patch release process is automated. PRs labeled `patch` with merged status trigger the release pipeline on merge to `main`. A GitHub Action runs the test suite, bumps the patch version, publishes to npm, and creates a GitHub release with auto-generated notes from commit messages.

### CLI Minor Releases (Monthly)

New features that don't break the existing API. These ship on the first Tuesday of every month, or they don't ship that month. We don't slip minor releases by a few days. Either it's ready by the release cut date (three days before release Tuesday) or it waits for next month.

Minor releases follow semver: `1.0.0` to `1.1.0`. They require:

- All new features merged to `release/1.1.x` branch
- Full test suite passing
- Changelog entry written and reviewed
- Release notes drafted (human-written, not auto-generated)
- `npm install -g @mir-registry/cli` tested manually on macOS, Linux, and WSL2

### CLI Major Releases (Quarterly)

Breaking changes only. These go with the quarterly roadmap milestones (Q2, Q3, Q4, Q5 roughly matching the phase boundaries in `04_Product_Roadmap_12_Month.md`).

Major releases require:

- Migration guide published before release
- At least 6 weeks of announcement in advance
- Deprecation of the old behavior in the prior minor release
- Community RFC (Request for Comments) posted in GitHub Discussions for any breaking API changes
- Old major version maintained with security patches for 6 months post-new-major release

### API Versioning

API versions are tied to major CLI releases. `v1` of the API ships with CLI `1.x`. `v2` ships when CLI `2.0` ships. We don't version the API independently of the CLI unless there's a compelling reason.

Breaking API changes follow the same deprecation policy: 6 months notice, migration guide, old version maintained with security patches for 6 months after the new version launches.

Non-breaking API additions (new fields, new endpoints) ship continuously. The OpenAPI spec is updated on every PR that touches the API. We don't batch non-breaking API changes.

### Dashboard (Continuous Deployment)

The Next.js dashboard deploys on every merge to `main`. No scheduled release cadence. If a change is tested and reviewed, it ships.

The dashboard has no semver. It has a deployment timestamp. We don't do versioned dashboard releases because the dashboard is a web app, not a client library. Users don't pin to a dashboard version.

---

## Open Source Release Process

This covers how a change gets from a contributor's PR to a published release. For the CLI.

### Step 1: PR Submitted

All changes, including from core team members, go through PRs. Direct pushes to `main` are disabled. The only exception is the release bot, which handles version bumps.

PR requirements:
- Linked to a GitHub Issue
- Tests written and passing in CI
- Changelog entry in the `Unreleased` section of `CHANGELOG.md`
- Self-review completed (author checks their own diff before requesting review)

CI runs automatically on every PR: TypeScript type checking, unit tests, integration tests against a test database, Rust compilation (if Rust files changed), lint, and format check. A PR can't merge with a failing CI check. No exceptions.

### Step 2: Code Review

PRs require one approval for patches and minor changes. Two approvals for anything touching:
- The incident schema
- Authentication or authorization logic
- The submission pipeline
- The deduplication algorithm
- The health score formula
- Any database migration

Reviews are expected within 48 hours on business days. If a PR hasn't gotten a review after 48 hours, the author pings in Discord.

Community PRs follow the same process. The difference: community PRs get assigned to a core team member for shepherding. That person is responsible for helping the contributor get the PR to merge quality, not just leaving blocking review comments and walking away.

What reviewers check:
- Does this solve the stated problem?
- Are there unintended side effects?
- Is the test coverage adequate?
- Is the error handling correct?
- Does the changelog entry accurately describe the change?
- Does the code follow the project style guide?

What reviewers don't check: whether they'd have done it differently. "I would have used a different approach" is a comment, not a blocker, unless the approach has a concrete problem.

### Step 3: Merge

Merges happen with squash-and-merge for most changes. This keeps the commit history on `main` clean and readable. Exceptions: large refactors or multi-commit feature work that has meaningful intermediate commits. Those get merge commits, not squash.

Commit message format on `main` follows Conventional Commits:

```
type(scope): short description

Longer description if needed.

Fixes #123
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`. The `feat` and `fix` types trigger version bumps in the release process.

### Step 4: Release Cut

For minor and major releases, the release manager (rotating among core team) cuts the release from the `release/x.y.x` branch:

1. Verify `CHANGELOG.md` is accurate and complete
2. Run `npm version minor` (or `major`) to bump version in `package.json`
3. Push the version bump commit
4. CI runs the full test suite on the release branch
5. On success, the release pipeline publishes to npm, creates a GitHub release, and posts to the community Discord

The release notes posted to GitHub are human-written, not auto-generated. They explain what changed and why, not just a list of commit hashes. We include migration notes for any behavior changes.

---

## Branch Strategy

```
main                    (always deployable, protected)
  ├── release/1.1.x     (release branch for minor, cut 1 week before release)
  ├── release/1.2.x     (next minor, opened when 1.1.x is released)
  └── feature/          (contributor branches, merged to main via PR)
```

`main` is always deployable. If something breaks `main`, fixing it is the immediate priority, ahead of all sprint work. We don't let `main` stay broken.

Release branches are cut one week before the planned release date. Only bug fixes go into a release branch after it's cut. New features wait for the next release branch.

Feature branches use kebab-case names with a brief description: `feature/cursor-hook`, `fix/submission-retry-queue`, `chore/update-dependencies`. Branches older than 60 days without activity get closed and archived.

We don't use long-lived feature branches. If a feature takes more than one sprint to build, we use feature flags to merge incomplete work to `main` safely.

---

## Issue Tracking and Prioritization

**GitHub Issues** is the public face of MIR's issue tracking. Everything the community can see, report, and contribute to lives there. Bug reports, feature requests, documentation issues, questions.

**Linear** is the internal planning tool. Sprint milestones, internal tasks, and anything not appropriate for public discussion (vendor negotiations, security issues before they're disclosed) lives in Linear.

The two systems sync directionally: GitHub Issues are mirrored into Linear for sprint planning. Linear milestones map to GitHub Milestones for transparency.

### Issue Labels

Every GitHub Issue gets at minimum one type label and one priority label.

**Type labels:**
- `bug` - Something doesn't work as documented
- `feature` - New capability
- `tech-debt` - Internal improvement with no user-visible change
- `docs` - Documentation issue
- `security` - Security issue (filed as private, converted to public after disclosure)
- `question` - Needs clarification before it can be triaged

**Priority labels:**
- `P0` - Critical. Production broken or security vulnerability. Immediate response required.
- `P1` - High. Significant user impact. Addressed in current or next sprint.
- `P2` - Medium. Normal sprint flow.
- `P3` - Low. Backlog, addressed when capacity allows.

### Prioritization Rules

P0 issues don't wait for sprint planning. They get assigned immediately and trigger the emergency release process if they require a code fix.

P1 issues go to the top of the next sprint planning session's candidate list. If capacity doesn't allow a P1 to ship in the next sprint, it requires explicit sign-off from the product lead to defer.

P2 and P3 issues go into the backlog. The backlog is groomed every two weeks (before each sprint planning). Anything in the backlog that's been there for 6 months without forward movement gets closed or explicitly deferred with a note.

**Tech debt tracking:** Tech debt issues use the `tech-debt` label. We reserve 20% of each sprint's capacity for tech debt. Not optional. If the team doesn't use the tech debt budget in a sprint, that's a signal we're not being honest about what needs improvement.

---

## Definition of Done

A story is done when every item on this list is checked. Not most of them. All of them.

**Code:**
- [ ] Feature works as specified in the issue
- [ ] Works across all supported platforms (macOS, Linux, WSL2 for CLI; Chrome, Firefox, Safari for dashboard)
- [ ] No regressions in existing tests
- [ ] New tests written for new behavior (unit + integration where applicable)
- [ ] Test coverage does not decrease from the pre-change baseline
- [ ] Code reviewed and approved (1 or 2 approvals per policy above)
- [ ] No outstanding review comments marked as blocking

**Documentation:**
- [ ] In-code documentation (JSDoc/rustdoc) updated for public API changes
- [ ] User-facing documentation updated if behavior changed (docs site PR open or merged)
- [ ] README updated if CLI usage changed

**Changelog:**
- [ ] Entry written in `CHANGELOG.md` under `[Unreleased]`
- [ ] Entry is accurate, written in plain English, and explains the user impact (not just "fixed bug")

**Deployment:**
- [ ] Deployed to staging environment
- [ ] Smoke tested manually on staging (not just "CI passed")
- [ ] No degradation in staging performance metrics

**Security (for any change touching auth, data handling, or external inputs):**
- [ ] Input validation reviewed
- [ ] No new secrets in code
- [ ] Auth logic reviewed by a second engineer

A story that's 90% done is not done. "Almost done" doesn't ship.

---

## Emergency Release Process

Emergency releases happen when there's a P0 issue: production broken, data loss risk, or a security vulnerability requiring immediate disclosure and patching.

### Triggers for Emergency Release

- Critical bug causing data loss or corruption
- Security vulnerability actively being exploited or with active disclosure risk
- Complete outage of a critical API endpoint
- Authentication bypass

The standard sprint process is suspended for the duration of the emergency.

### Emergency Process

**Hour 0: Incident declared**

The person who finds the issue posts in `#incidents` in Discord with: what's broken, what's the user impact, what do we know so far. Engineering lead is notified immediately, no matter the time of day.

A dedicated `#incident-YYYYMMDD` Discord thread is opened. All communication about the incident goes there.

**Hour 0-1: Assessment**

Is this actually a P0? Be honest. Don't panic-promote P1 issues to P0. If it's a P0, proceed. If it's a P1, it goes into the next sprint as a high-priority item.

For security vulnerabilities: who reported it? Is it publicly known? What's the blast radius? We do not disclose publicly until we have a fix ready, unless the vulnerability is already public.

**Hour 1-4: Fix developed**

The smallest possible fix that addresses the root cause. Not the cleanest solution. Not the perfect refactor. The minimal patch that stops the bleeding.

The fix goes through an abbreviated review: at least one other engineer reviews, even if they're reviewing at 11pm on a Friday. No PR merges without a second set of eyes on a hotfix.

If the fix takes more than 4 hours to develop, we consider mitigations (rate limiting, feature flags, temporarily disabling the affected feature) while the proper fix is developed.

**Hour 4-6: Release**

Emergency releases go directly from the hotfix branch to a patch release. They don't wait for the next Tuesday. They don't wait for the release branch process.

- Hotfix branch cut from `main`: `hotfix/describe-the-fix`
- Fix merged to `hotfix/` branch and to `main` simultaneously
- Version bumped (patch version)
- CI must pass (no skipping tests, even in an emergency)
- Published to npm
- GitHub release created

**Post-release: Disclosure**

Within 24 hours of the fix being live:

- Public post-mortem published in GitHub Discussions (for bugs) or security advisory (for vulnerabilities)
- The post-mortem covers: what happened, when it happened, how many users were affected, what we did to fix it, what we're doing to prevent recurrence
- We don't write post-mortems that say "we'll be more careful." We write post-mortems that describe specific process or code changes that prevent the same failure mode.

Security vulnerability disclosures follow a responsible disclosure process. If a researcher reports a vulnerability, we give them 30 days to coordinate disclosure timing with us. We credit researchers by name in the advisory unless they prefer anonymity.

**Hour 24-72: Follow-up**

Sprint planning for the next sprint includes at minimum 20% capacity reserved for the follow-up work identified in the post-mortem. This is non-negotiable. Post-mortems that don't result in code changes are just reports, not improvements.

---

## Changelog Management

MIR uses Keep a Changelog format (`https://keepachangelog.com`). The changelog is `CHANGELOG.md` at the root of the repository.

### Format

```markdown
# Changelog

## [Unreleased]

### Added
- New feature descriptions here

### Changed
- Changes to existing behavior

### Deprecated
- Soon-to-be removed features

### Removed
- Removed features

### Fixed
- Bug fixes

### Security
- Security fixes

## [1.1.0] - 2026-04-01

### Added
...
```

### Rules

Entries in `[Unreleased]` are written when the code is merged, not when the release happens. The person who writes the code writes the changelog entry. Product lead reviews changelog entries for clarity before release.

Entries describe user impact, not implementation details. "Fixed" entries name the symptom, not the line of code changed. Good: "Fixed CLI crash when submitting incidents with Unicode characters in the description." Bad: "Fixed null pointer in `SubmissionSerializer.encode()`."

On release, the `[Unreleased]` section header gets renamed to the new version number and date. A new empty `[Unreleased]` section is added above it. This is automated in the release script.

The changelog is the primary input for human-written release notes. The release manager reads the `[Unreleased]` section and writes the release notes in plain English, adding context for why changes matter to users. Not every changelog line makes it into release notes verbatim, but every user-facing change appears somewhere.

---

*Cross-references: `04_Product_Roadmap_12_Month.md`, `06_API_Strategy.md`, `02_Technical_Architecture_Overview.md`*
