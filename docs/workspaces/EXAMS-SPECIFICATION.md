# AQENLY Exams — Functional Specification

**Status:** pre-implementation specification. Coverage and source integrations remain subject to validation.

## 1. Purpose and boundary

Support a learner preparing for a specific public examination, selection process, role, specialty, and edition. The unit of preparation is not merely an institution or exam name: it is a versioned opportunity and its applicable requirements.

AQENLY Exams does not guarantee appointment, eligibility, or exam outcomes. It must distinguish verified facts, official requirements, historical analysis, editorial interpretation, and generated learning content.

## 2. Actors and jobs

- Candidate: discovers opportunities, evaluates fit, prepares, tracks changes, and measures progress.
- Content/source reviewer: verifies official records, amendments, and derived requirement maps.
- Support/operations: resolves ingestion and account issues with least-privilege access.

Primary jobs: find suitable opportunities; understand the current notice; identify the knowledge gap; plan realistic preparation; practice relevant items; understand errors; react to amendments; assess readiness honestly.

## 3. Opportunity identity and lifecycle

Canonical identity must include issuing body, examination/process, edition/year, role/cargo, specialty, modality, jurisdiction/location where relevant, and source authority. Notice versions and amendments are separate immutable source records linked to the opportunity.

Lifecycle states: forecast, authorized, committee formed, board selected, notice published, registration open, registration closed, exam scheduled, exam held, provisional result, final result, appointments/calls, amended, suspended, cancelled, archived. State changes require evidence, timestamp, source, and reviewer/automation provenance. Do not infer official status from an aggregator headline alone.

## 4. Source and fact model

For each source: authority, canonical URL, source type, rights/terms review, collection method, cadence, last checked, last successful fetch, content hash, version, reliability, and failure state.

For each published fact (deadline, fee, vacancies, salary, eligibility, location, stages, date): retain exact source passage/location, source version, effective date, extraction confidence, verification status, reviewer, and last confirmation. Critical facts require primary-source confirmation. If conflicting sources exist, show conflict and mark unresolved; do not silently select one.

Aggregators/search engines are discovery aids until verified. Historical board patterns must show sample size, period, exam population, and limitations. They are not predictions.

## 5. Notice and amendment processing

Pipeline: discover → identify opportunity → locate official source → capture immutable version → extract sections/tables → normalize requirements → verify high-impact fields → publish reviewed requirement set → monitor amendments.

Amendment workflow:
1. create new source version;
2. compare passages and normalized fields;
3. classify additions, removals, modifications, clarifications, or unresolved changes;
4. map changes to subjects, topics, eligibility, dates, stages, and assessments;
5. identify impacted plans, activities, saved opportunities, and reminders;
6. route ambiguous/high-impact changes to review;
7. notify affected learners with source and consequence;
8. preserve the prior plan and show the new plan version.

Never rewrite past assessment evidence against a new notice version. The learner can see what changed and accept/reject a proposed plan adjustment.

## 6. Requirement map

Each requirement carries ID, notice version, section/page, subject/topic, requirement type, weight only if explicitly defined, mandatory/optional status, prerequisite, effective status, confidence, and reviewer state.

Distinguish:
- explicitly stated requirement;
- inferred topic mapping;
- historical relevance;
- editorial recommendation.

No invented weights. Where the notice does not define subject weights, label prioritization as AQENLY strategy, not official weighting.

## 7. Learner journey

1. Discover/search/filter opportunities by state, career, education, compensation, location, board, stage, and deadline.
2. Open opportunity detail with freshness, authority, source, status, and uncertainty.
3. Select exact role/edition and confirm requirements version.
4. Set target, available weekly time, deadline, constraints, and current study resources.
5. Run a blueprint-aligned diagnostic with coverage and uncertainty.
6. Review an explainable plan, assumptions, estimated effort range, and infeasibility warnings.
7. Study, practice, simulate, and record errors.
8. Revisit topics using delayed checks and transfer tasks.
9. Review progress, coverage, recurring errors, and readiness evidence.
10. Recalibrate when learner constraints, results, or official requirements change.

## 8. Question and exam provenance

Classify every item: official past question, licensed item, adapted item, user-submitted item, or AQENLY-generated item. For official questions preserve exam, year, role, board, source, answer-key version, and rights status. For adapted/generated questions show that status prominently. Generated items must never appear as official past questions.

Reported defects trigger review; disputed items must be suspended from high-stakes scoring when material ambiguity or incorrect answer is plausible. Preserve attempt history and define score recalculation notices.

## 9. Search, matching, and alerts

Search results must expose filters and coverage. Opportunity Match may rank fit only from declared criteria (eligibility, location, deadline, compensation preference, education, competencies). Explain why an opportunity matched and which facts are unverified. Do not infer protected or sensitive characteristics.

Alerts are opt-in and preference-controlled. Deduplicate notifications, respect quiet hours, and provide a clear source/change link. Never imply a deadline is confirmed when the source is unresolved.

## 10. Failure and edge cases

- no official notice found: publish discovery record as unverified; do not create authoritative requirement set;
- multiple roles with similar names: require role disambiguation;
- unreadable notice/table: block affected extraction and request review;
- amendment conflicts: mark unresolved and preserve old verified data;
- expired opportunity: preserve historical detail but disable active-plan assumptions;
- source unavailable: display last verified timestamp and stale status;
- duplicate opportunity: merge only after identity review, preserving aliases and provenance;
- insufficient study time: show feasible scope/trade-offs; never fabricate a realistic plan.

## 11. Workspace acceptance tests

- Given an opportunity discovered through an aggregator, when no official source has been verified, then it is visibly unverified and cannot be represented as a confirmed notice.
- Given a verified notice, when a learner selects a specific role, then only that role's requirement version drives the diagnostic and plan.
- Given a notice amendment, when it changes a deadline or requirement, then the system creates a new version and identifies affected learners and plan components.
- Given historical board data, when displayed, then sample size, time period, and limitations are visible.
- Given a generated question, when shown in practice, then provenance clearly states it is generated and never labels it official.
- Given a disputed item, when material defect is confirmed, then it is suspended from future scoring and affected users receive a correction explanation.
- Given insufficient diagnostic coverage, when readiness is requested, then the system returns insufficient evidence rather than false precision.

## 12. Metrics and release gate

Measure source coverage by jurisdiction/board, time-to-verification, stale critical fact rate, amendment detection latency, extraction precision/recall, unresolved conflict rate, plan feasibility, diagnostic coverage, item defect rate, repeat-error reduction, delayed retention, learner outcome per study hour, and cost per verified opportunity.

Launch coverage must be explicitly bounded by supported authorities/regions. A national radar claim is prohibited until national coverage and freshness are measured and substantiated.