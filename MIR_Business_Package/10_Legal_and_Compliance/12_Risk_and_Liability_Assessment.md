# MIR Risk and Liability Assessment

**Organization:** Model Incident Registry (MIR)
**Document:** 10-12 Risk and Liability Assessment
**Version:** 1.0
**Date:** March 2026
**Owner:** Executive Director / Legal Counsel

---

## Table of Contents

1. [Risk Assessment Framework](#1-risk-assessment-framework)
2. [Legal and Liability Risks](#2-legal-and-liability-risks)
3. [Operational Risks](#3-operational-risks)
4. [Financial Risks](#4-financial-risks)
5. [Reputational Risks](#5-reputational-risks)
6. [Strategic Risks](#6-strategic-risks)
7. [Risk Mitigation Matrix](#7-risk-mitigation-matrix)
8. [Risk Review Process](#8-risk-review-process)
9. [Cross-References](#9-cross-references)

---

## 1. Risk Assessment Framework

Each risk is assessed on two dimensions:

**Likelihood:** How probable is this event in the next 12 months?
- Very Low (< 5%)
- Low (5-15%)
- Medium (15-35%)
- High (35-60%)
- Very High (> 60%)

**Impact:** If it happens, how bad is it?
- Negligible: Inconvenience, < $10K cost
- Minor: $10K-50K cost, limited reputational impact
- Moderate: $50K-200K cost, some reputational damage
- Major: $200K-1M cost, significant operational disruption
- Critical: > $1M cost, existential threat to MIR

**Risk Priority = Likelihood × Impact**

---

## 2. Legal and Liability Risks

### Risk L-01: Provider Lawsuit Over Incident Classification

**Description:** An AI model provider claims that MIR's classification of one or more incidents was defamatory, negligent, or caused economic harm. Seeks removal of incidents or damages.

**Likelihood:** Low (5-10%)
**Impact:** Major ($200K-500K in legal fees even for a case MIR wins; plus operational disruption)
**Risk Priority:** High

**Factors that increase likelihood:**
- High-severity incident attributed to a major provider
- Provider is financially stressed and looking for scapegoats
- US political environment becomes hostile to AI safety advocacy

**Current mitigations:**
- Transparent classification methodology (hard to claim negligence when process is documented)
- Incident challenge process (providers have a dispute resolution path that doesn't require litigation)
- Vendor response capability (providers can add context rather than needing to suppress)
- Terms of Service with liability disclaimers
- Delaware incorporation with favorable corporate law

**Additional mitigations to implement:**
- Pre-publication legal review for any severity-5 incident attributed to a Tier 1 provider
- Legal retainer with firm experienced in defamation/media law
- E&O insurance (Errors and Omissions) — see Insurance Requirements

**What happens if this risk materializes:**
1. Immediately notify D&O and E&O insurers
2. Engage legal counsel (don't respond to the provider without counsel)
3. Do not remove or modify any incident pending legal advice
4. Document everything related to the classification decision
5. ED makes public statement (if appropriate): MIR stands behind its classification methodology

---

### Risk L-02: Inaccurate Incident Published — Submitter Liability Claim

**Description:** A third party (not a provider) claims that MIR published their proprietary information, code, or confidential business data in an incident record, seeking removal and damages.

**Likelihood:** Low (5-10%)
**Impact:** Minor to Moderate ($20K-100K)
**Risk Priority:** Medium

**Current mitigations:**
- Automated intake rejects code content and PII
- Submission Terms of Service require submitters to represent they have the right to submit
- Indemnification clause in ToS shifts liability to the submitter

**What happens if this risk materializes:**
1. Immediately review the specific incident
2. If it appears to contain proprietary content: unpublish immediately pending review
3. Contact submitter and request explanation
4. Legal counsel assesses claim validity
5. If valid: issue correction notice, potentially reach settlement

---

### Risk L-03: Data Breach and GDPR/State Privacy Violations

**Description:** Unauthorized access to MIR's database exposes account information (emails, API keys) or contributor data. Regulatory penalties and individual claims follow.

**Likelihood:** Low-Medium (10-20%)
**Impact:** Major ($100K-1M+ depending on scope)
**Risk Priority:** High

**Current mitigations:**
- Privacy-by-design (minimal data collection)
- No raw prompts or code stored
- AWS encryption at rest and in transit
- Annual security audits
- Cyber liability insurance

**What happens if this risk materializes:**
- Follow data breach response procedure in `10_Business_Continuity_Plan.md` and `11_Regulatory_Compliance_Checklist.md`
- GDPR: notify supervisory authority within 72 hours
- State laws: notify affected individuals per applicable state law
- Cyber insurance: engage incident response resources

---

### Risk L-04: Intellectual Property Dispute Over the Taxonomy

**Description:** A third party claims MIR's incident taxonomy is substantially similar to their proprietary classification system, alleging copyright infringement.

**Likelihood:** Very Low (2-5%)
**Impact:** Moderate ($50K-150K)
**Risk Priority:** Low

**Context:** Classification taxonomies are generally not strongly protectable by copyright (factual/functional elements). But if MIR's taxonomy closely tracks a published framework without attribution, there's some risk.

**Current mitigations:**
- Taxonomy developed independently with documented methodology
- Published under CC-BY-SA 4.0 with clear authorship
- Review any published frameworks before developing taxonomy categories

---

### Risk L-05: Non-Profit Compliance Failure (IRS)

**Description:** IRS revokes or questions MIR's 501(c)(3) status due to: private inurement, failure to file 990, excessive private benefit to a provider, or a characterization that MIR's activities are primarily commercial.

**Likelihood:** Very Low (2-5%) if compliance is maintained
**Impact:** Critical (loss of exemption is existential — affects fundraising, grants, tax burden)
**Risk Priority:** High despite low likelihood (existential risk demands attention)

**Current mitigations:**
- Board oversight of compensation (disinterested members approving)
- Multiple revenue streams (no single provider dominant)
- Free public access to registry (public benefit is clear)
- Annual 990 filing with compliance tracking
- Tax counsel relationship

**What happens if this risk materializes:**
- Engage specialized non-profit tax counsel immediately
- Do not wait for a full revocation before responding to IRS inquiry
- Prepare documentation showing public benefit activities dominate

---

## 3. Operational Risks

### Risk O-01: Technical Lead Departure

**Description:** The Technical Lead leaves unexpectedly, taking critical knowledge about MIR's infrastructure.

**Likelihood:** Medium (20-35% over 3 years)
**Impact:** Major ($100K-300K in recruiting, lost productivity, and potential downtime)
**Risk Priority:** High

**Current mitigations:**
- Infrastructure as code (Terraform) reduces single-person dependency
- Documented runbooks for all critical procedures
- All credentials in 1Password (accessible to ED)
- CI/CD is automated (deployments don't require manual intervention)

**Additional mitigations:**
- Cross-train the Operations Manager on the 3 most critical emergency procedures
- Maintain a vetted consultant list for emergency infrastructure help
- Include knowledge transfer requirements in employment agreement

---

### Risk O-02: Registry Data Corruption or Loss

**Description:** Database corruption, accidental deletion, or infrastructure failure results in loss of published incident records.

**Likelihood:** Very Low (1-3% per year for significant data loss)
**Impact:** Critical (published incidents are the public record; loss is irreversible and reputationally devastating)
**Risk Priority:** High despite low likelihood

**Current mitigations:**
- AWS RDS automated backups (5-minute RPO)
- Daily snapshots to S3 (different region)
- Weekly exports to GCP Cloud Storage
- Tested quarterly backup restoration

**What happens if this risk materializes:**
- Follow BCP infrastructure continuity procedures
- If significant data loss: notify users via status page
- If any published incidents are lost: disclose, apologize, attempt reconstruction from logs and cached data

---

### Risk O-03: Gaming by Bad Actors (Incident Flooding)

**Description:** Coordinated submission of low-quality, false, or targeted incidents to damage a specific provider's reputation or to overwhelm the review queue.

**Likelihood:** Medium (15-30%) — this type of attack is predictable given MIR's mission
**Impact:** Moderate (reputation damage if bad incidents are published; operational cost to review and reject)
**Risk Priority:** Medium-High

**Current mitigations:**
- Automated quality scoring rejects low-quality submissions
- Rate limiting on submission API
- Duplicate detection
- Human review before publication
- Provider challenge process for anything that makes it through

**Additional mitigations:**
- Monitoring for burst submission patterns (>10 submissions/hour from one account)
- Block API keys that show abuse patterns
- If organized attack is detected: engage community to identify the source

---

### Risk O-04: Key SaaS Vendor Failure or Outage (Stripe, Pinecone, AWS)

**Description:** A critical vendor (Stripe, Pinecone, AWS) has an outage or shuts down, disrupting MIR operations.

**Likelihood:** Low-Medium (AWS outages happen 1-2x/year; Stripe is very reliable; Pinecone is a smaller vendor with more risk)
**Impact:** Moderate (hours to days of disruption)
**Risk Priority:** Medium

**Current mitigations:**
- AWS → GCP failover architecture
- Pinecone → pgvector fallback
- Stripe → only payment processing (registry data is not affected by Stripe outage)

---

## 4. Financial Risks

### Risk F-01: Provider Sales Cycle Longer Than Projected

**Description:** No Tier 1 provider closes a paying contract in Year 1-2. Registry is built, credibility grows, but revenue doesn't materialize on the forecast timeline.

**Likelihood:** High (40-60% that Year 1 closes 0 paying provider deals)
**Impact:** Moderate (budget gap of $150K-300K vs. forecast)
**Risk Priority:** High

**Mitigation:**
- Year 1 budget is built assuming $0 from provider licensing (see conservative scenario in Forecasting Model)
- Grant funding covers the gap
- Enterprise API revenue is not dependent on provider deals
- Free pilots still build registry credibility even without revenue

---

### Risk F-02: Grant Funding Gap

**Description:** Expected grants don't come through. MIR has a cash shortfall.

**Likelihood:** Medium (25-40% chance of a significant grant gap in Year 1-2)
**Impact:** Major (if grants are 30%+ of budget, a gap threatens operations)
**Risk Priority:** High

**Mitigation:**
- Diversify: apply to 5-8 grants, expect 35-40% award rate
- Build 3-month operating reserve as early as possible
- Defer discretionary spending (travel, contractors) if grant funding lags
- Maintain founder/advisory network capable of emergency bridge funding

---

### Risk F-03: Enterprise API Churn Higher Than Expected

**Description:** Enterprise subscribers churn at 8-10%/month instead of the 3-5% projected. Net subscriber growth stalls.

**Likelihood:** Medium (20-30%)
**Impact:** Moderate ($100K-300K ARR impact at Year 2 scale)
**Risk Priority:** Medium

**Mitigation:**
- Customer success investment: quarterly check-ins for Professional tier, dedicated CSM for Enterprise
- Product improvements based on churn exit surveys
- Price adjustment: if value isn't clear at Professional tier, consider restructuring Starter → Professional pricing

---

## 5. Reputational Risks

### Risk R-01: High-Profile Misclassification

**Description:** MIR publishes an incident that turns out to be significantly misclassified (wrong model version, wrong severity, wrong description). The error is caught by the community or press.

**Likelihood:** Medium (30-40% over 3 years — some error is inevitable at scale)
**Impact:** Moderate to Major (depends on visibility and how MIR handles it)
**Risk Priority:** High

**Mitigation:**
- Publish a clear correction process before any errors happen
- When a known error is discovered: fix it immediately, be transparent about the correction
- The correction notice in the record ("Classification updated [date] following review") is exactly right — don't try to hide that an error was made
- Proactive transparency builds more trust than pretending to be infallible

---

### Risk R-02: Key Staff Misconduct or Controversy

**Description:** A board member or senior staff member is involved in controversy outside MIR (AI ethics scandal, personal misconduct, political controversy) that reflects on the organization.

**Likelihood:** Low (5-10%)
**Impact:** Moderate (if handled poorly) to Minor (if handled well)
**Risk Priority:** Low-Medium

**Mitigation:**
- Board member selection process includes background and reputation review
- Conflict of interest policy requires disclosure
- Crisis communications plan: if it happens, respond quickly and transparently
- D&O insurance covers defense costs

---

### Risk R-03: Perceived Provider Bias in Classification

**Description:** The community perceives that MIR is treating some providers more favorably than others in incident classification.

**Likelihood:** Medium (20-35%) — this perception risk is inherent in a registry that handles competitors' data
**Impact:** Moderate (undermines the "neutral registry" positioning)
**Risk Priority:** Medium-High

**Mitigation:**
- Publish the classification methodology
- Publish inter-rater reliability statistics quarterly
- Don't accept directorships or significant gifts from providers
- The taxonomy working group includes external members not affiliated with MIR
- Independence Committee reviews any classification concerns

---

## 6. Strategic Risks

### Risk S-01: Well-Funded Competitor Launches

**Description:** A large organization (MITRE, NIST, a major tech company, or a VC-backed startup) launches a competing AI incident registry with more resources.

**Likelihood:** Medium (25-40%) over 3 years
**Impact:** Major (competitive for enterprise API revenue; potentially reduces MIR's role)
**Risk Priority:** High

**Mitigation:**
- Build data network effects as fast as possible (more incidents = harder to displace)
- 501(c)(3) status and neutrality is a real differentiator a for-profit can't replicate
- Academic credibility and research partnerships build switching costs
- Community ownership of the taxonomy makes it harder to replicate from scratch
- If NIST or MITRE wants to build something similar: explore a partnership rather than competing head-on (MITRE runs CVE; MIR could be positioned as complementary)

---

### Risk S-02: AI Model Incidents Become Primarily a Government Regulatory Function

**Description:** The EU AI Act or US legislation mandates government-run incident registries, reducing the need for an independent non-profit registry.

**Likelihood:** Low-Medium (15-25% over 5 years)
**Impact:** Major (core use case potentially displaced)
**Risk Priority:** Medium

**Mitigation:**
- If regulatory mandates come: MIR's methodology and data become the input to the regulatory system, not competition
- Actively engage with regulatory bodies to position MIR as the infrastructure for compliance documentation
- Government-mandated registries often move slowly; independent ones move fast
- Research and academic partnerships survive regardless of regulatory structure

---

## 7. Risk Mitigation Matrix

| Risk ID | Risk | Priority | Primary Mitigation | Owner |
|---------|------|---------|-------------------|-------|
| L-01 | Provider lawsuit | High | Dispute process, E&O insurance | ED + Legal |
| L-02 | Third-party claim | Medium | ToS indemnification, quick response | ED + Legal |
| L-03 | Data breach | High | Privacy-by-design, cyber insurance | Technical Lead |
| L-04 | IP dispute (taxonomy) | Low | Independent development | Legal |
| L-05 | 501(c)(3) revocation | High (critical) | Annual 990, compliance program | ED + Accountant |
| O-01 | Technical Lead departure | High | Runbooks, infrastructure-as-code | ED |
| O-02 | Data corruption | High | Multi-region backups, tested restore | Technical Lead |
| O-03 | Gaming | Medium-High | Intake controls, rate limits | Technical Lead + Ops |
| O-04 | Vendor outage | Medium | Failover architecture | Technical Lead |
| F-01 | Provider sales lag | High | Conservative budget, grants | BD Director + ED |
| F-02 | Grant funding gap | High | Diversified grant portfolio | ED + BD Director |
| F-03 | Enterprise churn | Medium | Customer success | BD Director + Ops |
| R-01 | Misclassification | High | Correction process, transparency | Operations Manager |
| R-02 | Staff controversy | Low-Medium | Board selection, COI policy | ED |
| R-03 | Perceived provider bias | Medium-High | Published methodology, independence | ED + Board |
| S-01 | Competitor launches | High | Data network effects, 501(c)(3) | ED + Board |
| S-02 | Government mandate | Medium | Regulatory engagement | ED |

---

## 8. Risk Review Process

### Monthly

Executive Director reviews:
- Any new legal threats or correspondence from providers, users, or regulators
- Any active insurance claims
- Cash position vs. operating reserve target

### Quarterly

Executive Director + Board review:
- Risk matrix: are any risk assessments out of date?
- Any new risks identified since last review?
- Status of top 5 highest-priority risks: are mitigations working?

### Annual

Full risk review at the January Board meeting:
- Comprehensive risk assessment update
- Insurance coverage adequacy review (have risks changed enough to warrant new coverage?)
- Legal counsel review of any new regulatory developments
- Update this document with revised risk assessments

---

## 9. Cross-References

- **Business continuity for operational risks:** `../09_Operations/10_Business_Continuity_Plan.md`
- **Insurance coverage for legal and financial risks:** `04_Insurance_Requirements.md`
- **Data breach response for L-03:** `11_Regulatory_Compliance_Checklist.md`
- **Non-profit governance for L-05:** `01_Entity_Structure_Recommendation.md`
- **IP dispute response for L-04:** `05_Intellectual_Property_Strategy.md`
- **Financial risk and scenario planning:** `../08_Sales_Strategy/09_Sales_Forecasting_Model.md`
- **Terms of Service limiting liability:** `06_Terms_of_Service_Template.md`
