# MIR // Model Incident Registry
### People & Culture: Job Descriptions
---

## Table of Contents

1. [Co-Founder / CEO](#1-co-founder--ceo)
2. [Co-Founder / CTO](#2-co-founder--cto)
3. [Backend Engineer, CLI (x1)](#3-backend-engineer-cli)
4. [Backend Engineer, Infrastructure (x1)](#4-backend-engineer-infrastructure)
5. [Frontend Engineer](#5-frontend-engineer)
6. [Data Scientist](#6-data-scientist)
7. [DevRel / Community Manager](#7-devrel--community-manager)
8. [Grants Writer](#8-grants-writer)

---

> See [02_Hiring_Plan_Year1_3.md](02_Hiring_Plan_Year1_3.md) for the full hiring timeline across each phase.
> See [04_Compensation_and_Benefits_Framework.md](04_Compensation_and_Benefits_Framework.md) for complete benefits details.

---

---

## 1. Co-Founder / CEO

**Reports To:** Board of Directors
**Salary Band:** $130,000 - $150,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time, Co-Founder

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll co-found and run MIR. That means you're the one setting the long-term vision, convincing funders it's worth betting on, and making sure the organization has what it needs to survive and grow. Year one is scrappy. You'll wear every non-technical hat in the building. That gets better over time, but it doesn't disappear.

Fundraising is a core part of the job, not a side task. You'll pursue a mix of federal grants (NSF, NIST, DARPA), foundation grants (MacArthur, Ford, Mozilla), and corporate sponsorships from companies with a stake in AI accountability. You'll be in those meetings, writing those proposals alongside the Grants Writer, and closing those relationships personally. MIR's credibility depends on staying financially independent from the model providers we're evaluating. You'll need to build a funding base that protects that independence.

The public face of MIR is you. You'll speak at conferences, write op-eds, give congressional briefings, and explain to journalists why incident data from 50,000 developers is more useful than a benchmark from a model provider's own red team. The AI policy conversation is moving fast. You'll need to be in those rooms and add real signal, not just presence.

Board management and governance are yours. You'll recruit board members who bring legal, policy, academic, and industry credibility. You'll run board meetings, manage fiduciary responsibilities, and make sure MIR stays aligned with its 501(c)(3) mission as it grows. You'll also hire the early team in close coordination with the CTO, and you'll set the culture from day one.

Internally, you'll set goals, build processes, manage the Grants Writer and DevRel roles directly, and keep the team focused on outcomes. The CTO owns the technical direction. You own everything else, and you'll make sure those two halves stay tightly coordinated.

---

### What We're Looking For

We need someone who has led an organization before. That means either non-profit leadership experience (executive director, co-founder, senior program director at a tech-focused org) or startup CEO experience with a track record of raising money and building teams. We're not looking for a program manager who wants to step up. We need someone who has already made hard calls with real stakes.

You need to understand the AI and machine learning landscape well enough to speak credibly to researchers, engineers, policy makers, and funders. You don't need to write production code. You do need to understand what a hallucination is, why LLM benchmarks are often misleading, and why incident data collected from real developer workflows is meaningful. If you can't hold that conversation, you can't represent MIR.

Fundraising experience is not optional. Grant writing, major donor cultivation, or institutional partnership development, you need a track record here. We're not looking for someone who's willing to learn. We're looking for someone who's done it.

Strong communication skills, and we mean the real kind. Writing clearly under pressure. Explaining technical ideas to non-technical audiences. Giving testimony. Handling adversarial press. You'll need all of it.

---

### Nice to Have

Experience at an organization operating in AI policy, security, or open-source infrastructure. Existing relationships with program officers at NSF, NIST, or major tech-focused foundations. Prior work at an organization with federal funding compliance requirements. A genuine history of using AI coding tools yourself.

---

### Why MIR

The AI industry is generating billions of dollars evaluating models internally and publishing the results themselves. That's not accountability. MIR is building the independent layer that's missing: real incident data from real developers, collected at scale, verified, and published for everyone. If you want to build something that actually matters in the AI safety and quality conversation, and you're willing to do it through a scrappy non-profit instead of a well-funded tech company, this is the job.

---

---

## 2. Co-Founder / CTO

**Reports To:** CEO / Board of Directors
**Salary Band:** $140,000 - $160,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time, Co-Founder

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll co-found MIR and own every technical decision the organization makes. That starts with architecture. The CLI tool needs to hook cleanly into multiple AI coding agents without being brittle, without leaking sensitive data, and without slowing down developer workflows. The registry API needs to be reliable and auditable. The data pipeline needs to handle messy, inconsistent incident reports from thousands of contributors and produce something structured and trustworthy. You'll design all of it.

In Year 1 and Year 2, you're also writing production code. You're not just the architect. You'll be shipping features alongside the backend engineers, reviewing every pull request, and staying close enough to the codebase that you actually know what's in it. As the team grows, you'll transition into more technical leadership, but the expectation is that you're hands-on for the early phase. We're too small for someone who only draws boxes on whiteboards.

Security is a first-class concern. Developers trust the CLI with their workflow, their project context, and potentially sensitive code. The trust model for what gets captured and what gets submitted to the registry needs to be airtight. You'll design the privacy architecture, define what data MIR collects and what it explicitly does not collect, and make sure that's verifiable by anyone who looks at the source code. This is open-source software. The security model has to hold up to public scrutiny.

You'll also own the incident taxonomy. MIR's value depends on having structured, consistent data. That means deciding how hallucinations are classified, how security vulnerabilities introduced by models are categorized, how refusal patterns are distinguished from legitimate model limitations. This isn't a product decision. It's a systems and research decision, and you'll make it in collaboration with the Data Scientist and with input from the broader AI safety research community.

On the people side, you'll hire and manage the two backend engineers and the frontend engineer. You'll set technical standards, run code reviews, and make sure the team ships quality work at a pace that keeps MIR competitive with better-funded projects.

---

### What We're Looking For

Deep systems engineering experience, ideally 10 or more years. You've designed and shipped distributed systems that handle real load, and you've done it at a level of quality that holds up in a security-conscious environment. We're building infrastructure that researchers and journalists will rely on. It has to be solid.

Open-source leadership experience is important. You should have shipped and maintained open-source software, managed a contributor community, and made architectural decisions in public. The CLI is the front door for most MIR users. How it's designed and how it's maintained will determine whether the developer community trusts it.

You need to understand LLM internals well enough to design a useful incident taxonomy. That doesn't mean you need a PhD. It means you understand how transformer-based models generate outputs, what causes hallucinations at a mechanistic level, why certain types of prompts produce certain failure modes, and why "the model was wrong" is not a useful incident classification. You should be able to have a technical conversation with an AI safety researcher and add value, not just nod along.

The tech stack is Node.js and TypeScript for the CLI and backend, React for the dashboard, PostgreSQL for the registry, and Python for data science work. You don't need to be expert-level in all of it, but you need to be comfortable leading a team that uses all of it.

---

### Nice to Have

Prior experience building developer tools with large adoption. Contributions to AI safety, AI auditing, or AI security research. Experience with the internals of Claude Code, Cursor, Aider, or similar coding agents. Prior work at a non-profit or mission-driven organization where resources were constrained and prioritization mattered.

---

### Why MIR

This is a rare chance to build foundational infrastructure for AI accountability, and to do it as a co-founder with real ownership over the technical direction. You're not implementing a product roadmap someone else wrote. You're designing the system from scratch, in the open, for a mission that actually matters. The AI industry doesn't have a CVE equivalent yet. You'd be building it.

---

---

## 3. Backend Engineer, CLI

**Reports To:** CTO
**Salary Band:** $140,000 - $160,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll own the CLI tool, which is the most user-facing piece of software MIR ships. Developers install it, hook it into their coding agent workflow, and trust it to run quietly in the background capturing incidents without getting in the way. Getting that experience right is a real engineering challenge, and it's your job.

The integration layer is where most of the interesting work lives. Each coding agent (Claude Code, Cursor, Aider, Copilot) has a different extension model, different event hooks, different ways of exposing what the model said and what the developer actually ran. You'll build and maintain the adapters for each one. When new agents get popular, you'll figure out how to integrate with them. This requires reading a lot of other people's source code, understanding extension APIs that are sometimes underdocumented, and building integration code that's resilient to version changes.

Incident capture is the core function. When a developer signals that something went wrong, the CLI needs to collect the right context: what was asked, what the model returned, what actually got executed or rejected, and enough surrounding context to make the incident report useful. You'll design that capture pipeline with privacy as a hard constraint. Some of the context is sensitive. The system has to be explicit about what it collects and give developers clear control.

You'll also build local analysis features. Before a report gets submitted to the registry, the CLI can do local processing: basic classification, duplicate detection, severity scoring. This reduces noise in the registry and gives developers immediate feedback. You'll work closely with the Data Scientist on what local analysis is feasible and what has to happen server-side.

---

### What We're Looking For

Three to five years of backend engineering experience with a strong focus on developer tools or CLI software. You've shipped something that other engineers installed and used, and you've dealt with the support burden that comes with that.

Deep TypeScript and Node.js skills. You know how to write CLI software that's fast to start, handles errors gracefully, and doesn't leave processes running when it shouldn't. You've worked with file system APIs, process spawning, and IPC in Node.js.

You should be comfortable reading and extending other people's extension APIs. The coding agent ecosystem moves fast. Being able to pick up a new integration, figure out how its extension model works, and build a clean adapter without six months of ramp-up is a real requirement here.

Security awareness is important in this role specifically. The CLI runs on developer machines with access to their project files and their coding agent sessions. The data it collects is sensitive. You need to think about what you're collecting, where it goes, and who can read it, every time you write capture code.

---

### Nice to Have

Prior experience extending or integrating with Claude Code, Cursor, Aider, or GitHub Copilot. Experience building software that runs on developer machines with security-sensitive access. Contributions to open-source developer tools. Familiarity with LLM output patterns and common failure modes.

---

### Why MIR

The CLI is the product millions of developers will install if MIR succeeds. You'd own it from the start. Open-source, well-funded by grants, and solving a problem that actually matters to everyone who uses AI coding tools.

---

---

## 4. Backend Engineer, Infrastructure

**Reports To:** CTO
**Salary Band:** $140,000 - $160,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll own the server-side infrastructure: the registry API, the data ingestion pipeline, the PostgreSQL database, and the systems that keep it all running reliably. The CLI tool is the front door. You're building the house behind it.

The ingestion pipeline is where incident reports come in from thousands of CLI installs, get validated, deduplicated, and stored. The data is messy. Reports come in with varying levels of completeness, and some percentage will be malformed, duplicated, or submitted in bad faith. You'll build the pipeline that handles all of that. Validation schemas, deduplication logic, spam filtering, rate limiting, and storage. You'll work closely with the CTO on the data model and with the Data Scientist on what structure the analysis work needs downstream.

The registry API is the public interface. Researchers, journalists, developers, and model providers will query it. It needs to be fast, well-documented, and reliable. You'll design and maintain the API, write the OpenAPI spec, and handle versioning as the data model evolves. Rate limiting and access controls matter here. The registry is open, but it's not a free compute target.

Infrastructure and reliability are your responsibility. MIR is a non-profit with a limited ops budget, so the architecture needs to be simple enough to run without a dedicated ops team. That probably means managed services, straightforward deployment pipelines, and thoughtful alerting rather than a complex multi-region Kubernetes setup. You'll make pragmatic choices and document them clearly.

As the registry grows, search becomes important. Developers and researchers need to find incidents by model, by error type, by date range, by severity. You'll build and maintain the search infrastructure, which may mean full-text search in PostgreSQL initially, with a path to something more capable if the data volume warrants it.

---

### What We're Looking For

Three to five years of backend engineering experience with a focus on API design, data pipelines, and database systems. You've built systems that ingest messy external data and made it structured and queryable.

Strong TypeScript and Node.js experience for the API layer. Solid PostgreSQL skills, including schema design, query optimization, and understanding of when indexing strategies matter.

You should have a working knowledge of how to build reliable systems on a budget. MIR is not a well-funded startup with a large cloud budget. You'll need to make smart infrastructure choices that hold up under growth without burning cash.

Experience designing and documenting public APIs. You know what makes an API pleasant to use, and you care about backward compatibility and clear versioning.

---

### Nice to Have

Experience with open-source projects that publish public data APIs. Background in security or data integrity work. Familiarity with the AI/ML tooling space. Experience with full-text search systems or columnar databases for analytical queries.

---

### Why MIR

You'd own the infrastructure layer of a public-interest data registry from its founding. Every researcher who publishes findings using MIR data is working with systems you built. That's a real contribution to the AI accountability space.

---

---

## 5. Frontend Engineer

**Reports To:** CTO
**Salary Band:** $130,000 - $150,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll build the public-facing dashboard, which is how most people will experience MIR. Developers searching for incidents involving a specific model. Researchers exploring trends in hallucination rates across providers. Journalists looking for documented evidence of model failures. The dashboard is MIR's public face, and you'll design and build it.

The core of the dashboard is search and exploration. Users need to find incidents by model, provider, incident type, severity, date range, and keyword. The search interface needs to be fast and intuitive, with results that give enough context to be useful without overwhelming the page. You'll build this with the API team and work closely with the Data Scientist to make sure the aggregations and filters the dashboard exposes are actually what users need.

Data visualization is a significant part of the job. Model quality scores over time. Incident rates by provider. Distribution of incident types across models. Trend lines. These visualizations need to be accurate and legible to both technical and non-technical audiences. You'll work with D3.js or a comparable library and you'll care about how the charts read, not just whether they render.

You'll also build internal admin tools for incident review and moderation. The team reviewing submitted incidents needs an interface for flagging duplicates, updating classifications, escalating high-severity reports, and managing the review queue. This is not a public-facing tool, but it needs to be reliable and fast because the team uses it every day.

Performance and accessibility matter. The dashboard is a public resource. It needs to load quickly on reasonable connections, work on standard screen sizes, and meet WCAG 2.1 AA accessibility standards. You'll make those choices deliberately, not as an afterthought.

---

### What We're Looking For

Three to five years of frontend engineering experience in React. You write clean component code, understand state management patterns, and know when to reach for a library versus build something yourself.

Real data visualization experience. Not just "I've used Chart.js." You should have built complex, interactive charts with D3 or a comparable tool, and you should understand the underlying data model well enough to make visualization choices that are honest and clear.

A good eye for interface design at the functional level. You don't need to be a designer. You do need to care about how information is organized, how users navigate complex data, and whether the thing you built actually helps people find what they're looking for.

Performance awareness. You understand how React renders, how to avoid unnecessary re-renders on data-heavy pages, and how to keep a dashboard fast when the underlying dataset is large.

---

### Nice to Have

Experience building data-heavy dashboards for analytical or research use cases. Background in information design or data journalism. Familiarity with the AI tooling space from a user perspective. Experience with accessibility tooling and auditing.

---

### Why MIR

The dashboard you build will be the primary interface between MIR's data and the world. Researchers, developers, policy makers, and journalists will use it to understand how AI models are actually behaving. That's meaningful work, and you'd own it from the start.

---

---

## 6. Data Scientist

**Reports To:** CTO
**Salary Band:** $150,000 - $170,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll build MIR's analytical layer. The registry collects raw incident data from thousands of developers. Your job is to turn that data into findings that are credible, reproducible, and useful. That means designing scoring algorithms, detecting patterns, and publishing research.

Model quality scoring is the flagship output. When someone asks "how is GPT-4o performing on code generation tasks?" MIR should have a data-driven answer. You'll design the scoring methodology: how incidents are weighted, how severity is factored in, how recency affects scores, and how to account for reporting bias in a self-reported dataset. This is a hard statistics problem, and it matters. If the methodology is weak, MIR's credibility is weak.

Pattern detection is ongoing work. You'll analyze the registry for emerging trends: a spike in hallucination rates for a specific model after an update, a consistent failure pattern in how a provider handles edge cases in TypeScript code, a correlation between prompt type and refusal behavior. Some of this is exploratory. Some will be specifically requested by the research community or by funders. You'll build the tooling to do both.

You'll publish findings. MIR's value to the public includes the research it produces, not just the raw data. You'll write technical reports and blog posts summarizing significant findings, working with the CEO on communications and with the broader AI safety research community on peer review where appropriate. Good writing is part of the job.

You'll also support the CLI and backend teams on what data to collect and how to structure it for downstream analysis. The incident taxonomy, the fields in a submitted report, the local analysis the CLI does before submission, these decisions have downstream consequences for the analysis work. You'll be a voice in those decisions early.

---

### What We're Looking For

A genuine statistics background combined with practical data engineering skills in Python. You can design a rigorous scoring methodology, defend its assumptions, and also write the pandas or polars code that implements it. Theory and practice, not one or the other.

Deep understanding of LLM behavior patterns. You should know what causes hallucinations, how different training approaches produce different failure modes, how model updates affect output distributions, and how to distinguish model errors from prompt errors in reported incidents. This knowledge directly shapes the analytical work.

Experience working with messy, self-reported data. The incident registry is not a clean controlled experiment. It's volunteer-collected data with all the biases and inconsistencies that implies. You need experience designing analyses that are honest about those limitations and produce findings that hold up anyway.

Strong research communication skills. You'll write for technical and non-technical audiences. The work has to be clear enough for a journalist and rigorous enough for a researcher.

---

### Nice to Have

Published research in AI safety, AI evaluation, or a closely related field. Experience with large-scale text analysis or NLP pipelines. Background in working with open datasets or public-interest research. Experience with survey methodology and bias correction in self-reported data.

---

### Why MIR

Most AI evaluation work is either controlled by the model providers themselves or limited by access to closed systems. MIR offers something different: a large, real-world dataset of model failures collected from actual developer workflows, growing continuously. The research you could do with that data, and the influence those findings could have on how the industry thinks about model quality, is genuinely significant.

---

---

## 7. DevRel / Community Manager

**Reports To:** CEO
**Salary Band:** $90,000 - $110,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll build and sustain the developer community around MIR's open-source tools. The CLI's value compounds with the size of the contributor base. More contributors means better integrations, faster bug fixes, and broader trust in the project. Growing that community is your job.

Documentation is foundational. The CLI needs installation guides that actually work, integration guides for each supported coding agent, and API reference docs that are accurate and maintained. You'll write the initial docs, build the processes to keep them current, and work with the engineering team to make sure new features get documented before they ship, not after.

Tutorials and content are how developers discover MIR. You'll create written and video walkthroughs showing how to install the CLI, hook it into Claude Code or Cursor, and submit your first incident. You'll write posts explaining what the registry is and why it exists, targeted at the developer communities on Hacker News, Reddit, and X where MIR's early adopters will come from.

You'll manage the GitHub presence: triaging issues, labeling them, routing them to the right engineers, responding to first-time contributors, and running the contributor onboarding experience. Open-source communities lose contributors when issues sit unanswered for weeks. You'll make sure that doesn't happen.

Community calls and conferences are part of the mix. You'll run regular contributor calls, represent MIR at developer conferences (PyCon, NodeConf, AI-focused events), and find ways to plug MIR into the existing communities where developers who use AI coding tools already gather.

---

### What We're Looking For

A technical background. You don't need to be a senior engineer, but you need to be able to read TypeScript, understand what a data pipeline is, and write accurate documentation without needing an engineer to review every sentence. If you've shipped software, even personal projects, that's the bar.

Prior DevRel or community management experience, ideally at an open-source project or developer tools company. You should have examples of content you've created, communities you've grown, or programs you've run.

Strong writing skills. Docs, tutorials, blog posts, GitHub issue responses, conference talk abstracts. A lot of this job is written communication. It needs to be clear and accurate.

Comfort with the AI tooling space from a user perspective. You should be using AI coding tools regularly. That firsthand experience makes everything you write more credible.

---

### Nice to Have

Experience growing an open-source contributor community from small to medium scale. Public speaking experience at developer conferences. Prior work with AI safety or AI policy adjacent communities. A following or presence in developer communities where MIR's users spend time.

---

### Why MIR

MIR's open-source community is core to the mission. Without developers contributing incidents, the registry is empty. Without contributors improving the CLI, it falls behind the tools it integrates with. You'd be building that community from the ground up at an organization doing genuinely interesting work in a space that's getting a lot of attention for the right reasons.

---

---

## 8. Grants Writer

**Reports To:** CEO
**Salary Band:** $80,000 - $100,000
**Location:** Remote, US-based preferred
**Employment Type:** Full-time

---

### About MIR

MIR (Model Incident Registry) is a 501(c)(3) non-profit building the CVE for AI model behavior. Our open-source CLI tool hooks into AI coding agents like Claude Code, Cursor, Aider, and GitHub Copilot. When a model hallucinates an API, introduces a security vulnerability, or produces incorrect code, MIR captures that incident with full context and submits it to a public registry. Aggregated across thousands of developers, the registry builds a real, evidence-based picture of how AI models actually perform. We're the independent authority on AI model quality, and we answer to the public, not to any model provider.

---

### What You'll Do

You'll build MIR's grant pipeline and write the proposals that fund the organization. MIR's financial independence is the bedrock of its credibility. We can't take money from the model providers we evaluate. That means federal grants, foundation grants, and selective corporate sponsorships are how MIR survives. Finding that money and writing for it is your full-time job.

Federal agencies are the biggest near-term opportunity. NSF's programs covering trustworthy AI and open-source research infrastructure, NIST's AI Safety Institute and related initiatives, and DARPA programs focused on software and AI assurance are all realistic targets. You'll map the grant calendar, identify program fits, build relationships with program officers, and write the applications. Federal grant writing is a specific skill: you understand the structure, the review criteria, the budget narrative requirements, and the compliance documentation. You've done this before.

Foundations are the second track. MacArthur, Ford, Mozilla, and Simons Foundation all fund work in AI accountability, open-source infrastructure, or public interest technology. You'll research program priorities, identify the right contact people, write letters of inquiry, and develop full proposals when invited. Foundation relationships take time. You'll build them steadily.

Corporate sponsorships require a different document. Companies with a genuine interest in AI accountability (law firms that advise on AI risk, enterprises building AI governance programs, tooling companies in the developer ecosystem) are potential sponsors. You'll write sponsorship prospectuses that are honest about what sponsorship gets you and what it doesn't, specifically that sponsors do not influence MIR's findings or methodology.

Grant management is also part of the job. Once you win grants, you'll track compliance requirements, reporting deadlines, and budget performance. Losing a grant to a missed compliance deadline is a failure we can't afford.

---

### What We're Looking For

Demonstrated experience writing successful federal grant applications. We want to see proposals you've written that were funded, the agencies they went to, and the amounts. This is a required qualification, not a nice-to-have.

Understanding of the AI policy landscape, specifically why an independent model incident registry is relevant to current federal and foundation priorities. You should be able to articulate the connection between MIR's mission and the concerns being discussed at NIST, in congressional AI hearings, and in major foundation programs. If you're not already following this space, you'll need to get up to speed quickly.

Strong writing and research skills. Grant applications require clear problem framing, credible methodologies, realistic budgets, and persuasive narratives. You need to do all of that well, often on tight timelines.

Organization and process discipline. You'll manage a pipeline of multiple concurrent applications at different stages. Missing a deadline or losing track of reporting requirements causes real damage to the organization.

---

### Nice to Have

Prior work at a tech-focused non-profit or a research institution with federal funding experience. Familiarity with NSF's CISE directorate or NIST's AI-related programs specifically. Experience writing for EU funding programs (Horizon Europe, etc.) as MIR's international reach develops. A network among program officers or foundation staff in the AI or open-source technology space.

---

### Why MIR

The work MIR does depends entirely on staying funded without compromising independence. That's a hard problem, and solving it requires someone who's good at this job and genuinely believes in the mission. If you want to fund meaningful public-interest technology work in the AI space and you're skilled at the grant writing that makes it possible, MIR is a high-impact place to do it.

---

*See [02_Hiring_Plan_Year1_3.md](02_Hiring_Plan_Year1_3.md) for hiring timeline and phase details.*
*See [04_Compensation_and_Benefits_Framework.md](04_Compensation_and_Benefits_Framework.md) for full benefits details.*
