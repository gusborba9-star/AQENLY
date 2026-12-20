# Product specification — shared core

## Primary learner journey

A learner chooses a Workspace, defines an objective and constraints, supplies or selects authoritative requirements, completes a diagnostic, receives an explainable plan, practices, reviews errors, and sees progress recalibrated from new evidence.

## Shared entities (conceptual)

- User and learner profile
- Workspace and goal
- Objective, requirement, subject, topic, concept, competency, prerequisite
- Source, document, document version, extracted segment, provenance record
- Question/item, item version, rubric, assessment, attempt, response, feedback
- Diagnostic, mastery estimate, evidence, error classification
- Plan, plan version, activity, study session, revision event
- Opportunity, institution, examination, role, certification, amendment
- Assistant conversation, proposed action, authorized action, audit event
- Subscription, entitlement, quota, usage event, payment
- Consent, notification, data export/deletion request

These are conceptual boundaries, not a finalized relational schema. Normalize and constrain them only after workflows and access patterns are specified.

## Functional invariants

- A learner can have more than one goal and more than one Workspace context.
- Every plan is tied to a goal and a version of its requirements.
- Every mastery estimate references evidence, timestamp, and confidence.
- Every question or learning asset has provenance and version metadata.
- Generated content is never labeled as official.
- A material change in requirements triggers impact analysis.
- Assistant actions require scoped authorization; consequential actions require confirmation.
- Learner-specific records are private by default.

## Pedagogical-agent invariants

- Teaching is a structured workflow, not an unbounded chat completion.
- The Professor uses the active goal, requirement version, learner evidence, and authorized materials as context.
- A teaching intervention records its objective, strategy, evidence basis, learner response, outcome, and follow-up check.
- The system distinguishes assisted correctness from independent understanding.
- Proactive interventions must be relevant, explainable, rate-limited, and dismissible; they must not create compulsive engagement loops.
- A model-generated explanation or question is not treated as verified knowledge until it passes task-appropriate validation.

## Product quality

For each feature, specify normal path, empty state, invalid input, failure/retry, permissions, auditability, mobile behavior, accessibility, analytics, and acceptance evidence.
