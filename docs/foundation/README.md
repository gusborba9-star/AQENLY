# Foundation specifications

These cross-cutting specifications govern all Workspaces and implementation domains.

- [Domain Model](DOMAIN-MODEL.md) — ownership, conceptual entities, knowledge mapping, versioning, evidence, and lifecycle.
- [Logical Data Dictionary](LOGICAL-DATA-DICTIONARY.md) — canonical concepts, field semantics, cross-domain invariants, and physical-schema gate.
- [Entity Relationships and Ownership](ENTITY-RELATIONSHIP-AND-OWNERSHIP.md) — cardinalities, aggregate ownership, write authority, consistency boundaries, and lifecycle.
- [Tenancy and Authorization](TENANCY-AUTHORIZATION.md) — identity, ownership, memberships, scoped roles, sharing, and negative access tests.
- [Resource Authorization Matrix](AUTHORIZATION-MATRIX.md) — actor/resource/action decisions, conditional grants, enforcement surfaces, and mandatory denial tests.
- [Identity, Learner and Guardian Model](IDENTITY-GUARDIAN-OPERATING-MODEL.md) — account/person/learner separation, scoped guardian and educator grants, age/autonomy boundaries, and institutional separation.
- [Domain Contracts and Events](DOMAIN-CONTRACTS-AND-EVENTS.md) — command/query ownership, event envelopes, idempotency, concurrency, retries, and cross-domain workflows.
- [Learning Intelligence](INTELLIGENCE-SPECIFICATION.md) — diagnostics, mastery, planning, revision, readiness, and empirical evaluation.
- [Pedagogical Agent Operating Model](PEDAGOGICAL-AGENT-OPERATING-MODEL.md) — AQENLY Professor teaching loop, instructional strategies, learner interaction, evaluation, safety, and measurable transfer.
- [Assessment Validation](ASSESSMENT-VALIDATION.md) — item quality, assessment validity, uncertainty, mastery evidence, and readiness policy.
- [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md) — Protected Reader, rights classes, anti-redistribution controls, individualized watermarking, content/AI permissions, accessibility, revocation, and acceptance criteria.\n- [Document Intelligence](DOCUMENT-INTELLIGENCE.md) — secure ingestion, traceable extraction, version reconciliation, and quality evaluation.
- [Document Pipeline Operating Model](DOCUMENT-PIPELINE-OPERATING-MODEL.md) — document/run/asset lifecycles, isolated processing, validation gates, retries, deletion propagation, and operational evaluation.
- [Search and Retrieval Operating Model](SEARCH-AND-RETRIEVAL-OPERATING-MODEL.md) — corpus partitioning, authorization at retrieval, hybrid search, provenance, freshness, prompt-injection boundaries, and deletion propagation.
- [Content Quality](CONTENT-QUALITY.md) — source rights, provenance, question lifecycle, corrections, and freshness.
- [Source Registry and Rights](SOURCE-REGISTRY-AND-RIGHTS.md) — source authority, collection permissions, commercial-use decisions, connector lifecycle, and takedowns.
- [AI Governance](AI-GOVERNANCE.md) — task boundaries, provider independence, validation, privacy, permissions, and cost.
- [AI Orchestration Operating Model](AI-ORCHESTRATION-OPERATING-MODEL.md) — task registry, risk tiers, model routing, context and memory, agent/tool boundaries, evaluation, observability, and unit economics.
- [OpenRouter AI Gateway](OPENROUTER-AI-GATEWAY.md) — AQENLY-owned gateway, OpenRouter adapter, route allowlist, ZDR/retention policy, fallback, contractual gates and rollout.
- [AI Evaluation and Unit Economics](AI-EVALUATION-AND-UNIT-ECONOMICS.md) — benchmark design, task-specific quality metrics, model selection and cost per accepted result.
- [AI Provider Eligibility and Minor Safety](AI-PROVIDER-ELIGIBILITY-AND-MINOR-SAFETY.md) — contractual age eligibility, child-safety requirements, provider screening, and legal approval gates.
- [Brazil Digital Child Protection](BRAZIL-DIGITAL-CHILD-PROTECTION.md) — ECA Digital, LGPD Article 14, ANPD guidance, age assurance, parental controls, and minor-facing AI requirements.
- [Data Governance](DATA-GOVERNANCE.md) — data inventory, purpose limitation, retention, deletion, minors, and aggregate-data safeguards.
- [Threat Model](THREAT-MODEL.md) — assets, trust boundaries, abuse cases, required controls, and security release gates.
- [Competitive Gap Register](COMPETITIVE-GAP-REGISTER.md) — evidence protocol, competitor findings, differentiation hypotheses, and outcome metrics.
- [Build Readiness and First Increment](BUILD-READINESS-AND-FIRST-INCREMENT.md) — first vertical slice, increment sequence, readiness criteria, blockers and authorization boundaries.
- [Delivery Governance](DELIVERY-GOVERNANCE.md) — readiness, definition of done, change control, and release progression.
- [Requirements Traceability](REQUIREMENTS-TRACEABILITY.md) — stable IDs, acceptance criteria, and coverage reviews.
- [Risk Register](RISK-REGISTER.md) — initial strategic, technical, legal, and operational risks.
- [Public Repository Policy](REPOSITORY-POLICY.md) — public exposure, intellectual property, and secret-handling rules.

These documents are baselines, not proof of implementation or legal compliance. Each must be refined with evidence before the corresponding production capability is released.
