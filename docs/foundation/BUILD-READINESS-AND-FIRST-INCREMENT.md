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

## 7. Current blockers before the first implementation PR

- Configure GitHub branch protection/ruleset for main and require Validate documentation.
- Confirm the preferred stack through the disposable local spike in the Technology Baseline ADR.
- Define the final age/guardian legal policy with Brazilian counsel before enabling minors.
- Obtain written OpenRouter clarification and DPA review before any minor/confidential learner traffic.
- Build the AI route eligibility registry and benchmark corpus before model selection.
- Finish the design-system token/component specification and first real responsive prototype.
- Close source rights for any content to be collected, transformed, displayed or redistributed.
- Define measurable first-slice acceptance thresholds from baseline testing.
- Confirm repository visibility policy; current repository is public and must contain no secrets, private learner data or unlicensed material.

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
