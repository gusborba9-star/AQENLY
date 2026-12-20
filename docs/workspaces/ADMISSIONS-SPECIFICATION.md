# AQENLY Admissions — Functional Specification

**Status:** pre-implementation specification. Exam coverage and scoring mappings require versioned validation.

## 1. Purpose and boundary

Support preparation for ENEM and supported vestibular/admissions processes, including target institution/course where relevant. AQENLY provides preparation, diagnostics, practice, simulations, and feedback; it is not an admissions authority and cannot guarantee a score, ranking, or seat.

## 2. Target identity

A target is defined by exam/process, edition/year, institution, course/program, campus/modality when applicable, selection route, applicable subject/competency blueprint, scoring rules, and source version. A generic “ENEM goal” and a specific university selection route are related but not interchangeable.

Maintain immutable versions of exam structure, competencies, rubric, weights, and institutional rules. Where official documentation is unavailable, disclose that the target is incomplete.

## 3. Learner setup and journey

1. Select ENEM or a supported vestibular/admissions process.
2. Define institution/course targets and selection route if known.
3. Set exam date, weekly availability, goals, constraints, and existing courses/materials.
4. Select verified requirement/competency version.
5. Complete baseline diagnostic across relevant areas.
6. Review coverage, uncertainty, and personalized plan.
7. Study and practice with explanations and provenance.
8. Complete timed and untimed simulations with declared conditions.
9. Practice constructed responses/essays where supported.
10. Review errors, revise, retest, and monitor progress by competency and target.

Multiple targets must expose overlap and differences. Shared topics can be studied once only when the competency mapping is valid; differences remain explicit.

## 4. Competency and content model

Each competency/topic mapping includes source framework, version, definition, learning objectives, cognitive demand, prerequisite links, assessment formats, evidence requirements, and confidence. Do not treat broad subject labels as sufficient coverage.

For ENEM, preserve the applicable competency/skill framework and edition context. For vestibular, use institution/exam-specific requirements rather than assuming ENEM equivalence.

## 5. Diagnostic, practice, and simulations

Diagnostics must balance coverage and time. Report which competencies were tested, which were not, evidence count, uncertainty, and any limitations caused by item availability.

Simulation modes must disclose:
- source/blueprint and version;
- official, licensed, adapted, or generated item proportions;
- time limit and permitted aids;
- scoring method and comparability limits;
- whether the simulation reproduces official conditions or is only practice.

Do not compare results across incompatible blueprints or editions as if scores were equivalent.

## 6. Essay and constructed response

Before accepting a response, declare rubric and edition. Evaluate criterion by criterion with quoted or located evidence from the student's response, explain deductions and strengths, identify uncertainty, and propose a revision exercise. Separate argument/content, task adherence, structure, language, and other criteria only where the rubric supports them.

Automated estimates must not be presented as official grades. Low-confidence, borderline, or consequential assessments require human review or an explicit “not reliably assessable” state. Keep original response, rubric version, model/evaluator version, feedback, and revision history.

## 7. Planning and interventions

Prioritize using target requirements, diagnostic gaps, evidence confidence, prerequisite dependencies, time remaining, and learner capacity. The plan should distinguish official weights from AQENLY's inferred priority. Provide alternatives for different time budgets and explain the consequences of reducing coverage.

Interventions should connect error category to a concrete activity and later reassessment. Repeated exposure to the same item is not enough to claim mastery.

## 8. Multi-target and opportunity changes

A learner may maintain several target institutions or vestibulares. Show common competencies, unique requirements, date conflicts, and estimated incremental workload. If an institution changes its rules or exam structure, version the target and show impact rather than silently altering an active plan.

## 9. Failure and edge cases

- target institution/course not found: allow a clearly labeled custom target, not a fabricated official profile;
- no current rubric: allow practice feedback only with an explicitly provisional rubric;
- ambiguous essay prompt: flag uncertainty and avoid definitive scoring;
- insufficient evidence: show coverage gaps, not a precise readiness probability;
- changed exam date: recalculate schedule and expose infeasible workload;
- student uses external course material: support organization and practice without requiring content-provider exclusivity;
- accessibility accommodations: record only necessary information and do not infer diagnosis.

## 10. Workspace acceptance tests

- Given a specific institution/course target, when the plan is generated, then it uses the correct versioned selection requirements or clearly states what is missing.
- Given a vestibular with a distinct blueprint, when competency overlap with ENEM is suggested, then equivalence is explicit, versioned, and evidence-backed.
- Given a simulation, when results are displayed, then item provenance, conditions, and comparability limits are visible.
- Given an essay, when automated feedback is generated, then criterion-level rationale and rubric version are shown and the result is not called an official grade.
- Given multiple targets, when schedules conflict, then the system exposes the trade-off and asks the learner to choose priorities.
- Given inadequate sample size, when readiness is requested, then the system refuses unsupported pass-probability claims.

## 11. Metrics and release gate

Measure competency coverage, diagnostic reliability, essay feedback agreement with qualified reviewers, inter-rater variance, calibration, repeat-error reduction, delayed retention, simulation comparability, plan adherence/recovery, and cost per evaluated response. Supported exams, editions, institutions, and rubric coverage must be stated explicitly at launch.