# Architecture — initial baseline

**Status:** conceptual baseline; no production stack has been selected.

## Architectural direction

Start with a modular application and explicit domain boundaries. Extract independently deployed services only when workload, reliability, team ownership, or scaling evidence justifies the operational cost.

## Logical domains

- Identity, profile, consent, and access control.
- Workspace and goal orchestration.
- Knowledge and competency graph.
- Document ingestion and source provenance.
- Assessment and item bank.
- Mastery, planning, revision, and performance.
- Opportunity discovery and source connectors.
- Assistant and AI orchestration.
- Billing, entitlements, quotas, and notifications.
- Analytics, audit, and operational telemetry.

## Core boundaries

Workspace-specific behavior must be expressed through explicit configuration, domain rules, and adapters. Shared learner identity, learning evidence, assessment primitives, and planning capabilities should not be duplicated across Workspaces.

Separate source documents, extracted facts, normalized requirements, generated learning assets, and learner-specific records. Each needs provenance, versioning, and access policy.

Tenancy and authorization must be designed across primary storage, object storage, background jobs, search, embeddings, caches, exports, analytics, and support tooling. See [Tenancy and Authorization](../foundation/TENANCY-AUTHORIZATION.md) and [Threat Model](../foundation/THREAT-MODEL.md).

The canonical concepts and relationships are documented in the [Logical Data Dictionary](../foundation/LOGICAL-DATA-DICTIONARY.md). It is not a physical schema.

## Candidate technology direction

Potential baseline: Next.js, React, TypeScript, PostgreSQL, object storage, and asynchronous workers. Supabase is a candidate backend platform, not an irrevocable decision. Evaluate portability, operational burden, security model, cost, data export, and local/CI testability before adoption.

AI calls should pass through an application-owned orchestration boundary. Persist model/provider metadata, prompt/version identifiers where appropriate, latency, token/cost estimates, evaluation outcome, and safety events without logging sensitive content unnecessarily.

## Architecture validation required

- expected learner and institutional scale;
- data model and tenant boundary;
- RLS/authorization strategy and test harness;
- document size, OCR, queue, retry, and idempotency requirements;
- search and vector retrieval evaluation;
- AI model routing and provider fallback;
- backup, restore, RPO/RTO, and incident response;
- cost and portability analysis;
- source rights, connector failure, and takedown behavior.

Use [Architecture Decision Framework](DECISION-FRAMEWORK.md) for evidence, options, ADRs, workload assumptions, and cost comparisons.

## Non-goals for the initial foundation

- premature microservices;
- provider-specific business logic;
- unbounded AI usage;
- scraping sources without terms/licensing review;
- production deployment or paid infrastructure provisioning without explicit approval.
