# AQENLY Driving — Functional Specification

**Status:** pre-implementation specification. Jurisdiction, licensing-category, and regulatory coverage must be explicitly bounded.

## 1. Purpose and boundary

Prepare learners for the theoretical knowledge components of driver licensing and related traffic education. AQENLY is not a government authority, driving school, legal source, or guarantee of passing a Detran examination.

## 2. Target identity

A target requires jurisdiction (country/state as applicable), competent authority, licensing category, learner stage, regulation/handbook version, and exam format where known. Brazil-specific content must account for federal rules and state/authority procedures where they differ. Do not assume one generic national procedure covers every state.

## 3. Source hierarchy and freshness

Prioritize current official legislation, competent traffic authority publications, official manuals, and official notices. Secondary educational sources may support explanation but cannot override primary law or current authority procedure.

Every rule or procedural fact must show authority, source URL, publication/effective date, last verification, version, jurisdiction, and review status. Distinguish:
- legal requirement;
- official administrative procedure;
- educational explanation;
- practice interpretation;
- historical/superseded rule.

Monitor regulatory changes. A source that has not been revalidated within its risk-based freshness interval must be marked stale. High-impact legal changes require review before publication.

## 4. Learning domains and assessment

Support only domains verified for the selected jurisdiction/category, such as traffic legislation, signs, defensive driving, first aid, environment/citizenship, and vehicle basics when required by the applicable blueprint.

Questions must map to a source/rule version and domain. Generated questions must be labeled. Explanations should cite the applicable rule and distinguish legal text from pedagogical simplification.

Simulations must disclose whether they reproduce an official exam format, how many items are sampled, and whether scoring is comparable. Never imply official endorsement.

## 5. Learner journey

1. Select jurisdiction, authority, licensing category, and target.
2. Confirm applicable requirement and content version.
3. Complete a diagnostic across verified domains.
4. Review gaps and a plan adjusted to exam date and available time.
5. Study rule explanations and visual/sign recognition activities.
6. Practice with feedback and source-linked explanations.
7. Complete timed simulations under declared conditions.
8. Correct recurring errors and complete delayed checks.
9. Review progress and remaining unassessed domains.

## 6. Regulatory change impact

When a law, resolution, manual, or procedure changes:
- retain prior source version;
- identify effective date and jurisdiction;
- classify affected content and question mappings;
- suspend outdated high-risk questions where required;
- update explanations and assessments after review;
- notify learners whose active plans or completed content are materially affected;
- preserve historical attempt context.

Never silently serve superseded rules as current. If applicability or effective date is ambiguous, mark unresolved.

## 7. Failure and edge cases

- authority source unavailable: show last verified date and stale warning;
- federal/state procedure conflict: show jurisdictional scope and request clarification;
- licensing category unknown: do not generate a generic definitive plan;
- rule effective in future: clearly separate current and future-effective states;
- conflicting secondary content: defer to verified primary source or mark unresolved;
- user asks for legal interpretation beyond educational scope: provide source context and avoid pretending to provide authoritative legal advice.

## 8. Workspace acceptance tests

- Given a learner in a selected state and category, when content is presented, then it matches the supported jurisdiction/category and displays source version.
- Given a superseded regulation, when its effective date has passed, then it is not presented as current learning guidance.
- Given a future-effective rule, when shown, then current and future rules are clearly distinguished.
- Given a generated question, when answered, then its provenance and source rule are visible.
- Given a source outage, when a learner opens the topic, then the last verification timestamp and stale status are visible.
- Given an unsupported jurisdiction/category, when selected, then AQENLY discloses lack of coverage instead of fabricating completeness.

## 9. Metrics and release gate

Measure primary-source coverage, regulatory freshness, stale-content exposure, change-detection latency, question defect rate, learner error reduction, retention, and simulation calibration. Launch must publish an explicit coverage matrix by jurisdiction, licensing category, and content domain.