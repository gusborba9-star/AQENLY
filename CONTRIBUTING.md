# Contributing to AQENLY

## Project principles

Read [README.md](README.md), [BLUEPRINT.md](BLUEPRINT.md), [ROADMAP.md](ROADMAP.md), and the relevant specifications before proposing implementation.

## Workflow

1. Create a focused branch from the current main.
2. Link the change to a requirement or documented decision.
3. Keep pull requests scoped and explain behavior, tests, risk, and limitations.
4. Update specifications and changelog when behavior or decisions change.
5. Never include secrets, real learner data, private uploads, or unlicensed third-party content.
6. Do not deploy, run production migrations, provision paid infrastructure, or activate external services without explicit authorization.

## Pull request requirements

Include:
- user problem and outcome;
- scope and non-goals;
- affected Workspace/domain;
- requirement IDs and acceptance criteria;
- test commands/results and evidence;
- security/privacy/content-rights impact;
- migration/deployment impact;
- known limitations and rollback/recovery approach.

## Definition of done

A change is complete only when implementation, appropriate automated tests, authorization checks, failure behavior, accessibility/responsive checks, telemetry, documentation, and independent gap review are complete. See [Delivery Governance](docs/foundation/DELIVERY-GOVERNANCE.md).
