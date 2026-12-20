# Architecture — baseline and decision status

**Status:** modular-monolith direction adopted for the first implementation increments; managed vendors and production topology remain conditional until local validation and procurement review.

## Architectural direction

Start with a TypeScript modular monolith and explicit domain boundaries. Keep web request handling separate from durable background processing. Extract independently deployed services only when workload, reliability, team ownership, or scaling evidence justifies the operational cost.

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

Tenancy and authorization must be designed across primary storage, object storage, background jobs, search, embeddings, caches, exports, analytics, and support tooling. See [Tenancy and Authorization](../foundation/TENANCY-AUTHORIZATION.md), [Resource Authorization Matrix](../foundation/AUTHORIZATION-MATRIX.md), and [Threat Model](../foundation/THREAT-MODEL.md).

The canonical concepts and relationships are documented in the [Logical Data Dictionary](../foundation/LOGICAL-DATA-DICTIONARY.md). It is not a physical schema.

## Technology baseline

See [Technology Baseline ADR](TECHNOLOGY-BASELINE-ADR.md). The first-slice baseline is Next.js App Router, React, TypeScript, Tailwind, PostgreSQL, SQL migrations, RLS, a modular monolith, and a separate worker boundary. Supabase is the preferred managed backend candidate, Vercel the preferred hosting candidate, and pgvector is conditional on retrieval benchmarks. These are not production provisioning approvals.

## AI architecture

All model calls pass through the AQENLY-owned AI Gateway. OpenRouter is the preferred aggregator/first adapter, not the system of record or policy authority. See [OpenRouter AI Gateway](../foundation/OPENROUTER-AI-GATEWAY.md), [AI Orchestration](../foundation/AI-ORCHESTRATION-OPERATING-MODEL.md), and [AI Evaluation and Unit Economics](../foundation/AI-EVALUATION-AND-UNIT-ECONOMICS.md).

## Environment and delivery

See [Environment and Delivery Topology](ENVIRONMENT-AND-DELIVERY-TOPOLOGY.md). Local, CI and Preview use synthetic data and isolated credentials. Hosted production remains disabled until a separate release authorization.

## Architecture validation and non-decisions

- validate expected learner and institutional scale with explicit workload assumptions;
- complete local stack, migration, RLS, storage, worker, export and restore spike;
- validate document size, OCR, queue, retry, idempotency and cancellation requirements;
- benchmark PostgreSQL full-text and pgvector before adopting an external search service;
- obtain OpenRouter contractual clarification and DPA review before confidential/minor data;
- close source rights, data transfer, backup, RPO/RTO and incident response requirements;
- select observability, email, payment and queue providers only after cost/privacy comparisons.

No paid plan, hosted project, production region, third-party key, production deployment or hosted migration is authorized by this baseline.
