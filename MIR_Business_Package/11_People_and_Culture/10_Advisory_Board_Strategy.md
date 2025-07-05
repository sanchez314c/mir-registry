# MIR // Model Incident Registry
### People & Culture: Advisory Board Strategy
---

## Table of Contents

1. [Why an Advisory Board Matters for MIR](#1-why-an-advisory-board-matters-for-mir)
2. [Target Advisory Board Composition (8-12 Members)](#2-target-advisory-board-composition-8-12-members)
3. [Recruitment Strategy](#3-recruitment-strategy)
4. [Specific Target Profiles](#4-specific-target-profiles)
5. [Advisor Engagement Model](#5-advisor-engagement-model)
6. [Advisor Compensation](#6-advisor-compensation)
7. [Advisory Board Charter](#7-advisory-board-charter)
8. [Timeline](#8-timeline)
9. [Measuring Advisory Board Effectiveness](#9-measuring-advisory-board-effectiveness)

---

## 1. Why an Advisory Board Matters for MIR

MIR's credibility depends on being seen as a legitimate, independent authority on AI model quality. That's a hard thing to establish when you're new. An advisory board of respected researchers, industry leaders, and standards experts gives MIR credibility before MIR has earned it through track record alone.

This isn't a vanity board. We're not collecting names for a website.

The small MIR team can't hold deep expertise in every area the organization touches: AI safety research, standards governance, open source community building, enterprise procurement, government relations. Advisors fill those gaps. A former MITRE engineer who spent a decade running CVE operations knows things about scaling a public registry that no amount of research will replicate. A senior AI safety researcher can validate our incident taxonomy in ways that protect MIR's scientific credibility. An enterprise CTO tells us whether our data format is actually useful in real procurement workflows or just theoretically useful.

The ask to advisors is real work, not ceremonial participation. If someone joins the advisory board and doesn't contribute, we've borrowed their name for our credibility without delivering value to them. That's a bad trade. We want advisors who are genuinely interested in the problem and willing to engage.

---

## 2. Target Advisory Board Composition (8-12 Members)

### AI Safety Researchers (3-4 seats)

These advisors study AI alignment, model evaluation, or AI failure modes at institutions like MIRI, FAR AI, Anthropic's safety team, DeepMind's safety team, and academic labs at MIT, Stanford, Berkeley, and CMU. They help design the incident taxonomy, validate the scoring methodology, and make sure MIR's approach holds up scientifically.

Without credible safety researchers behind the methodology, MIR is just another tech project claiming to measure AI quality. With them, it's a defensible standard.

### Standards and Registry Veterans (2-3 seats)

Former MITRE staff who built or managed CVE, CWE, or ATT&CK. People from NIST working on AI standards, including the AI Risk Management Framework. ISO standards committee members who have navigated the politics of building shared technical vocabularies across competing organizations.

CVE has 25+ years of operational history. MIR doesn't have to repeat every mistake. These advisors know what broke, what scaled, how to handle vendor disputes, and how public registries earn and lose trust. That institutional knowledge is irreplaceable.

### Open Source Leaders (2-3 seats)

Maintainers of major open source projects, especially in developer tools or AI/ML tooling. People from the Apache Foundation, Linux Foundation, or with track records growing contributor communities from zero.

MIR's CLI tool lives in the open source world. Building a sustainable contributor base, getting the governance right, managing license decisions, handling the moment when a big company wants to fork your project and go commercial: these advisors have lived through all of it and can help MIR avoid the mistakes that kill open source projects before they reach critical mass.

### Enterprise Technology Leaders (2 seats)

CTOs or VPs of Engineering from companies that use AI coding tools at scale, ideally in the 500 to 5,000 engineer range where AI tooling decisions are made deliberately rather than bottom-up. These advisors represent the "customer voice" that MIR can't afford to assume.

What does enterprise actually care about in an AI incident registry? What data format fits their risk assessment workflows? How does MIR fit into a vendor evaluation process? What would make a CISO care about MIR data? These aren't questions we should be answering theoretically.

---

## 3. Recruitment Strategy

Getting good advisors requires relationship-first thinking. Cold emails with generic advisory board invitations don't work at this level. People who are qualified to advise MIR are busy and get a lot of these requests.

**Start with warm introductions.** The co-founders' networks and the Board of Directors' networks are the first asset. Map connections before reaching out directly. A warm introduction from someone a target advisor already respects is worth twenty cold emails.

**Attend the right conferences and build relationships before asking.** NeurIPS, AAAI, RSA, FOSDEM, DEF CON's AI Village, and Black Hat's AI track are where the target advisors show up. Don't arrive with a pitch. Arrive to contribute to conversations and be genuinely useful. The ask comes later, after there's a relationship.

**Publish work that gets noticed.** If MIR releases a well-reasoned incident taxonomy or an analysis of AI coding tool failure patterns, the people we want as advisors will read it. That creates a natural opening. "You commented on our paper, we'd love to talk about the broader project" is a very different conversation than an unsolicited LinkedIn message.

**Contribute to their work first.** If a target advisor maintains an open source project, contribute to it. If they published a paper, engage with it seriously. This isn't manipulation, it's how professional relationships actually work in technical communities.

**Frame the ask correctly.** "Help build the CVE for AI" lands immediately with anyone who has worked in security or standards. It communicates scope, ambition, and precedent in six words. The framing matters. Personalize every outreach: explain what specific expertise this person brings and what you're specifically asking of them. Generic flattery is easy to ignore. A specific, informed ask is harder to turn down.

---

## 4. Specific Target Profiles

These are role descriptions, not real individuals. They represent the types of people MIR should be recruiting.

**The Model Evaluation Researcher.** A senior researcher at an AI safety or alignment lab with published work on model evaluation methodology. Has thought deeply about what it means to measure AI behavior systematically. Will push back on MIR's taxonomy with rigor and make it better.

**The CVE Veteran.** A former MITRE staff member who served on the CVE board or ran CWE/ATT&CK operations. Has firsthand experience with the hard parts of running a public registry: vendor disputes, community governance, scaling the contributor program, handling embargoes. MIR needs this knowledge.

**The NIST Fellow.** Someone currently or recently inside NIST's AI standards work, specifically the AI Risk Management Framework. Connects MIR to the policy conversations happening in Washington and helps ensure MIR's output is compatible with where federal AI standards are heading.

**The Open Source Executive.** A director or executive at the Apache Foundation, Linux Foundation, or a comparable organization. Has scaled community-driven projects and navigated the governance decisions that make or break open source efforts. Will tell MIR what it doesn't know about community building.

**The Enterprise CTO.** The CTO or VP Engineering at a mid-size tech company (500-2,000 engineers) that has deployed AI coding tools broadly. Lives the problem MIR is trying to solve. Will tell us whether MIR's data is actually useful in practice, not just in theory.

**The Former AI Policy Official.** Someone who worked on AI policy at OSTP, NSF, NIST, or a comparable agency. Understands the government perspective on AI risk, where federal procurement is heading, and how MIR can position itself to matter in policy conversations.

**The Adversarial ML Researcher.** A security researcher focused on adversarial attacks, model poisoning, or AI/ML-specific vulnerability classes. Brings a threat-modeling perspective that's distinct from general AI safety research. Ensures MIR doesn't miss the attack surface that matters to security practitioners.

**The Benchmarking Specialist.** A data scientist or research engineer from a major AI lab who has worked on model benchmarking and evaluation programs. Understands the failure modes of benchmarks and how to design measurement systems that don't get gamed.

**The Non-Profit Tech Leader.** An executive from EFF, Mozilla Foundation, or a similar non-profit technology organization. Understands non-profit governance, donor relationships, the pressures that come with being a public interest organization, and how to maintain independence while building institutional relationships.

**The AI Governance Scholar.** An academic who studies AI governance, policy, and accountability systems. Connects MIR to the academic literature on technology governance and helps position MIR's work in a broader intellectual context. Will be useful for grant applications and academic publishing strategy.

---

## 5. Advisor Engagement Model

Advisors are not operational. They don't write code, review incidents, manage contributors, or run teams. They advise.

In practice, that looks like this: quarterly advisory board meetings (90 minutes, virtual, structured agenda distributed a week in advance), availability for ad-hoc email questions (expect one or two per month, not daily requests), an annual in-person advisory summit that MIR funds (travel and lodging covered), and review of major decisions before they're finalized. Major decisions include changes to the incident taxonomy, new scoring methodology, significant partnership agreements, and anything that touches MIR's independence or governance structure.

Total expected time commitment: 20 to 30 hours per year.

We're asking for real engagement, not rubber-stamping. Advisors should feel comfortable pushing back, asking hard questions, and saying "I think you're making a mistake here." That's the value. If advisors only validate, the board is just for optics.

MIR will maintain an advisory board shared workspace (documentation, decision memos, research drafts) so advisors can stay current between meetings without requiring a lot of active effort from them.

---

## 6. Advisor Compensation

MIR is a 501(c)(3). We're not giving out equity. Advisors at this level know that and most aren't expecting it.

The compensation package looks like this:

An annual stipend of $2,000 to $5,000, calibrated to the non-profit market rate for advisory board service. This isn't life-changing money. It's a signal that we respect their time and that this is a real commitment, not volunteer work dressed up as an honor.

Conference sponsorship: MIR pays for one conference per year related to MIR's mission. For an AI safety researcher, that might be NeurIPS. For a security advisor, it might be DEF CON. This is a concrete benefit that's easy to value.

Recognition on the MIR website, in annual reports, and in any research publications where an advisor made a meaningful contribution. People in this world care about attribution. We do it properly.

Early research access: advisors get access to pre-publication MIR data for their own research, with attribution requirements. For academic advisors especially, this is valuable.

A clear path to the Board of Directors for advisors who demonstrate sustained engagement and alignment with MIR's mission. The advisory board can serve as a proving ground. Directors have actual governance authority; the path there should be visible.

Be upfront that the stipend is modest. Most advisors at this caliber are motivated by the mission and the professional recognition, not the check. Pretending the compensation is more than it is will make you look unsophisticated. Explain the mission clearly, explain what they'd be contributing to, and let the work speak for itself.

---

## 7. Advisory Board Charter

The charter is the governing document for the advisory board. It should be reviewed and approved by the Board of Directors before MIR recruits its first advisor.

**Purpose.** The advisory board provides expert guidance to MIR leadership on technical, strategic, and policy matters. It does not govern the organization.

**Authority.** Advisory only. Advisors have no fiduciary responsibility and no binding votes. The Board of Directors retains all legal and governance authority. Advisor recommendations are input to MIR leadership, not instructions.

**Terms.** Two-year terms, renewable twice. Maximum service is six years per advisor. Term limits exist to keep perspectives fresh and to give MIR room to evolve the board's composition as the organization's needs change.

**Meetings.** Quarterly virtual meetings (90 minutes) and one annual in-person summit. Meeting records are maintained and distributed to all advisors.

**Quorum.** 50% of seated advisors constitutes a quorum for advisory votes. Again, these votes are non-binding recommendations to MIR leadership.

**Removal.** The Board of Directors may remove an advisor by majority vote for inactivity (missing three or more consecutive quarterly meetings without prior notice) or for conduct that conflicts with MIR's values or governance policies.

**Conflicts of Interest.** Advisors must disclose affiliations with AI model providers, competing registries, standards bodies with overlapping scope, or any organization that has a material interest in MIR's data or decisions. Conflicts don't automatically disqualify an advisor, but they must be disclosed at the time of joining and updated as affiliations change. MIR leadership decides on a case-by-case basis whether a conflict requires the advisor to recuse from specific discussions.

**Confidentiality.** Advisors may have access to pre-publication incident data, embargoed vulnerability information, or strategic planning documents. Advisors sign a standard NDA covering embargoed information. General strategic discussions are treated as confidential by default, even without a formal NDA.

---

## 8. Timeline

**Year 1:** Recruit 3 to 4 advisors. Focus on the standards veterans (ideally someone with direct CVE or MITRE experience) and 1 to 2 AI safety researchers. These are the seats that establish MIR's credibility in the two most critical domains. Don't chase the full board. Get the right people in the right seats.

**Year 2:** Expand to 6 to 8 advisors. Add open source leaders and at least one enterprise CTO. By year two, MIR should have enough operational history to have a real story to tell advisors. The recruitment conversations will be easier.

**Year 3:** Reach the full board of 8 to 12 advisors. Hold the first annual in-person advisory summit.

Don't rush to fill seats. An advisor who signs on and never engages is worse than an empty seat. It creates awkward conversations, dilutes the board's credibility, and sets a norm of low engagement. Hold the standard. It's better to have five advisors who are genuinely invested than twelve who are collecting a line on their bio.

---

## 9. Measuring Advisory Board Effectiveness

The advisory board is a real investment of MIR's time, money, and organizational credibility. It should be evaluated accordingly.

The metrics that matter: advisor attendance rate at quarterly meetings (target 75% or above), number of warm introductions or connections made on MIR's behalf, quality of feedback on major technical decisions (did it change how MIR approached something?), external mentions or endorsements of MIR by advisors in their own work, and advisor-sourced partnerships or grant opportunities.

Review the board's effectiveness annually, not just individually. Is the composition still right for where MIR is? Are there expertise gaps that have opened up as the organization has grown? Are there advisors who were the right fit two years ago but aren't anymore?

If an advisor isn't contributing after a year, have an honest conversation about whether the role is still a good fit. Most people will appreciate the directness. The alternative is letting a non-contributing advisor sit on the board indefinitely, which is bad for MIR and bad for the advisor.

---

*Cross-references: See `01_Organizational_Chart.md` for how the advisory board fits into the org structure. See `09_Equity_and_Option_Pool_Plan.md` for advisor compensation in the non-profit context.*
