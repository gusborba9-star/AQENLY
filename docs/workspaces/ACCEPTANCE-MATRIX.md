# Five-Workspace Launch Acceptance Matrix

**Invariant:** all five Workspaces are available in the initial public product launch. Scope depth may differ, but each must support a genuine end-to-end learner outcome. A navigation item, empty dashboard, or disconnected mock is not availability.

Detailed behavior and edge cases are defined in the five [Workspace specifications](README.md). This matrix is the cross-Workspace release gate, not a replacement for those specifications.

## Shared minimum workflow

Every Workspace must support:
1. select/configure Workspace context;
2. create a goal and define target/deadline/constraints;
3. select or provide a versioned requirement set;
4. complete a meaningful baseline diagnostic;
5. receive a feasible, explainable plan;
6. complete learning/practice activities with access to a guided pedagogical intervention;
7. receive feedback and record errors with evidence and uncertainty;
8. perform a revision or reassessment;
9. verify understanding through at least one independent or novel application check, not only assisted correctness;
10. see progress, evidence, uncertainty, and next recommended action;
11. export or manage learner data and exercise privacy controls.

## Workspace-specific acceptance

### Exams
- Select a real public examination/opportunity and exact role/edition.
- View status, issuing authority, source link, verification timestamp, and notice version.
- Distinguish official notice requirements from inferred/historical analysis.
- Create a requirement map by subject/topic and preserve weights only when the source defines them.
- Complete diagnosis, plan, practice, error correction, revision, and progress report.
- Process an amendment as a new version and show affected requirements/plans.
- Clearly identify official, licensed, adapted, user-submitted, and generated questions.
- Never present unverified aggregator data as an official fact.

### Admissions
- Select an admissions target (ENEM or supported vestibular) and institution/course where applicable.
- Map competencies and subject areas to the applicable exam structure/version.
- Complete diagnosis, adaptive plan, practice, simulation, and revision.
- Essay feedback uses a declared rubric/version, criterion-level rationale, uncertainty, and clear non-official status.
- Multi-target plans expose shared competencies, unique requirements, and schedule trade-offs.

### Academic
- Configure institution/course/grade or semester/discipline context.
- Ingest learner material with page/source traceability and private-by-default access.
- Identify topics and compare material coverage with learner-defined or institution-provided requirements.
- Build assessment-focused diagnosis and plan.
- Complete practice, revision, and progress reporting.
- Handle unreadable or ambiguous files without fabricating extracted facts.
- Teacher/institution access to private learner materials is denied absent explicit authorization.

### Driving
- Select jurisdiction, competent authority, and licensing category.
- Present content with source, effective date, version, and freshness status.
- Distinguish current regulatory requirements from generic learning content.
- Complete topic diagnosis, practice, simulated test, correction, and revision.
- Demonstrate that stale or superseded regulatory content is not silently shown as current.
- Explicitly disclose unsupported jurisdictions/categories.

### Professional
- Select a supported certification or competency objective and applicable framework/version.
- Show prerequisites, exam/assessment format, renewal requirements, and source provenance where available.
- Map baseline evidence to competencies without claiming official certification.
- Complete learning path, practice/assessment, revision, and progress report.
- Distinguish AQENLY evidence from the certifying body's official result or credential.
- Do not infer practical competence from multiple-choice evidence alone.

## Cross-cutting release gates

### Evidence and content
- Every consequential requirement/fact has source/version/provenance and a freshness state.
- Generated, adapted, licensed, official, and user-provided content are distinguishable.
- Scoring, mastery, and readiness expose evidence coverage and uncertainty.
- Defective or disputed items have a review/suspension path.

### Privacy and authorization
- User A cannot read, modify, export, or infer private data belonging to User B.
- Institutional membership and Workspace selection do not grant implicit access.
- Object storage, search, embeddings, caches, background jobs, exports, and analytics preserve the same access boundaries.
- Retention, deletion, sharing revocation, and account recovery are tested.
- Minor-user cohorts remain blocked until age-appropriate legal and product controls are approved.

### Reliability and usability
- Loading, empty, offline, permission-denied, partial-failure, and retry states are designed and tested.
- Critical journeys work on supported mobile and desktop breakpoints.
- Keyboard navigation, semantic labels, contrast, and assistive-technology behavior are tested against the accessibility target.
- Long-running jobs are idempotent, cancellable where safe, observable, and recoverable.
- AI-backed paths expose cost/latency telemetry and enforce server-side quotas.

## Shared acceptance evidence

For each Workspace release candidate, attach:
- test account/persona and journey identifier;
- requirement/source version used;
- test cases and automated results;
- screenshots or recordings of critical states;
- accessibility and responsive evidence;
- authorization/privacy test results;
- known limitations and data freshness;
- cost/latency observations for AI-backed actions;
- product owner acceptance.

## Launch blocker conditions

A Workspace is not launch-ready if its core journey relies on fabricated official data, cannot trace requirements to sources, has untested learner-data isolation, or cannot recover from failed ingestion/assessment/planning. A Workspace may disclose limited coverage, but must not imply broader coverage than is verified.

No Workspace may be declared launch-ready solely because its route, dashboard, or screens exist. Completion requires evidence of a real end-to-end learner outcome.


## AQENLY Library shared acceptance

Where a Workspace exposes Library materials, its release candidate must also demonstrate:
- asset origin, source, version, rights holder, license status, and permitted operations are visible to authorized operators;
- only entitled users in the licensed audience can read protected assets;
- original protected files and durable public URLs are not exposed;
- private user uploads and annotations remain isolated from other learners and institutions;
- reading, personal annotations, and redistribution are governed as separate permissions;
- watermarking is individualized and traceable through restricted mappings without materially impairing reading;
- direct API access, guessed identifiers, token replay, bulk extraction, and cross-user access are tested;
- AI/OCR/indexing/summary/exercise operations are disabled when their rights are absent or expired;
- license revocation and subscription expiry stop new access and invalidate active delivery within a defined objective;
- accessibility, keyboard, screen-reader, zoom, and mobile reading paths are validated;
- the Professor's material-based teaching is linked to source/version provenance; page views alone do not count as mastery evidence.

Personal photographs/screenshots are documented as residual capture risk; release acceptance focuses on preventing easy file/link sharing and scalable unauthorized distribution, not on claiming perfect capture prevention.