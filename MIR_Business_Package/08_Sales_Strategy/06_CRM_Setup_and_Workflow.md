# MIR CRM Setup and Workflow

**Organization:** Model Incident Registry (MIR)
**Document:** 08-06 CRM Setup and Workflow
**Version:** 1.0
**Date:** March 2026
**Owner:** Business Development Director

---

## Table of Contents

1. [CRM Tool Selection](#1-crm-tool-selection)
2. [Contact and Company Fields](#2-contact-and-company-fields)
3. [Pipeline Configuration](#3-pipeline-configuration)
4. [Automation Workflows](#4-automation-workflows)
5. [Reporting Dashboards](#5-reporting-dashboards)
6. [Data Hygiene Rules](#6-data-hygiene-rules)
7. [Team Access Levels](#7-team-access-levels)
8. [Cross-References](#8-cross-references)

---

## 1. CRM Tool Selection

**Recommended tool: HubSpot CRM (Free tier to start, upgrade path defined below)**

HubSpot's free tier covers enough for Year 1: contacts, companies, deals, basic pipeline tracking, email logging, and meeting scheduling. The free tier has no seat limits and handles up to 1,000,000 contacts (we won't need more than a few hundred in Year 1).

**Why HubSpot over alternatives:**
- Free tier is genuinely functional, not a 14-day trial
- Email integration (Gmail and Outlook) works out of the box
- Deal pipeline customization is sufficient for our three buyer types
- The upgrade path to Starter ($50/month) and Professional ($500/month) adds marketing automation and reporting we'll want in Year 2
- It's the most common CRM in non-profits and small BD teams, which means consultants and future hires already know it

**Alternatives considered:**
- Salesforce: too expensive, too complex for a team of 3
- Pipedrive: good pipeline UX, but limited automation and worse email integration
- Notion CRM template: fine for tracking, but lacks automation and reporting
- Airtable: flexible but manual, doesn't scale past 2-3 people managing it

**HubSpot upgrade triggers:**
- Move to HubSpot Starter ($50/month) when: you need email sequences/automation (probably Month 3-6)
- Move to HubSpot Professional ($500/month) when: you have 2+ BD people, need advanced reporting, or have 100+ active enterprise trial users

---

## 2. Contact and Company Fields

### Company Record Fields

Configure these custom fields for the Company object in HubSpot:

**Standard fields (keep defaults):**
- Company Name
- Domain Name
- Industry (use HubSpot's categories but also add "AI Model Provider" as custom)
- Number of Employees
- Country
- Description

**Custom fields to add:**

| Field Name | Type | Options / Notes |
|------------|------|----------------|
| Organization Type | Dropdown | AI Provider / Enterprise / University / Research Lab / Foundation / Government |
| Model Count | Number | For providers: how many distinct model families they operate |
| Registry Participation Status | Dropdown | None / Pilot (Free) / Pilot (Paid) / Active License / Former |
| Data Sharing Agreement Status | Dropdown | None / In Negotiation / Signed / Expired |
| API Subscription Tier | Dropdown | None / Trial / Starter / Professional / Enterprise |
| Primary Contact Quality | Dropdown | Cold / Warm / Champion / Executive Sponsor |
| Regulatory Exposure | Checkbox | EU AI Act Scope / US AI EO Scope / Financial Services AI Rules |
| Research Output Count | Number | For research partners: published papers using MIR data |
| Priority Account | Checkbox | Mark for the 8 priority accounts from Key Accounts Strategy |

### Contact Record Fields

**Standard fields (keep defaults):**
- First Name, Last Name
- Email
- Phone
- Job Title
- LinkedIn URL
- Company association

**Custom fields to add:**

| Field Name | Type | Options / Notes |
|------------|------|----------------|
| Persona Type | Dropdown | Provider CTO/VP / Provider Safety Lead / Enterprise AI Lead / ML Engineer / Researcher PI / Grant Program Officer / Advisor |
| MIR Relationship | Dropdown | None / Awareness / Active Conversation / Champion / Signed Customer / Churned |
| API Access | Checkbox | Do they have active API credentials? |
| Conference Met At | Text | For tracking where relationships were initiated |
| Do Not Email | Checkbox | GDPR/CAN-SPAM compliance |

---

## 3. Pipeline Configuration

Create three separate deal pipelines in HubSpot. Don't merge them into one.

### Pipeline 1: Provider Licensing

**Stages:**

| Stage | Win Probability | Definition |
|-------|----------------|------------|
| Awareness | 5% | Named contact at provider, no active conversation |
| Discovery | 15% | Call scheduled or completed |
| Data Review | 30% | Provider reviewing their model-specific data |
| Legal / Procurement | 60% | Contract in legal review |
| Verbal Agreement | 80% | Terms agreed, signatures pending |
| Closed Won | 100% | Contract signed, payment received |
| Closed Lost | 0% | Deal ended, document reason |

**Deal properties:**
- Deal Name: [Provider Name] — [Tier] License
- Amount: annual contract value
- Close Date: expected signing date
- Deal Type: Pilot / Standard / Enterprise
- Provider Champion: contact record association
- Deal lost reason (required on Closed Lost): Too expensive / Not a priority / Legal blocked / No executive buy-in / Other

### Pipeline 2: Enterprise API

**Stages:**

| Stage | Win Probability | Definition |
|-------|----------------|------------|
| Trial | 10% | API trial active |
| Activated | 40% | Trial user engaged (10+ API calls) |
| Negotiating | 70% | Pricing conversation underway |
| Closed Won | 100% | Subscription active |
| Closed Lost | 0% | Trial expired or cancelled |

**Deal properties:**
- Deal Name: [Company Name] — [Tier] Subscription
- Amount: first year MRR x 12
- Close Date: expected activation date
- Subscription Tier: Starter / Professional / Enterprise
- Trial Start Date
- Query Count During Trial (update manually from API logs weekly)

### Pipeline 3: Grants and Research

**Stages:**

| Stage | Win Probability | Definition |
|-------|----------------|------------|
| Identified | 5% | Opportunity found, not yet applied |
| LOI Submitted | 20% | Letter of Inquiry sent (if required) |
| Proposal Submitted | 40% | Full proposal submitted |
| Under Review | 50% | Awaiting funder decision |
| Awarded | 100% | Grant or partnership confirmed |
| Declined | 0% | Not funded this cycle |

**Deal properties:**
- Deal Name: [Funder Name] — [Grant/Partnership Name]
- Amount: requested amount
- Close Date: expected decision date
- Funder Type: Federal / Foundation / Research Partnership
- LOI Deadline
- Proposal Deadline
- Decision Date
- Project Lead: MIR staff contact

---

## 4. Automation Workflows

Automate in HubSpot Starter or Workflows module. These are the most important automations to set up.

### Workflow 1: Enterprise Trial Nurture Sequence

**Trigger:** Contact property "API Subscription Tier" changes to "Trial"

**Actions:**
- Day 1: Send welcome email (template in `03_Sales_Playbook.md` Sequence B, Email 1)
- Day 7: Check if "Query Count During Trial" > 0
  - If yes: Send "great, here's more you can do" email
  - If no: Send "getting started" email with 3 specific queries to try
- Day 21: Send upgrade prompt email
- Day 28: If still Trial and no response, send "trial ending" email
- Day 30: If still Trial, set "MIR Relationship" to "Trial Expired," send BD alert

**Enrollment criteria:** Only contacts from companies in the Enterprise API pipeline in Trial stage.

---

### Workflow 2: Provider Quarterly Check-In

**Trigger:** Company property "Registry Participation Status" = Active License AND date is within 7 days of contract anniversary

**Actions:**
- Create task for BD Director: "Schedule quarterly review with [Company Name]"
- Send internal Slack alert to BD Director

**Why not automate the email itself:** Provider relationships are high-touch. A BD Director email to a CTO should not look like it came from a workflow. Create the task, then have the person write the email.

---

### Workflow 3: Grant Deadline Reminders

**Trigger:** Deal in Grants pipeline with LOI Deadline or Proposal Deadline within 14 days

**Actions:**
- Create task: "[Funder] [LOI/Proposal] due in 14 days"
- Send Slack alert to BD Director and ED
- 7 days before: second reminder
- 2 days before: final reminder

---

### Workflow 4: Provider Pilot Conversion Reminder

**Trigger:** Company property "Registry Participation Status" = Pilot (Free) AND pilot start date is 8 months ago

**Actions:**
- Create task for BD Director: "Initiate pilot-to-paid conversion conversation with [Company Name]"
- Pull deal record into task for context

---

### Workflow 5: Enterprise Churn Warning

**Trigger:** Enterprise API deal in "Closed Won" stage AND last activity date > 45 days

**Actions:**
- Create task: "Check in with [Company Name] — no activity in 45 days"
- If query count from API logs shows 0 queries in last 30 days: flag as churn risk

---

## 5. Reporting Dashboards

Set up these dashboards in HubSpot. Review weekly (pipeline snapshot) and monthly (full review).

### Dashboard 1: Pipeline Overview (review weekly)

**Reports:**
- Deals by stage across all three pipelines (bar chart)
- New deals added this week vs last week
- Deals that haven't moved in 30+ days (stale deals)
- Upcoming close dates this month
- Total pipeline value by stage

### Dashboard 2: ARR and Revenue (review monthly)

**Reports:**
- MRR from Enterprise API subscriptions (by tier)
- Total provider license ARR
- MRR growth month over month
- New MRR vs churned MRR (net new)
- Grant and research funding confirmed YTD

### Dashboard 3: Conversion Funnel (review monthly)

**Reports:**
- Enterprise API: Trial → Activated → Paid (conversion rates at each step)
- Provider: Awareness → Discovery → Data Review → Close (conversion rates)
- Average days in each stage (identify where deals are stalling)

### Dashboard 4: Activity and Engagement (review weekly)

**Reports:**
- Emails sent this week by contact
- Calls logged
- Meetings held
- New contacts added to CRM
- Tasks completed vs overdue

---

## 6. Data Hygiene Rules

Bad data is worse than no data. Follow these rules.

**On creating records:**
- Every contact must have: first name, last name, email, company association, persona type
- Every company must have: organization type, and at least one contact associated
- Every deal must have: amount (estimated), close date, and associated contact + company
- Never create duplicate company records. Search before creating.

**Weekly (BD Director does this every Monday, 15 minutes):**
- Review contacts added in the past week for completeness
- Update deal stages for anything that moved
- Mark stale deals (no activity in 30+ days) for follow-up or closure
- Update grant deadlines if anything has changed

**Monthly:**
- Review Closed Lost deals: are the loss reasons filled in? Update if not.
- Check for duplicate company records
- Archive contacts who've been unresponsive for 6+ months (don't delete, set "Do Not Email")
- Update "Registry Participation Status" for all provider records to current status

**On emails and outreach:**
- Log every substantive email in HubSpot (BCC the HubSpot email log address, or use the email integration)
- Log every phone call with a note in the contact record
- Log every meeting with a note summarizing outcomes and next steps

---

## 7. Team Access Levels

HubSpot access levels for the MIR team:

| Role | Access Level | Notes |
|------|-------------|-------|
| BD Director | Admin | Full CRM access, can create/delete pipelines, manage automations |
| Executive Director | Admin | Full access, reviews all major deals |
| Technical Lead | View-only | Can see enterprise API subscriber data for API support purposes |
| Operations Manager | Standard | Can view and update deal records, cannot delete |
| Contractors / Advisors | None | Do not give CRM access to non-staff |

**Data export policy:** Deal data, contact lists, and company data may not be exported without BD Director approval. This is sensitive relationship information.

---

## 8. Cross-References

- **Pipeline stages and deal definitions:** `02_Sales_Process_and_Pipeline.md`
- **Email templates for automation sequences:** `03_Sales_Playbook.md`
- **Compensation metrics tracked in CRM:** `07_Sales_Compensation_Plan.md`
- **Priority account data to pre-load into CRM:** `10_Key_Accounts_Strategy.md`
- **Forecasting model using CRM data:** `09_Sales_Forecasting_Model.md`
