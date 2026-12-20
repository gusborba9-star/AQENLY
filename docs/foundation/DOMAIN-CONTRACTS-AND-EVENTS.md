# Domain Contracts and Event Semantics

**Status:** logical integration contract; no API, queue, event broker, or deployment technology selected.

## 1. Purpose and boundary

AQENLY engines share learner outcomes but must not share unrestricted write access to each other's canonical state. Each domain owns its records and exposes explicit commands, queries, and domain events. This contract defines interaction semantics before selecting transport or persistence.

## 2. Domain command/query ownership

| Domain | Commands it owns | Queries it may expose | Events it may publish |
|---|---|---|---|
| Identity & Access | create/update profile, membership, grant, revoke access | effective permissions, membership status, grants | AccountStatusChanged, MembershipChanged, GrantChanged |
| Workspace & Goals | create/update/archive goal, capture constraints, snapshot goal | active goals, goal snapshot | GoalCreated, GoalUpdated, GoalSnapshotCreated |
| Knowledge Catalog | publish taxonomy/concept/mapping versions | concept graph, versioned mappings | KnowledgeVersionPublished, MappingChanged |
| Source & Content | register source, ingest document, assess rights, publish reviewed asset | source status, document/extraction status, approved asset | DocumentAccepted, ExtractionCompleted, RightsDecisionChanged, AssetPublished |
| Opportunity | verify/publish opportunity and requirement versions, record amendment | opportunity lifecycle, requirement snapshot | OpportunityVersionPublished, RequirementSetChanged, AmendmentRecorded |
| Assessment | create/deliver assessment, record response, score/re-score | assessment definition, attempt result, item version | AssessmentCompleted, ScoreRevised |
| Learning Evidence | record validated evidence, calculate mastery estimate, classify error hypothesis | evidence timeline, mastery snapshot | EvidenceRecorded, MasteryEstimateUpdated |
| Planning | generate/revise plan, complete/reopen activity | current plan, plan history, next actions | PlanCreated, PlanRecalibrated, ActivityCompleted |
| AI Orchestration | execute approved task, account for usage and evaluation | task status, redacted execution metadata | AITaskCompleted, AITaskFailed, AIUsageRecorded |
| Commercial | evaluate entitlement, reserve/settle usage, reconcile billing state | entitlement decision, quota balance, usage ledger | EntitlementChanged, UsageReserved, UsageSettled, UsageReversed |
| Communication | enqueue, deduplicate and deliver notification | delivery status/preferences | NotificationDelivered, NotificationFailed |
| Audit | append security/material audit event | scoped audit queries | AuditRecordCreated |

Commands that change another domain's state must be sent to that domain's owner; direct cross-domain writes are prohibited.

## 3. Contract envelope

Every command and event should carry, as applicable:
- stable message ID;
- message type and schema version;
- occurred-at timestamp in UTC;
- producer domain and producer version;
- actor principal or service identity;
- owner/scope reference resolved from trusted state;
- aggregate/resource ID and aggregate version;
- correlation ID and causation ID;
- idempotency key for retriable commands;
- data classification and purpose;
- payload with only fields required by the consumer.

Do not place full learner documents, conversation transcripts, credentials, or unnecessary personal data in event payloads. Prefer opaque references resolved through an authorized query.

## 4. Event semantics

- Delivery is assumed at least once; consumers must be idempotent.
- Ordering is guaranteed only within a documented aggregate/partition, never globally.
- Consumers must handle duplicate, delayed, and out-of-order events.
- Events describe committed facts; commands express requested changes.
- A failed consumer does not roll back a committed producer transaction.
- Schema evolution must be backward compatible within a declared window or use explicit versioned event types.
- Unknown event versions must fail safely and be observable, not silently misinterpreted.
- Event replay must not resend external side effects without deduplication and replay policy.
- Event payloads are not an authorization grant. Consumers re-check effective permissions when accessing protected resources.

## 5. Idempotency and concurrency

For every retriable command define:
- idempotency-key scope and retention;
- request fingerprint and conflict behavior;
- whether the operation is naturally idempotent;
- duplicate response semantics;
- concurrency/version precondition;
- conflict resolution or retry behavior.

A repeated key with the same request returns the original outcome. A repeated key with a different request is rejected as a conflict. For mutable aggregates, use optimistic version checks or an equivalent serialization mechanism. Never silently apply last-write-wins to assessment answers, billing usage, rights decisions, membership revocation, or plan recalibration.

## 6. Cross-domain workflow examples

### 6.1 Assessment to mastery to plan
1. Assessment commits completed attempt and score with pinned item/scoring versions.
2. Assessment publishes AssessmentCompleted with attempt reference and version.
3. Learning Evidence validates provenance and records evidence; it does not trust arbitrary client-supplied score fields.
4. Learning Evidence recalculates the relevant mastery estimate and publishes MasteryEstimateUpdated.
5. Planning consumes the new estimate and current goal snapshot, then creates a new plan version with rationale.
6. Learner is notified only after the new plan is committed; notification failure does not undo learning evidence.

### 6.2 Document ingestion
1. Source & Content accepts upload after authorization, type/size validation, and malware checks.
2. An extraction job is scheduled with a stable idempotency key.
3. Worker records each attempt, parser/OCR version, cost, and failure.
4. Extracted facts retain page/region provenance and confidence.
5. Low-confidence or rights-restricted content is quarantined from canonical publication.
6. A reviewed, permitted asset is published as a new version; downstream engines pin that version.

### 6.3 Opportunity amendment
1. Collector discovers a candidate change but does not publish it as verified.
2. Opportunity domain verifies primary source and records a new immutable version.
3. AmendmentRecorded identifies changed requirement IDs and source spans.
4. Planning identifies affected goal snapshots and computes proposed impact.
5. Learner-facing changes explain what changed and request confirmation when materially altering commitments.

### 6.4 Metered AI operation
1. Commercial evaluates entitlement and reserves quota using an idempotency key.
2. AI Orchestration executes only the approved task schema and records provider/model, latency, token/cost data, and result status.
3. Validated result is returned to the owning domain; AI cannot directly mutate canonical learner state.
4. Usage is settled against actual billable consumption or reversed on eligible failure.
5. Reconciliation detects orphan reservations, duplicate settlement, and provider billing differences.

## 7. Failure, retry and recovery

- Classify failures as transient, permanent, policy-denied, invalid-input, conflict, or provider-unavailable.
- Retry only transient failures, with bounded exponential backoff and jitter.
- Preserve attempt history and stable correlation IDs.
- Dead-letter records must be inspectable, access-controlled, replayable with authorization checks, and linked to an operator action.
- Define poison-message detection and maximum delivery attempts per workflow.
- Reconciliation jobs compare canonical state with projections, usage ledger, provider callbacks, and outstanding jobs.
- Manual replay must be audited and safe against duplicate side effects.

## 8. Transaction boundary policy

Use atomic database transactions for one domain's canonical aggregate and its outbox record where applicable. Cross-domain orchestration is a saga/process manager only when the workflow needs explicit compensation or long-running state. Avoid distributed transactions and avoid introducing a saga for a simple read/command sequence.

Compensations are new business actions, not deletion of historical facts. Example: reversing a usage reservation creates a reversal event; it does not erase the reservation.

## 9. Observability requirements

Every workflow must expose:
- correlation/causation chain;
- current state and last successful transition;
- attempt count and next retry;
- age/latency by stage;
- classified failure reason;
- resource and tenant scope without leaking sensitive payloads;
- cost and quota impact where applicable;
- operator replay/override history.

## 10. Decisions still open

- Synchronous request/response versus asynchronous command for each user journey.
- Event store/outbox implementation and transport.
- Partition keys and ordering scope.
- Idempotency retention duration by command class.
- Retry budgets, dead-letter retention, and operator roles.
- Saga/process manager boundaries.
- Provider webhook signature and replay protection details.
- SLO targets after workload benchmarks.

Resolve these through ADRs and measured workloads. This document does not authorize infrastructure provisioning or production integration.
