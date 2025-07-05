# MIR | Model Incident Registry
### Team Bios & Credentials
**Classification:** Donor-Facing
**Version:** 1.0 | March 2026
**Contact:** founders@modelincidentregistry.org

---

> **Note on these bios:** The individuals described below are archetypal. They represent the ideal background profile for each role on MIR's founding and early team, not real people. Names are fictional. This document is intended to communicate what kind of team MIR is building and why that team composition is the right one for this specific mission.

---

## Table of Contents

1. [Why This Team](#1-why-this-team)
2. [Co-Founder & Executive Director:Dr. Sasha Venn](#2-co-founder--executive-director--dr-sasha-venn)
3. [Co-Founder & CTO:Marcus Okafor](#3-co-founder--cto--marcus-okafor)
4. [Head of Community & DevRel:Priya Nambiar](#4-head-of-community--devrel--priya-nambiar)
5. [Head of Policy & Partnerships:Daniel Reyes](#5-head-of-policy--partnerships--daniel-reyes)
6. [Lead Engineer (Year 1):Tomás Hruby](#6-lead-engineer-year-1--tomás-hruby)
7. [Advisory Board](#7-advisory-board)
8. [Board of Directors](#8-board-of-directors)
9. [What We're Looking For](#9-what-were-looking-for)

---

## 1. Why This Team

Building MIR requires a very specific combination of skills that doesn't often show up in one place. You need people who have actually worked with AI systems in production and understand how they fail, not just in theory. You need someone who's built registry infrastructure before, at scale, ideally in a security context where data quality and integrity are non-negotiable. You need a community builder who can get developers to actually use the CLI and submit reports. And you need someone who can walk into an NIST working group or a Senate commerce committee briefing and be taken seriously.

Most AI safety organizations lean heavy on the research side and light on the engineering side. Most open-source projects are the opposite. MIR needs both, because the credibility of the registry depends on the research rigor, and the adoption of the CLI depends on the engineering quality. The team below is designed to cover both without bloat.

The founding team of two carries the mission from zero to first release. The Year 1 hires extend execution capacity. The advisory board fills specific gaps in domain expertise. Every person here has a clear reason for being here.

---

## 2. Co-Founder & Executive Director:Dr. Sasha Venn

Sasha spent eleven years at a major AI research lab, first as a research scientist focused on model evaluation and then as the head of a small internal team tasked with building systematic testing infrastructure for production models. During that time she published a dozen papers on benchmark design, failure mode taxonomy, and the gap between benchmark performance and real-world reliability. Two of those papers are still widely cited in the AI evaluation literature. She also served on NIST's AI Risk Management Framework working group, which gave her a ground-level view of how policy gets made and where the data gaps are that regulators are trying to fill.

She left the lab three years ago to work at a nonprofit focused on AI accountability, where she ran a research program and testified before Congress twice on the need for independent model quality infrastructure. That experience convinced her that the research and policy communities had the right vocabulary for the problem but lacked the tooling to actually measure it at scale. MIR is her answer to that gap. She's the person who can represent MIR at a Senate hearing in the morning and review a pull request in the afternoon, and she's done both.

---

## 3. Co-Founder & CTO:Marcus Okafor

Marcus spent eight years in security engineering, starting as a vulnerability researcher and ending up as a principal engineer at a firm that builds tooling for CVE triage and disclosure workflows. He knows the CVE program from the inside, understands why it works where it works and where it breaks down, and has strong opinions about what MIR should replicate versus what it should do differently. During that time he also became a maintainer of two open-source security tools with over 15,000 GitHub stars combined. He knows what it takes to keep an open-source project healthy when you're not the one writing most of the code.

He joined the AI space two years ago as a staff engineer at a developer tools company, where he built the data pipeline that ingests and normalizes structured quality data from multiple LLM providers. That project ran directly into the problem MIR is solving: there was no standard schema for AI failures, so every integration was custom, brittle, and incomplete. Marcus designed the MIR incident schema and the CLI architecture before MIR was formally incorporated. He's the one who will decide when the registry infrastructure is ready to be trusted, and he won't say it's ready until it actually is.

---

## 4. Head of Community & DevRel:Priya Nambiar

Priya ran developer relations for a major open-source foundation for five years, covering a project with over two million weekly downloads. She built the contributor onboarding program from scratch, grew the active contributor base from roughly 80 people to over 600, and ran the conference presence that made the project visible to developers who hadn't heard of it yet. She's spoken at PyCon, KubeCon, and half a dozen regional developer conferences. She writes technical documentation that developers actually read, which is rarer than it sounds.

Before that she was an engineer, which matters. She can look at the MIR CLI codebase and explain it to a developer in plain terms because she understands what it does. She's not doing a communications job on a product she doesn't understand. She left the foundation role because she wanted to work on something earlier stage, where the community still needs to be invented rather than managed. MIR's developer adoption depends on whether real developers trust it enough to integrate it into their workflow. That's Priya's job.

---

## 5. Head of Policy & Partnerships:Daniel Reyes

Daniel spent six years at a technology policy think tank focused on AI governance, where he wrote the briefs that ended up influencing early drafts of the EU AI Act's conformity assessment requirements. He's not a lobbyist. He's the person who does the research that lobbyists cite, which is a different and more durable form of influence. After the think tank he moved to a senior role at a major technology foundation, where he managed a grant portfolio focused on AI accountability and built relationships with NIST, the AI Safety Institute, and several national standards bodies in Europe.

He understands how MIR fits into the regulatory picture better than almost anyone outside the founding team. The EU AI Act creates specific obligations around AI system documentation and incident reporting for high-risk systems. NIST's AI RMF explicitly calls for third-party evaluation infrastructure. MIR isn't just a developer tool. It's the data infrastructure that makes those regulatory requirements enforceable. Daniel knows how to tell that story to the right people and then actually do the work to make it true. He's also the person who will structure the partnerships with AI coding tool companies that drive CLI adoption.

---

## 6. Lead Engineer (Year 1):Tomás Hruby

Tomás has been a professional software engineer for seven years with a focus on developer tooling and CLI applications. He's contributed to several major open-source projects in the Python and Go tooling space and has two of his own tools with meaningful adoption (one for database migration management, one for local LLM benchmarking). He's the kind of engineer who reads the RFC before filing an issue, writes tests before shipping code, and treats CLI ergonomics as a first-class concern rather than an afterthought. He found MIR through the early GitHub repository, submitted a pull request that improved the incident submission schema, and was hired shortly after. He'll own the CLI codebase and the developer-facing API, and he'll be the first line of review for external contributions.

---

## 7. Advisory Board

MIR's advisory board is designed to give the organization credibility and domain depth it can't carry internally at the founding stage. Each seat represents a specific gap.

**MITRE / CVE Veteran.** Someone who was inside the CVE program for years, understands the operational realities of running a public vulnerability registry, and can tell us what the failure modes are before we hit them. This person's credibility with the security community also transfers directly to MIR's positioning as "CVE for AI."

**AI Safety Researcher.** An independent academic or researcher whose work focuses on how AI systems fail, not just whether they achieve high benchmark scores. Ideally someone at a university or independent research org with no financial relationship with a major AI provider. This person reviews MIR's taxonomy and validation standards and can co-author technical publications.

**Foundation Program Officer.** Someone currently working at a major technology or science foundation who understands what well-run nonprofits look like from the funder's perspective. Not here to make introductions (though that's a side benefit). Here to tell us honestly when our governance or financial practices are falling short of what sophisticated funders expect.

**Enterprise CISO.** A chief information security officer at a large organization that's deploying AI coding assistants or similar tools in production. This person represents MIR's enterprise user base and keeps the team honest about what enterprise buyers actually need from incident data.

**Policy Maker.** Someone who has held a government or regulatory role with direct exposure to AI policy. This could be a former NIST staff member, someone from the AI Safety Institute, or a legislative staff member who worked on AI regulation. They help MIR navigate the policy landscape and position the registry as useful to regulators, not threatening.

**Open-Source Foundation Leader.** Someone who has run or currently runs a major open-source foundation. They understand the governance, community dynamics, and sustainability challenges that MIR will face as it grows. Apache Software Foundation, Linux Foundation, and Python Software Foundation are the reference models.

---

## 8. Board of Directors

As a 501(c)(3), MIR needs a board that's independent, credible, and actually engaged. The ideal founding board has five to seven members.

**Independent Chair.** Someone with non-profit board leadership experience who is not affiliated with the founding team. The chair's job is governance integrity, not cheerleading. They should have enough authority in the relevant community to attract other strong board members.

**Treasurer.** Someone with direct non-profit finance experience, ideally a CFO or finance director who has worked at a nonprofit of comparable size. They chair the finance committee, review the audit, and make sure the board understands the financial position at every meeting. This is not an honorary role.

**Secretary / Legal Counsel.** A lawyer with non-profit law experience, preferably someone who has worked with 501(c)(3) organizations in the technology or public interest space. They keep the board minutes, review key contracts and agreements, and flag legal risks before they become problems.

**At-Large: Technical Domain.** A senior technical person from the AI or security field who can evaluate MIR's technical credibility and flag when the registry's standards or methodology are drifting. This person doesn't need to be a builder. They need to be someone whose opinion on technical matters carries weight with the community.

**At-Large: Non-Profit Sector.** Someone with deep experience in the public interest technology or open-source non-profit world. They've seen organizations like MIR succeed and fail, and they know what the warning signs look like.

---

## 9. What We're Looking For

MIR runs lean on purpose. The goal is never to have the largest team. It's to have the right people, paid well, doing focused work without layers of management between them and the actual mission.

Every hire at MIR is senior and mission-driven. We're not a training ground. We're not a stepping stone. We want people who have thought seriously about AI accountability and want to work on it for the next several years, not people who are between interesting jobs and think this sounds cool for now.

The work requires comfort with ambiguity. We're building a new category of infrastructure. There's no playbook. The right decisions aren't always obvious and the feedback loops are long. We need people who can tolerate that and stay disciplined anyway.

We also need people who can work in public. The CLI is open source. The registry is public. The taxonomy is a community document. The team's work is visible in a way that most jobs aren't. That's a feature, not a bug, but it means everyone here needs to be comfortable being accountable for the quality of their work in front of the developer community we're trying to serve.

Year 1 target team size: four people. Year 2: six to eight. We'll grow headcount when we have the revenue and the work to justify it, not before.

---

## Cross-References

- **`01_Pitch_Deck_Content.md`**:Founding team slide draws directly from these bios
- **`03_Investor_Data_Room_Checklist.md`**:Sections 3 (Governance) and 4 (Team) reference this document
- **`10_Due_Diligence_Preparation.md`**:Due diligence interviews will draw on the backgrounds described here

---

*MIR | Model Incident Registry | Donor-Facing*
*founders@modelincidentregistry.org*
