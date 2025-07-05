# MIR — Model Incident Registry
## Industry Regulatory Landscape

**Document:** 09_Industry_Regulatory_Landscape.md
**Version:** 1.0
**Date:** March 2026
**Classification:** CONFIDENTIAL — MIR Foundation

---

## Table of Contents

1. [Regulatory Overview](#1-regulatory-overview)
2. [EU AI Act — Deep Analysis](#2-eu-ai-act--deep-analysis)
3. [United States — Federal AI Governance](#3-united-states--federal-ai-governance)
4. [United Kingdom — AI Regulation](#4-united-kingdom--ai-regulation)
5. [Canada — AIDA and Provincial Requirements](#5-canada--aida-and-provincial-requirements)
6. [Other Jurisdictions](#6-other-jurisdictions)
7. [Industry Self-Regulation and Standards Bodies](#7-industry-self-regulation-and-standards-bodies)
8. [Regulatory Implications for MIR](#8-regulatory-implications-for-mirs-operations)
9. [MIR as Regulatory Infrastructure](#9-mir-as-regulatory-infrastructure)

---

## 1. Regulatory Overview

The global regulatory environment for AI is moving from voluntary principles to binding law faster than most industry observers expected. The EU AI Act — the most comprehensive piece of AI legislation yet enacted — is already in force and approaching full enforcement. The US has multiple overlapping frameworks across federal agencies. The UK, Canada, Australia, and others are in various stages of legislative development.

For MIR, this regulatory environment does three things:

1. **Creates urgency** — The compliance deadlines are real. Organizations need infrastructure now, not in 2028.
2. **Creates demand** — Incident reporting requirements need registries. MIR can be that registry.
3. **Creates operational constraints** — MIR itself must navigate data privacy requirements (GDPR, CCPA), potential liability questions, and non-profit compliance across multiple jurisdictions.

This document covers both the opportunity and the constraints.

---

## 2. EU AI Act — Deep Analysis

### Overview

Regulation (EU) 2024/1689 of the European Parliament and of the Council — the EU Artificial Intelligence Act — was published in the Official Journal of the European Union on July 12, 2024. It entered into force on August 1, 2024.

### Implementation Timeline

| Date | What Takes Effect |
|---|---|
| August 1, 2024 | Act enters into force |
| February 2, 2025 | Prohibitions on unacceptable risk AI systems (Title II) effective |
| May 2, 2025 | Obligations for general-purpose AI models begin applying |
| August 2, 2026 | **High-risk AI system requirements effective (Title III, IV) — INCIDENT REPORTING** |
| August 2, 2027 | AI systems embedded in products (low-risk), full application |

The August 2026 deadline is the critical date for MIR. High-risk AI system requirements include incident reporting, and MIR needs to be the infrastructure for that reporting.

### High-Risk AI System Categories (Article 6 and Annex III)

High-risk AI systems include those used in:
- **Biometric identification** — real-time and post-remote biometric identification
- **Critical infrastructure** — AI safety components in energy, water, transport, critical digital infrastructure
- **Education and vocational training** — systems determining access to educational institutions or evaluating performance
- **Employment and worker management** — recruitment, performance evaluation, task allocation
- **Essential private and public services** — creditworthiness assessment, credit scoring, risk assessment
- **Law enforcement** — risk assessment, polygraphs, evidence evaluation, profiling
- **Migration, asylum, border control** — risk assessment, document examination
- **Administration of justice** — AI supporting court decisions

**Scope implication for MIR:** Most enterprise LLM deployments will touch at least one of these categories. A bank using Claude for loan decision support, a healthcare company using GPT-4 for triage, or a recruitment firm using any AI for candidate screening — all are subject to high-risk AI requirements including incident reporting.

Estimated affected organizations globally: 80,000+ (enterprises with EU operations in these categories).

### Article 73 — Post-Market Monitoring and Incident Reporting

Article 73 requires operators (users) of high-risk AI systems to:

**73(1):** "Operators of high-risk AI systems shall establish and document a post-market monitoring system..."

**73(3):** "Where the high-risk AI system presents a risk within the meaning of Article 79(1) or where the operator has reason to consider that the high-risk AI system may present such a risk, the operator shall immediately report to the notified body..."

**73(4):** "Where a serious incident occurs in relation to a high-risk AI system... operators shall without delay report such incident to national competent authorities."

Key definitions:
- **Serious incident** (Article 3(49)): An incident that causes death, serious harm to health, serious harm to property, disruption of critical services, breach of fundamental rights, or damage to critical infrastructure
- **Incident** (Article 3(48)): Any malfunction or failure of an AI system that has consequences or could have consequences for the health, safety, or fundamental rights of persons

**The infrastructure gap:** Article 73 requires reporting to "national competent authorities" — but the infrastructure for receiving those reports is not specified in the regulation and is being built by member states. MIR can be the de facto registry that feeds into this infrastructure.

### EU AI Office

The EU AI Office was established as part of the AI Act implementation framework. It's the central EU body for:
- Coordinating AI governance across member states
- Overseeing general-purpose AI models (Title VIII requirements)
- Developing guidance and standards

MIR's strategic target: establish a formal relationship with the EU AI Office, positioning MIR's registry data as an input to their oversight function.

### Article 55 — General-Purpose AI Models

Providers of general-purpose AI models (this means Anthropic, OpenAI, Google, and others) must:
- Provide technical documentation to the EU AI Office
- Maintain documentation of training data (copyright and origin)
- Comply with the EU copyright directive
- Publish summaries of training data

For "systemic risk" models (FLOP threshold: 10^25), additional requirements include:
- Adversarial testing (red teaming)
- **Incident reporting to the AI Office**
- Cybersecurity measures

**The MIR angle:** Providers subject to Article 55 incident reporting must report to the EU AI Office. MIR's provider tier data can complement or feed into this reporting. A provider who uses MIR data to identify systemic failures before they become reportable incidents is in a better compliance position.

### GDPR Interaction

MIR must navigate GDPR requirements as a data processor:
- Incident reports must be de-identified before publication (no personal data of reporters or users appearing in public records)
- Reporter identity stored securely, with data minimization (collect only what's needed)
- Data retention policy must be documented
- Right to erasure: reporter can request removal of their identity from submission records (while the incident record itself may remain)

MIR's design (anonymous and pseudonymous submission, de-identification before publication) is GDPR-compatible by design. Formal Data Protection Impact Assessment (DPIA) required before launch.

---

## 3. United States — Federal AI Governance

### Executive Order on AI (October 30, 2023)

Executive Order 14110 directed federal agencies to develop AI standards and safety requirements. Key provisions affecting MIR's market:

- Directed NIST to develop AI safety guidelines
- Required "dual-use foundation model" developers to report safety test results to federal government
- Directed agencies to develop guidance on AI in their sectors
- Required agencies to address AI risk management

**Status as of March 2026:** Implementation has been uneven. Some agencies (FDA, banking regulators) have issued AI guidance. The change in administration has affected priorities.

### NIST AI Risk Management Framework (AI RMF)

NIST AI RMF 1.0 (January 2023) is the primary voluntary framework for AI risk management in the US. It includes:

- **Govern:** Organizational policies for AI risk management
- **Map:** Categorize AI risks in context
- **Measure:** Evaluate and test AI risks
- **Manage:** Prioritize and treat AI risks

Incident tracking and reporting are explicitly referenced in the Manage function.

**AI RMF Playbook (March 2023):** Provides suggested actions for each function. For incident management:
- "Establish incident tracking and reporting processes"
- "Document AI incidents for internal learning and, where appropriate, external reporting"

**MIR's opportunity:** Position MIR as the external reporting destination referenced in the AI RMF Playbook. NIST regularly updates the playbook with references to relevant resources.

**NIST AI RMF 2.0:** Expected 2026. MIR should engage the NIST AI RMF working group to have MIR referenced in the updated playbook.

### Federal Sector-Specific Requirements

**Financial Services:**
- OCC (Office of the Comptroller of the Currency): Model risk management guidance (SR 11-7 equivalent for AI)
- CFPB: AI in credit decisions — adverse action explanation requirements
- SEC: AI disclosure requirements for investment advisors
- FINRA: AI in financial services guidance

**Healthcare:**
- FDA: AI/ML-based Software as Medical Device (SaMD) guidance — requires real-world performance monitoring
- HHS OCR: AI in healthcare privacy guidance

**Hiring and Employment:**
- EEOC: Technical assistance on AI and equal employment opportunity
- New York City Local Law 144: AI bias auditing requirements for automated employment decisions (effective 2023)

These sector-specific requirements don't require MIR specifically, but they create the compliance motivation that drives enterprise demand for AI governance infrastructure.

### Congressional Activity

As of March 2026, no comprehensive federal AI legislation has passed. Multiple bills have been introduced:
- AI Transparency Act
- Algorithmic Accountability Act (multiple versions)
- SAFE Innovation Framework for Artificial Intelligence

**Likelihood of passage:** Low in near term given political environment. State-level legislation is more active.

### State-Level AI Legislation

Several states are active on AI regulation:

**California:** SB 1047 (vetoed 2024) attempted to require safety testing for large AI models. New attempts expected. California Consumer Privacy Act (CCPA) affects AI data processing. AB 2930 (AI automated decision-making transparency) passed 2024.

**Colorado:** SB 205 (2024) — AI risk disclosure requirements for high-risk AI systems in consequential decisions. One of the first US state AI laws.

**Illinois, Texas, Maryland:** Hiring AI bias requirements.

**Trend:** State-level AI legislation is accelerating. By 2027, a patchwork of 15-20 states will have AI-specific requirements. MIR's registry could become the incident reporting mechanism for multiple state requirements.

---

## 4. United Kingdom — AI Regulation

### Current Approach

The UK has taken a "pro-innovation" principles-based approach rather than the EU's comprehensive legislation:

- **AI Safety Institute (AISI):** Created 2023, now AI Security Institute. Focuses on frontier model safety testing.
- **AI Regulation: A Pro-Innovation Approach (White Paper, 2023):** Voluntary framework; sector-specific regulators (FCA, CMA, Ofcom, ICO) apply existing rules to AI
- **AI Opportunities Action Plan (2025):** Focus on AI adoption, with safety frameworks developing in parallel

### Potential Future Legislation

The UK is moving toward AI legislation but has not committed to specific timelines. The current government's approach emphasizes:
- Not creating new dedicated AI regulator (unlike EU)
- Using existing regulators with AI-specific guidance
- Incident reporting requirements likely to emerge sector by sector

### MIR and the UK

The UK's approach creates a different entry point for MIR than the EU's comprehensive legislation:
- UK's AI Safety Institute is a natural partner for academic and research engagement
- Sector regulators (FCA for fintech AI, for example) are potential partners for sector-specific incident tracking
- UK tech community (London's strong AI developer base) is a natural reporter community

---

## 5. Canada — AIDA and Provincial Requirements

### Artificial Intelligence and Data Act (AIDA)

Bill C-27 (Artificial Intelligence and Data Act) is the Canadian federal AI legislation:
- Currently in parliamentary process (second reading as of March 2026)
- Covers "high-impact AI systems" with requirements for risk management and incident reporting
- Requires designated officers to report to government when AI system results in "material harm"

**Status:** Not yet law. Timeline uncertain. Canadian AI legislation is following the EU's lead but slower.

### Provincial Activity

Quebec's Law 25 (AI provisions) is already in effect — requiring transparency about automated decision-making and individual rights around AI-generated decisions.

### MIR and Canada

Canada's AI developer community (Toronto, Montreal, Vancouver) is active and English-speaking — well within MIR's natural reach. Canadian researchers at AI labs (Vector Institute, Mila) are natural research tier users and academic partners.

---

## 6. Other Jurisdictions

### China

China has enacted the first comprehensive generative AI regulation globally (Interim Measures for the Management of Generative Artificial Intelligence Services, August 2023). Requirements include:
- Content safety assessment
- Incident reporting to the Cyberspace Administration of China (CAC)
- Personal information protection requirements

**MIR's approach:** China-specific AI incidents would be tracked in MIR if reported by Chinese developers, but formal regulatory engagement in China is not a Year 1 priority.

### Australia

**National AI Strategy (2024):** Australia released a voluntary AI framework focused on safety and responsible AI. Mandatory requirements are expected in regulated sectors.

**Office of the Australian Information Commissioner (OAIC):** Privacy Act reforms affecting AI data processing.

Australia's strong English-speaking developer community (Sydney, Melbourne) is within MIR's natural reach from Day 1.

### Japan

Japan has taken a "society-first" AI governance approach focused on Social Principles of Human-Centric AI. Limited mandatory requirements as of 2026 but evolving.

### India

Digital India Act and national AI policy in development. India has a massive software developer population that could become a significant MIR reporter base over time, but regulatory engagement is a later-stage priority.

---

## 7. Industry Self-Regulation and Standards Bodies

### ISO/IEC Standards

- **ISO/IEC 42001:2023** — AI Management System standard. Includes incident management requirements. Organizations seeking ISO 42001 certification need incident tracking processes. MIR can be the external incident registry that feeds into ISO 42001 compliance.

- **ISO/IEC 23894:2023** — Risk management guidance for AI. References incident monitoring.

- **ISO/IEC 27090 (draft)** — AI security. References adversarial attacks and failure modes.

**MIR opportunity:** Position MIR as compatible with ISO 42001 requirements. Produce a "MIR for ISO 42001" compliance guide.

### IEEE Standards

- **IEEE 7000 series** — Standards for ethical AI systems
- **IEEE P2817** — Standard for conformance assessment of AI systems. Includes reliability testing requirements.

### Partnership on AI (PAI)

PAI is a multi-stakeholder organization including major AI providers, civil society, and academic institutions. It maintains the AIID (the closest existing competitor to MIR). PAI publishes guidelines and best practices.

**MIR opportunity:** Engage PAI's working groups. MIR's taxonomy could be contributed to PAI for endorsement. A formal PAI relationship adds credibility.

### ITU Focus Group on AI for Good

International Telecommunications Union has an AI governance focus group that produces frameworks and standards for global application.

---

## 8. Regulatory Implications for MIR's Operations

Operating as a US-incorporated 501(c)(3) with global operations creates regulatory obligations:

### Data Privacy

**GDPR (if MIR processes data from EU persons):** MIR's incident reporters include EU-based developers. This makes GDPR applicable. Requirements:
- Appoint Data Protection Officer or verify DPO requirement doesn't apply (likely doesn't for MIR's scale)
- Privacy policy in GDPR-compliant language
- Data Processing Agreements with any third-party processors (cloud hosting, analytics)
- Documented legal basis for processing (legitimate interest / consent)
- Right to erasure for reporter personal data

**CCPA (California):** Reporter data must be handled per CCPA if California residents are reporters. MIR's de-identification approach handles most CCPA concerns, but formal compliance review needed.

### Defamation and Liability

Publishing incident reports about specific AI models creates potential defamation risk:
- **Defense:** Truth is a complete defense. MIR publishes factual accounts from voluntary reporters. Incidents are validated before publication.
- **Mitigation:** Clear editorial guidelines on what constitutes publishable incident data. Legal review of publication policies. 501(c)(3) status doesn't provide blanket immunity, but it does provide some protection against certain claims.
- **Practical risk:** Low. Large providers suing a non-profit for publishing user-reported failures would generate far worse press than the original reports. The bigger risk is unvalidated or inaccurate reports — which is why the validation pipeline is critical.

### Employment and Contractor Law

If MIR uses contractors for validation work (likely for handling report review), worker classification requirements apply in multiple jurisdictions.

### Non-Profit Compliance

Annual IRS Form 990 reporting, board governance requirements, public disclosure of finances, restrictions on political activity — all standard 501(c)(3) obligations.

---

## 9. MIR as Regulatory Infrastructure

The strategic opportunity here is large: MIR can position itself as the infrastructure layer for AI incident reporting requirements globally, rather than as just another compliance tool.

**The positioning:** When regulators write "operators must report AI incidents," they need a place to receive those reports. MIR can be that place — not for legally mandated reports to government (which need to go to the regulator), but as the parallel independent record that complements regulatory reporting.

**The EU model:** Article 73 requires reporting to national competent authorities. But nothing prevents operators from also reporting to MIR. In fact, reporting to MIR first (with the MIR-ID) and then referencing MIR-2026-04821 in the regulatory report creates a richer record and demonstrates systematic incident management.

**The standard-setting path:**
1. MIR publishes taxonomy and methodology (March-May 2026)
2. Academic validation of taxonomy (Year 1-2)
3. NIST references MIR taxonomy in AI RMF 2.0 or AI RMF Playbook (Year 2)
4. EU AI Office references MIR as an example of incident reporting infrastructure (Year 2-3)
5. Industry ISO/IEC working group incorporates elements of MIR taxonomy into formal standard (Year 3-4)
6. National regulations begin referencing standardized incident taxonomy that MIR pioneered (Year 4-5)

This is the 5-year path to becoming critical infrastructure. It requires consistent quality, credibility building, and sustained engagement with standards bodies.

---

*Related documents: 06_Market_Trends_and_Dynamics.md | ../01_Foundation/07_SWOT_Analysis.md | ../01_Foundation/04_Problem_Solution_Framework.md*
