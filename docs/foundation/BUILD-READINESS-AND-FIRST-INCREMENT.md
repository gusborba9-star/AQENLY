# Build Readiness and First Implementation Increment

**Status:** execution contract. It does not authorize paid infrastructure, production deployment, external provider traffic or destructive migrations.  
**Purpose:** convert AQENLY's strategic baseline into a controlled first build.

## 1. Readiness definition

AQENLY is ready to begin **local implementation** when product scope, domain ownership, first-slice journeys, authorization boundaries, data lifecycle, design primitives, test strategy and local environment are sufficiently specified.

AQENLY is ready for **production release** only after all launch, legal, security, quality, rights, operational and economic gates pass. These are separate decisions.

## 2. First vertical slice

Build one complete end-to-end journey through shared core primitives, without making the architecture Exams-only:

**AQENLY Academic — an adult university learner (18+) uploads one course syllabus or study material, confirms extracted structure, completes baseline diagnosis, receives a feasible plan, performs practice, reviews errors, and sees evidence-backed progress.**

Why Academic first (adult-only test cohort):
- validates the universal document → knowledge structure → diagnosis → plan → practice → evidence loop;
- uses learner-provided content and avoids depending on public-exam source coverage or commercial exam-paper licenses;
- tests the hardest shared foundations (private documents, OCR/extraction provenance, learning evidence and planning);
- produces reusable core for all five Workspaces.

Exams Radar and public opportunity ingestion remain a parallel product workstream after source-rights and connector gates; they must not dictate the shared core.

## 3. First-slice scope

Included:
1. Account sign-in and a private learner profile.
2. Workspace selection and one Academic goal with course/discipline context.
3. Private PDF/DOCX upload with size/type/malware controls and status tracking.
4. Document extraction/classification with page-level provenance and confidence; deterministic fallback or manual correction for low confidence.
5. Learner review and confirmation of extracted topics/requirements.
6. Baseline diagnostic from validated topics.
7. Feasible plan using availability, target date and diagnostic evidence.
8. Practice activity and answer feedback with question provenance.
9. Error capture and a follow-up revision.
10. Progress view showing evidence, uncertainty and next action.
11. Data export/delete request path and privacy controls.
12. AI task metering, safety events and audit metadata where AI is used.

Not included in first slice:
- public minor onboarding or any processing of child/adolescent personal data;
- institutional guardian/educator dashboards;
- payments/subscriptions;
- marketplace;
- autonomous agents or external side effects;
- broad web scraping or unlicensed exam-paper ingestion;
- all advanced intelligence claims (Readiness/Opportunity Match) before calibration;
- production-scale OCR/queue topology before workload measurement.

The first slice must still use shared domain contracts and must not hard-code Academic-only entities into common learning logic.

## 4. Build sequence and gates

### Increment A — repository and runtime
- branch protection and required checks;
- app scaffold and pinned toolchain;
- lint, typecheck, unit, integration and build checks;
- local environment with synthetic fixtures;
- secret scanning and dependency audit;
- no production credentials in local/preview/CI.

### Increment B — identity and private data
- account/session, learner profile, data classification;
- authorization policy and RLS;
- private object storage and signed URL lifecycle;
- cross-user/tenant negative tests;
- audit events, export and deletion semantics.

### Increment C — document-to-knowledge
- upload lifecycle and job state;
- extraction/OCR adapter interface;
- source page/region provenance;
- schema validation, confidence and human correction;
- retry, cancellation, idempotency and quarantine.

### Increment D — assessment and planning
- topic/competency catalog and requirement set versioning;
- diagnostic item bank and attempts;
- deterministic scoring and evidence record;
- plan versioning, feasibility constraints and explanation;
- practice, error classification, revision and progress.

### Increment E — AI Gateway and evaluation
- fake deterministic adapter first;
- OpenRouter adapter with synthetic/public test data only;
- route allowlist, privacy guardrails, task registry and cost telemetry;
- benchmark and safety regression;
- no learner/minor data until contractual and legal approvals.

### Increment F — five Workspace adapters
- implement the minimum real journey in each Workspace over shared core;
- preserve Workspace-specific requirements, source authority, jurisdiction and rubrics;
- attach acceptance evidence to each journey.

## 5. Definition of ready for each increment

No increment starts until:
- owner, scope, non-goals and dependencies are named;
- domain/API/data contracts and migration impact are reviewed;
- acceptance cases include happy path, empty, failure, retry, cancellation and authorization denial;
- privacy, security, content-rights and age impact are assessed;
- test fixtures are rights-cleared and synthetic where possible;
- observability, cost and rollback expectations are stated.

## 6. First implementation exit criteria

The Academic vertical slice is accepted only when:
- a fresh local environment can be created from the repository instructions;
- migrations and seed data are deterministic;
- the complete learner journey works end to end;
- extracted facts are traceable to exact document pages/regions;
- low-confidence extraction is corrected or blocked from downstream use;
- plan feasibility and changes are explainable;
- scoring is deterministic and mastery evidence is versioned;
- private data isolation passes negative tests across DB, storage, retrieval and jobs;
- AI routes fail closed when unapproved;
- accessibility and mobile acceptance pass;
- telemetry and cost attribution exist;
- export/delete flows are exercised;
- no production deployment or paid infrastructure was required.

## 7. Readiness gates — separate start of construction from live launch

Do not treat every production/legal dependency as a blocker to local, synthetic-data engineering. Apply the following gates at the correct boundary.

### Gate A — before the first substantive implementation PR

- Configure a GitHub ruleset for main: require pull requests, require the Validate documentation check, block force-push and branch deletion. Add code-quality checks as they are introduced.
- Confirm the first slice scope and adult-only test cohort (18+) in this document.
- Pin Node.js, package manager, Next.js and Supabase CLI versions in the first scaffold.
- Ensure the implementation environment uses synthetic fixtures and has no production credentials.
- Confirm an owner and acceptance contract for the local architecture spike.

### Gate B — work that can proceed during the local spike

- Validate the proposed Next.js/TypeScript and local Supabase stack; do not provision hosted infrastructure.
- Implement only disposable/local proof code for migrations, RLS, private storage, worker idempotency/retry, export and restore.
- Build the AI Gateway contract with a deterministic fake adapter. OpenRouter may be exercised only with synthetic/public test data after account/terms review.
- Create synthetic, rights-cleared benchmark fixtures and derive measurable thresholds from baseline results.
- Complete the minimum design tokens and critical component states needed for the first responsive slice; expand the design system iteratively before broad UI rollout.

### Gate C — before external services process adult/confidential learner data

- Obtain written OpenRouter clarification and DPA/privacy review for AQENLY's downstream product and exact data flows.
- Approve each provider/model/endpoint, feature, retention policy, geography and task; unknown routes remain denied.
- Complete the AI route eligibility registry, benchmark report, fallback tests and cost controls.
- Approve storage, OCR, search and observability processors and their data-transfer/retention terms.

### Gate D — before any child/adolescent data or minor-facing onboarding

- Obtain qualified Brazilian legal review of ECA Digital/LGPD applicability, legal bases, best-interest assessments, age assurance, guardian/educator roles and notices.
- Obtain written OpenRouter and downstream provider confirmation that the exact product, user cohort and use case are permitted.
- Implement and test age-appropriate experience, scoped guardian relationships, child-safety moderation, reporting/escalation, retention and rights workflows.
- Keep all minor-related data paths disabled until every applicable gate is signed off.

### Gate E — before public launch or third-party content ingestion

- Complete source-by-source rights review before collecting, transforming, displaying or redistributing third-party material. User-owned uploads may be used only under the uploader's rights/authority and the platform's documented terms.
- Validate all five Workspace end-to-end journeys; no Workspace may launch as a decorative route.
- Complete responsive/accessibility tests, operational monitoring, incident response, backup/restore drills, deletion propagation and recovery.
- Validate plan pricing, quotas and contribution margin before offering paid plans or unlimited-looking AI allowances.
- Confirm repository visibility/IP policy. The repository is public; never commit secrets, private learner data or unlicensed material.

This gate model deliberately permits local, synthetic-data construction while blocking unapproved processing, paid infrastructure and production release.

## 8. Authorization boundary

This document authorizes planning and local-first implementation once the readiness checklist is met. It does not authorize:
- paid subscriptions or infrastructure provisioning;
- production Supabase/Vercel project creation or changes;
- production deployment or domain/DNS changes;
- external AI traffic with real learner data;
- migrations against a hosted database;
- payment, email, SMS or other third-party integrations;
- public minor onboarding.

Each requires separate explicit approval.
