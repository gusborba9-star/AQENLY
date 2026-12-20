# AQENLY Logical Data Dictionary

**Status:** conceptual contract; not a physical schema, migration plan, or ORM model.

## 1. Modeling rules

- Stable identifiers are opaque and non-semantic.
- Records with external authority, legal, scoring, or content significance are versioned; never overwrite evidence already consumed by a learner.
- Observations are append-only where practical. Derived estimates and recommendations identify algorithm/rule version and evidence cutoff.
- Every protected object has owner, scope, classification, access policy, lifecycle, and audit metadata.
- Store timestamps in UTC; preserve source timezone and original date text where relevant.
- Distinguish unknown, not applicable, not assessed, unavailable, and zero.
- Do not use free-form JSON as a substitute for stable domain fields or constraints.

## 2. Identity and access

| Concept | Meaning | Key invariants |
|---|---|---|
| Account | Authenticated principal | Identity/authentication metadata is not learner performance data |
| Person profile | Human-facing identity/preferences | Minimize PII; separate public display data from private identity |
| Learner profile | Learning context and preferences | May be personal or institution-scoped; never assume one account equals one learner |
| Organization | Institution/employer/education provider | Has explicit ownership and legal/operational identity |
| Membership | Person's relationship to organization | Scoped role, status, start/end, invitation and revocation history |
| Cohort/class | Institutional grouping | Membership does not grant access beyond assigned scope |
| Consent/permission record | Recorded choice or authorization | Purpose, version, timestamp, scope, and withdrawal state |

## 3. Goal and requirement domain

| Concept | Meaning | Key invariants |
|---|---|---|
| Workspace | Exams, Admissions, Academic, Driving, Professional context | Context specialization, not standalone product identity |
| Goal | Learner's target outcome | Owner, target identity, deadline, constraints, status, sharing policy |
| Target | Specific exam, admissions route, academic objective, license category, certification | Exact edition/jurisdiction/framework identity |
| Requirement set | Versioned body of requirements for a target | Authority, source version, effective period, coverage, review state |
| Requirement | Atomic obligation/topic/criterion | Source span, type, mapping, priority/weight provenance |
| Requirement mapping | Link from source requirement to canonical concept | Relation type, confidence, evidence, reviewer, version |
| Goal snapshot | Frozen context used by a plan/assessment | Makes historic decisions reproducible |

## 4. Knowledge catalog

| Concept | Meaning | Key invariants |
|---|---|---|
| Knowledge domain/subject | Broad classification | Taxonomy and Workspace applicability versioned |
| Topic | Curriculum or requirement grouping | Stable identity with versioned definitions |
| Concept/skill/competency | Observable knowledge or capability | Definition, level, evidence method, prerequisites |
| Relation | Prerequisite, broader, narrower, equivalent, related, incomparable | Directed where appropriate; versioned and reviewed |
| Learning objective | Intended learning outcome | Observable and assessable |
| Content asset | Explanation, example, media, exercise | Provenance, rights, version, review status |

## 5. Source and document domain

| Concept | Meaning | Key invariants |
|---|---|---|
| Source registry entry | Publisher/authority/provider and access terms | Authority, jurisdiction, rights, cadence, contact and review |
| Source snapshot | Immutable captured version | URL, hash, retrieval time, effective date, parser version |
| Document | Uploaded or collected original | Owner/scope, classification, storage key, retention, rights |
| Document version | Immutable content version | Hash and relationship to previous version |
| Extraction job | Asynchronous processing attempt | Idempotency, state, retries, cost, failure reason |
| Extracted segment | Text/table/visual region | Page/slide/sheet/coordinates, method, confidence |
| Extracted fact | Candidate normalized statement | Evidence span, confidence, review state, downstream references |
| Rights assessment | Permitted use decision | Basis, allowed actions, restrictions, reviewer, expiry/review date |

## 6. Assessment and learning evidence

| Concept | Meaning | Key invariants |
|---|---|---|
| Item family | Logical question/task identity | Groups versions without mutating historical attempts |
| Item version | Exact stem/options/key/rubric | Provenance, rights, mappings, review and retirement state |
| Assessment blueprint | Coverage and weighting design | Purpose, target version, selection constraints |
| Assessment instance | Delivered diagnostic/simulation | Immutable conditions and scoring version |
| Attempt/response | Learner interaction | Timestamp, item version, answer, hints, conditions |
| Scoring event | Deterministic scoring result | Rule version, inputs, output, reproducibility |
| Evidence event | Observation about competency | Source, quality, mapping, date, context |
| Error hypothesis | Candidate cause of failure | Taxonomy, confidence, rationale; may be unknown |
| Mastery estimate | Derived learner-competency estimate | Algorithm version, evidence window, uncertainty |
| Retention check | Delayed evidence | Delay, item novelty, conditions, mapping |
| Transfer task | Application in a new context | Novelty and competency validity documented |

## 7. Planning and performance

| Concept | Meaning | Key invariants |
|---|---|---|
| Plan | Versioned schedule and priority decisions | Goal snapshot, inputs, constraints, rationale |
| Plan activity | Scheduled learning/practice unit | Objective, expected duration, source, completion state |
| Plan change | Recalibration event | Before/after, reason, evidence, user notification/acceptance |
| Study session | Time-bounded activity | Start/end, actions, interruption and completion semantics |
| Revision task | Retrieval/reinforcement event | Competency, schedule rationale, evidence generated |
| Progress report | Snapshot of learner evidence | Separates observed, calculated, inferred, and recommended data |
| Readiness estimate | Target-specific interpretation | Calibration, evidence coverage, uncertainty, limitations |

## 8. Opportunity and source monitoring

| Concept | Meaning | Key invariants |
|---|---|---|
| Opportunity | Exam, admissions process, credential, or target | Canonical identity and lifecycle |
| Opportunity role/route | Specific cargo, course, modality, or credential path | Never conflate sibling roles/routes |
| Notice/regulation/framework | Authoritative requirement artifact | Immutable versions and effective dates |
| Amendment/change event | Change between versions | Exact source diff and impact references |
| Source check | Monitoring attempt | Result, timestamp, failure and next cadence |
| Verification record | Human or automated confirmation | Evidence, confidence, reviewer, scope |

## 9. AI, commercial, and operational domains

| Concept | Meaning | Key invariants |
|---|---|---|
| AI task definition | Governed model task | Input/output schema, owner, evaluation, cost, privacy |
| AI execution | One invocation/attempt | Provider/model/version, latency, usage, status, redacted trace |
| AI evaluation | Quality assessment | Dataset/version, metrics, threshold, result |
| Entitlement | Permissioned product capacity | Server-enforced, versioned, explainable |
| Usage event | Metered operation | Idempotent, attributable, immutable correction trail |
| Subscription/payment reference | External billing linkage | No unnecessary payment credentials in AQENLY |
| Notification | User-directed communication | Purpose, consent/preferences, deduplication, delivery state |
| Audit event | Security or material domain action | Actor, scope, action, time, outcome, correlation ID |
| Product event | Privacy-governed analytics signal | Purpose, minimization, retention, consent/legal basis |

## 10. Cross-domain invariants

1. A learner response references the exact item version delivered.
2. A score references the exact scoring rule and assessment conditions.
3. A mastery estimate references evidence IDs and algorithm version.
4. A plan references the goal and requirement snapshots used to generate it.
5. A requirement fact references an immutable source version and source span.
6. A generated asset references its task/prompt/model version and source context where applicable.
7. A shared or institutional resource has an explicit sharing grant; membership alone is insufficient.
8. Deletion propagates to derivatives, embeddings, caches, exports, and downstream processors under the approved retention policy.
9. Search and analytics do not bypass source authorization.
10. Corrections preserve an audit trail and explain material effects on prior learner-facing results.

## 11. Physical schema readiness gate

Before physical schema design, produce:
- entity relationship diagram and cardinality decisions;
- aggregate ownership and transaction boundaries;
- tenancy/authorization matrix mapped to each entity;
- query and index workload estimates;
- event/idempotency and concurrency semantics;
- retention/deletion and backup restore behavior;
- migration, seed, rollback, and compatibility strategy;
- test fixtures for cross-user, cross-organization, and lifecycle cases.

Do not treat this dictionary as permission to create migrations before those reviews.

## Library and rights metadata concepts

The conceptual data model must represent, without prescribing physical table names:
- content origin class and asset owner;
- rights holder/provider and source reference;
- license/authorization record, version, evidence, audience, territory, effective dates, expiry, revocation, attribution, and review status;
- operation-specific permissions (store, display, render, OCR, extract, index, embed, retrieve, external AI process, summarize, translate, adapt, generate exercises, excerpt, accessibility transform, cache, backup, institutional delivery);
- asset, document version, page/segment, derivative, and lineage/provenance references;
- entitlement decision and access session;
- learner-owned annotations, bookmarks, and notes, separate from protected source content;
- watermark issuance mapping and restricted security/audit events.

A paid entitlement and a content license are independent authorization inputs; access is allowed only when both permit the requested operation. User-uploaded assets are private by default and are not shared catalog content. See [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).
