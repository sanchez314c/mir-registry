# MIR Sales Process and Pipeline

**Organization:** Model Incident Registry (MIR)
**Document:** 08-02 Sales Process and Pipeline
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [Pipeline Overview](#1-pipeline-overview)
2. [Provider Licensing Pipeline](#2-provider-licensing-pipeline)
3. [Enterprise API Pipeline](#3-enterprise-api-pipeline)
4. [Grant Pipeline](#4-grant-pipeline)
5. [Research Partnership Pipeline](#5-research-partnership-pipeline)
6. [Pipeline Metrics and Targets](#6-pipeline-metrics-and-targets)
7. [CRM Field Definitions](#7-crm-field-definitions)
8. [Stage Transition Criteria](#8-stage-transition-criteria)
9. [Cross-References](#9-cross-references)

---

## 1. Pipeline Overview

MIR runs four distinct pipelines. Each has different buyers, different timelines, and different success criteria. They're all tracked in the same CRM, but the stage names and exit criteria differ. Don't try to force them into a single funnel.

**Pipeline summary:**

| Pipeline | Avg Deal Size | Avg Cycle | Primary Contact |
|----------|--------------|-----------|-----------------|
| Provider Licensing | $50K-500K/yr | 6-12 months | CTO / VP Eng |
| Enterprise API | $6K-60K/yr | 1-3 months | ML Eng / AI Platform Lead |
| Grant | $50K-2M (one-time or multi-year) | 3-9 months | Program Officer |
| Research Partnership | $25K-100K | 3-6 months | PI / Dept Chair |

At any given time, the BD Director should be managing no more than:
- 5-8 active provider conversations
- 30-50 enterprise trials
- 3-5 active grant applications
- 5-8 research conversations

Beyond that, quality degrades. Get help before the pipeline gets bigger.

---

## 2. Provider Licensing Pipeline

### Stage 1: Awareness

**Definition:** The provider knows MIR exists. We've made contact. No active conversation about licensing yet.

**Entry criteria:**
- We've sent an intro email, met at a conference, or been introduced by a mutual contact
- We have a named contact at the organization (not just a generic inbox)

**Exit criteria (to move to Stage 2):**
- Provider contact has agreed to a discovery call or technical demo
- We have calendar confirmation

**Activities in this stage:**
- Send intro email with one-paragraph summary + link to registry
- Follow up once after 1 week if no response
- If still no response, reach out via LinkedIn or find alternate contact
- Track all touchpoints in CRM

**Time in stage:** 2-8 weeks

**Expected conversion to next stage:** 20-30% (tech companies get a lot of cold outreach; our open registry should help)

---

### Stage 2: Technical Demo / Discovery

**Definition:** Active conversation underway. We're showing them what the registry actually is.

**Entry criteria:**
- Confirmed meeting scheduled
- We've done pre-call research on their model portfolio and any public incidents

**Exit criteria (to move to Stage 3):**
- Provider has expressed interest in seeing their model-specific data
- They've introduced a technical or legal stakeholder
- No hard "no" on the concept

**Activities in this stage:**
- Run 45-minute demo (see `03_Sales_Playbook.md` for demo flow)
- Share a sanitized sample data extract relevant to their models
- Send follow-up with one-pager on data licensing tiers
- Ask: "Who else needs to be in the room for the data review?"

**Time in stage:** 2-4 weeks

**Expected conversion to next stage:** 40-60% (if they show up for the demo, they're interested)

---

### Stage 3: Data Review

**Definition:** Provider is reviewing the actual data we have on their models.

**Entry criteria:**
- Provider has requested or accepted a data sample
- Technical stakeholder is engaged

**Exit criteria (to move to Stage 4):**
- Provider confirms the data is accurate and useful
- They raise no blocking concerns about data quality or privacy
- They agree to share the data sample with their legal/procurement team

**Activities in this stage:**
- Provide a 30-day limited API access trial (read-only, their model data only)
- Offer a 1-hour data walkthrough call with our technical lead
- Address any data accuracy questions or corrections
- Ask: "What would make this data actionable for your team?"

**Time in stage:** 4-8 weeks

**Expected conversion to next stage:** 50-70%

---

### Stage 4: Legal and Procurement

**Definition:** Deal is in legal review. Contract negotiation underway.

**Entry criteria:**
- Provider legal/procurement team is engaged
- We've sent the data licensing agreement template

**Exit criteria (to move to Stage 5):**
- Redlined contract received and final issues resolved
- Pricing agreed
- Both parties ready to sign

**Activities in this stage:**
- Send Master Data Licensing Agreement from `05_Proposal_and_Quote_Templates.md`
- Expect 2-4 rounds of redlines on data ownership, privacy provisions, audit rights
- Weekly check-in with champion to keep internal momentum
- Escalate to ED if deal is $200K+

**Time in stage:** 4-12 weeks (this is usually the longest stage)

**Expected conversion to next stage:** 70-80% (if they've gotten to legal, they usually close)

---

### Stage 5: Contract

**Definition:** Contract is signed. Deal is closed.

**Entry criteria:** Both parties have signed the agreement.

**Exit criteria:**
- First payment received
- Provider has completed API onboarding
- Move to "Customer" status in CRM

**Activities in this stage:**
- Send welcome packet and API credentials
- Schedule onboarding call with technical team
- Introduce provider to quarterly review cadence
- Log in CRM as "Closed Won"

---

### Stage 6: Onboarding and Retention

**Definition:** Active customer in the first 90 days.

**Activities:**
- Monthly check-ins for first 3 months
- Help provider set up vendor response workflow
- Confirm data feed is working and useful
- Introduce them to other provider contacts (where appropriate) to build community feel

**Renewal trigger:** Set CRM reminder 90 days before contract end. Start renewal conversation 60 days before.

---

## 3. Enterprise API Pipeline

### Stage 1: Trial Signup

**Definition:** Someone has signed up for a free trial or API key.

**Entry criteria:** Email address collected, trial API key issued.

**Exit criteria:** Trial user has made at least 10 API calls and is approaching their trial limit.

**Activities:**
- Automated welcome email on day 1 (see `06_CRM_Setup_and_Workflow.md` for automation)
- Usage check on day 7: if zero calls, send "getting started" email
- Usage check on day 14: if active, send "you're using MIR well" email with upgrade prompt
- Trial limit warning email at 80% usage

**Time in stage:** 14-30 days (trial period)

**Expected conversion to paid:** 15-25% (normal for developer tools)

---

### Stage 2: Activation

**Definition:** Trial user has converted to paid or is actively engaged and being nudged.

**Entry criteria:** Credit card on file OR trial user has requested a demo or pricing conversation.

**Exit criteria:** First monthly payment processed.

**Activities:**
- If self-serve: frictionless checkout via Stripe
- If assisted: 30-minute call to understand use case, confirm tier fit, answer questions
- Send welcome email with SLA terms and support contact

**Time in stage:** 1-2 weeks

---

### Stage 3: Growth

**Definition:** Active paid subscriber.

**Entry criteria:** Paying subscriber for at least 30 days.

**Exit criteria:** Upgrade to higher tier OR churn (both are exits from growth stage).

**Activities:**
- Monthly usage report email (automated)
- Quarterly check-in call for Professional and Enterprise tier
- Expansion trigger: if subscriber is consistently hitting query limits, reach out for upgrade conversation
- Net Promoter Score survey at 3 months and annually

**Target monthly churn:** Under 3% for Professional, under 1% for Enterprise

---

### Stage 4: Expansion

**Definition:** Subscriber is considering upgrading or adding seats/usage.

**Entry criteria:** Subscriber has hit query limits 2+ months in a row, or has requested additional features.

**Activities:**
- Upgrade conversation: frame it as "you're getting real value, here's more of it"
- Custom enterprise pricing if their needs don't fit standard tiers
- Multi-year discount: 15% off 2-year, 25% off 3-year prepayment

---

## 4. Grant Pipeline

### Stage 1: Research

**Definition:** We've identified a grant opportunity that fits MIR's mission.

**Entry criteria:**
- Grant program exists, deadline is known
- Funding range is relevant ($50K minimum)
- We meet the eligibility criteria

**Exit criteria:** Decision to apply or not.

**Activities:**
- Review program priorities against MIR's work
- Check if we have a relationship with the program officer
- Estimate time to write the proposal vs expected award size
- If applying: assign a lead writer and set internal deadline (proposal due date minus 2 weeks)

---

### Stage 2: Letter of Inquiry (if required)

**Definition:** We've submitted or are preparing a Letter of Inquiry (LOI).

**Entry criteria:** LOI is required by the funder.

**Exit criteria:** LOI submitted AND funder has indicated whether to submit full proposal.

**Activities:**
- Write 2-3 page LOI: problem statement, our approach, budget range, expected outcomes
- Get ED signature
- Follow up with program officer 2 weeks after submission

**Time in stage:** 2-4 weeks

---

### Stage 3: Full Proposal

**Definition:** Writing or submitting the full grant proposal.

**Entry criteria:**
- LOI approved (if applicable) or we're submitting directly
- Proposal template or RFP reviewed

**Exit criteria:** Proposal submitted via funder's portal.

**Activities:**
- Use MIR's standard narrative modules (infrastructure need, methodology, impact, team)
- Customize budget to funder's requirements
- Get external review from a research partner if possible
- ED reviews and signs off at least 3 days before deadline

**Time in stage:** 4-8 weeks (allow 6 weeks for first applications to a new funder)

---

### Stage 4: Review Period

**Definition:** Proposal is under funder review.

**Entry criteria:** Confirmation of submission received.

**Exit criteria:** Award decision received (yes or no).

**Activities:**
- Follow up with program officer at 60-day mark if no update
- If funder requests additional information, respond within 5 business days
- Track in CRM with expected decision date

**Time in stage:** 2-6 months

---

### Stage 5: Award or Rejection

**If awarded:**
- Sign grant agreement
- Set up project tracking per funder requirements (deliverables, reporting dates)
- Assign project lead
- Log in CRM as "Closed Won Grant"

**If rejected:**
- Request feedback from program officer
- Note reasons in CRM
- Re-apply in next cycle if reasons were addressable

---

## 5. Research Partnership Pipeline

### Stage 1: Identification

**Definition:** We've identified a researcher or institution that could be a good partner.

**Entry criteria:** Named PI or department with relevant research focus.

**Exit criteria:** Intro email sent.

---

### Stage 2: Conversation

**Definition:** Active discussion about research collaboration.

**Entry criteria:** Researcher has expressed interest in MIR's data.

**Exit criteria:** Both parties agree on research scope and funding model.

**Activities:**
- Data access demo
- Discuss research questions they want to answer
- Agree on co-authorship expectations and publication rights

---

### Stage 3: Agreement

**Definition:** Negotiating the research partnership agreement.

**Entry criteria:** Scope agreed, funding amount discussed.

**Exit criteria:** Agreement signed.

**Activities:**
- Use standard Research Partnership Agreement template (see `../10_Legal_and_Compliance/08_Contract_Templates_Overview.md`)
- Agree on data access scope, publication timeline, and funding amount and schedule

---

### Stage 4: Active Partnership

**Definition:** Research underway.

**Activities:**
- Quarterly check-ins
- Provide data as requested
- Review drafts before publication (not for approval, just for factual accuracy)

---

## 6. Pipeline Metrics and Targets

Track these monthly in CRM dashboards.

### Provider Pipeline Metrics

| Metric | Year 1 Target | Year 2 Target |
|--------|--------------|--------------|
| Conversations in Stage 1-2 | 8-12 | 15-20 |
| Conversations in Stage 3-4 | 2-4 | 5-8 |
| Closed pilots (paid or free) | 1-2 | 3-5 |
| Stage 1 → 2 conversion | 25% | 30% |
| Stage 3 → Close conversion | 60% | 70% |
| Average deal cycle | 9 months | 8 months |

### Enterprise API Metrics

| Metric | Year 1 Target | Year 2 Target |
|--------|--------------|--------------|
| Trial signups/month | 20-50 | 50-100 |
| Trial → paid conversion | 15% | 20% |
| Monthly churn (Professional) | <5% | <3% |
| Monthly churn (Enterprise) | <2% | <1% |
| Average MRR per customer | $1,200 | $1,800 |

### Grant Metrics

| Metric | Year 1 Target | Year 2 Target |
|--------|--------------|--------------|
| Applications submitted | 3-5 | 6-10 |
| Award rate | 30-40% | 40-50% |
| Average award size | $100K | $150K |
| Total grant revenue | $150K-300K | $300K-600K |

---

## 7. CRM Field Definitions

See `06_CRM_Setup_and_Workflow.md` for full CRM configuration. Key fields by pipeline:

**Provider records:**
- Organization name, size (employees), model count
- Primary contact: name, title, email, LinkedIn
- Champion contact (internal advocate who wants this to happen)
- Current stage (dropdown)
- Last touch date
- Contract value (estimated)
- Data sharing agreement status
- Pilot start date (if applicable)

**Enterprise records:**
- Organization name, industry
- Contact: name, title, email
- Subscription tier (Trial / Starter / Professional / Enterprise)
- Monthly query volume
- MRR
- Renewal date
- NPS score

**Grant records:**
- Funder name, program name
- LOI deadline, proposal deadline, decision date
- Award amount (expected / actual)
- Project lead
- Reporting requirements (frequency, format)

**Research records:**
- Institution, department
- PI name and contact
- Research focus area
- Data access scope
- Funding amount
- Publication status

---

## 8. Stage Transition Criteria

A deal only moves forward in the CRM when specific criteria are met. BD Director reviews all stage transitions weekly.

**Provider pipeline blockers (deals that should be moved back):**
- No response in 30 days without explanation: move back to Awareness
- Legal process stalled for 8+ weeks with no activity: flag for escalation to ED
- Champion leaves the company: reset to Discovery with new contact

**Enterprise pipeline blockers:**
- Trial expired with zero activity: mark as "Closed Lost - No Activity"
- Pricing objection not resolved in 30 days: move to "Closed Lost" or start new cycle

**Grant blockers:**
- Internal deadline passed without draft: escalate immediately
- Funder changes priorities mid-cycle: reassess fit, may close as "Closed Lost - Not a Fit"

---

## 9. Cross-References

- **Overall strategy and revenue targets:** `01_Sales_Strategy_Overview.md`
- **Demo scripts and email sequences:** `03_Sales_Playbook.md`
- **Handling "no" conversations:** `04_Objection_Handling_Guide.md`
- **Proposal templates for each buyer type:** `05_Proposal_and_Quote_Templates.md`
- **CRM configuration and automation setup:** `06_CRM_Setup_and_Workflow.md`
- **Revenue forecast based on this pipeline:** `09_Sales_Forecasting_Model.md`
- **Priority accounts and engagement plans:** `10_Key_Accounts_Strategy.md`
- **Data licensing agreement template:** `../10_Legal_and_Compliance/08_Contract_Templates_Overview.md`
