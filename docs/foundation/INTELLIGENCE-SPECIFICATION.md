# Learning Intelligence — initial functional specification

**Status:** conceptual specification; algorithms and thresholds require empirical validation.

## 1. Separate observations, estimates, decisions, and outcomes

AQENLY must not conflate:
- **Observation:** what happened (answer, time, hint, confidence response, review event).
- **Score:** a deterministic result under a declared scoring rule.
- **Estimate:** inferred mastery or retention, with uncertainty.
- **Decision:** recommended next action or plan adjustment.
- **Outcome:** later evidence that tests whether the intervention helped.

This separation is foundational for explainability and evaluation.

## 2. Assessment evidence

Capture only signals with a defensible interpretation. Candidate dimensions:
- correctness and scoring rubric;
- item/skill mapping and mapping confidence;
- item difficulty and discrimination where calibrated;
- recency and spacing;
- response time with accessibility/device/context caveats;
- hint or solution exposure;
- attempt number and prior exposure;
- retention/retest performance;
- transfer/application performance;
- learner self-reported confidence, clearly labeled as self-report.

Avoid using response speed as a proxy for ability without validation. Avoid treating repeated exposure to the same item as independent evidence.

## 3. Mastery estimation

The first implementation should use a transparent, testable baseline before adopting complex psychometric models.

Requirements:
- estimates are per competency or topic, not just per Workspace;
- uncertainty increases when evidence is sparse, stale, biased, or weakly mapped;
- evidence quality and item quality affect estimate confidence;
- repeated identical items are not counted as independent demonstrations;
- hints, answer reveals, and copied solutions are represented;
- contradictory evidence is retained and handled explicitly;
- algorithm versions are recorded for reproducibility;
- calibration is evaluated against later retention and transfer outcomes.

Do not publish a precise numerical readiness score until the system can explain its inputs and demonstrate calibration. A band or qualitative status may be more honest during early validation.

## 4. Diagnostic design

A diagnostic should balance coverage, precision, duration, and learner burden. It should:
- sample the requirement map proportionally to importance and coverage;
- include prerequisite-sensitive sampling where justified;
- stop or adapt when sufficient evidence is reached;
- distinguish not-assessed from low mastery;
- avoid overclaiming from small samples;
- explain coverage and uncertainty;
- allow a learner to skip or defer without corrupting the estimate.

## 5. Planning objective

A plan is an optimization under constraints, not simply a sorted topic list.

Inputs:
- target and deadline;
- authoritative requirements and official weights;
- prerequisites;
- current mastery and confidence;
- forgetting/retention risk;
- available study time and calendar;
- task duration estimates;
- learning activity effectiveness;
- learner constraints and preferences.

Outputs:
- prioritized learning activities;
- time allocation and rationale;
- dependencies and milestones;
- revision intervals;
- explicit trade-offs when time is insufficient.

Do not promise a guaranteed result. If the deadline is infeasible, show the gap and scenarios rather than generating a falsely reassuring schedule.

## 6. Revision policy

Revision scheduling should be evidence-driven and configurable. Evaluate retention after meaningful intervals; adjust spacing based on performance and forgetting evidence. Do not present one universal interval as scientifically optimal for every learner, content type, or goal.

## 7. Error taxonomy

Initial labels may include:
- knowledge gap;
- misconception/concept confusion;
- interpretation;
- procedure/application;
- calculation;
- recall/retrieval;
- attention/reading;
- time management;
- ambiguous or defective item;
- insufficient evidence/unknown.

Allow multiple causes and confidence. Avoid automatically labeling a learner as inattentive based only on one wrong answer.

## 8. Readiness and progress

Readiness must be objective-specific and based on:
- requirement coverage;
- mastery and uncertainty;
- retention evidence;
- assessment representativeness and quality;
- time remaining;
- performance under realistic conditions.

Always disclose data coverage, last update, assumptions, and limitations. A readiness estimate is not a promise of passing or admission.

## 9. Experiment and validation

Before releasing a new scoring/planning algorithm:
- define a hypothesis and baseline;
- create a representative, privacy-safe evaluation dataset;
- predefine metrics and acceptable error;
- test subgroup effects and data sparsity;
- compare against simpler alternatives;
- run offline evaluation before controlled rollout;
- monitor drift and rollback criteria.

Metrics may include calibration error, retention prediction, transfer performance, plan adherence, learning gain per time, and user-reported usefulness. Avoid optimizing solely for engagement or time spent.
