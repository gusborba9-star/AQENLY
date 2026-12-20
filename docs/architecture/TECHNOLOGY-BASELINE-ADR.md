# Technology Baseline — Architecture Decision Record

**Status:** Proposed baseline for implementation; subject to first-slice validation.  
**Decision date:** 2026-12-20  
**Scope:** AQENLY individual-learning product foundation. No infrastructure is provisioned by this ADR.

## Decision

Adopt a **TypeScript modular monolith** for the first implementation increments, with explicit domain modules and asynchronous worker boundaries. Do not begin with independently deployed microservices.

| Layer | Baseline | Decision status |
|---|---|---|
| Web application | Next.js App Router + React + TypeScript | Adopt for first slice |
| UI | Tailwind + AQENLY-owned design tokens/components | Adopt |
| Runtime/package manager | Node.js LTS supported by selected Next.js/Supabase CLI; pnpm with lockfile | Adopt after CI pin |
| Primary data | PostgreSQL | Adopt |
| Backend platform | Supabase (Postgres, Auth, Storage) | Preferred managed candidate; validate with local-first spike before production commitment |
| Data access | SQL-first migrations, typed server-side repositories; avoid vendor-specific logic outside adapters | Adopt |
| Authorization | PostgreSQL RLS plus server-side policy enforcement for privileged operations | Mandatory |
| File storage | Private object storage behind AQENLY storage adapter; Supabase Storage initially if local/CI and security tests pass | Conditional |
| Async processing | Durable job records + transactional outbox; separate worker process from web request lifecycle | Adopt concept; queue technology deferred |
| Search | PostgreSQL full-text + metadata filters first; pgvector only after retrieval benchmark | Adopt baseline |
| AI access | AQENLY AI Gateway → OpenRouter adapter → explicitly approved model/provider routes | Adopt direction; legal/provider eligibility pending |
| Hosting | Vercel is the preferred Next.js hosting candidate; retain standard Node/Docker deployment path | Candidate, not production authorization |
| Observability | Vendor-neutral structured logs, traces, metrics and audit events; provider selected after cost/privacy comparison | Specification required before production |

## Rationale

1. A modular monolith minimizes deployment and distributed-transaction complexity while preserving domain boundaries.
2. TypeScript gives a shared contract language across UI, API, worker and validation tooling.
3. PostgreSQL supports relational integrity, transactional workflows, row-level authorization and an incremental search path.
4. Supabase offers managed Postgres, Auth and Storage, while its CLI supports local development and version-controlled migrations. The local stack must be treated as development-only, not exposed publicly.
5. Next.js can run on a Node.js server or Docker, so choosing it does not require permanent Vercel lock-in.
6. Search and AI infrastructure must be benchmarked against real AQENLY workloads before adopting specialized vendors.

## Alternatives considered

- **Microservices from day one:** rejected. No measured scale or independent team ownership justifies the added deployment, observability and consistency burden.
- **Neon + separate auth + separate object storage:** viable alternative. It offers Postgres branching and serverless compute, but would assemble more independent security and operational components. Revisit if Supabase portability, local parity, pricing, or RLS behavior fails the spike.
- **Self-managed PostgreSQL:** rejected for initial operations due to backup, patching, availability and on-call burden. Keep export/migration portability.
- **External vector database at launch:** deferred until hybrid retrieval benchmarks show Postgres is insufficient.
- **Vercel-only runtime assumptions:** rejected. Keep workers and application deployable on standard Node/Docker where practical.

## Required implementation spike before schema expansion

Build a disposable local proof, not a production project, that demonstrates:
- Next.js app build and server execution;
- Supabase local Postgres/Auth/Storage startup in CI-capable container runtime;
- migrations from an empty database and deterministic seed reset;
- RLS negative tests for cross-user and cross-tenant access;
- private upload/download and signed URL expiry;
- a worker processing an idempotent job with retry and cancellation;
- export and restore of a representative database fixture;
- no preview/local credentials can reach production;
- measured startup time, CI runtime, memory and developer-machine requirements.

## Portability constraints

- Keep canonical schema in SQL migrations.
- Isolate Supabase SDK usage behind adapters for auth, storage and realtime.
- No business logic in provider-specific database functions unless justified and documented.
- Use standard PostgreSQL features where possible; document extensions and portability impact.
- Keep object storage behind an interface compatible with S3 semantics.
- Maintain a tested database export path and a documented exit plan.
- No vendor-specific AI model identifiers in domain business rules.

## Explicit non-decisions

No Supabase paid plan, Vercel project, production region, external queue, search vendor, analytics vendor, payment provider, email/SMS provider, or AI model is authorized by this ADR. These require separate cost, privacy, legal and operational approval.

## Evidence and review triggers

Revisit this ADR if local/CI parity fails, RLS complexity becomes unmanageable, storage rights/residency are insufficient, worker load requires independent scaling, measured query latency fails the SLO, or total cost materially exceeds a comparable portable alternative.
