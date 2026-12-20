# Requirements traceability and acceptance framework

## 1. Traceability chain

Every strategic promise should map to:
Blueprint principle → learner outcome → product requirement → domain owner → implementation work item → acceptance criteria → test evidence → release record.

A requirement without an owner or acceptance evidence is not implementation-ready. A test without a requirement is potentially unnecessary or incomplete.

## 2. Requirement identifiers

Use stable IDs:
- STR-### strategic requirement;
- PRD-### product requirement;
- WS-EXM/ADM/ACA/DRV/PRO-### Workspace requirement;
- NFR-### non-functional requirement;
- SEC-### security/privacy requirement;
- AI-### AI quality/governance requirement;
- DATA-### data/provenance requirement;
- INT-### domain integration/event requirement.

IDs must not be reused. Retired requirements remain traceable with status and rationale.

## 3. Initial baseline requirement register

These IDs establish the first traceability anchors. They are not yet implementation tickets; each must be decomposed into owned implementation tasks and automated/manual tests.

| ID | Requirement | Primary specification | Initial acceptance evidence |
|---|---|---|---|
| STR-001 | Five Workspaces available at initial public launch over one shared core | BLUEPRINT.md; Workspace acceptance matrix | Five complete end-to-end journeys |
| PRD-001 | Goal → requirement → diagnosis → plan → practice → feedback → revision → progress lifecycle | Workspace Functional Contracts | Journey test for each Workspace |
| PRD-002 | Explainable plan recalibration and feasibility disclosure | Learning Intelligence | Plan version diff, rationale, infeasible schedule tests |
| PRD-003 | Cross-goal learner memory without assumed competency equivalence | Domain Model; Logical Data Dictionary | Mapping and transfer diagnostic tests |
| WS-EXM-001 | Versioned opportunity, role, notice, and amendment intelligence | Exams Specification | Source verification and amendment impact tests |
| WS-ADM-001 | Versioned admissions target, competency blueprint, and essay rubric feedback | Admissions Specification | Blueprint mapping and rubric tests |
| WS-ACA-001 | Private academic material ingestion and assessment-calendar workflow | Academic Specification | Source traceability and sharing-denial tests |
| WS-DRV-001 | Jurisdiction-aware regulatory learning with freshness and supersession | Driving Specification | Stale/future-effective regulation tests |
| WS-PRO-001 | Versioned certification framework and competency evidence | Professional Specification | Practical-vs-knowledge and issuer-status tests |
| DATA-001 | Every extracted requirement/fact traceable to source version and source span | Document Intelligence | Field-level provenance tests |
| DATA-002 | Data deletion/revocation propagates to derivatives and retrieval systems | Data Governance | Deletion propagation test suite |
| SEC-001 | Deny-by-default user and tenant authorization across all data surfaces | Tenancy and Authorization; Threat Model; Authorization Matrix | Cross-user/tenant negative test suite |
| SEC-002 | Untrusted documents/retrieval cannot authorize tools or expose secrets | Threat Model; AI Governance | Prompt-injection and tool-abuse suite |
| SEC-003 | Every protected resource has explicit owner, scope, classification, lifecycle, and policy | Logical Data Dictionary; Entity Relationships and Ownership | Entity inventory and policy-coverage audit |
| SEC-004 | Authorization is consistent across database, storage, search, cache, workers, AI, exports, and notifications | Authorization Matrix; Threat Model | Cross-surface allow/deny integration suite |
| SEC-005 | Membership/grant revocation invalidates dependent access within a measured window | Authorization Matrix; Tenancy and Authorization | Revocation tests across API, cache, search, storage and jobs |
| DATA-004 | Aggregate ownership and cardinality preserve canonical domain write authority | Entity Relationships and Ownership | ERD review and cross-domain write-boundary tests |
| INT-001 | Cross-domain commands/events are versioned, idempotent, traceable and authorization-safe | Domain Contracts and Events | Duplicate, out-of-order, retry and replay tests |
| INT-002 | Canonical state and event publication cannot diverge on committed operations | Domain Contracts and Events | Transaction/outbox failure-injection tests |
| INT-003 | Long-running workflows recover without duplicate external side effects | Domain Contracts and Events | Retry, dead-letter, replay and reconciliation tests |
| AI-001 | AI outputs validated and versioned before becoming canonical state | AI Governance | Schema, evaluation, and regression tests |
| AI-002 | Mastery/readiness expose evidence, uncertainty, and limitations | Assessment Validation | Calibration and insufficient-evidence tests |
| AI-003 | Every AI task has a versioned contract, risk tier, evaluation gate, budget, and failure policy | AI Orchestration Operating Model; AI Governance | Task-registry completeness and task-version regression tests |
| AI-004 | Model routing and fallback enforce task-specific quality, privacy, and cost constraints | AI Orchestration Operating Model; Architecture Decision Framework | Route-policy, provider outage, fallback, and data-policy tests |
| AI-005 | Durable learner memory contains validated, provenance-backed evidence and supports correction/deletion | AI Orchestration Operating Model; Data Governance; Logical Data Dictionary | Memory provenance, correction, access, export, and deletion tests |
| AI-006 | Every AI provider route is contractually eligible for the user's age cohort, geography, use case, and data class | AI Provider Eligibility and Minor Safety; AI Orchestration Operating Model | Provider-terms review, cohort eligibility matrix, signed approval, and route-denial tests |
| AI-007 | All model access passes through the AQENLY-owned gateway and an allowlisted aggregator/provider route with policy-safe fallback | OpenRouter AI Gateway; AI Orchestration Operating Model | Gateway bypass tests, allowlist-denial tests, fallback-policy tests and provider route audit |
| SEC-009 | Minor-facing AI interactions enforce age-appropriate safeguards, guardian/educator boundaries, moderation, monitoring, and escalation | AI Provider Eligibility and Minor Safety; Data Governance; Threat Model | Minor-safety red-team suite, guardian-permission tests, escalation drills, and privacy review |
| DATA-007 | Child/adolescent data processing has a documented legal basis, best-interest assessment, purpose limitation, and age-appropriate rights/guardian workflows | Brazil Digital Child Protection; Data Governance | Per-purpose legal-basis register, best-interest review, consent/guardian and data-subject request tests |
| SEC-010 | Minor-facing product surfaces enforce ECA Digital privacy-by-default, age-appropriate safeguards, parental controls, and child-safety escalation as applicable | Brazil Digital Child Protection; Threat Model; AI Provider Eligibility and Minor Safety | Age-band, default privacy, parental-control, AI-disable, reporting, and escalation test suites |
| PRD-004 | Minor-facing AQENLY journeys provide age-appropriate learner/guardian experiences and privacy-preserving age handling | Brazil Digital Child Protection; Workspace Specifications | End-to-end minor/guardian journeys across applicable Workspaces |
| SEC-008 | AI agents cannot exceed externally enforced tool permissions or execute consequential actions without required confirmation | AI Orchestration Operating Model; Authorization Matrix; Threat Model | Prompt-injection, forged-scope, replay, and confirmation-binding tests |
| NFR-003 | AI execution is observable, cancellable, budgeted, and recoverable with cost attributed to accepted outcomes | AI Orchestration Operating Model; Domain Contracts and Events | Cost reconciliation, cancellation, retry, and runaway-budget tests |
| NFR-001 | Critical journeys are accessible and responsive | Design System; Acceptance Matrix | Accessibility and breakpoint evidence |
| NFR-002 | AI/document operations have budgets, quotas, observability, and recoverable failure states | AI Governance; Document Intelligence | Cost/latency, retry, idempotency, and quota tests |
| DATA-003 | No source content is collected or commercially reused without documented rights | Source Registry and Rights | Approved source register and rights audit |
| DATA-005 | Document derivatives remain traceable, access-controlled, and deletion-propagated across processing stages | Document Pipeline Operating Model; Data Governance | Derivative inventory, access isolation, and deletion propagation tests |
| SEC-006 | Untrusted files are quarantined and parsed in isolated, resource-limited execution contexts | Document Pipeline Operating Model; Threat Model | Malicious-file, parser-isolation, and resource-exhaustion tests |
| INT-004 | Document processing is idempotent, versioned, cancellable, observable, and recoverable without partial publication | Document Pipeline Operating Model; Domain Contracts and Events | Duplicate, cancellation, retry, replay, and partial-publication failure tests |
| SEC-007 | Retrieval never exposes or signals unauthorized content across candidate generation, ranking, snippets, caches, citations, and model context | Search and Retrieval Operating Model; Authorization Matrix; Threat Model | Cross-principal/tenant leakage, side-channel, revocation, and cache-isolation tests |
| DATA-006 | Every retrieved claim is traceable to an authorized source version and precise evidence locator | Search and Retrieval Operating Model; Document Intelligence | Claim-to-source citation precision and locator tests |
| INT-005 | Index updates, rights changes, revocations, and deletions propagate without stale-content resurrection | Search and Retrieval Operating Model; Document Pipeline Operating Model | Update, tombstone, rebuild, restore, and deletion-propagation tests |

## 4. Requirement record

Each requirement must include:
- ID, title, status, priority;
- user problem and intended outcome;
- actor/persona and Workspace(s);
- preconditions and trigger;
- main flow and alternate/error flows;
- business rules and data ownership;
- permissions and privacy classification;
- source/rights implications;
- dependencies and related ADRs;
- measurable acceptance criteria;
- test level and evidence;
- telemetry and cost impact;
- owner and review date.

## 5. Acceptance criteria format

Prefer observable statements:
- Given a defined context,
- When the user/system performs an action,
- Then the expected state/result is observable,
- And authorization, audit, provenance, and failure behavior are verified where relevant.

Avoid subjective criteria such as "fast", "intelligent", "accurate", "premium", or "easy" unless paired with a measurement, evaluation method, or explicit review rubric.

## 6. Non-functional requirement families

At minimum:
- security and authorization;
- privacy, retention, and deletion;
- accessibility and internationalization;
- performance and reliability;
- availability and recovery;
- scalability and operational complexity;
- AI quality, safety, latency, and cost;
- content accuracy, freshness, provenance, and rights;
- observability and supportability.

Set numeric service-level targets only after workload assumptions and user expectations are measured. Do not invent arbitrary targets and then call them validated.

## 7. Coverage reviews

At each phase gate:
- identify Blueprint requirements with no product requirement;
- identify product requirements with no implementation/test owner;
- identify implemented behavior not represented in specifications;
- identify tests that do not cover critical risks;
- list deferred requirements and user-visible limitations.

A coverage gap must be accepted explicitly, assigned, or treated as a blocker.
