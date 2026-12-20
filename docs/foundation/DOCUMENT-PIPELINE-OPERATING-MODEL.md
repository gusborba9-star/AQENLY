# Document Pipeline Operating Model

**Status:** operational contract for design, evaluation, and future implementation; no parser, OCR provider, queue, storage vendor, or production limit is selected.

## 1. Purpose and scope

This contract turns the Document Intelligence specification into an operationally testable pipeline. It applies to learner uploads and, with a separate rights/authority gate, documents collected from public sources. It does not authorize scraping, redistribution, model-provider processing, infrastructure provisioning, or production ingestion.

The pipeline must produce traceable candidate information without treating extraction as truth. A document may be stored successfully while its extraction fails; an extraction may succeed while validation or publication is blocked. These outcomes must remain distinct.

## 2. Separate lifecycles

Do not overload one status field for the original document, a processing run, and a derived asset.

### 2.1 Document lifecycle

- **received:** upload metadata and bytes accepted into a restricted intake boundary;
- **quarantined:** awaiting or undergoing security checks;
- **available:** security checks passed; private source may be processed under its owner/scope;
- **restricted:** rights, policy, legal hold, or security decision prevents one or more operations;
- **deleted:** logical deletion recorded and derivative-propagation workflow initiated;
- **retained:** deletion is restricted by a documented legal/contractual retention exception.

A document can be available while a particular derived asset remains unpublished or restricted.

### 2.2 Processing-run lifecycle

- **queued**
- **claimed**
- **scanning**
- **extracting**
- **structuring**
- **normalizing**
- **validating**
- **needs_review**
- **succeeded**
- **failed_retryable**
- **failed_terminal**
- **cancel_requested**
- **cancelled**
- **superseded**

Transitions must be explicit and auditable. A retry creates a new attempt under the same logical processing request or a linked reprocessing request; it must not erase prior attempts. A terminal failure requires a classified reason. A cancelled run must not publish outputs after cancellation has been accepted.

### 2.3 Derived-asset lifecycle

- **candidate**
- **validated**
- **approved**
- **published**
- **flagged**
- **superseded**
- **withdrawn**

Only approved assets with valid rights, provenance, and authorization may enter canonical/shared catalogs. A successful OCR or parser result is not approval.

## 3. Intake and trust boundaries

1. Authenticate the actor and resolve owner, scope, purpose, and upload permission from trusted server-side state.
2. Check entitlement/quota and enforce configurable limits for bytes, pages, sheets, slides, embedded objects, decompression ratio, and processing time.
3. Validate extension, declared MIME type, and file signature; reject mismatches or unsupported formats.
4. Stream into a private quarantine area; never make intake objects publicly addressable.
5. Generate a cryptographic content hash and immutable document-version identity.
6. Scan for malware and apply archive/decompression safeguards before parser execution.
7. Record acceptance/rejection and a non-sensitive reason visible to the user.

Do not fetch arbitrary URLs supplied by a user as a shortcut for upload. Any future URL ingestion requires a separate SSRF-resistant connector design, destination allow/deny policy, redirect and DNS/IP validation, response-size limits, and source-rights review.

Parsers, OCR engines, office converters, and archive handlers are untrusted execution surfaces. Run them in isolated, resource-limited workers with no unnecessary network access, no production secrets, and no broad database credentials. Disable macros and active content. Treat PDF links, embedded files, metadata, and OCR text as untrusted data.

## 4. Processing contract

For every processing request, persist:
- stable request ID and idempotency key;
- document and immutable document-version IDs;
- requested operation and target output schema version;
- owner/scope resolved from canonical records;
- parser/OCR/model and pipeline versions;
- creation time, deadline, attempt count, and cancellation state;
- quota reservation and metered usage references;
- correlation/causation IDs;
- state transitions, classified errors, and operator interventions.

The pipeline is staged and checkpointed. A stage may be retried only when its inputs and version identifiers are unchanged. Changing parser, OCR, prompt, taxonomy, or normalization rules creates a new processing version; it must not silently overwrite prior outputs.

Use deterministic idempotency for each stage. Repeated delivery of the same job must not create duplicate facts, charges, notifications, or publications. Conflicting reuse of an idempotency key with different inputs must be rejected. Consumers must re-check authorization and document state when a job starts and before committing or publishing outputs.

## 5. Extraction and provenance

Prefer native text extraction when the document structure is reliable; use OCR for image-based content or regions. Preserve layout and relationships for headings, tables, formulas, footnotes, columns, page/slide/sheet boundaries, and images.

Every extracted segment and normalized fact must retain:
- source document/version;
- page, sheet, slide, or visual-region locator;
- source span or rendered evidence reference;
- extraction method and version;
- confidence at the field/segment level;
- validation and review status;
- transformation lineage to its parent output.

Never fabricate missing or unreadable content. If source localization is unavailable, lower trust and block consequential use until reviewed. Keep original bytes, extracted text, normalized facts, embeddings, generated explanations, and learner annotations as distinct artifacts with distinct permissions and retention behavior.

## 6. Validation and publication gates

Validation is layered:
1. **Structural:** schema, required fields, types, page references, and internal consistency.
2. **Semantic:** dates, weights, eligibility, hierarchy, contradictions, duplicates, and domain plausibility.
3. **Source:** compare high-impact facts with authoritative source evidence and exact source spans.
4. **Rights:** verify permitted storage, transformation, model processing, display, sharing, and commercial use for the intended operation.
5. **Authorization/privacy:** verify owner, scope, classification, purpose, and whether the output is private, institutional, or shareable.
6. **Human review:** require review for low-confidence, conflicting, high-impact, rights-uncertain, or legally consequential fields.

A field-level decision is preferable to a document-wide confidence score. The system must distinguish **not found**, **unreadable**, **not applicable**, **conflicting**, and **not yet reviewed**. Do not turn absence of extraction into a negative factual claim.

Publication is atomic at the approved asset/version boundary. Failed or partially validated runs must not leak candidate facts into canonical catalogs, plans, readiness calculations, public pages, or other users' retrieval results. A human correction creates a new review record/version and retains the original machine output for audit where lawful.

## 7. Rights and source separation

Learner uploads are private by default. Deduplication must not reveal whether another person uploaded the same file. Reusable base analysis may be shared only when the source and derived-data rights permit it and privacy review approves the transformation.

Public-source collection uses a separate source connector and must establish authority, terms, permitted collection, retention, transformation, display, redistribution, attribution, rate limits, and review date before processing. Public accessibility is not a rights grant. If rights are unclear, restrict the content to permitted metadata/linking or do not ingest it.

## 8. Retry, cancellation, reprocessing, and recovery

- Retry transient infrastructure/provider failures with bounded backoff and jitter; do not retry deterministic invalid input indefinitely.
- Classify errors as invalid input, malware/policy denial, unsupported format, resource limit, parser failure, provider unavailable, timeout, conflict, rights restriction, or internal defect.
- Apply per-user, per-tenant, per-source, and global concurrency/backpressure controls.
- Cancellation prevents new stages and publication; already-running isolated work may finish but its output is discarded unless cancellation semantics explicitly allow safe checkpointing.
- Reprocessing is an explicit new version with a reason (parser upgrade, corrected source, user request, quality incident, or policy change).
- Reconcile orphaned reservations, stuck jobs, missing outputs, duplicate deliveries, and projection drift.
- Dead-letter items require restricted access, reason, attempt history, replay authorization, and operator audit.
- Replay must re-check current authorization, rights, retention, and document state; old permissions must not be revived.

## 9. Deletion and derivative propagation

Deletion starts from a dependency graph, not a single object delete. Identify and process extracted text, facts, chunks, embeddings, search indexes, caches, generated derivatives, exports, downstream jobs, and provider-side copies where applicable.

Record propagation status per destination and distinguish completed, pending, failed, and legally retained. Do not claim deletion complete while a required derivative remains retrievable. Reapply deletion/tombstone records after backup restoration before restored systems become available. Shared canonical knowledge must not be deleted merely because a private source copy is deleted; its independent provenance and rights basis must be re-evaluated.

## 10. Quality evaluation and release gates

Maintain a versioned, rights-cleared evaluation corpus covering:
- native and scanned PDFs, low-quality images, DOCX, PPTX, XLSX, TXT;
- tables, formulas, multi-column pages, footnotes, handwriting where supported;
- large files, malformed files, encrypted files, archives, duplicate versions;
- amendments, conflicting editions, rotated pages, multilingual content;
- adversarial prompt-injection text and malicious embedded content.

Annotate ground truth at field and source-location level. Measure at minimum:
- field precision/recall and exact-match accuracy;
- page/region localization accuracy;
- table structure and cell accuracy;
- date, amount, weight, eligibility, and requirement extraction error;
- contradiction and duplicate detection;
- confidence calibration and abstention quality;
- security rejection and false-positive rates;
- end-to-end latency, failure/retry rate, and cost per page/document;
- deletion-propagation completeness and time.

Set numeric release thresholds only after a representative corpus and baseline exist. High-impact fields require stricter thresholds and/or mandatory authoritative review. Any model/parser/prompt change must pass regression tests before rollout and be monitored after release.

## 11. Operational telemetry and user experience

Expose user-safe states and next actions: received, security check, processing, validating, needs attention, ready, failed, cancelled, or restricted. Never expose internal secrets, raw stack traces, other users' metadata, or sensitive source excerpts in generic errors.

Track queue age, stage latency, attempts, failure classes, resource consumption, provider cost, quota impact, quality scores, publication delay, and deletion backlog. Alert on stuck jobs, unusual cost spikes, repeated parser failures, quality regressions, and incomplete deletion propagation.

## 12. Decisions required before implementation

Resolve through evidence-backed ADRs and workload tests:
- parser/OCR candidates and licensing/retention terms;
- isolated execution model and worker identity;
- storage and quarantine layout;
- asynchronous execution and scheduling mechanism;
- supported formats and numeric limits by plan;
- idempotency-key scope and retention;
- retry budgets, timeouts, cancellation guarantees, and dead-letter retention;
- human-review tooling and staffing assumptions;
- evaluation corpus rights and minimum quality thresholds;
- deletion SLAs and third-party processor deletion guarantees.

This operating model is not proof of secure implementation, extraction accuracy, legal compliance, or production readiness.


## Library asset path and rights-aware derivatives

The pipeline must distinguish private learner uploads from AQENLY Library/catalog assets. A catalog asset cannot enter publication or processing until its rights metadata is complete and the relevant operation is authorized. Model permissions as a set of allowed operations, not a single Boolean. At minimum, gate storage, display, OCR/extraction, indexing/embedding, external AI processing, summary/translation/adaptation, exercise generation, accessibility transformations, caching, and institutional delivery independently.

Every extracted page, segment, OCR result, embedding, retrieval chunk, summary, exercise, and other derivative must preserve lineage to the original asset and version. Revocation/expiry/takedown must trigger the defined downstream invalidation or deletion workflow across storage, caches, indexes, queues, and model retrieval. Do not delete learner-authored annotations automatically if they can lawfully remain; detach/redact protected excerpts as necessary. See [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).
