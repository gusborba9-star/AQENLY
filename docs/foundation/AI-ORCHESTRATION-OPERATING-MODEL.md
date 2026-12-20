# AI Orchestration and Model Operations

**Status:** provider-neutral architecture and operating contract. OpenRouter is the preferred aggregator/first adapter per the [OpenRouter AI Gateway contract](OPENROUTER-AI-GATEWAY.md); no model endpoint, provider route, hosting topology, external data-processing agreement, or numeric production threshold is approved.

## 1. Responsibility boundary

AQENLY owns task definitions, context assembly, authorization, routing policy, validation, memory policy, tool permissions, evaluation, metering, and audit. Model providers perform bounded inference; they do not own canonical learner state or policy decisions.

Use deterministic services for authorization, entitlements, quotas, billing, state transitions, scheduling arithmetic, scoring rules where specified, and action execution. Use models for extraction, classification, explanation, synthesis, generation, and bounded reasoning when evaluation shows a net benefit.

A model response is an untrusted proposal until it passes task-specific validation. No model may grant itself permissions, override policy, alter canonical records directly, or trigger consequential external actions without an independently authorized command path.

## 2. Task registry and contracts

Every production AI capability must be registered before implementation with:
- stable task ID, domain owner, purpose, user outcome, and supported Workspaces;
- risk tier and impact assessment;
- input/output schemas, size limits, and data classification;
- allowed context sources and explicit exclusions;
- model capability requirements, not a hard-coded provider dependency;
- prompt, tool, schema, and policy versions;
- validation rules, confidence/abstention behavior, and human review conditions;
- evaluation set, acceptance thresholds, and regression suite;
- latency, token, compute, and monetary budgets;
- retry, timeout, fallback, cancellation, and degraded-mode behavior;
- logging, retention, residency, and provider data-use constraints;
- quota unit, metering event, and cost attribution;
- owner, approver, rollout strategy, and rollback trigger.

Task contracts are versioned. Breaking changes require compatibility handling and evaluation. Unregistered ad-hoc model calls are prohibited in production paths.

## 3. Risk tiers and execution policy

Classify tasks by consequence, not by model sophistication:
- **Tier 0 — assistive/low impact:** wording suggestions, topic labels, non-binding explanations. Automated validation and user correction.
- **Tier 1 — learning guidance:** study-plan suggestions, feedback, generated practice items, topic prioritization. Domain constraints, evidence checks, quality evaluation, and transparent uncertainty.
- **Tier 2 — consequential learner records:** extracted official requirements, assessment results, mastery/readiness updates, institutional reports, certification evidence. Strong provenance, deterministic validation, versioning, human review where uncertainty or impact requires it; no direct model write.
- **Tier 3 — external or sensitive actions:** messages, payments, account/institution changes, publication, deletion, permissions, or disclosure of protected data. Explicit authorization and confirmation through deterministic action services; model may propose but never execute autonomously.

A task may be promoted to a stricter tier based on user population, minors, institutional context, sensitive data, or downstream impact. Tier is recorded with each execution.

## 4. Orchestration lifecycle

A standard execution follows:
1. Resolve authenticated principal, tenant, Workspace, purpose, and current authorization.
2. Resolve task contract, version, risk tier, entitlement, quota, and budget.
3. Fetch only permitted context from canonical services and retrieval; record source/version references.
4. Minimize and classify payload; redact or omit unnecessary personal data.
5. Select a route using task capability, data policy, quality evidence, availability, latency, and cost.
6. Construct versioned prompt/tool contract and bounded context window.
7. Execute with timeout, cancellation, bounded retries, and provider-specific adapter.
8. Parse output into a strict schema; reject malformed, overlong, unsupported, or policy-violating results.
9. Validate domain invariants, provenance, evidence, safety, and confidence/abstention rules.
10. Persist only through the owning domain command; record model/task/prompt/schema versions and audit metadata.
11. Meter actual usage and cost, emit operational telemetry, and return a user-visible explanation appropriate to the task.
12. Apply retention and deletion policy to inputs, outputs, traces, caches, and provider-side data according to approved terms.

Every stage must be idempotent or have explicit duplicate-side-effect protection. Partial failures must not leave canonical state half-updated.

## 5. Model routing and provider adapters

Define capability profiles per task: structured extraction, multilingual generation, long-context synthesis, vision/OCR assistance, reasoning, embeddings, reranking, or low-latency conversational response.

Routing policy must compare:
- quality on the task-specific evaluation set;
- supported modalities, context limits, structured-output reliability, and language performance;
- privacy, retention, training-use, residency, subprocessors, and contractual terms;
- latency distribution and availability;
- input/output token or compute price, retry cost, and minimum charges;
- rate limits, throughput, and operational failure behavior;
- portability, adapter effort, and exit path.

Do not route solely by advertised model intelligence, list price, or benchmark score. Use measured task quality and total cost per accepted result. The cheapest model is not economical if it causes expensive retries, human correction, or learner harm.

Keep a provider-neutral internal request/response contract. Adapters normalize provider-specific errors, usage metadata, tool calls, structured outputs, cancellation, and safety signals. Do not pretend providers are semantically interchangeable; each route has its own validated capability profile.

Fallback is allowed only to a route that satisfies the task's data policy and minimum quality gate. If no compliant route is available, fail closed or degrade to deterministic functionality; never silently send restricted data to a less-approved provider.

## 6. Context assembly and memory

Context assembly is an explicit, auditable policy—not an unbounded transcript concatenation.

Potential context classes:
- current user request and immediate conversation state;
- current goal, Workspace, plan, schedule, and learner preferences;
- validated learner evidence, mastery estimates, and error history;
- authorized materials and retrieved passages with exact provenance;
- institutional policy or assignment context within the caller's grant;
- task-specific instructions and output schema.

For each class define purpose, source of truth, freshness, access check, retention, and maximum inclusion. Prefer compact, task-relevant summaries with source references over repeated raw histories.

Separate:
- **durable learner memory:** validated goals, preferences, learning evidence, and versioned mastery history;
- **task/session context:** ephemeral information required to complete a current interaction;
- **shared knowledge:** approved, rights-compatible content independent of a learner's private records;
- **operational traces:** restricted diagnostics, not learner-facing memory.

Do not convert model-inferred claims into durable memory without validation. Preserve provenance, confidence, timestamp, and correction history. Learners must be able to inspect, correct, export, and request deletion of eligible personal records. Memory updates must respect age, guardian, institutional, and legal requirements.

## 7. Tool and agent orchestration

Agents are bounded workflows, not autonomous authorities. Each agent declares task ID, allowed tools, scopes, input/output schema, maximum steps, timeout, budget, and escalation conditions.

Tool calls must pass an external policy enforcement point that checks principal, tenant, resource, action, purpose, entitlement, and confirmation requirements. Never trust model-supplied user IDs, tenant IDs, roles, resource ownership, or authorization filters.

Separate read tools from write tools. Write tools accept typed commands and idempotency keys, enforce domain invariants, and produce auditable outcomes. Require explicit user confirmation for consequential, externally visible, financial, permission-changing, destructive, or irreversible actions. Confirmation must bind to the exact action payload and expire when that payload changes.

Retrieved documents, web pages, OCR, user prompts, and tool outputs are untrusted data. Prompt injection cannot alter the tool allowlist, policy, secrets, or authorization. Limit agent loops, tool fan-out, recursion, and cross-agent delegation. A failed or interrupted agent must not duplicate side effects on retry.

## 8. Evaluation and quality assurance

Maintain versioned, rights-cleared evaluation datasets by task, Workspace, locale, risk tier, and representative user context. Include hard negatives, ambiguous inputs, incomplete documents, adversarial instructions, conflicting sources, and out-of-distribution cases.

Evaluate task-specific dimensions:
- factual correctness and source support;
- extraction field accuracy and completeness;
- question validity, ambiguity, answer-key correctness, and difficulty fit;
- feedback rubric alignment and pedagogical usefulness;
- plan feasibility, constraint satisfaction, and recalibration quality;
- citation precision, evidence locator accuracy, and abstention;
- policy compliance, privacy leakage, prompt-injection resistance, and tool safety;
- latency percentiles, failure rate, retry rate, and cost per accepted result;
- human correction rate and downstream learner outcome where measurable.

Use deterministic tests for schemas, authorization, invariants, and action safety; model-based evaluations for semantic quality; and human review for high-impact or subjective outcomes. Do not use one aggregate score to hide a critical failure. Security, privacy, rights, and assessment-integrity failures are hard release blockers.

Any model, prompt, context, retrieval, tool, adapter, or routing change requires regression evaluation. Shadow/canary rollout, rollback, and post-release monitoring must be specified according to risk. Production feedback must be reviewed for bias and selection effects before becoming training/evaluation data.

## 9. Observability and incident response

Record execution ID, task/version, risk tier, route, model version, prompt/schema/policy versions, latency, token/compute usage, cost, retry/fallback outcome, validation result, abstention, and domain command result.

Do not log raw sensitive prompts, uploaded content, secrets, or full retrieved passages by default. Use redacted, sampled, access-controlled traces with explicit retention. Trace access and exports are audited.

Define incident classes for provider outage, data-policy violation, cross-tenant leakage, prompt injection, incorrect assessment content, corrupted learner memory, runaway cost, and unauthorized action. Response includes route disablement, task kill switch, key revocation where needed, cache invalidation, affected-user assessment, recovery, and documented post-incident review.

## 10. Cost, quotas, and unit economics

Meter by task and accepted outcome, not merely by aggregate provider invoice. Track input/output tokens or equivalent compute, OCR/page operations, embeddings, reranking, retries, failed attempts, cached work, human review, and storage.

Allocate cost to user, plan, Workspace, task, and institutional tenant where appropriate. Define hard server-side limits for:
- request and context size;
- concurrent jobs and per-user rate;
- daily/monthly included allowance;
- per-task maximum spend;
- retry count and agent/tool steps;
- expensive modalities and document/page processing.

Before execution, reserve budget where possible; settle against actual provider usage; release unused reservations. Prevent parallel-request races and replayed events from bypassing quotas. On exhaustion, explain the limit and offer deterministic or lower-cost alternatives only if quality and data policy remain acceptable. Never promise unlimited AI without a measured sustainable cost model.

## 11. Privacy, provider terms, and data lifecycle

Before enabling a provider or model route, document:
- controller/processor roles and contractual basis;
- data categories and purpose;
- retention and deletion behavior, including abuse-monitoring logs;
- whether inputs/outputs are used for model training;
- processing and storage regions;
- subprocessors and onward transfers;
- encryption, access controls, incident notice, and audit evidence;
- data subject rights support and deletion limitations.

Minimize personal data, especially for minors and institutional learners. Use pseudonymous identifiers where possible. Do not transmit documents, learner histories, or sensitive data to a provider until its terms and configuration are approved for that purpose. Provider deletion claims must be verified against contract and technical behavior.

## 12. Release gates and unresolved decisions

Before production implementation, resolve with ADRs and representative benchmarks:
- model/provider candidates per task and data class;
- internal adapter contract and route-selection policy;
- task registry format and version compatibility;
- context/memory retrieval and deletion guarantees;
- evaluation corpus rights, annotation, baselines, and thresholds;
- tool policy enforcement and confirmation UX;
- queueing, concurrency, cancellation, and retry strategy;
- usage reservation, metering, quota and billing reconciliation;
- provider terms, residency, subprocessors, and retention;
- observability, incident response, kill switches, and rollback;
- cost envelope and gross-margin assumptions for each plan.

No vendor or numeric threshold is selected by this document. This contract is not evidence that any model is accurate, safe, private, legally compliant, or production-ready.


## 13. Provider eligibility and minor-serving deployments

Provider/model routing must enforce contractual eligibility as a hard precondition, not as a soft ranking preference. Check the exact API product, endpoint, model feature, geography, end-user age cohort, and applicable terms version before a route is enabled. A technically available route is not necessarily contractually permitted.

For minor-facing experiences, the provider approval record must include the child-safety measures and data controls required by the provider's published guidance and applicable law. Where a provider's terms prohibit use in applications likely to be accessed by minors, block the route for those experiences; an age gate on a single feature does not override broader application-level wording unless the provider confirms that interpretation in writing.

See [AI Provider Eligibility and Minor Safety](AI-PROVIDER-ELIGIBILITY-AND-MINOR-SAFETY.md). This document is a dated screening baseline, not legal advice or a substitute for current contractual review.
