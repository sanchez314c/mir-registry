# MIR Inventory Management System (Data Pipeline Management)

**Organization:** Model Incident Registry (MIR)
**Document:** 09-09 Inventory Management System — Data Pipeline Management
**Version:** 1.0
**Date:** March 2026
**Owner:** Technical Lead / Operations Manager

---

## Table of Contents

1. [Scope and Purpose](#1-scope-and-purpose)
2. [Incident Data as Inventory](#2-incident-data-as-inventory)
3. [Pipeline Stages and Data Flow](#3-pipeline-stages-and-data-flow)
4. [Queue Management](#4-queue-management)
5. [Data Versioning and Schema Management](#5-data-versioning-and-schema-management)
6. [Taxonomy as a Controlled Vocabulary](#6-taxonomy-as-a-controlled-vocabulary)
7. [Backfill and Reclassification Processes](#7-backfill-and-reclassification-processes)
8. [Data Export and Archiving](#8-data-export-and-archiving)
9. [Metrics and Monitoring](#9-metrics-and-monitoring)
10. [Cross-References](#10-cross-references)

---

## 1. Scope and Purpose

For MIR, "inventory" isn't physical product. It's data. The registry's pipeline manages the flow of incident submissions from intake through classification through publication, and the ongoing health of the published record.

This document covers:
- How incident data flows through the system
- How the review queue is managed
- How the taxonomy (the controlled vocabulary for classification) is versioned and maintained
- How to reclassify bulk incidents when taxonomy changes
- How to handle data exports for providers and research partners
- What metrics to watch to keep the pipeline healthy

Think of incident data the way a manufacturer thinks about work-in-progress inventory: submissions enter the pipeline, get processed through defined stages, and exit as published records. Bottlenecks in any stage affect the quality of the final output.

---

## 2. Incident Data as Inventory

### Data States

Every incident record exists in one of these states:

| State | Description | Location |
|-------|-------------|---------|
| `submitted` | Passed basic API validation, in SQS queue for processing | SQS queue |
| `processing` | Pipeline is running deep validation and pre-classification | Ephemeral (Cloud Run) |
| `pending_review` | Passed automated checks, waiting for human review | PostgreSQL |
| `in_review` | Assigned to a reviewer, being classified | PostgreSQL |
| `pending_second_review` | Awaiting second reviewer (SEV 4-5, Tier 1 provider, or novel type) | PostgreSQL |
| `pending_publication` | Classification complete, waiting for next publication batch | PostgreSQL |
| `published` | Live in the public registry | PostgreSQL + Pinecone |
| `rejected` | Did not pass intake or classification standards | PostgreSQL (archived) |
| `removed_for_review` | Temporarily unpublished due to quality or privacy concern | PostgreSQL |
| `under_challenge` | Published but subject to a formal dispute | PostgreSQL |
| `updated` | Published record that has been corrected | PostgreSQL |

**Key invariant:** Once an incident reaches `published` state, the original record is never deleted. Updates create a new version of the record with a correction notice. Removals mark the record as `removed_for_review` with a reason logged internally.

### Inventory Size by Year

| Year | Intake (new/month) | Published (cumulative) | Rejected (cumulative) |
|------|---------------------|----------------------|----------------------|
| Year 1 | 50-200 | ~1,000-3,000 | ~200-600 |
| Year 2 | 300-800 | ~8,000-15,000 | ~1,500-3,000 |
| Year 3 | 1,000-3,000 | ~30,000-60,000 | ~6,000-12,000 |

---

## 3. Pipeline Stages and Data Flow

### Detailed Stage Timing

| Stage | Duration | Bottleneck Risk |
|-------|---------|----------------|
| API receipt → SQS queue | < 1 second | Low |
| SQS queue → Cloud Run processing | < 5 minutes | Medium (Cloud Run cold starts) |
| Cloud Run processing (validation, scoring, pre-classification) | < 30 seconds per incident | Low |
| Processing → pending_review | Automatic, < 1 minute | Low |
| pending_review → in_review (human picks up) | Target: < 24 hours | **High** (depends on reviewer capacity) |
| in_review → pending_publication | Target: < 8 hours | Medium |
| pending_publication → published | Twice daily batch | Low |

**The human review stage is the primary bottleneck.** All pipeline optimization efforts should focus on keeping the time between `pending_review` and `in_review` under 24 hours. If the queue consistently exceeds 50 items waiting more than 24 hours, it's time to add reviewer capacity.

### Processing Pipeline Technical Detail

The Cloud Run processing service runs as a containerized Python service. Processing steps per incident:

1. **Schema validation:** Pydantic model validation against the incident schema (400ms average)
2. **PII detection:** spaCy NER pipeline scanning for names, emails, locations, phone numbers (600ms average)
3. **Code content detection:** tokenize description, count code-like tokens, reject if > 200 (200ms)
4. **Duplicate hashing:** MinHash or SimHash comparison against last 90 days of submissions (300ms, faster with Redis caching of recent hashes)
5. **Quality scoring:** Rule-based scoring using field completeness, description length, version specificity (100ms)
6. **ML pre-classification:** REST call to Vertex AI prediction endpoint (500-1,500ms, the slowest step)
7. **Database write:** Write processed record to PostgreSQL (100ms)

Total processing time per incident: ~2-4 seconds
Throughput: ~1,000 incidents per hour per Cloud Run instance (more than sufficient for Year 1-3)

---

## 4. Queue Management

### Review Queue Dashboard

Operations Manager views the review queue via a private admin interface (Next.js page behind authentication) showing:

- Total items in queue (by state)
- Items waiting > 24 hours (highlighted)
- Items waiting > 48 hours (flagged)
- High-priority items: severity 4-5, Tier 1 provider, flagged as possible duplicate of high-profile incident
- New incident types (not matching any existing taxonomy category — these need taxonomy review)

### Queue Priority Rules

Not all incidents are processed in strict FIFO order. Priority order:

1. **SEV 4-5 incidents:** Process same day regardless of queue depth
2. **Incidents from CLI users with high submission quality scores:** Prioritize to reward good contributors
3. **Possible duplicates:** Process quickly so we can reject cleanly and avoid confusing the contributor
4. **Standard queue:** FIFO
5. **Single-report, low-quality-score incidents:** Can be processed last

### Queue Capacity Management

Target: Operations Manager spends 1-2 hours per day on review. At 10-15 minutes per incident average, this covers 6-12 incidents per day.

| Submissions/day | Reviewers needed | Notes |
|----------------|-----------------|-------|
| < 10 | 0.25 FTE | Ops Manager handles in passing |
| 10-30 | 0.5 FTE | Half of Ops Manager's time |
| 30-60 | 1 FTE | Full-time reviewer |
| 60-150 | 2-3 reviewers | Add junior reviewers, implement reviewer training program |
| > 150 | Pipeline automation investment needed | ML-assisted auto-classification for common incident types |

When queue depth exceeds 200 items waiting > 24 hours: escalate to ED, assess need for temporary additional reviewer capacity.

### Surge Management

If a major AI model failure generates a wave of submissions (this will happen — a high-profile ChatGPT incident could generate 500+ submissions in 48 hours):

1. Operations Manager acknowledges the surge in public Discord: "We're seeing a wave of submissions related to [incident]. We'll process them as fast as we can."
2. Activate "surge mode": pause processing of low-quality-score items temporarily, focus on confirming/publishing the best submissions quickly
3. Batch-process likely duplicates together: identify the pattern, publish a canonical incident, batch-reject clear duplicates with a note pointing to the published record
4. Consider: does this event warrant a dedicated "Advisory" entry in the registry?

---

## 5. Data Versioning and Schema Management

### Incident Schema Versioning

The incident schema evolves over time. When new fields are added:

- New fields added with a default value (backwards compatible)
- Old records don't get the new field populated unless a backfill is run
- Schema version is tracked in the `taxonomy_version` field of each incident
- Breaking changes (removing or renaming fields) require a migration sprint with careful coordination of the API and all API consumers

### Database Migrations

All schema changes via Prisma migrations. Process:

1. Developer writes the migration in a feature branch
2. Migration tested against a copy of production schema (not production data)
3. Technical Lead reviews the migration for:
   - Are all foreign keys maintained?
   - Will this migration run cleanly against the production table sizes (check with EXPLAIN ANALYZE)?
   - Is there a rollback plan?
4. Migration runs in staging first
5. Production migration scheduled for a low-traffic period (typically Sunday morning Pacific)
6. Team is on call for 30 minutes after production migration runs

### API Versioning

The public API is versioned at the URL level: `/v1/incidents`, `/v2/incidents` if breaking changes are needed.

MIR's policy: maintain the current version + 1 previous major version. Announce deprecation of old versions at least 12 months in advance.

For enterprise subscribers: notify directly via email when an API version they're using is scheduled for deprecation.

---

## 6. Taxonomy as a Controlled Vocabulary

The taxonomy is the classification system for all incidents. It functions like a controlled vocabulary — terms have specific definitions and aren't interchangeable.

### Taxonomy Structure

Three levels:

```
Primary Category
└── Subcategory
    └── Tags (many-to-many, from a managed tag list)
```

**Primary Categories (current, v1.0):**
1. Factual Accuracy Failures
2. Code Generation Errors
3. Safety and Alignment Failures
4. Context and Memory Failures
5. Tool Use and API Errors
6. Reasoning Errors
7. Language and Communication Failures
8. Bias and Fairness Issues
9. Privacy and Data Handling
10. Performance and Reliability

Each primary category has 4-8 subcategories. Total taxonomy: ~60 leaf categories.

**Tags (partial list):**
- `reproducible`, `intermittent`, `deterministic`
- `adversarial`, `naturally_occurring`
- `user_reported`, `automated_detection`
- `multilingual`, `english_only`
- `code_context`, `conversational_context`, `document_context`
- `resolved`, `acknowledged_unresolved`, `in_progress`

### Taxonomy Storage

Taxonomy stored in the database in the `taxonomy` table, as a JSON-structured hierarchy. Each category has:
- `id` (stable, never changes)
- `slug` (human-readable, stable)
- `name` (display name, may change for clarity)
- `description` (definition used by reviewers)
- `parent_id` (null for primary categories)
- `deprecated_at` (set when category is retired)
- `version_added` (taxonomy version when this category was added)

### Taxonomy Change Impact Assessment

Before approving a taxonomy change, the Operations Manager runs an impact query:

```sql
SELECT category_id, COUNT(*) as incident_count
FROM incident_taxonomy_assignments
WHERE category_id = '[proposed_change_id]'
GROUP BY category_id;
```

If > 20 incidents are affected: plan a backfill. If > 200 incidents: schedule a backfill sprint with 2-3 reviewers.

---

## 7. Backfill and Reclassification Processes

Sometimes published incidents need to be reclassified. Reasons:
- Taxonomy change (a category is split, merged, or renamed)
- Quality review finds systematic misclassification
- New information changes the appropriate classification

### Small Backfill (< 20 incidents)

Operations Manager handles directly:
1. Run query to identify affected incidents
2. Review each one and update classification
3. Add correction notice to each: "Classification updated [date]: [brief reason]"
4. Trigger search index refresh

### Medium Backfill (20-200 incidents)

1. Operations Manager creates a backfill task list in Linear
2. Schedule a classification sprint: 2-4 reviewers, 2-3 days
3. Use bulk classification tool (admin UI or script) to batch-update records
4. Sample QA: review 20% of updated records for accuracy
5. Trigger full search index refresh after completion

### Large Backfill (> 200 incidents)

1. Taxonomy working group reviews the change first — is it really necessary to reclassify historical data, or can old records keep their original classification with a deprecation notice?
2. If reclassification is necessary: involve a research partner (good ML project for academic collaboration)
3. Consider: semi-automated reclassification using the ML classification model + human review for low-confidence predictions
4. Staged rollout: classify 50 per day until complete, to avoid overwhelming the review queue with reclassification work

---

## 8. Data Export and Archiving

### Provider Data Exports

Licensed providers receive data exports of incidents attributed to their models. Format options: CSV, JSON, Parquet.

Export frequency: quarterly (included in Standard/Enterprise tier), or on-demand via API (Enterprise tier).

Export generation: async job (not synchronous API response for large datasets). Triggered via API, returns a download URL when ready (typically < 5 minutes).

Export contents: all published incident fields that the provider is authorized to see. Does not include submitter identity (anonymized before export).

### Research Partner Data Access

Research partners get direct database read access via a read-only PostgreSQL replica. They can run their own queries within the data use agreement scope.

Alternatively: partners may request a full data dump in Parquet format for local analysis. Approved by Operations Manager, generated as an async export job.

### Long-Term Archiving

MIR retains all incident data indefinitely — this is the public record. We don't delete incidents; we mark them with status flags.

Annual archive snapshot: on January 1 each year, a full export of the published incident database is stored in S3 Glacier (low-cost cold storage) and tagged with the year. This is both a backup and a historical snapshot for longitudinal research.

**Archive format:** Parquet (columnar, compressed, queryable without a database server)
**Estimated size:** ~500 MB/year at Year 1 volumes, growing to ~5 GB/year at Year 3

---

## 9. Metrics and Monitoring

### Pipeline Health Metrics (check daily)

| Metric | Target | Alert Threshold |
|--------|--------|----------------|
| Queue depth (pending_review) | < 50 items | > 100 items → notify Ops Manager |
| Items > 48 hours in queue | 0 | Any → alert |
| Rejection rate (last 7 days) | 10-20% | > 30% or < 5% → investigate |
| Processing errors (Cloud Run) | < 0.1% | > 1% → alert |
| Duplicate detection rate | 5-15% | > 30% → possible gaming attempt |

### Data Quality Metrics (check weekly)

| Metric | Target | Notes |
|--------|--------|-------|
| % incidents with subcategory assigned | > 80% | Lower = taxonomy coverage problem |
| % incidents with "uncertain" version flag | < 20% | Higher = model version attribution needs work |
| Average quality score of published incidents | > 60 | Lower = intake standards drifting |

### Pipeline Throughput (track monthly)

- New submissions this month
- Published this month
- Rejected this month
- Average time from submission to publication
- Trend: is processing time increasing? (Signal that capacity needs attention)

---

## 10. Cross-References

- **Human procedures for the review queue:** `02_Standard_Operating_Procedures.md`
- **Quality standards for what gets published:** `04_Quality_Control_Framework.md`
- **Technical infrastructure running this pipeline:** `05_Technology_Stack_and_Infrastructure.md`
- **Taxonomy governance and change process:** `04_Quality_Control_Framework.md`
- **Data export for provider licensing:** `../08_Sales_Strategy/05_Proposal_and_Quote_Templates.md`
- **Data retention and privacy:** `../10_Legal_and_Compliance/07_Privacy_Policy_Template.md`
