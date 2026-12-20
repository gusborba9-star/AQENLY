# Workspace functional contracts

**Status:** shared contract for detailed Workspace requirements; not a substitute for per-Workspace acceptance tests.

## 1. Shared configuration contract

Each Workspace defines:
- identifier and display metadata;
- target/goal types;
- requirement framework and versioning;
- jurisdiction/institution/authority context where relevant;
- supported content and assessment formats;
- source trust policy and freshness rules;
- planning constraints and scoring semantics;
- specialized workflows and permissions;
- availability and coverage limitations.

Workspace configuration must not fork identity, learning evidence, assessment, planning, or billing logic.

## 2. Shared learner journey states

A goal moves through explicit states:
- draft;
- requirements missing;
- requirements ready;
- diagnostic pending;
- diagnosed;
- plan proposed;
- active;
- paused;
- needs recalibration;
- completed;
- archived.

State transitions require defined triggers and guards. For example, a plan cannot become active if its requirement set is unresolved or its schedule is infeasible without explicit learner acceptance.

## 3. Shared contracts

### Goal
Has owner, Workspace, target, constraints, deadline, status, requirement-set version, and sharing policy.

### Requirement set
Has authority/source, version, effective dates, scope, coverage, confidence, and review status.

### Diagnostic
Has blueprint, item versions, conditions, responses, scoring version, coverage, uncertainty, and result.

### Plan
Has goal, requirement version, schedule assumptions, priorities, activities, estimated effort, version, explanation, and acceptance state.

### Activity
Has learning objective, source/content provenance, expected duration, completion state, and evidence generated.

### Feedback and error
Has observed response, scoring result, likely error category, confidence, rationale, remediation, and follow-up evidence.

### Progress report
Separates observed facts, calculated measures, inferred estimates, recommendations, and unresolved gaps.

## 4. Workspace-specific contracts

### Exams
The target is a specific examination edition and role/cargo. Official notice and amendments define current requirements. Historical board analysis is advisory and must be labeled with sample and period. Changes to the notice create a new requirement version and impact report.

### Admissions
The target is a named admissions process, edition, institution/course where applicable. Competency maps must reflect the applicable exam and scoring framework. Essay feedback uses a declared rubric and cannot claim official grading equivalence.

### Academic
The target is an institution/course/grade or semester/discipline and assessment period. Learner uploads are private by default. The system must distinguish institution-provided syllabus from user inference and avoid assuming universal curricula.

### Driving
The target includes jurisdiction, licensing category, and effective regulation. Regulatory material must show authority, source, effective date, and freshness. Superseded rules must not be presented as current.

### Professional
The target is a named certification or competency framework/version. AQENLY tracks preparation evidence, not official certification status unless verified through an authorized source. Renewal and prerequisites are versioned.

## 5. Failure and recovery contract

Every Workspace must define:
- no authoritative requirement set available;
- conflicting or stale source;
- diagnostic has insufficient coverage;
- learner has insufficient time;
- missed sessions or changed deadline;
- uploaded content is unreadable;
- content/item is disputed;
- plan recalibration changes prior commitments;
- external source connector is unavailable;
- user requests export, deletion, or sharing revocation.

Failure states must preserve valid work and communicate what is blocked, what remains usable, and the next safe action.

## 6. Per-Workspace completion gate

A Workspace cannot be marked launch-ready until its detailed specification includes:
- primary and secondary personas;
- target and requirement taxonomy;
- main, alternate, and error flows;
- data ownership and access rules;
- authoritative sources and rights;
- content and assessment quality strategy;
- mobile/accessibility states;
- analytics and cost envelope;
- end-to-end acceptance tests;
- explicit coverage limitations and rollback behavior.