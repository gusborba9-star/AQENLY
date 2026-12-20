# Entity Relationships and Ownership Contract

**Status:** logical design contract; not a physical schema or migration authorization.

## 1. Modeling decisions

This document resolves the minimum ownership and cardinality questions required before physical data modeling. Cardinalities describe allowed business relationships, not mandatory SQL table shapes. Optionality must be enforced by lifecycle rules and validated against actual journeys.

- An authenticated account is not synonymous with a learner, organization, or billing customer.
- A person may operate a private learner profile and participate in multiple organizations.
- Workspace is a learning context, not an independent tenant or authorization boundary.
- Canonical knowledge is shared catalog data; learner evidence and plans are private or explicitly shared.
- Historical evidence and source versions are immutable in meaning. Corrections create superseding versions/events rather than silently rewriting consumed facts.
- Every relationship crossing an ownership boundary requires an explicit grant or a narrowly defined system purpose.

## 2. Entity relationship register

| Parent → child / relationship | Cardinality | Ownership / authority | Required invariants |
|---|---|---|---|
| Account → Person profile | 1 : 0..1 | Identity & Access | Profile does not contain learning evidence |
| Account → Learner profile | 1 : 0..N | Identity & Access / learner | Each profile has one accountable owner; multiple contexts are permitted |
| Person → Organization membership | 1 : 0..N | Identity & Access | Membership is scoped, revocable, time-bounded where applicable |
| Organization → Membership | 1 : 0..N | Organization authority | Membership status and role are explicit |
| Organization → Cohort | 1 : 0..N | Institutional context | Cohort belongs to one organization |
| Cohort ↔ Learner profile | N : M through enrollment | Institutional context | Enrollment scope and dates are explicit; enrollment grants only listed permissions |
| Learner profile → Goal | 1 : 0..N | Workspace & Goals | Goal has one accountable learner owner; institutional assignment is a separate grant/assignment |
| Goal → Goal snapshot | 1 : 1..N | Workspace & Goals | Snapshots are immutable and ordered |
| Goal snapshot → Requirement set version | N : 1 | Opportunity / Knowledge | Exact version is pinned; no implicit latest-version substitution |
| Requirement set version → Requirement | 1 : 1..N | Opportunity / Knowledge | Requirements are stable within a version and traceable to source evidence |
| Requirement ↔ Canonical concept | N : M through mapping | Knowledge Catalog | Mapping is typed, versioned, confidence-scored, and reviewable |
| Canonical concept → prerequisite relation | 1 : 0..N outgoing | Knowledge Catalog | Relations are directed; cycle policy must be explicit |
| Source registry entry → Source snapshot | 1 : 0..N | Source & Content | Each snapshot records source, retrieval time, hash and terms context |
| Document → Document version | 1 : 1..N | Source & Content | Original bytes/version remain distinguishable from extracted derivatives |
| Document version → Extraction job | 1 : 0..N | Document Intelligence | Each attempt is separately identified and idempotent per requested operation |
| Extraction job → Extracted segment/fact | 1 : 0..N | Document Intelligence | Every output retains page/region provenance and confidence |
| Source/content asset → Rights assessment | 1 : 1..N over time | Content Governance | Current permission is not inferred from a historical approval |
| Item family → Item version | 1 : 1..N | Assessment | Delivered attempts pin exact version |
| Assessment blueprint → Assessment instance | 1 : 0..N | Assessment | Instance pins blueprint and scoring policy versions |
| Assessment instance → Attempt | 1 : 0..N | Assessment | Attempt belongs to one learner and one instance |
| Attempt → Response | 1 : 0..N | Assessment | One response per presented item occurrence; edits preserve audit semantics |
| Response → Scoring event | 1 : 0..N | Assessment | Re-scoring is versioned; prior result remains reproducible |
| Learner profile → Evidence event | 1 : 0..N | Learning Evidence | Event has source, time, competency mapping and provenance |
| Evidence event → Mastery estimate | N : M by estimate input | Learning Evidence | Estimate stores exact evidence set/window and algorithm version |
| Goal → Plan | 1 : 0..N | Planning | Each plan is versioned and bound to a goal snapshot |
| Plan → Plan activity | 1 : 0..N | Planning | Activity state transitions and completion evidence are explicit |
| Plan → Recalibration event | 1 : 0..N | Planning | Event records prior/new plan versions and reason |
| Learner profile → Study session | 1 : 0..N | Learning Evidence | Session does not imply mastery without evidence |
| Opportunity → Opportunity version | 1 : 1..N | Opportunity | Lifecycle and source verification are versioned |
| Opportunity version → Amendment/change event | 1 : 0..N | Opportunity | Change records affected requirements and downstream impact |
| Account/organization → Subscription | 1 : 0..N over time | Commercial | Billing subject is explicit; never infer from learner ownership |
| Subscription → Entitlement version | 1 : 1..N | Commercial | Effective dates and quota policy are versioned |
| Entitlement → Usage event | 1 : 0..N | Commercial | Usage is attributable, idempotent and auditable |
| Any protected resource → Audit event | 1 : 0..N | Audit | Audit record identifies actor, action, scope, result and correlation |

## 3. Aggregate ownership and write authority

| Aggregate / consistency boundary | Authoritative writer | Other domains may |
|---|---|---|
| Account, profile, membership, grant | Identity & Access | Query authorized projections |
| Organization and cohort | Institutional Context | Reference stable IDs |
| Goal and goal snapshot | Workspace & Goals | Request changes through contract |
| Requirement set and opportunity version | Opportunity / Knowledge | Consume pinned versions |
| Canonical concepts and mappings | Knowledge Catalog | Submit review proposals |
| Document, extraction, rights decision | Source & Content | Consume approved derivatives |
| Item, assessment instance, response, score | Assessment | Consume immutable results |
| Evidence and mastery estimate | Learning Evidence | Submit evidence through validated interface |
| Plan and recalibration | Planning | Request recalculation; cannot mutate plan state directly |
| Entitlement and usage ledger | Commercial | Request authorization/reservation and consume result |
| AI execution telemetry | AI Orchestration | Request governed tasks; cannot write canonical domain state |

A domain may expose commands, queries, and events, but must not directly mutate another domain's canonical records. Cross-domain read models are projections and must retain source version and freshness.

## 4. Transaction and consistency policy

Use a single atomic transaction when a command changes one aggregate and its mandatory invariants. Do not create a distributed transaction across independent domains merely to preserve synchronous UI convenience.

For cross-domain workflows:
1. validate the command and authorization at the owning domain;
2. commit canonical state and an outbox event atomically;
3. deliver the event at least once;
4. make consumers idempotent;
5. record processing status and correlation;
6. retry transient failures with bounded backoff;
7. route exhausted failures to an inspectable dead-letter/recovery process;
8. reconcile projections from authoritative records.

The outbox/event implementation is a future architecture decision; this contract does not select a vendor or queue.

## 5. Deletion, transfer and lifecycle

- Deleting or disabling an account does not automatically erase legally retained billing/audit records; retention purpose and access restriction must be explicit.
- Removing an organization membership revokes access grants and invalidates relevant sessions/caches within a defined tested revocation window.
- Transferring a resource requires an explicit command, authorization, audit event, and ownership history.
- Deleting a source document triggers a dependency inventory for extracted facts, embeddings, cached retrieval, generated derivatives, exports and downstream jobs.
- A shared canonical concept or licensed asset must not be deleted merely because one learner deletes a private copy.
- Backups follow a documented expiry/restore policy; deletion must be replayed after restoration before restored data is made available.

## 6. Unresolved decisions before physical schema

- Whether an account may own multiple learner profiles at launch or only in later phases.
- Whether institutional assignments create a distinct learner profile or attach a scoped context to an existing one.
- Whether billing subject is always an account at launch, with organization billing deferred.
- Exact aggregate boundaries for goal + plan and assessment + evidence.
- Which workflows require immediate consistency versus eventual projections.
- Retention periods and legal holds by data class.
- Whether prerequisite graph cycles are prohibited globally or only within a taxonomy version.

These decisions must be resolved in ADRs or explicit product decisions before migrations. No physical schema is authorized by this document.
