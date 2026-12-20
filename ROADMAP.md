# AQENLY — Product Roadmap

**Version:** 1.1  
**Status:** Phase 0 documentation baseline consolidated; architecture validation and governance gates remain open. No application implementation has started.

The roadmap sequences outcomes, not isolated screens. Work may proceed in parallel only when dependencies, ownership, and acceptance evidence are clear. No phase is complete merely because its UI exists.

## Operating rules

- Blueprint is the strategic source of truth.
- Roadmap controls sequencing and scope.
- Specifications define behavior; acceptance criteria define completion.
- Preserve validated work and avoid unnecessary rewrites.
- Every delivery includes state audit, dependency analysis, implementation, tests, correction, documentation, and gap audit.
- Do not deploy to production, provision paid infrastructure, or run destructive migrations without explicit authorization.
- Track risks, assumptions, decisions, and evidence in the repository.

## Phase 0 — Product and technical foundation

**Outcome:** a coherent, testable product definition and validated architecture baseline.

### Current status

The strategic/product baseline, five Workspace specifications, logical data/authorization contracts, document and retrieval operating models, AI governance, provider/minor screening, Brazil Digital Child Protection mapping, OpenRouter Gateway contract, identity/guardian model, AI evaluation framework, and first-increment execution contract are documented.

The technology baseline is proposed for a local validation spike. No app code, physical schema, migrations, external AI integration, hosted project or production infrastructure exists. A main-branch ruleset has been created by the repository owner; enforcement and required-check matching must still be verified through a real pull-request cycle.

### Remaining work

- configure branch protection and required CI checks;
- complete local architecture spike for runtime, Supabase local stack, RLS, private storage, worker, migration and restore;
- complete detailed design-system tokens, components and responsive prototype;
- obtain written OpenRouter eligibility/DPA clarification before any confidential/minor traffic;
- complete Brazilian legal review of minor/guardian flows and ECA Digital applicability;
- benchmark task-specific AI and retrieval candidates using rights-cleared datasets;
- complete source-by-source rights and commercial-use decisions for initial content;
- set measurable first-slice acceptance thresholds from baseline tests;
- complete hands-on competitor workflow tests across representative plans, mobile/web journeys, and current feature limits; public-source research is documented, but not a substitute for direct product testing;
- confirm repository visibility and IP policy.

### Phase 0 exit criteria

- material architecture choices have ADRs and evidence;
- core domain and data boundaries are reviewed;
- launch journeys and acceptance criteria exist for all five Workspaces;
- critical legal, privacy, content-rights, AI-quality and cost risks have owners and mitigations;
- no unresolved blocker is hidden behind a UI prototype;
- all five Workspaces have documented end-to-end acceptance journeys;
- critical domain, privacy, content-rights, AI-quality and repository risks have explicit owners and mitigations;
- the team has approved the minimum viable scope for the first implementation increment;
- local/CI spike passes and all mandatory repository checks are enforced.

## Phase 1 — Shared learning core

**Outcome:** a learner can create a goal, establish a baseline, receive a plan, practice, review errors, and see evidence-based progress.

Capabilities:
- identity, profile, preferences, and consent;
- Workspace and goal configuration;
- structured knowledge/competency model;
- secure document upload and ingestion foundation;
- diagnostics and assessment delivery;
- question/item provenance and versioning;
- adaptive planning and schedule;
- practice sessions and answer feedback;
- error classification and revision scheduling;
- mastery/performance evidence;
- initial AQENLY Professor with a bounded teaching loop (diagnose → teach → elicit reasoning → assess → intervene → verify), plus a contextual platform Assistant with explicit action permissions;
- initial Learning Passport.

Exit criteria:
- at least one complete learner journey works end-to-end;
- plan changes are explainable;
- mastery is not reduced to raw accuracy;
- permissions and data isolation are tested;
- ingestion failures and low-confidence extraction are visible;
- cost and quality telemetry exists for AI-backed paths.

## Phase 2 — Five Workspaces at launch quality

**Outcome:** each Workspace has a real, coherent workflow on the shared core.

All five Workspaces must be included in the initial public launch. Their feature depth can expand incrementally, but each must pass the shared minimum workflow and its Workspace-specific acceptance criteria in [the Launch Acceptance Matrix](docs/workspaces/ACCEPTANCE-MATRIX.md).

For each Workspace, deliver:
- onboarding and objective configuration;
- requirement/content model;
- diagnostic or baseline assessment;
- plan and next actions;
- practice/learning activity;
- revision and error handling;
- progress report;
- domain-specific validation and source provenance.

Workspace acceptance:
- Exams: verified notice/opportunity lifecycle and role-specific requirements.
- Admissions: target exam competencies and essay workflow where applicable.
- Academic: course/discipline/material/assessment-calendar workflow.
- Driving: jurisdiction-aware regulatory content and test preparation.
- Professional: certification/competency framework and renewal-aware learning path.

Exit criteria:
- all five are available and usable;
- no Workspace is merely a landing page;
- shared learner memory works without false competency equivalence;
- mobile and accessibility requirements are met for critical journeys.

## Phase 3 — Exams Radar and document intelligence

**Outcome:** AQENLY can discover, verify, process, and monitor public examination information with traceable sources.

Work:
- source registry and connector framework;
- discovery and primary-source verification;
- notice, amendment, board, exam, answer-key, and result ingestion;
- version-aware requirement extraction;
- reusable base analysis per examination/role/edition;
- incremental amendment impact analysis;
- historical exam and board intelligence with sampling caveats;
- public SEO pages and free acquisition tools;
- monitoring for stale sources and failed collectors.

Exit criteria:
- source and update freshness visible;
- every published critical fact links to a traceable source;
- amendments do not silently corrupt prior analysis;
- licensing/terms are reviewed;
- extraction quality is measured and low-confidence cases routed to review.

## Phase 4 — Monetization and growth infrastructure

**Outcome:** sustainable individual subscriptions and measurable acquisition/retention loops.

Work:
- tier entitlements and metering;
- payments, invoices/receipts as applicable, cancellation, refunds, and failed-payment handling;
- AI/document/essay quotas and transparent usage;
- free tools and conversion funnel;
- referrals with anti-fraud controls;
- lifecycle messaging and reactivation;
- analytics for activation, retention, conversion, churn, CAC, LTV, and contribution margin.

Exit criteria:
- entitlement enforcement is server-side;
- billing edge cases are tested;
- user-facing limits are clear;
- cost-to-serve and gross margin are measured by plan and workload;
- no unlimited usage promise without a validated economic model.

## Phase 5 — Advanced learning intelligence

**Outcome:** the platform delivers defensible, calibrated intelligence beyond basic planning and practice.

Capabilities:
- calibrated Readiness Score with confidence and evidence;
- Opportunity Match;
- Multi-Goal Intelligence;
- Study Copilot;
- Material Intelligence and Content Gap Detector;
- Learning Efficiency;
- Explain My Progress;
- advanced retention and transfer checks;
- richer Learning Passport and longitudinal competency graph;
- advanced AQENLY Professor orchestration, proactive intervention policies, cross-goal transfer checks, and controlled Assistant actions.

Exit criteria:
- Professor interventions demonstrate measurable improvement over answer-only/chat-only baselines; recommendations demonstrate measurable usefulness in evaluation;
- scores are calibrated and limitations disclosed;
- model changes are evaluated against regression datasets;
- incremental value is demonstrated against simpler baselines.

## Phase 6 — Institutional and ecosystem expansion

**Outcome:** validated institutional workflows and partner ecosystem.

Potential capabilities:
- school, university, driving school, course provider, employer, and certification-provider workspaces;
- organization, cohorts, seats, roles, and delegated administration;
- learning paths, assessments, reports, and competency evidence;
- teacher/creator tools and licensed content marketplace;
- partner integrations and APIs;
- internationalization and jurisdiction-specific content.

Exit criteria:
- at least one institutional segment has validated demand and economics;
- tenant isolation, roles, reporting, and data processing terms are production-ready;
- marketplace rights, quality, moderation, and payment obligations are defined.

## Cross-cutting workstreams

These run throughout all phases:
- security, privacy, LGPD, and minor-user safeguards;
- accessibility and responsive experience;
- content quality, provenance, and licensing;
- AI evaluation, safety, cost, latency, and observability;
- analytics and experimentation;
- reliability, backup, recovery, and incident response;
- documentation, ADRs, and technical debt management.

## Prioritization model

Prioritize work using:
1. learner impact and frequency;
2. strategic differentiation;
3. dependency/unblocking value;
4. risk reduction (security, legal, reliability, quality);
5. evidence of demand;
6. cost and implementation complexity;
7. operating cost and expected contribution margin.

A feature that increases surface area without completing a learner outcome should rank below work that closes a critical end-to-end workflow.

## Release gates

A release candidate must pass:
- functional and regression tests;
- authorization and data-isolation tests;
- content/AI quality evaluation;
- accessibility and responsive checks;
- performance and reliability checks;
- cost and quota checks;
- observability and rollback/recovery readiness;
- documentation and acceptance review.

## Status tracking

Each roadmap item should be tracked as **Proposed**, **Ready**, **In progress**, **Blocked**, **Validated**, or **Deferred**. Include owner, dependencies, acceptance evidence, risk, and decision links. Do not use percentage complete without a defined denominator and evidence.


## AQENLY Library — cross-phase delivery

The Library is a cross-cutting capability, not a standalone file-viewer project. Its foundation (rights metadata, private asset lifecycle, authorization, threat controls, revocation, audit, and accessibility) belongs in Phase 0 design and Phase 1 implementation readiness. The initial Protected Reader should be released only for AQENLY-owned/commissioned or otherwise rights-cleared content and private learner uploads. Material Intelligence and Professor integration should follow with source/version traceability and per-operation rights checks. Third-party catalog expansion depends on written licenses. A creator/publisher marketplace remains a later Phase 6 ecosystem capability.

Do not treat a paid subscription as copyright permission. Do not expose protected originals or durable public URLs. Personal photography/screenshots are acknowledged residual risks; prioritize controls against direct-file sharing, shared credentials, bulk extraction, and unauthorized distribution at scale. See [AQENLY Library & Content Intelligence](docs/foundation/CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).