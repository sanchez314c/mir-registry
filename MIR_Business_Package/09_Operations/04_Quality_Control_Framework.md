# MIR Quality Control Framework

**Organization:** Model Incident Registry (MIR)
**Document:** 09-04 Quality Control Framework
**Version:** 1.0
**Date:** March 2026
**Owner:** Operations Manager / Technical Lead

---

## Table of Contents

1. [Why Quality Control Matters for MIR](#1-why-quality-control-matters)
2. [Quality Dimensions](#2-quality-dimensions)
3. [Incident Data Quality Standards](#3-incident-data-quality-standards)
4. [Classification Quality Control](#4-classification-quality-control)
5. [API and Infrastructure Quality](#5-api-and-infrastructure-quality)
6. [CLI Tool Quality](#6-cli-tool-quality)
7. [Taxonomy Quality](#7-taxonomy-quality)
8. [Quality Metrics and Targets](#8-quality-metrics-and-targets)
9. [Quality Review Cadence](#9-quality-review-cadence)
10. [When Quality Fails](#10-when-quality-fails)
11. [Cross-References](#11-cross-references)

---

## 1. Why Quality Control Matters for MIR

MIR's entire value depends on the registry being trusted. A low-quality registry — one with misclassified incidents, inaccurate model attributions, or poor data — doesn't just fail commercially. It actively harms the AI safety ecosystem by spreading bad information.

This means quality control at MIR isn't an afterthought. It's the core operational discipline.

The specific risks we're managing:
- **False incident attribution:** An incident is attributed to the wrong model or provider. This harms the provider unfairly and misleads researchers.
- **Severity miscalibration:** A severity 2 incident is classified as severity 5. This causes false alarms in enterprise monitoring systems.
- **Privacy breach:** A submitter accidentally includes a prompt containing PII, and it passes into the registry.
- **Gaming:** Bad actors submit low-quality or fabricated incidents to damage a provider's record.
- **API unreliability:** Enterprise subscribers can't trust the API if it returns inconsistent results or has frequent downtime.

The QC framework addresses all of these.

---

## 2. Quality Dimensions

MIR tracks quality across four dimensions:

**1. Data Accuracy** — Is the incident record factually correct? Is the model version attribution right? Is the description accurate to what was observed?

**2. Classification Consistency** — If two different reviewers classified the same incident, would they reach the same taxonomy category and severity? Measured as inter-rater reliability.

**3. System Reliability** — Is the API available when it should be? Is the ingestion pipeline processing submissions without errors? Are search results accurate?

**4. Privacy Integrity** — Is any PII or sensitive content slipping through the intake filters and into published records?

Each dimension has specific targets and measurement methods.

---

## 3. Incident Data Quality Standards

### Minimum Quality Bar for Publication

An incident must meet all of these to be published:

| Criterion | Requirement |
|-----------|------------|
| Model attribution | Specific model family and version identified, not just provider name |
| Incident description | At least 50 words, describes the observed behavior specifically |
| Reproducibility | At least one of: multiple submitters, or single submitter with reproduction steps |
| Category assignment | Primary and subcategory assigned, both from the current taxonomy |
| Severity assignment | 1-5 scale, with documented reasoning for 4-5 |
| PII check | Automated PII scan passed |
| Code content check | No raw code longer than 200 tokens in the description |
| No duplicates | Not a duplicate of a published incident (within 90 days, same model, same behavior) |

### Quality Flags

Published incidents can carry quality flags that appear in the API response:

| Flag | Meaning |
|------|---------|
| `single_report` | Only one submitter. Less weight for trend analysis. |
| `version_uncertain` | Model version is estimated, not confirmed |
| `resolution_unknown` | No information about whether the issue has been addressed |
| `disputed` | Provider or third party has challenged the classification |

These flags don't prevent publication, but they help API users assess confidence.

### Quality Scoring

Each published incident has a computed quality score (0-100) used internally for review prioritization:

```
Quality Score =
  (Submitter Count × 10, max 30) +
  (Description Length Score × 20, normalized to 0-20) +
  (Version Specificity: exact=20, family=10, provider_only=0) +
  (Reproducibility: High=20, Medium=15, Low=5, Single=0) +
  (Taxonomy Completeness: both fields=10, primary only=5)
```

Incidents with quality scores below 50 get a second review before publication. Incidents below 30 are typically rejected.

---

## 4. Classification Quality Control

### Inter-Rater Reliability

**What it measures:** How often do two independent reviewers assign the same taxonomy category and severity to the same incident?

**Target:** >80% agreement on primary category, >70% on severity (severity has more subjectivity)

**How we measure it:**
- Monthly, randomly sample 30 already-published incidents
- Have a second reviewer classify them without seeing the original classification
- Compute Cohen's kappa for category and severity
- If kappa drops below 0.65 for category or 0.60 for severity: trigger taxonomy review

**Who measures it:** Operations Manager, with Technical Lead's help pulling the sample

### Taxonomy Drift Detection

Over time, new types of incidents emerge that don't fit the current taxonomy. Signs of taxonomy drift:
- Reviewers are frequently using "Other" subcategory
- Multiple incidents in the review queue have similar descriptions but don't fit any existing category
- Community contributors are asking questions about how to classify new behaviors

When taxonomy drift is detected: flag for the taxonomy working group (see Section 7).

### Calibration Sessions

Every two months, the Operations Manager and any additional reviewers run a calibration session:
1. Each person independently classifies 10 incidents (different from published record)
2. Compare results
3. Discuss disagreements
4. Update the classification guide with any ambiguities surfaced

Calibration results are logged and tracked over time. If a reviewer's agreement with the consensus drops below 70%, they receive additional training before resuming independent classification.

---

## 5. API and Infrastructure Quality

### Availability Targets

| Service | Target Uptime | Measurement |
|---------|--------------|-------------|
| Public API (all endpoints) | 99.5% monthly | CloudWatch |
| Ingestion pipeline | 99.0% monthly | CloudWatch |
| Enterprise API (Professional/Enterprise tier) | 99.9% monthly | CloudWatch + SLA monitoring |
| Vector search | 99.0% monthly | Pinecone dashboard + health checks |

**Downtime budget:**
- 99.5% = 3.6 hours/month
- 99.9% = 43 minutes/month

Track monthly. If any service exceeds its downtime budget two months in a row, it triggers an architecture review.

### API Response Quality

Beyond uptime, API response quality includes:

**Correctness:** Does the API return the right data? Monthly sample check: pull 50 API responses and verify against the source database records.

**Consistency:** Does the same query return the same result at different times (for historical data)? Verify quarterly.

**Performance:**
- P50 latency target: < 200ms
- P99 latency target: < 2,000ms
- If P99 latency exceeds 3,000ms for any core endpoint: page Technical Lead

**Stale data:** Search index should be updated within 15 minutes of a new incident being published. If lag exceeds 30 minutes consistently, investigate the indexing pipeline.

### Error Rate Monitoring

Track error rates by HTTP status code family:

| Error Type | Alert Threshold |
|-----------|----------------|
| 5xx errors (server errors) | > 0.5% of requests → alert |
| 4xx errors (client errors) | > 10% of requests → investigate (likely API misuse or auth issues) |
| Timeout errors | > 1% of requests → alert |

---

## 6. CLI Tool Quality

### Release Quality Gates

Every CLI release must pass before it ships:

- [ ] All unit tests pass (target: 90% coverage)
- [ ] All integration tests pass (against staging environment)
- [ ] npm audit / pip-audit shows no Critical or High severity vulnerabilities
- [ ] License check passes
- [ ] Manual smoke test: install fresh, run `mir submit`, verify submission appears in staging registry
- [ ] Changelog entry written
- [ ] Semantic version number updated correctly

### Platform Testing

Before any release, test on:
- macOS (arm64 and x86_64)
- Ubuntu LTS (arm64 and x86_64)
- Windows 11 (x86_64)

If a platform test fails and can't be fixed before release: clearly note the platform limitation in release notes and the issue tracker.

### Community-Reported Issues

When a GitHub Issue is filed against the CLI tool:
- Acknowledge within 48 hours
- Reproduce the issue before marking as confirmed
- Severity 1-2 issues: patch release within 7 days
- Severity 3-4 issues: addressed in next scheduled release
- "Works as designed" responses: explain why and close politely

---

## 7. Taxonomy Quality

### Taxonomy Governance

The MIR incident taxonomy is a living document managed by the taxonomy working group (TWG). The TWG consists of:
- Operations Manager (chair)
- At least 2 external advisors from the research or security community
- Provider representatives (for licensed providers who choose to participate)

### Taxonomy Update Process

1. **Proposal:** Any TWG member or community contributor can propose a taxonomy change by filing a GitHub Issue on the taxonomy repo with: proposed change, rationale, example incidents that would benefit
2. **Discussion:** 14-day public comment period
3. **TWG vote:** Simple majority to add/modify a category; supermajority (2/3) to merge or delete existing categories
4. **Implementation:** Technical Lead updates the taxonomy schema and classification guide
5. **Backfill:** Existing incidents may need reclassification if a category changes. Operations Manager assesses scope; if > 50 incidents affected, schedule a backfill sprint.

### Taxonomy Quality Metrics

- **Coverage:** What % of submitted incidents can be classified without using "Other"? Target: > 90%
- **Specificity:** Are subcategories being used, or are reviewers always stopping at primary category? Target: > 80% of incidents have a subcategory assigned
- **Stability:** How often are taxonomy changes proposed? More than 1-2 major changes per quarter suggests the taxonomy is immature.

---

## 8. Quality Metrics and Targets

Summary of all quality targets in one place:

| Metric | Target | Review Frequency |
|--------|--------|----------------|
| Incident publication SLA (48 hours) | > 90% | Weekly |
| Inter-rater reliability (primary category) | > 80% (kappa > 0.65) | Monthly |
| Inter-rater reliability (severity) | > 70% (kappa > 0.60) | Monthly |
| PII in published incidents | 0 incidents/quarter | Quarterly audit |
| API uptime (standard) | > 99.5% monthly | Monthly |
| API uptime (enterprise SLA) | > 99.9% monthly | Monthly |
| API P99 latency | < 2,000ms | Weekly |
| CLI test coverage | > 90% | Per release |
| Taxonomy coverage (no "Other") | > 90% | Quarterly |
| Quality score below 50 in published records | < 5% | Monthly |

---

## 9. Quality Review Cadence

### Weekly

- Review publication SLA report (% cleared within 48 hours)
- Review API uptime and error rates
- Spot-check 5-10 recent publications for obvious classification errors

### Monthly

- Run inter-rater reliability check (30 incident sample)
- Review API performance metrics (latency, error rates)
- Run PII audit on last 30 days of published incidents
- Produce monthly quality report (shared in team standup)

### Quarterly

- Full taxonomy coverage analysis
- Calibration session for all reviewers
- Security scan review (with Technical Lead)
- Vendor quality review (are our tools performing as contracted?)

### Annual

- Full taxonomy review by TWG
- Third-party security audit of API and CLI
- User research: survey enterprise API users on data quality satisfaction
- Board-level quality report

---

## 10. When Quality Fails

### Misclassified Incident Discovered Post-Publication

1. Operations Manager reviews immediately
2. If classification is clearly wrong: update the incident, add "Classification updated [date]" note to the record, notify the original submitter
3. If uncertainty: consult second reviewer before updating
4. If a provider challenges it: follow SOP-05 (dispute process)
5. Log in quality incident tracker for monthly review

### PII Found in Published Incident

This is a data breach if the PII is personal data of an identified individual.

1. Immediately unpublish the incident (mark `status: removed_for_review`)
2. Notify ED within 1 hour
3. Assess: whose PII is it? How was it submitted? How long was it published? Who accessed it?
4. Follow data breach notification requirements (see `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`)
5. Fix the intake pipeline gap that allowed PII to pass through
6. Re-evaluate the incident: can it be re-published with PII removed?

### API Outage

Follow SEV 1 response protocol from `02_Standard_Operating_Procedures.md`, SOP-09.

### Gaming Detected (Fake or Low-Quality Incident Flood)

1. Operations Manager identifies pattern: multiple similar low-quality submissions from the same API key or IP range
2. Block the API key / IP range immediately
3. Review all recent submissions from that source: unpublish any that were published
4. Technical Lead reviews: did any pass automated validation? Fix the gap.
5. Document the pattern for future intake training

---

## 11. Cross-References

- **Intake and classification SOPs:** `02_Standard_Operating_Procedures.md`
- **Infrastructure monitoring tools:** `05_Technology_Stack_and_Infrastructure.md`
- **CLI release process:** `02_Standard_Operating_Procedures.md`
- **Data breach response:** `../10_Legal_and_Compliance/11_Regulatory_Compliance_Checklist.md`
- **Taxonomy governance:** Part of community governance documentation (see registry GitHub)
- **Business continuity when quality systems fail:** `10_Business_Continuity_Plan.md`
