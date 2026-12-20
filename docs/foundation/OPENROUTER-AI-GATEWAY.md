# AQENLY AI Gateway — OpenRouter Integration Contract

**Status:** approved architectural direction; not an approval to transmit learner data or enable a production model route.  
**Decision date:** 2026-12-20  
**Owner:** AQENLY AI Platform

## 1. Decision

AQENLY will implement an application-owned **AI Gateway**. OpenRouter is the preferred aggregator and first provider adapter. All product domains call the AQENLY Gateway; no browser or domain module calls OpenRouter directly.

OpenRouter is an access, routing and provider-selection layer. It does not own AQENLY task policy, canonical learner state, memory, authorization, validation, cost policy, or safety decisions.

The gateway must retain a provider-neutral internal contract and allow a direct provider adapter or another aggregator to be added without changing domain workflows.

## 2. Non-negotiable trust boundaries

- API keys are server-side secrets; never expose them to browser code, mobile bundles, logs or client-visible errors.
- The authenticated principal, tenant, learner, Workspace, entitlement and authorization scope come from trusted AQENLY services, never from model output or untrusted request fields.
- The gateway sends the minimum task-relevant payload. Avoid sending account identifiers, email, exact birth date, guardian details, payment data or unrelated learning history.
- Uploaded files and retrieved passages are untrusted inputs and may contain prompt injection. They cannot change system policy, tool permissions or data scope.
- Models return proposals. AQENLY validates schemas, provenance, safety and domain invariants before any canonical write.
- No model may execute privileged or external actions directly.
- No fallback may relax privacy, age eligibility, geography, rights, safety or quality requirements.
- If no eligible route exists, fail closed or use a deterministic degraded path.

## 3. OpenRouter-specific policy

The adapter may use OpenRouter's model catalog and provider-routing controls, but every production route must use a server-maintained allowlist. The catalog is discovery data, not an approval list.

For each route, store:
- OpenRouter model identifier and immutable/reviewed model identity;
- provider name and exact endpoint/deployment where available;
- model family/version and supported modalities;
- allowed tasks, Workspaces, age cohorts, countries and data classifications;
- provider terms URL/version, OpenRouter terms/DPA status and review date;
- data collection, retention, training, safety-retention and ZDR state;
- subprocessors, region/residency and transfer mechanism;
- quality benchmark version and minimum acceptance thresholds;
- latency/availability evidence and rate limits;
- input/output pricing snapshot and currency/date;
- token/context limits, structured output and tool-call behavior;
- approval owner, legal/privacy sign-off, expiry and revocation trigger.

Use request-level provider restrictions (only, order, ignore, allow_fallbacks, zdr, and other supported controls) only after verifying current API semantics. Enforce account/workspace guardrails as a second line of defense. The application allowlist remains authoritative.

## 4. Data policy tiers

Map AQENLY data classifications to explicit route policy:
- **Public:** public, rights-cleared information. Route only to benchmark-approved endpoints.
- **Internal:** non-public operational content without learner identifiers. Require no-training and approved retention.
- **Confidential learner data:** goals, answers, performance, documents and private learning history. Require legal approval, data minimization, verified endpoint retention controls and approved subprocessors.
- **Sensitive/minor-related:** child/adolescent personal data, guardian records, special-category or otherwise high-risk data. Disabled by default until exact written contractual eligibility, legal review, child-safety controls and operational tests pass.

ZDR is not a blanket guarantee. Distinguish:
- ZDR: no routine prompt/response storage after processing, subject to stated exceptions;
- Safety Retention: possible retention for abuse detection/investigation, not model training;
- Retention and Training: storage and possible training under provider terms.

A ZDR flag on a request is insufficient if account-level guardrails, provider routing, tools/plugins, batch/file features or the selected endpoint have different retention behavior. Verify the exact path end to end. Do not enable OpenRouter tools/plugins or external search/file features for confidential or minor-related data until each subprocessor and retention path is separately approved.

## 5. OpenRouter contractual gate — unresolved and release-blocking

Published OpenRouter terms place responsibility on the customer to select models and determine their suitability, preserve applicable Model Provider terms, and recognize that provider terms may restrict organizations, regions or users. OpenRouter's published Terms/Privacy materials also describe an 18+ eligibility condition for use of its service, provider-side processing, optional prompt logging, and different endpoint retention tiers.

Before any minor-facing AQENLY traffic, obtain written clarification from OpenRouter covering:
1. whether AQENLY may use the API as a business customer to power a customer-facing education product likely to be accessed by under-18 learners;
2. whether the 18+ eligibility clause applies only to OpenRouter account holders/authorized operators or also to AQENLY's downstream end users;
3. whether OpenRouter will act as processor/service provider for the relevant API payloads and provide an appropriate DPA for Brazilian LGPD obligations;
4. exact subprocessors, international transfer locations/mechanisms, retention, deletion, security and incident-notification commitments;
5. whether its content-screening/CSAM exception may retain flagged data, the legal basis, access controls, retention period and escalation process;
6. whether the chosen plan/API features support enforceable ZDR-only routing for all selected model endpoints;
7. whether AQENLY's use, age cohorts, educational purpose and commercial B2C model comply with all applicable Model Terms.

Until these questions are answered and approved by qualified counsel, **OpenRouter is an architectural candidate, not an approved processor for minor-related or confidential learner data**. Adult-only evaluation with synthetic/public data may proceed only after account and terms review.

## 6. Provider and model eligibility lifecycle

DISCOVERED → SCREENING → CONTRACT_REVIEW → SECURITY_REVIEW → BENCHMARKING → APPROVED_LIMITED → APPROVED_PRODUCTION → SUSPENDED/REVOKED

Approval is scoped to exact model + provider endpoint + feature + data class + age cohort + geography + task. Approval does not transfer to another model version, provider endpoint, region, feature or API product.

The registry must default-deny unknown or changed routes. Revalidate on terms changes, model updates, provider ownership changes, endpoint migration, retention changes, incidents, or benchmark regression.

## 7. Task registry and routing policy

Every task has a stable ID, domain owner, risk tier, input/output schema, data class, allowed context, validation policy, evaluation set, cost/latency budget, quota unit and failure behavior.

Initial task families to benchmark:
- document.extract_notice
- document.extract_syllabus
- document.classify_material
- assessment.generate_item
- assessment.validate_item
- assessment.explain_answer
- assessment.evaluate_essay
- learning.explain_concept
- learning.classify_error
- planning.propose_schedule
- assistant.answer_contextual
- retrieval.embed
- retrieval.rerank

Routing objective is **cost per accepted result**, not cheapest token or highest public benchmark. Score quality, evidence correctness, latency distribution, retries, human correction, safety and actual unit price.

## 8. Fallback and failure semantics

- Fallback only among pre-approved endpoints satisfying the same or stricter policy.
- Disable implicit cross-provider or cross-model fallback unless explicitly allowlisted.
- A provider outage must not route confidential data to an unreviewed provider.
- Use bounded retries with exponential backoff and jitter, idempotency, timeouts and cancellation.
- Circuit-break repeatedly failing endpoints.
- Return typed errors and preserve task state; do not leave partial canonical writes.
- Deterministic fallback may provide cached content, a reduced explanation, queued processing or a transparent temporary-unavailable state.
- Never fabricate an answer because all model routes failed.

## 9. Telemetry, cost and audit

Record task ID/version, model/provider route, policy version, data class, age-cohort eligibility result, prompt/schema version, input/output token counts, latency, retry/fallback, status, validation result, estimated and billed cost, quota debit, and safety events.

Do not log raw prompts, documents, answer content or child personal data by default. Diagnostic samples require separate purpose, access control, retention and approval. Reconcile provider invoices against request-level usage. Attribute costs by task, Workspace, plan, learner cohort and accepted outcome.

## 10. Security tests and acceptance gates

Required tests:
- browser cannot access provider credentials;
- caller cannot spoof learner, tenant, Workspace, role or age cohort;
- unapproved model/provider is rejected;
- provider fallback cannot escape allowlist;
- ZDR-required task rejects endpoints without verified ZDR;
- Safety Retention is rejected where policy requires strict ZDR;
- provider terms/route expiry suspends route;
- prompt injection cannot broaden tools or data scope;
- model output cannot write canonical learner state directly;
- quota and budget are enforced under concurrency;
- retries do not duplicate charges or state changes;
- deletion and retention policies cover gateway logs, caches, traces and provider/file paths.

## 11. Initial rollout

1. Build the gateway contract and fake adapter using deterministic fixtures.
2. Add OpenRouter adapter with synthetic/public test data only.
3. Run model evaluation on a fixed, rights-cleared benchmark set.
4. Complete OpenRouter and per-provider contractual/privacy review.
5. Enable only adult/synthetic cohorts if separately approved.
6. Add minor-facing traffic only after all legal, provider and safety gates are signed off.

No provider key, account, paid credit purchase, live learner-data processing or deployment is authorized by this document.


## 12. Primary documentation and terms

- [OpenRouter Terms of Service](https://openrouter.ai/terms/)
- [OpenRouter Privacy Policy](https://openrouter.ai/privacy/)
- [OpenRouter FAQ](https://openrouter.ai/docs/faq)
- [OpenRouter Zero Data Retention](https://openrouter.ai/docs/guides/features/zdr)
- [OpenRouter provider selection and routing](https://learn.openrouter.ai/courses/control-routing/provider-selection)

These sources are dynamic. Re-check the exact published terms, API features, provider endpoint policies and account-level guardrails before procurement, implementation of live routing, or any change in data classification/age cohort.
