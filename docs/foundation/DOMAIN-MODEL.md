# AQENLY Domain Model — conceptual baseline

**Status:** proposed logical model; not a physical database schema.

This document establishes domain boundaries and invariants. It deliberately avoids committing to table names, ORM, database vendor, or microservice boundaries before access patterns and authorization requirements are validated.

## 1. Domain map

| Domain | Owns | Must not own |
|---|---|---|
| Identity & Access | accounts, authentication references, profiles, consent, roles, access decisions | learning outcomes or billing calculations |
| Workspace & Goals | Workspace context, learner goals, deadlines, constraints, goal lifecycle | duplicate copies of learner knowledge |
| Knowledge Catalog | subjects, topics, concepts, competencies, prerequisites, taxonomies, versions | learner-specific mastery |
| Source & Content | sources, licenses, documents, versions, extraction, provenance, content review | private learner plan |
| Assessment | items, versions, rubrics, assessments, attempts, responses, scoring events | long-term mastery policy |
| Learning Evidence | observations, evidence provenance, mastery estimates, retention, error patterns | authoritative source requirements |
| Planning | plan versions, priorities, schedules, activities, recalibration reasons | raw assessment records |
| Opportunity | examinations, roles, notices, amendments, institutions, certifications, source verification | personal learner records |
| AI Orchestration | model routing, prompt versions, structured task execution, cost and quality telemetry | canonical business state |
| Commercial | plans, entitlements, quotas, usage, subscriptions, payment references | learning logic |
| Communication | notifications, delivery preferences, templates, delivery events | authorization decisions |
| Audit & Analytics | security events, domain audit, product events, aggregate metrics | unrestricted copies of sensitive content |

## 2. Identity and tenancy

Do not assume that one user equals one learner forever. A person may have multiple profiles or contexts (for example, personal learning and an institution-managed context). A later institutional model may require organizations, memberships, cohorts, and delegated administration.

Before implementing tenancy, decide:
- whether individual accounts can join multiple organizations;
- ownership and controller/processor roles for institutional data;
- who can see responses, learning history, and reports;
- whether guardians or educators receive limited access;
- how consent, legal basis, and retention differ by context.

Enforce access at the server/data boundary. UI hiding is not authorization.

## 3. Canonical knowledge model

Represent knowledge independently from any one Workspace:
- subject/domain;
- topic;
- concept/skill/competency;
- prerequisite or dependency relation;
- learning objective;
- requirement instance;
- source and version;
- assessment evidence.

Workspace-specific taxonomies map to canonical concepts through explicit, versioned mappings with confidence and provenance. Never merge concepts merely because their labels look similar.

A mapping can be:
- exact;
- broader-than;
- narrower-than;
- related-to;
- prerequisite-of;
- not-equivalent.

Cross-Workspace transfer of mastery requires a validated mapping and, where appropriate, a fresh assessment.

## 4. Requirements and versioning

A goal is evaluated against a versioned requirement set. Requirements may originate from notices, curricula, rubrics, regulations, certification frameworks, or user-defined goals.

A requirement record should conceptually carry:
- stable identity within its issuing context;
- issuing authority and source;
- version/effective period;
- parent/child structure;
- mandatory/optional status;
- weight/priority where officially defined;
- mapping to canonical knowledge;
- extraction confidence and review state;
- supersession/amendment history.

Never overwrite a requirement version that has already informed a learner plan or assessment. Create a new version and calculate impact.

## 5. Evidence and mastery

Keep raw evidence immutable or append-only where practical. A mastery estimate is a derived, versioned interpretation of evidence, not a raw fact.

Each estimate must identify:
- learner and competency;
- estimate timestamp and algorithm version;
- evidence window and included evidence IDs;
- uncertainty/confidence and reason;
- freshness/decay policy;
- limitations and any human override.

Do not store only a single percentage. Preserve evidence dimensions such as accuracy, item difficulty, recency, hint usage, response conditions, retention checks, and transfer/application performance.

## 6. Plans and recalibration

Plans are versioned. A new plan version must preserve:
- goal and requirement-set version;
- learner availability/constraints used;
- mastery snapshot and evidence cutoff;
- priorities and scheduling rationale;
- generated activities;
- changes from the prior plan and why they occurred.

A plan recalculation must not erase completed work or historical reasoning.

## 7. Source and content provenance

Every externally sourced or generated asset should be traceable to:
- source identity and source URL/reference;
- publisher/author where known;
- license/terms and permitted use;
- retrieval/creation time;
- content version/hash;
- extraction or generation method;
- reviewer and validation status;
- derivative relationships.

Separate the original file, extracted text, normalized facts, generated derivatives, and learner annotations. Apply different access and retention rules to each.

## 8. Lifecycle and deletion

Define lifecycle states and transitions for accounts, goals, documents, content, assessments, plans, subscriptions, and consent. Data export/deletion must account for derived artifacts, backups, legal retention, and shared intelligence. Do not promise immediate physical erasure where backups or legal obligations require controlled expiry; explain the actual policy transparently.

## 9. Physical schema gate

Do not create production migrations until:
- primary user journeys and data ownership are specified;
- tenancy and authorization matrix are reviewed;
- versioning and deletion behavior are defined;
- query patterns and expected scale are estimated;
- migration/rollback strategy is documented;
- RLS or equivalent authorization tests are designed;
- seed/reference-data ownership is clear.


## 10. Library and content rights invariants

The Source & Content domain owns content assets, origin classes, rights-holder/source references, licenses, permitted operations, audiences, territories, effective dates, revocation, versions, derivatives, and provenance. The Commercial domain owns subscription entitlements; access is granted only when both commercial entitlement and content-rights policy allow it. Neither a paid plan nor a user upload independently grants redistribution rights.

Keep original assets, extracted text, page/segment renderings, OCR, embeddings, AI derivatives, and learner annotations as distinct artifacts with separate access, rights, and retention rules. User-uploaded material is private by default. It must not enter shared catalog/search/model contexts for other learners without a separately validated authorization and legal basis. Reading, annotation, and redistribution are separate permissions. See [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).