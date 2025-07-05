# Funding Request
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Total Funding Request](#total-funding-request)
3. [Use of Funds](#use-of-funds)
4. [Funding Timeline and Milestones](#funding-timeline-and-milestones)
5. [Target Funding Sources](#target-funding-sources)
6. [Donor Recognition and Benefits](#donor-recognition-and-benefits)
7. [Impact Metrics and Reporting](#impact-metrics-and-reporting)
8. [Why Now](#why-now)

---

## Executive Summary

The Model Incident Registry (MIR) Foundation is seeking **$2,500,000 in philanthropic funding over 36 months** to build the first public registry of AI model behavior incidents. This is the CVE equivalent for AI - a critical public infrastructure project that makes AI systems safer, more reliable, and more transparent.

We're not asking for equity investment because we're a 501(c)(3) non-profit. This is grant funding and mission-aligned donations to create a permanent public good. Your funding will:

- Build an open-source CLI tool that hooks into any AI coding agent and captures structured incident reports
- Create the public registry infrastructure (database, API, search, web interface)
- Collect the first 50,000+ incident reports documenting real-world AI model failures
- Establish MIR as the authoritative source for AI incident data, used by providers, researchers, and enterprises
- Make the organization operationally self-sufficient through earned revenue by year 3

This is a once-in-a-decade opportunity to shape critical infrastructure for AI safety. MITRE created CVE for software vulnerabilities in 1999 with similar philanthropic backing - today it's the global standard used by every security team on Earth. We're doing the same thing for AI model behavior, and we need foundational funding to make it happen.

## Total Funding Request

**$2,500,000 over 36 months**, structured in three phases:

### Phase 1: Foundation (Months 1-12) - $900,000
Build the core infrastructure and launch the public registry.

**Deliverables**:
- Open-source CLI tool v1.0 with hooks for Claude Code, Cursor, GitHub Copilot, and Continue
- Public registry database with search API
- Web interface for browsing incidents (mir.org)
- First 5,000 validated incident reports
- Documentation, SDK, and developer resources
- 501(c)(3) legal entity established

**Team**: 2 founders + 3 engineers
**Burn rate**: $75,000/month

### Phase 2: Growth (Months 13-24) - $900,000
Scale adoption, sign first provider partnerships, prove the revenue model.

**Deliverables**:
- 25,000+ incidents in the registry
- 2-3 major AI providers signed to data licensing agreements
- Enterprise API with 50+ paying subscribers
- CLI tool v2.0 with batch reporting and enterprise features
- Research partnerships with 3+ universities
- First annual incident report published

**Team**: 11 full-time (6 engineers, 2 operations, 2 business development, 1 research lead)
**Burn rate**: $95,000/month (partially offset by $30K/month earned revenue by month 18)

### Phase 3: Sustainability (Months 25-36) - $700,000
Reach operational self-sufficiency and begin building the endowment.

**Deliverables**:
- 50,000+ incidents in the registry
- 6+ provider licenses generating $1.5M/year
- 150+ enterprise subscribers generating $1.8M/year
- Break-even operations (monthly revenue ≥ monthly expenses)
- International expansion (EU region, GDPR compliance)
- Research grant program funded ($100K/year for academic partnerships)

**Team**: 22 full-time
**Burn rate**: $235,000/month offset by $200K/month earned revenue
**Net funding need**: $35K/month = $420K over 12 months (rounded to $700K to include growth buffer)

### Why This Amount

$2.5M is the minimum viable funding to get MIR from zero to self-sustaining. We've based this on comparable infrastructure projects:

- **CVE Program**: MITRE received ~$3.5M in initial DARPA funding (1999 dollars = ~$6.5M today)
- **Let's Encrypt**: $2.8M in initial grants from Mozilla, Cisco, Akamai before reaching sustainability
- **arXiv.org**: $2.1M in foundation grants over first 3 years (now self-funded through institutional memberships)

We're asking for less because we have a faster path to earned revenue (data licensing and API subscriptions kick in by year 2), but we can't bootstrap this - the registry needs to reach critical mass before it's valuable to paying customers.

## Use of Funds

Detailed breakdown of how $2.5M will be allocated:

### Personnel (58% - $1,450,000)

**Year 1** ($300,000):
- 2 founders @ $60K/year = $120,000
- 3 senior engineers @ $100K/year = $300,000 (note: we're asking for $300K but founders defer salary in early months to reduce burn)

**Year 2** ($650,000):
- 2 founders @ $90K/year = $180,000
- 6 engineers @ $95K/year avg = $570,000
- 1 operations manager @ $80K/year = $80,000
- 1 business development @ $100K/year = $100,000
- 1 research lead @ $85K/year = $85,000
- Benefits (20% loaded) = -$165,000 (already included in above numbers)

**Year 3** ($500,000 from grants, rest from earned revenue):
- Partial funding for team expansion to 22 FTEs
- Grant funding covers research roles, operations expansion
- Engineering and BD roles funded by earned revenue

**Why this allocation**: We're a technical non-profit. Our product is code and data infrastructure, which means we need senior engineers who can build production systems, not junior developers who need hand-holding. We pay below market (20-30% discount) but not exploitatively - people join for the mission.

### Infrastructure and Technology (15% - $375,000)

**Year 1** ($36,000):
- AWS hosting (RDS, EC2, S3, CloudFront) = $30,000/year
- Monitoring and tools (Datadog, Sentry, PagerDuty) = $6,000/year

**Year 2** ($144,000):
- AWS multi-region deployment = $120,000/year
- Elasticsearch cluster = $18,000/year
- Additional monitoring and security tools = $6,000/year

**Year 3** ($195,000):
- Scaled infrastructure for 50K+ incidents/month = $180,000/year
- Data warehouse (Redshift) for analytics = $15,000/year

**Why this allocation**: Infrastructure costs scale with usage, not headcount. We start lean and only spend more as we get more incident reports and API traffic. All amounts are based on actual AWS pricing with reserved instances and committed use discounts.

### Legal, Compliance, and Administration (10% - $250,000)

**Year 1** ($25,000):
- 501(c)(3) formation and IRS application = $8,000
- Liability insurance = $5,000
- Accounting and bookkeeping = $8,000
- General counsel retainer = $4,000

**Year 2** ($80,000):
- SOC 2 Type II audit = $35,000
- GDPR compliance legal review = $15,000
- Ongoing accounting and tax prep = $20,000
- Insurance (D&O, cyber liability) = $10,000

**Year 3** ($145,000):
- Annual SOC 2 audit = $40,000
- Contract negotiation for provider licenses = $30,000
- HR and benefits administration = $35,000
- Insurance = $20,000
- Accounting/tax = $20,000

**Why this allocation**: Non-profits have more compliance overhead than for-profits. We need clean financials for grantmakers, SOC 2 for enterprise customers, and GDPR compliance for EU operations. We're not skimping here because one audit failure or data breach could kill the organization.

### Marketing and Community (8% - $200,000)

**Year 1** ($24,000):
- Conference sponsorships (AI safety conferences, developer conferences) = $10,000
- Website and branding = $8,000
- Content creation (blog, documentation, tutorials) = $6,000

**Year 2** ($100,000):
- Conference presence (booth, talks, sponsorships) = $40,000
- Developer community programs (hackathons, bounties) = $30,000
- Marketing site improvements and SEO = $15,000
- Public relations and media outreach = $15,000

**Year 3** ($76,000 from grants, rest from earned revenue):
- Expanded conference presence globally = $150,000
- Enterprise sales enablement (case studies, whitepapers) = $50,000
- Community grants program = $100,000
- (Only $76K from grant funding, rest covered by earned revenue)

**Why this allocation**: We're building a public good that requires community adoption. Marketing isn't about selling - it's about education and developer outreach. We present at conferences, write technical content, and sponsor open-source events to get the word out.

### Research and Development (5% - $125,000)

**Year 1** ($20,000):
- Prototype new incident detection algorithms = $12,000
- User research and usability testing = $8,000

**Year 2** ($81,000):
- ML models for incident deduplication and classification = $40,000
- Security research (privacy-preserving incident reporting) = $25,000
- Integration research (new AI platforms and tools) = $16,000

**Year 3** ($24,000 from grants, rest from earned revenue):
- Advanced analytics and trend detection = $100,000
- Academic research partnerships = $150,000
- (Only $24K from grant funding)

**Why this allocation**: R&D makes the registry more valuable. Better deduplication means cleaner data. Privacy-preserving techniques let people report sensitive incidents. This work doesn't generate immediate revenue but it's critical for long-term impact.

### Contingency and Reserve (4% - $100,000)

Set aside for unexpected expenses: emergency infrastructure scaling, legal issues, key hire replacement, security incidents, or revenue shortfalls. This is 4% of total budget, which is conservative but reasonable for a well-planned project.

## Funding Timeline and Milestones

We're structuring funding asks around quarterly milestones so donors can see tangible progress:

### Q1 2026 - $225,000 (Initial Seed)
**Milestone**: CLI tool beta launched, first 100 incidents collected
**Team**: 2 founders + 2 engineers
**What donors fund**: Core team salaries, AWS setup, legal formation

### Q2 2026 - $225,000
**Milestone**: Public registry live, 1,000 incidents, 5 integrations
**Team**: 5 FTEs
**What donors fund**: Engineering salaries, infrastructure scaling, SOC 2 prep

### Q3 2026 - $225,000
**Milestone**: 5,000 incidents, first enterprise API customers
**Team**: 5 FTEs + 1 operations hire
**What donors fund**: Team expansion, marketing, compliance costs

### Q4 2026 - $225,000
**Milestone**: 10,000 incidents, first provider partnership signed
**Team**: 7 FTEs
**What donors fund**: Business development, legal (contracts), conference presence

### 2027 (Year 2) - $900,000 over 4 quarters
**Milestones**: 25,000 incidents, 3 provider licenses, 50 enterprise subscribers, $400K earned revenue
**Team**: 11 FTEs
**What donors fund**: Partial salary coverage (rest from earned revenue), infrastructure, international expansion

### 2028 (Year 3) - $700,000 over 4 quarters
**Milestones**: 50,000 incidents, 6 provider licenses, 150 subscribers, break-even operations
**Team**: 22 FTEs
**What donors fund**: Research program, endowment seed, mission-critical roles not yet covered by revenue

## Target Funding Sources

We're pursuing a diversified funding strategy across government grants, private foundations, and corporate philanthropy:

### Government Grants (Target: $800,000 over 3 years)

**National Science Foundation (NSF)**
- Cyber-Physical Systems program ($300K over 2 years)
- Safe Learning-Enabled Systems program ($200K over 2 years)

**Defense Advanced Research Projects Agency (DARPA)**
- AI Forward program ($300K over 18 months)

**Status**: LOI submitted to NSF in February 2026, DARPA proposal in development.

### Private Foundations (Target: $1,200,000 over 3 years)

**Ford Foundation** ($300K) - Technology and Society program
**Open Technology Fund** ($200K) - Internet Freedom program
**Patrick J. McGovern Foundation** ($250K) - AI for Humanity initiative
**Schmidt Futures** ($250K) - AI alignment and safety
**Omidyar Network** ($200K) - Responsible Tech program

**Status**: In conversation with Ford and McGovern program officers, applications to others in Q2 2026.

### Corporate Philanthropy (Target: $300,000 over 3 years)

Tech companies with AI safety commitments or open infrastructure programs:
- Microsoft AI for Good ($100K)
- GitHub Open Source Fund ($50K)
- Salesforce Foundation ($50K)
- Cisco Foundation ($50K)
- Atlassian Foundation ($50K)

**Status**: Exploratory conversations, formal proposals in Q3 2026.

### Major Individual Donors (Target: $200,000 over 3 years)

High-net-worth individuals focused on AI safety, open infrastructure, or public goods:
- AI safety community donors
- Effective altruism networks
- Tech entrepreneur networks

**Status**: Direct outreach starting Q2 2026.

## Donor Recognition and Benefits

MIR Foundation offers recognition and engagement opportunities for donors at all levels:

### Founding Donor ($250,000+)
- Permanent recognition on website and annual reports as a founding donor
- Board observer seat (non-voting)
- Quarterly briefings with executive team
- Early access to research and incident data
- Co-branded case studies and publications
- Named research fellowship program

### Sustaining Donor ($100,000 - $249,999)
- Prominent recognition on website and materials
- Semi-annual executive briefings
- Early access to major reports and research
- Invitation to annual donor summit
- Logo on conference materials

### Supporting Donor ($50,000 - $99,999)
- Recognition on website donor page
- Annual impact report and financial audit
- Invitation to webinars and research presentations
- Acknowledgment in press releases

### Contributing Donor ($10,000 - $49,999)
- Listed on website
- Annual impact report
- Quarterly email updates

### Community Donor (Under $10,000)
- Listed on website (optional)
- Annual impact report

**No donor gets special access to non-public incident data or influence over registry decisions.** Recognition is about gratitude and transparency, not preferential treatment.

## Impact Metrics and Reporting

Donors will receive transparent, data-driven reporting on impact and financials:

### Quarterly Reports (All Donors)
- Incident volume and growth trends
- New integrations and partnerships
- Revenue metrics (earned income progress)
- Key milestones achieved
- Team updates and hires
- Upcoming priorities

### Annual Reports (All Donors)
- Full financial audit by independent CPA
- Detailed impact metrics (incidents collected, models covered, API usage, citations in research)
- Donor recognition and acknowledgments
- Strategic priorities for coming year
- 990 tax form (public)

### Impact Metrics We Track
- **Registry Coverage**: Number of incidents, models covered, time range, incident types
- **Adoption**: CLI downloads, active users, integrations built
- **Usage**: API requests, web traffic, data exports
- **Revenue**: Earned income as % of budget (path to sustainability)
- **Research Impact**: Academic citations, policy references, media coverage
- **Community**: Contributors, pull requests, conference talks, blog posts

### Financial Transparency
- Monthly financial statements posted to donor portal
- Expense categories broken down to line-item detail
- Burn rate and runway tracking
- Variance from budget explained
- Independent annual audit results published

We're committed to radical transparency. Donors should know exactly where their money goes and what impact it has.

## Why Now

The AI incident reporting space is wide open right now, but it won't stay that way.

**AI is already deployed at scale** - millions of developers use AI coding assistants every day. But when these tools fail, degrade, or behave unexpectedly, there's no systematic way to report it. Incidents are isolated, invisible, and forgotten. This is exactly where software security was in the mid-1990s before CVE.

**The window for a non-profit solution is closing** - AI providers are starting to build proprietary incident tracking for their own models. If we don't establish an independent, public registry now, the default will be fragmented, closed systems where OpenAI tracks OpenAI incidents and Anthropic tracks Anthropic incidents. We'll lose the cross-model visibility that makes this valuable.

**Early funding creates the standard** - The first comprehensive incident registry becomes the default. CVE won't be displaced because it was first and it's open. Same with arXiv for research preprints. We have a 12-18 month window to establish MIR as the standard before someone else does, and we need funding to move fast.

**AI safety momentum is high** - Foundations, governments, and researchers are actively looking for shovel-ready AI safety infrastructure projects to fund. MIR is concrete, practical, and solves a real problem. The funding environment won't be this good forever.

**The team is ready to execute** - Jason (founder) has built production AI systems at scale and has deep expertise in agent architecture, reliability engineering, and open infrastructure. We're not a research project or a whitepaper - we're building production systems starting day one.

**This is a once-in-a-decade opportunity to shape critical infrastructure.** If you believe AI systems should be transparent, accountable, and safe - this is the project to fund.

---

**Related Documents**: See [09_Financial_Plan_and_Projections.md](09_Financial_Plan_and_Projections.md) for detailed financial model and [12_Implementation_Timeline.md](12_Implementation_Timeline.md) for technical milestones.

**Contact**: For funding discussions, partnership inquiries, or questions about this proposal, contact Jason directly at [founder contact info].
