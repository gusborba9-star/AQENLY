# Documentation

This directory contains the specifications that expand the strategic Blueprint and govern implementation.

## Domains

- [Architecture](architecture/README.md) — system boundaries, logical engines, candidate stack, and technical validation.
- [Product](product/README.md) — shared product model, learner journeys, and functional requirements.
- [Workspaces](workspaces/README.md) — scope and acceptance expectations for all five Workspaces.
- [Design system](design-system/README.md) — visual direction, tokens, interaction, and accessibility.
- [Security and privacy](security/README.md) — security baseline, privacy controls, and public-repository safeguards.
- [Decision records](decisions/README.md) — how material product and architecture decisions are recorded.
- [Foundation specifications](foundation/) — domain model, learning intelligence, content quality, AI governance, delivery governance, and risk register.

## Document hierarchy

1. **BLUEPRINT.md** — strategic intent, product invariants, and boundaries.
2. **ROADMAP.md** — delivery sequence, dependencies, and exit gates.
3. **Foundation specifications** — cross-cutting domain, intelligence, quality, AI, and governance rules.
4. **Workspace/product specifications** — detailed behavior and acceptance criteria.
5. **ADRs** — decisions, alternatives, evidence, and consequences.
6. **Implementation documentation** — actual system behavior, deployment, operations, and runbooks.

## Change control

If implementation differs from a specification, record the discrepancy and resolve it explicitly; do not silently rewrite intended behavior to match accidental implementation. Material changes to product invariants require an explicit decision and Blueprint update. Technical decisions require ADRs. All specifications must identify whether they are proposed, accepted, or validated.

## Public repository

Do not commit credentials, personal learner data, private documents, security-sensitive operational details, or third-party content without redistribution rights.
