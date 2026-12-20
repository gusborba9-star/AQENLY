# Environment and Delivery Topology

**Status:** required operating baseline; no hosted environment provisioned.

## 1. Environments

| Environment | Purpose | Data | External services |
|---|---|---|---|
| Local developer | daily development | synthetic fixtures only | mocks by default; explicit opt-in for sandbox services |
| CI | reproducible tests and security checks | synthetic fixtures only | no production secrets; mocks or isolated test credentials |
| Preview | review UI and integration behavior | synthetic, isolated database/storage | no production credentials or learner data |
| Staging (future) | release candidate validation | synthetic or explicitly approved pseudonymized test data | sandbox providers only |
| Production (future) | real learners | production data under approved controls | approved production routes only |

Local, CI and Preview must never connect to production databases, storage buckets, search indexes, AI keys, billing accounts or mail credentials.

## 2. Local-first baseline

- Supabase local stack is the preferred development baseline if the technology spike passes.
- Commit migration files, local configuration and deterministic synthetic seed fixtures.
- Pin Supabase CLI and runtime versions.
- Use separate environment variable sets and fail closed when environment identity is unknown.
- Production credentials must not exist in pull-request CI or preview deployment environments.
- Preview must be non-persistent or use isolated ephemeral resources; no fallback to production.
- Do not use real student records or private user uploads as fixtures.

Supabase's local stack is a development environment only; it is not hardened for production and must not be exposed publicly.

## 3. Database change policy

- Schema changes are versioned migrations in Git.
- Migrations are additive/expand-contract where feasible.
- CI creates a clean database, applies all migrations in order, loads fixtures and runs tests.
- Test both fresh install and upgrade from the previous supported schema.
- Destructive migrations require data-impact analysis, backup/restore plan and explicit production authorization.
- No direct SQL edits in hosted production outside an approved migration workflow.

## 4. CI gates

Required checks before merge:
- documentation validation;
- formatting/lint;
- typecheck;
- unit and integration tests;
- database migration and RLS tests;
- production build;
- dependency and secret scanning;
- license/third-party notice scan;
- accessibility and E2E checks as the application matures.

The exact status-check names must match actual workflows and be recorded in repository settings.

## 5. Release process

1. Merge only reviewed PRs with all required checks green.
2. Build immutable artifact from merged commit SHA.
3. Deploy to isolated preview/staging and run smoke, E2E and security checks.
4. Review migration plan and backup/restore readiness.
5. Obtain explicit release authorization.
6. Promote the exact tested artifact to production.
7. Verify health, error rates, critical journeys and rollback readiness.
8. Record release SHA, operator, time, migrations and post-release evidence.

No production deploy, hosted migration, paid service activation or credential mutation is authorized by this document.
