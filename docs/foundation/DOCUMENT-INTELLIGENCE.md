# Document intelligence and requirement extraction

**Status:** functional and quality specification; vendor and pipeline choices remain open.

## 1. Purpose

Convert learner-provided and publicly sourced documents into traceable, versioned information that can safely support learning plans, assessments, and opportunity records. Extraction is not truth by itself.

## 2. Supported input classes

Candidate formats: PDF (native and scanned), DOCX, PPTX, XLSX, TXT, JPEG, PNG, and other image formats only after security and extraction support are validated. Define per-format size, page, sheet, image, and processing limits before launch.

## 3. Processing stages

1. **Authorize and receive:** verify user/tenant scope, upload intent, quota, file size, MIME signature, and extension consistency.
2. **Quarantine:** isolate file; malware scanning and safe parsing; reject encrypted or malformed files unless a supported flow exists.
3. **Fingerprint:** cryptographic hash, file metadata, duplicate detection, and privacy classification.
4. **Extract:** native text first where reliable; OCR for scans; preserve page/sheet/slide/region coordinates.
5. **Parse layout:** headings, paragraphs, tables, formulas, footnotes, images, columns, and reading order.
6. **Classify:** document type, issuing body, date, edition, target, language, and likely subject areas.
7. **Segment:** create traceable chunks without losing context or table relationships.
8. **Normalize:** extract candidate facts, requirements, topics, weights, dates, eligibility, and rubric criteria into typed schemas.
9. **Validate:** source cross-check, schema validation, confidence, contradiction detection, and human correction where needed.
10. **Version:** retain source version, extraction pipeline version, model/version, and correction history.
11. **Publish:** expose only approved facts to downstream engines with provenance and confidence.
12. **Monitor:** retry transient errors, dead-letter persistent failures, record cost, and alert on quality regressions.

## 4. Traceability contract

Every extracted fact must point to:
- source document and immutable version;
- page, sheet, slide, or region;
- exact text/visual evidence or a safe excerpt;
- extraction method and pipeline version;
- confidence and validation status;
- reviewer/correction history;
- timestamp and downstream consumers.

If exact source location cannot be retained, the fact must be marked lower-trust and must not drive consequential automation without review.

## 5. Extraction confidence and human review

Use field-level confidence, not one document-wide score. High-impact fields (deadlines, eligibility, scoring weights, legal requirements, exam dates, fees, amendment effects) require stronger verification, preferably against an authoritative source. Low-confidence or conflicting fields remain unresolved and visible.

The system must not:
- invent text missing from a scan;
- silently merge conflicting editions;
- treat OCR output as verified source truth;
- infer a weight when none is stated;
- hide uncertainty behind fluent summaries;
- publish extracted personal data into shared intelligence.

## 6. Amendments and version reconciliation

For official notices and regulations:
- retain immutable source versions;
- identify amendment relationships;
- compare normalized requirements and exact source passages;
- classify each change as added, removed, modified, clarified, or unresolved;
- compute impacted topics, questions, plans, deadlines, and notifications;
- require review for ambiguous or high-impact changes;
- preserve unaffected validated analysis;
- notify affected learners with a concise explanation and source link.

A new document version must not overwrite the evidence used by an earlier assessment or plan.

## 7. Reuse and privacy

A reusable base analysis may be shared only when the source and derived data rights permit it. User uploads remain private by default. Deduplication may use hashes or private fingerprints but must not reveal whether another user uploaded a document.

Shared base analysis and individual learner plan are separate objects. Reuse does not remove the need for individual diagnosis.

## 8. Operational requirements

Define idempotency keys, retry policy, timeouts, queue limits, cancellation, partial failure, reprocessing, retention, and cost ceilings. Users need visible states: received, scanning, extracting, validating, needs attention, ready, failed, cancelled. Failed processing must not create partially trusted requirements.

## 9. Evaluation set

Build a legally usable, representative test corpus including native PDFs, scanned PDFs, low-quality images, tables, multi-column layouts, amendments, duplicate versions, malformed files, and multilingual content. Annotate ground truth and evaluate field-level precision/recall, page localization, table accuracy, contradiction detection, processing latency, and cost.

## Protected Library and rights-aware processing

Document Intelligence supports two distinct paths: private learner documents and catalog/library assets. Private uploads remain scoped to the uploader and authorized context; catalog assets require an explicit rights record before display or processing. Do not infer that upload permission includes redistribution, OCR, indexing, external AI processing, summarization, translation, or exercise generation.

Every extraction and derivative must retain source asset/version and page/segment provenance. Before OCR, indexing, embedding, retrieval, AI processing, or derivative creation, check the permission for that specific operation, the learner's entitlement/cohort, and provider eligibility. When a right is missing or revoked, disable the affected operation and propagate invalidation to downstream caches/indexes/derivatives. Reading may continue only if display rights remain valid.

The Library's Protected Reader must not expose the original protected file or durable public URL. Page/segment delivery, watermarking, entitlement checks, revocation, and anti-extraction controls are specified in [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).
