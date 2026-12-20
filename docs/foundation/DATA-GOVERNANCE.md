# Data governance, privacy, and lifecycle

**Status:** product governance baseline; legal bases and retention schedules require qualified review.

## 1. Data inventory

Maintain a live inventory covering:
- account identity and authentication metadata;
- learner profile, goals, preferences, and schedule;
- responses, attempts, assessments, and learning evidence;
- user documents, extracted text, OCR, embeddings, and generated derivatives;
- assistant conversations, tool calls, and action audit;
- institutional membership, assignments, and reports;
- billing, entitlements, usage, and support;
- source metadata, licensed content, and public records;
- telemetry, security events, and operational logs.

For each category define purpose, owner/controller, processor, sensitivity, legal basis, access, storage region, retention, deletion, export, and sharing.

## 2. Purpose limitation and minimization

Collect only fields necessary for a documented product purpose. Do not collect sensitive personal data merely because it may improve personalization. Do not use learner content to train or improve external models unless the relevant provider terms, legal basis, notice, and user choices explicitly permit it.

## 3. Separate data planes

Keep logically distinct:
- private learner data;
- institutional data and assignments;
- shared/public knowledge and source metadata;
- licensed third-party content;
- derived analytics and aggregates;
- security and audit records.

Cross-plane movement requires a documented purpose, authorization, provenance, and privacy review.

## 4. Retention and deletion

Define category-specific retention periods before launch. Support access, correction, export, deletion, and consent/permission withdrawal workflows as applicable. Deletion must propagate to primary records, object storage, derived text, embeddings, caches, search indexes, exports, and downstream processors, subject to lawful retention exceptions. Record completion and exceptions without retaining unnecessary deleted content.

Backups require a documented expiry and restore procedure that reapplies deletion/tombstone records where required.

## 5. Minors and education

Before accepting minors, determine age-assurance approach, applicable legal bases, guardian/educator roles, age-appropriate notices, profiling limits, targeted advertising restrictions, safety escalation, and retention. Do not assume a generic adult consumer flow is adequate for school use.

For Brazil, assess the ECA Digital (Lei nº 15.211/2025, in force from 17 March 2026) and LGPD Article 14. AQENLY should be designed on the presumption that school/admissions experiences are likely to be accessed by minors, subject to counsel's feature-specific applicability analysis and Article 39 proportionality. Maintain a per-purpose legal-basis and best-interest assessment; do not assume parental consent is the sole legal basis for every child/adolescent processing activity. If consent is the basis for processing children's data, implement specific, prominent, verifiable parental/legal-guardian consent.

Map privacy-by-default, age-appropriate content, risk management, anti-compulsive-use controls, privacy-preserving age assurance, parental supervision, AI feature reviews/disable controls, reporting, escalation, and applicable retention duties. See [Brazil Digital Child Protection](BRAZIL-DIGITAL-CHILD-PROTECTION.md).

## 6. AI and third-party processing

Maintain a processor/model registry with data categories, region, retention, training use, subprocessors, security terms, and opt-out controls. Send the minimum necessary context to each model. Redact or tokenize identifiers where feasible. Avoid logging raw prompts or documents by default; retain diagnostic metadata and carefully controlled samples only when justified.

## 7. Aggregation and shared intelligence

Aggregation is not automatically anonymous. Assess re-identification risk, minimum cohort sizes, rare attributes, query abuse, and repeated differencing. Do not expose individual response histories or identifiable behavior through benchmarks. Document legal basis and user-facing explanation before using learner activity beyond direct service delivery.

## 8. Governance and evidence

Maintain:
- data inventory and flow diagrams;
- processing activity register where required;
- privacy notices and consent records;
- processor agreements and transfer assessments;
- retention/deletion schedule;
- access and disclosure logs;
- incident response and breach assessment procedure;
- data-subject request runbooks;
- periodic access and vendor reviews.

No production launch with unresolved critical privacy risks or undefined data deletion behavior.