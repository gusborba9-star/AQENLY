# AQENLY Academic — Functional Specification

**Status:** pre-implementation specification. Institutional integrations and curriculum coverage require validation.

## 1. Purpose and boundary

Help school and higher-education learners organize institution-specific study requirements, understand course material, prepare for assessments, and measure durable learning. AQENLY is not a student information system or authoritative gradebook unless a separately authorized integration establishes that role.

## 2. Academic context identity

A learning context may include country/jurisdiction, institution, campus, program/course, grade/year or semester, class/group, discipline, instructor, assessment period, and academic calendar. Every field is optional until required by the selected workflow; never assume a universal syllabus.

Distinguish institution-published syllabus/calendar, instructor-provided requirements, learner-entered notes, and AI-inferred topics. Store source, version, effective period, and confidence.

## 3. Learner journey

1. Configure institution/course/grade or semester/discipline.
2. Add assessment dates and requirements manually or from authorized/institution-provided sources.
3. Upload PDFs, slides, notes, worksheets, books excerpts where rights permit, and prior assessments.
4. Review extracted structure and correct uncertain topics.
5. Map materials to course requirements and upcoming assessments.
6. Run diagnostic or choose a focused topic assessment.
7. Receive a realistic plan aligned with deadlines and available time.
8. Study using explanations, examples, practice, and retrieval.
9. Review errors and repeat with new evidence.
10. View progress by discipline, topic, assessment, and time period.

## 4. Material intelligence

Each file is private by default and has owner, scope, source, rights declaration where needed, hash, version, extraction state, page/slide/sheet traceability, and retention policy.

The system can identify:
- headings, concepts, formulas, tables, diagrams, and definitions;
- duplicate/near-duplicate files;
- topic coverage against a syllabus or assessment brief;
- possible contradictions between materials;
- missing prerequisite concepts;
- candidate study questions.

It must not claim full-document understanding when images, formulas, handwriting, tables, or pages were not reliably parsed. Show coverage and extraction limitations. Generated questions derived from a source must retain a reference to the source location and be labeled generated.

## 5. Assessment calendar and prioritization

Assessment events have date/time, discipline, scope, format, source, confidence, and status. Conflicts are shown. A plan prioritizes upcoming events while protecting long-term retention and prerequisite learning. If the workload exceeds available time, show what is deferred and likely consequences; do not create an impossible schedule.

## 6. Collaboration and institutional boundaries

At initial individual launch, sharing is explicit and optional. Future institutional features may support classes, teachers, cohorts, assignments, and guardian access, but must be governed by the tenancy/authorization specification.

A teacher or institution must not automatically gain access to private notes, assistant conversations, unrelated goals, or all learning history. Sharing a specific assignment/result does not authorize broad access. Revocation and access logs are required.

## 7. Age-appropriate and safety requirements

Before onboarding minors, establish age policy, legal basis, guardian/educator roles, age-appropriate notices, profiling constraints, support escalation, and retention. Avoid behavioral advertising or unnecessary profiling. Collect minimal data and do not infer sensitive attributes from performance or study patterns.

## 8. Failure and edge cases

- missing syllabus: allow learner-defined topics and label as learner-provided;
- conflicting teacher/institution materials: show both sources and request selection;
- unreadable scan: preserve file and identify pages needing correction;
- copyrighted textbook upload: keep private and restrict sharing/redistribution; validate applicable rights;
- changed assessment date: version event and recalculate plan;
- group membership revoked: immediately apply defined revocation behavior;
- academic calendar absent: allow manual schedule with provenance;
- learner has overlapping courses: show shared topics only where competency mapping is defensible.

## 9. Workspace acceptance tests

- Given a learner upload, when extraction completes, then every extracted topic links to source page/slide and confidence state.
- Given an unreadable page, when the material map is shown, then it is marked incomplete and no unsupported facts are generated from it.
- Given a learner-defined syllabus, when the plan is created, then it is labeled learner-provided, not institution-verified.
- Given an assessment date change, when saved, then the plan is recalculated with a visible version history.
- Given private notes, when a teacher is assigned to a course, then the teacher cannot access those notes without explicit sharing.
- Given a minor-user flow, when age/guardian policy is unresolved, then the flow is blocked from public launch for that cohort.

## 10. Metrics and release gate

Measure extraction coverage and accuracy by format, topic mapping correction rate, syllabus coverage, plan feasibility, learning gain, delayed retention, time-to-prepare, accessibility, privacy incidents, and cost per page/document. Initial supported file limits and academic contexts must be explicit; do not claim broad institutional compatibility without tested integrations.