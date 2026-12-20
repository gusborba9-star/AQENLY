# Assessment validity, item quality, and mastery evaluation

**Status:** measurement framework; algorithms and thresholds require empirical validation.

## 1. Measurement principle

AQENLY must distinguish a learner's observed response from the latent knowledge or competency it attempts to estimate. A correct answer is evidence, not proof of mastery. A wrong answer may reflect knowledge gaps, ambiguity, fatigue, misreading, or a flawed item.

Never present an unvalidated score as a scientific measurement or official result.

## 2. Assessment types

- **Diagnostic:** broad baseline with topic coverage and uncertainty.
- **Formative practice:** immediate feedback and targeted intervention.
- **Summative simulation:** exam-like conditions, declared blueprint, timing, and scoring.
- **Retention check:** delayed retrieval to test persistence.
- **Transfer/application:** novel context to test use beyond memorized examples.
- **Rubric assessment:** constructed response evaluated against a versioned rubric.

Each assessment must declare purpose, blueprint, content version, scoring rule, allowed aids, time conditions, and limitations.

## 3. Item specification

Each item version should include:
- stable item family ID and immutable version;
- Workspace, target, subject, topic, and competency mappings;
- item format and cognitive demand;
- stem, options, correct answer or scoring rubric;
- explanation and evidence/source;
- provenance class and rights status;
- author/reviewer and review state;
- difficulty hypothesis and empirical difficulty when available;
- ambiguity, accessibility, bias, and localization checks;
- exposure and retirement status;
- creation, review, and validity dates.

Official questions must preserve source and edition. Adapted/generated items must be labeled and must not be represented as official.

## 4. Item lifecycle

Draft → automated checks → expert/editor review according to risk → pilot or controlled exposure → performance analysis → approved → monitored → corrected, suspended, or retired.

A reported error must trigger triage. If an item is materially wrong or ambiguous, stop using it in high-stakes scoring until resolved. Preserve prior attempts and explain score recalculation policy.

## 5. Scoring and uncertainty

- Keep raw response, deterministic scoring, inferred skill estimate, and readiness recommendation as separate records.
- Record missing responses and timeouts distinctly from incorrect responses.
- Do not compare scores across incompatible blueprints, populations, or versions without a validated equating method.
- Avoid precision unsupported by sample size.
- Show confidence/uncertainty and evidence coverage.
- Provide “insufficient evidence” states.
- Version all scoring and estimation methods; retain reproducibility metadata.

## 6. Mastery evidence

Potential evidence includes correctness, item difficulty, recency, hint use, repeated attempts, response time when meaningful, confidence calibration, delayed retention, and transfer tasks.

Guard against:
- memorizing repeated items;
- inflated scores from hints or answer exposure;
- over-weighting speed;
- small-sample volatility;
- content leakage between diagnostic and practice;
- false equivalence between competency frameworks;
- adaptive testing that starves some topics of evidence.

Mastery estimates should decay or become less certain with time according to validated retention evidence, not arbitrary timers. Reassess when requirements or competency definitions change.

## 7. Adaptive assessment

Adaptive selection must balance:
- content blueprint coverage;
- information value;
- difficulty range;
- exposure control;
- fairness and accessibility;
- time budget;
- learner fatigue;
- uncertainty reduction.

The algorithm must not optimize only for engagement or predicted score. It should select enough evidence to support a decision while respecting required coverage.

## 8. Validation program

Before using scores for consequential decisions:
1. define the construct and intended use;
2. create a representative item blueprint;
3. review content and scoring;
4. pilot with an appropriate sample;
5. inspect item difficulty, discrimination, distractor behavior, and subgroup effects where lawful and statistically appropriate;
6. evaluate reliability and classification consistency;
7. assess calibration of mastery/readiness estimates;
8. test delayed retention and transfer;
9. document limitations and intended population;
10. monitor drift and revalidate after material changes.

Do not set numerical validity thresholds without sample design and intended-use justification. Small pilot data cannot establish universal validity.

## 9. Readiness Score policy

Readiness must be tied to a named target and current requirements version. Report:
- evidence coverage by topic/competency;
- assessment count, date range, and conditions;
- uncertainty and confidence;
- recurring error patterns;
- retention and transfer evidence;
- unassessed requirements;
- assumptions and limitations;
- recommended next actions.

Do not display a probability of passing unless a predictive model has been validated on a representative, appropriately separated dataset and calibrated for the target population. Otherwise use a transparent readiness band or evidence summary, with explicit limitations.

## 10. Essay and constructed-response evaluation

Use a declared rubric version, criterion-level evidence, and examples. Distinguish language mechanics, argument, structure, content, and task adherence where the rubric supports them. Provide uncertainty and escalation to human review for low-confidence or consequential outcomes. Never claim equivalence to an official examiner score without validation.

## 11. Quality metrics

Track item defect rate, ambiguity reports, correction latency, item exposure, scoring disputes, diagnostic coverage, repeat-error rate, delayed retention, calibration error, subgroup performance where appropriate, and cost per valid assessment.