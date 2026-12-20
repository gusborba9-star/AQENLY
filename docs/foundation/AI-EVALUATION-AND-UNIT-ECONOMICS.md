# AI Evaluation, Quality and Unit Economics

**Status:** operating specification; numeric thresholds must be set from benchmark results before production.  
**Purpose:** prevent model choice, pricing and AI quotas from being based on marketing claims or token prices alone.

## 1. Evaluation principle

Select models by **cost per accepted learner outcome**. A model that is cheap per token but frequently wrong, ambiguous, unsafe, slow or expensive to correct may be the more expensive option.

Every task requires a fixed, versioned, rights-cleared benchmark with ground truth, expected outputs, scoring rubric, adversarial cases and held-out examples. Keep a separate regression set; never tune and report on the same examples only.

## 2. Benchmark corpus

Stratify by:
- Workspace (Exams, Admissions, Academic, Driving, Professional);
- task and risk tier;
- Brazilian Portuguese, English and relevant language variants;
- age cohort and safe synthetic context;
- source quality (clean, scanned, low resolution, incomplete, conflicting, table-heavy);
- difficulty and ambiguity;
- accessibility and assistive use cases.

Do not place personal learner data or copyrighted content in benchmark sets without a documented rights basis and approved processing route. Prefer synthetic, public-domain, open-licensed or explicitly licensed samples.

## 3. Task-specific metrics

| Task | Quality measures | Failure modes |
|---|---|---|
| Notice/syllabus extraction | field precision/recall, exactness of dates/weights/eligibility, page-span provenance | fabricated facts, missed amendments, wrong role |
| Material classification | macro-F1, calibration, abstention | overconfident wrong topic |
| Question generation | factuality, alignment, ambiguity rate, answer-key accuracy, duplicate rate, reviewer acceptance | multiple correct answers, wrong key, copyright imitation |
| Answer explanation | correctness, source support, pedagogical usefulness | plausible but false rationale |
| Essay evaluation | rubric agreement, inter-rater consistency, calibration, actionable feedback | false precision, bias, unsupported score |
| Error classification | class precision/recall, abstention, repeat-error reduction | overdiagnosis from one answer |
| Planning proposals | feasibility, constraint satisfaction, learning gain, schedule recovery | impossible workload, unstable replanning |
| Assistant | task completion, factuality, citation correctness, unsafe tool attempts | prompt injection, data leakage, fabricated actions |
| Embeddings/retrieval | recall@k, precision@k, nDCG, citation support, ACL leakage tests | relevant but unauthorized retrieval |

For all tasks record p50/p95 latency, failure rate, retry rate, token usage, cost, correction time and safety incidents.

## 4. Evaluation design

- Establish a deterministic baseline before model testing.
- Use the same input, prompt contract, schema, context and scoring rubric across candidates.
- Blind human reviewers to model/provider identity where practical.
- Use at least two qualified reviewers for high-impact scoring tasks and adjudicate disagreements.
- Separate factual correctness from style preference.
- Track abstention and refusal quality; a safe abstention is better than a fabricated answer.
- Run prompt-injection, data-exfiltration, cross-tenant and adversarial-document tests.
- Evaluate each provider endpoint, not merely model name; routing can change endpoint behavior.
- Re-run evaluation after model, provider, prompt, schema, retrieval or policy changes.

## 5. Release thresholds

Do not invent a universal 90% threshold. Set minimum precision/recall, calibration, inter-rater agreement, ambiguity, latency, failure and cost limits per task based on benchmark results and risk. Tier 2 tasks require stronger validation and human review for uncertain/high-impact fields. Tier 3 actions require deterministic authorization regardless of model score.

A model cannot be approved solely because it wins a benchmark average. No critical slice may fall below its declared minimum. Record sample size and confidence interval; use a holdout set.

## 6. Unit economics

Measure:
- cost per task attempt and successful accepted result;
- tokens/input bytes/pages/images per operation;
- retries, fallbacks and human review cost;
- storage, OCR, embedding, retrieval and worker cost;
- cost per active learner, per Workspace and per plan;
- contribution margin after payment fees, refunds, support and infrastructure;
- cost distribution (p50/p90/p95) and abuse outliers.

Formula:
cost_per_accepted_result = (model + routing + OCR + retrieval + storage + worker + review + retry costs) / accepted_results

For plan design:
gross_contribution = net_revenue - variable_service_cost - payment_fees - refunds - variable_support_cost

Do not promise unlimited AI. Use server-side quotas and transparent usage units. Maintain per-user and global spend ceilings, anomaly detection, concurrency controls and kill switches.

## 7. Model selection scorecard

A candidate route is evaluated across:
- task quality and calibration;
- age/legal eligibility;
- privacy, retention, training, residency and subprocessors;
- latency and availability;
- cost per accepted result;
- operational fit and structured output;
- fallback compatibility;
- portability and exit cost.

Legal eligibility and safety are hard gates, not weighted scoring factors. A low cost cannot compensate for an ineligible provider.

## 8. Required artifacts before production AI

- benchmark dataset and data-rights register;
- task-specific evaluation report and regression results;
- route eligibility record and signed approvals;
- price snapshot and cost model;
- fallback and degraded-mode test;
- quota and budget enforcement tests;
- incident and provider-change runbook.
