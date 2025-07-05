# MIR // Model Incident Registry
### People & Culture: Organizational Chart
---

## Table of Contents

1. [Organizational Philosophy](#1-organizational-philosophy)
2. [Year 1 Org Chart](#2-year-1-org-chart)
3. [Year 2 Org Chart](#3-year-2-org-chart)
4. [Year 3 Org Chart](#4-year-3-org-chart)
5. [Role Descriptions](#5-role-descriptions)
6. [Decision-Making Authority](#6-decision-making-authority)
7. [Advisory Board Structure](#7-advisory-board-structure)

---

## 1. Organizational Philosophy

MIR runs flat. Not "flat" as a buzzword, but flat in practice. Small team, real accountability, no layers of management that slow things down without adding value.

Non-profits have a specific tension that for-profit companies don't: you need clear internal authority because you're stewarding public trust and donor money, but you can't let structure become an excuse to avoid getting things done. MIR solves this by making decision rights explicit up front, keeping reporting lines simple, and only adding hierarchy when the work genuinely requires it.

The co-founders split ownership cleanly. The CEO owns external relationships, fundraising, and operations. The CTO owns the technical product and the engineering team. This isn't territorial, it's practical. Each person has a clear lane so decisions don't stall waiting for alignment that doesn't need to happen.

As MIR grows, team leads are added to handle coordination, not to gatekeep. Engineers talk directly to each other. The data scientist works closely with the backend team. DevRel is embedded in the community, not managing internal people. Everyone understands what they own.

The Advisory Board sits outside the org chart entirely. They provide domain expertise on a quarterly basis and have no operational authority. Their influence runs through the co-founders by design.

---

## 2. Year 1 Org Chart

**2 Co-Founders + 3 Engineers = 5 People**

```
+---------------------------+       +---------------------------+
|          CEO              |       |          CTO              |
|  (Co-Founder)             |       |  (Co-Founder)             |
|                           |       |                           |
|  - Fundraising/Grants     |       |  - Architecture           |
|  - Partnerships           |       |  - Engineering Mgmt       |
|  - Operations             |       |  - Security               |
|  - Communications         |       |  - Technical Roadmap      |
+---------------------------+       +---------------------------+
                                                  |
                          +-----------------------+-----------------------+
                          |                       |                       |
              +-----------+--------+  +-----------+--------+  +----------+---------+
              |  Backend Engineer  |  |  Backend Engineer  |  | Frontend Engineer  |
              |       (BE-1)       |  |       (BE-2)       |  |       (FE-1)       |
              |                    |  |                    |  |                    |
              | - API / registry   |  | - Infra / CLI      |  | - Dashboard        |
              | - Data pipeline    |  | - Integrations     |  | - Public site      |
              +--------------------+  +--------------------+  +--------------------+
```

The CEO and CTO have a co-equal relationship at the top. No CEO-over-CTO hierarchy. Major decisions require both. All three engineers report directly to the CTO.

---

## 3. Year 2 Org Chart

**10 People: +Data Scientist, DevRel, Grants Writer, 2 Engineers**

```
+---------------------------+                   +---------------------------+
|          CEO              |                   |          CTO              |
|  (Co-Founder)             |                   |  (Co-Founder)             |
+---------------------------+                   +---------------------------+
         |                                                   |
    +----+----+                         +----------+---------+----------+
    |         |                         |          |         |          |
+---+---+ +---+------+           +------+-+ +------+-+ +----+--+ +-----+--+
| DevRel| | Grants   |           |  BE-1  | |  BE-2  | | BE-3  | |  FE-1  |
| /Comm | | Writer   |           |        | |        | |       | |        |
+-------+ +----------+           +--------+ +--------+ +-------+ +--------+
                                       |
                                 +-----+------+
                                 |   Data     |
                                 | Scientist  |
                                 +------------+
```

The Data Scientist reports to the CTO but works across the engineering team, particularly with the backend engineers who own the incident data pipeline. DevRel and the Grants Writer both report to the CEO and handle external-facing work.

---

## 4. Year 3 Org Chart

**15 People: Engineering teams formalize, Operations team forms**

```
                    +---------------------+   +---------------------+
                    |        CEO          |   |        CTO          |
                    |    (Co-Founder)     |   |    (Co-Founder)     |
                    +---------------------+   +---------------------+
                              |                          |
         . . . . . . . . . . .|. . . . . . . . . .      |
         .   Advisory Board   .                   .      |
         . . . . . . . . . . . . . . . . . . . . .      |
                              |                          |
              +---------------+                 +--------+---------+
              |                                 |                  |
    +---------+---------+            +----------+-----+   +--------+------+
    |  Operations Lead  |            | Backend Team   |   | Frontend Team |
    |                   |            | Lead           |   | Lead          |
    +-------------------+            +----------------+   +---------------+
              |                              |                    |
    +---------+----------+        +----------+------+     +-------+-------+
    |         |          |        |    |     |      |     |               |
+---+--+ +----+--+ +-----+-+  +--+-+ +-+--+ +-+--+ +-+-+ +--+--+     +--+--+
| Ops  | |Grants | | DevRel|  | BE | | BE | | BE | | BE| | FE |     | FE  |
| Mgr  | |Writer | | /Comm |  | 1  | | 2  | | 3  | | 4 | |  1 |     |  2  |
+------+ +-------+ +-------+  +----+ +----+ +----+ +---+ +----+     +-----+
                                              |
                                       +------+------+
                                       |    Data     |
                                       |  Scientist  |
                                       +-------------+
```

The Advisory Board connects to both co-founders via dotted line, reflecting quarterly consultation rather than direct reporting. Engineering splits into Backend and Frontend tracks, each with a team lead. The Operations function grows under the CEO to handle grants administration, community programs, and organizational logistics.

See [02_Hiring_Plan_Year1_3.md](02_Hiring_Plan_Year1_3.md) for timeline details on when each role is added.

---

## 5. Role Descriptions

**CEO (Co-Founder)**
Day to day, the CEO is outward-facing. That means building relationships with funders, writing grant applications, speaking at conferences, talking to potential enterprise partners, and handling media. Internally, the CEO owns operations: vendor contracts, legal coordination with outside counsel, HR administration, and financial reporting to the board. In Year 1 and 2, the CEO is also the head of community before DevRel is strong enough to own that independently.

**CTO (Co-Founder)**
The CTO sets the technical direction and is hands-on in code, especially early. Responsible for system architecture, security posture, and the core design of the registry protocol. Manages the engineering team directly in Year 1 and 2, then transitions to managing through team leads in Year 3. Also owns the relationships with the technical advisory board members and represents MIR in open-source standards discussions.

**Backend Engineers (BE-1, BE-2, BE-3, BE-4)**
The backend team owns the registry API, the incident data pipeline, the CLI integrations with AI coding agents, and the infrastructure. BE-1 focuses on the core registry and API layer. BE-2 focuses on CLI tooling and the integrations with Claude Code, Cursor, Aider, and Copilot. BE-3 and BE-4 (added Year 2 and 3) expand capacity across the stack as the data volume and partner integrations grow.

**Frontend Engineers (FE-1, FE-2)**
FE-1 owns the public dashboard and the MIR website from day one. The dashboard is the primary interface for developers querying the registry, so it carries significant weight. FE-2 joins in Year 3 to handle the growing surface area: improved visualization, enterprise reporting views, and the public incident browsing experience.

**Data Scientist**
Added in Year 2, the Data Scientist works on the analytical layer above the raw incident data. That means trend analysis, model quality scoring, anomaly detection in reported behaviors, and producing the research outputs that support MIR's credibility as an independent authority. Reports to the CTO, collaborates daily with the backend team.

**DevRel / Community Manager**
Owns the developer relationship: GitHub presence, Discord, documentation, conference appearances, and the feedback loop between users and the product team. In Year 2, this person is doing everything. By Year 3, they're managing a small budget for community programs (hackathons, contributor grants). Reports to the CEO.

**Grants Writer**
Writes grant proposals to foundations, government programs (NSF, DARPA, DHS where applicable), and AI safety funding bodies. Works closely with the CEO on strategy and with the CTO on technical framing. A good grants writer pays for themselves many times over; MIR's revenue model depends on them in the early years.

**Operations Manager (Year 3)**
Takes over the administrative work that the CEO has been handling directly: vendor relationships, finance operations, HR coordination, and board meeting logistics. This hire frees the CEO to focus on strategy and fundraising as the organization scales.

**Backend Team Lead / Frontend Team Lead (Year 3)**
These are senior engineers who step into coordination roles. They're still writing code, but they're also running standups, doing code reviews, making day-to-day technical decisions, and managing the junior engineers on their track. The lead role is about reducing the load on the CTO, not adding a layer of management.

---

## 6. Decision-Making Authority

Clear authority limits prevent the two most common non-profit failure modes: decisions that stall because no one wants to own them, and decisions that get made unilaterally when they shouldn't be.

**Technical decisions** (architecture, tooling, security protocols, engineering process): CTO decides. No CEO approval needed. The CTO informs the CEO but doesn't wait for sign-off.

**Hiring decisions**: Both co-founders must agree. No unilateral hires. This applies to full-time employees and contractors above a certain threshold (see budget rules below).

**Budget under $5,000**: Either co-founder can approve independently. This covers software subscriptions, travel, event costs, and small contractor engagements.

**Budget over $5,000**: Both co-founders must agree and board approval is required if the spend wasn't already included in the approved annual budget. Unplanned spend over $5K needs a board vote or written board consent.

**Product direction** (what MIR builds, roadmap priorities, feature decisions): CEO and CTO jointly. Neither has unilateral authority here because product decisions affect both the technical team and MIR's public positioning.

**Partnerships and MOUs**: CEO decides. The CTO is consulted on technical partnerships (integrations, data sharing, standards bodies) but the CEO signs off and executes.

**Advisory Board appointments**: Both co-founders agree, then formal board approval.

**Changes to compensation structure**: Board approval required.

---

## 7. Advisory Board Structure

The Advisory Board provides domain expertise and credibility, not governance. They don't have votes on operational matters, they don't approve budgets, and they don't manage staff. That distinction is important because advisory roles that bleed into governance create liability and confusion.

The board meets quarterly as a group and is available for async consultation between meetings. Advisors commit to roughly four to six hours per quarter of active engagement. That's realistic for senior people who have real jobs.

Composition targets four areas. AI safety and alignment researchers bring credibility with the technical community and help MIR stay calibrated on the research side. Former MITRE staff (particularly people with CVE program background) provide the institutional knowledge of how vulnerability registries actually work at scale. Open source leaders, particularly from major foundations or high-profile projects, lend community credibility and open doors with potential contributors. Enterprise CTOs and CISOs represent the buyer perspective for MIR's commercial services.

Advisors receive modest compensation (stipend or small honorarium, not equity). The exact structure depends on what's permissible under MIR's 501(c)(3) status and the advisory agreements. See [10_Advisory_Board_Strategy.md](../09_Operations/10_Advisory_Board_Strategy.md) for board composition targets, outreach approach, and engagement logistics.

The dotted-line relationship shown in the Year 3 org chart reflects this reality: advisors connect to the co-founders directly, not to any particular function or team. Their input flows into decisions through the co-founders' judgment, not through formal authority.

---

*Last updated: 2026-03-14*
*See [02_Hiring_Plan_Year1_3.md](02_Hiring_Plan_Year1_3.md) for timeline details.*
*See [10_Advisory_Board_Strategy.md](../09_Operations/10_Advisory_Board_Strategy.md) for board composition.*
