# AI governance and orchestration baseline

**Status:** policy and architecture requirements; provider and model choices are open.

## 1. AI task boundary

AI is an implementation capability, not the owner of canonical business state. Route model outputs through domain validation before persisting requirements, scores, questions, plans, or actions.

Use deterministic code for permissions, billing, quotas, state transitions, and calculations where practical. Use models for extraction, classification, explanation, generation, and reasoning only with validation appropriate to impact.

## 2. Task registry

Each AI task must define:
- stable task identifier and owner domain;
- input schema and data classification;
- allowed model capabilities;
- output schema and validation;
- prompt/template version;
- evaluation dataset and quality threshold;
- fallback and failure behavior;
- latency and cost budget;
- retention/logging policy;
- human review or confirmation requirements.

## 3. Provider independence

Implement an application-owned adapter/orchestration boundary. Avoid provider-specific response formats or business logic leaking into domain services. Maintain a tested fallback strategy, but do not assume different providers are interchangeable in quality, privacy, or output behavior.

## 4. Validation and trust

- Validate structured output against schemas.
- Treat uploaded documents and retrieved content as untrusted input.
- Defend against prompt injection and data exfiltration.
- Keep system instructions and secrets out of user-visible model context.
- Cite or retain source spans for extracted factual claims.
- Require human review for high-impact or low-confidence outputs.
- Never let model output grant itself permissions.
- Do not execute consequential actions solely because a model proposed them.

## 5. Privacy and logging

Minimize personal data sent to providers. Review provider retention, training, regional processing, subprocessors, and contractual terms. Do not log raw prompts or document contents by default. Store operational metadata and redacted traces where possible.

## 6. Cost and quotas

Measure cost per task, document page, assessment, learner, and plan. Enforce server-side budgets and quotas. Use caching only when user-specific data, freshness, permissions, and content rights are handled correctly. Provide predictable degradation when limits are reached.

## 7. Evaluation and release

Maintain versioned evaluations for extraction accuracy, answer correctness, question quality, feedback usefulness, plan quality, safety, latency, and cost. Every prompt/model/routing change that can affect users must pass regression evaluation and be observable after rollout.

## 8. Assistant action permissions

Separate suggestion from execution. Each action has a declared permission, scope, confirmation policy, idempotency behavior, audit record, and rollback/compensation strategy where possible. The Assistant must disclose what it changed and why.
