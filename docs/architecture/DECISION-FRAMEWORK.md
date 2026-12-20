# Architecture decision framework

**Status:** decision process; no final technology selection implied.

## 1. Decision principles

Choose the simplest architecture that meets validated product, security, reliability, and scale requirements. Familiarity is useful but not sufficient evidence. Vendor features must be compared with portability, operating cost, failure modes, and exit cost.

## 2. Evaluation dimensions

Score each viable option against:
- functional fit and domain boundary support;
- authorization and tenant isolation;
- data portability and export;
- local/CI reproducibility;
- reliability, backup, restore, and regional resilience;
- performance under representative workloads;
- operational burden and debugging;
- ecosystem maturity and security posture;
- vendor lock-in and exit complexity;
- direct and indirect cost;
- team capability and delivery speed.

Record weights and rationale before comparing vendors. A weighted score must not conceal a critical security or legal blocker.

## 3. Required architecture decisions

Create an ADR before finalizing:
1. application framework and rendering strategy;
2. database, tenancy model, and authorization enforcement;
3. object storage and secure document processing;
4. asynchronous jobs, queues, retries, and idempotency;
5. search, retrieval, and embedding strategy;
6. AI orchestration, model routing, and provider data terms;
7. authentication, account recovery, and institutional identity;
8. payments, entitlements, and usage metering;
9. analytics, telemetry, and privacy-safe observability;
10. deployment topology, environments, secrets, backups, and recovery.

## 4. Workload assumptions to measure

Model individual and institutional usage separately:
- active learners and concurrent sessions;
- questions/responses per learner;
- document uploads, page counts, and OCR mix;
- AI requests by task and context size;
- peak periods around exams and deadlines;
- search and retrieval volume;
- storage growth and retention;
- export/deletion volume;
- support and moderation demand.

Do not select infrastructure from an arbitrary user-count target alone.

## 5. Cost model

Estimate and then measure cost per:
- active learner/month;
- diagnostic and full simulation;
- generated and reviewed question;
- document/page processed;
- Assistant task and successful learner outcome;
- storage GB-month and egress;
- search/retrieval operation;
- notification and payment transaction.

Include retries, failed jobs, observability, backups, support, and provider minimums. Report gross margin by plan and usage cohort, not only average model token cost.

## 6. Environment and release boundaries

Local and CI environments must use isolated synthetic data. Preview must not accidentally access production learner data. Production secrets must never be copied to development. Migrations require review, reproducible tests, backup/recovery strategy, and explicit release authorization.

## 7. ADR format

Each decision record includes context, problem, options, evaluation criteria, evidence, decision, consequences, security/privacy/cost implications, reversibility, owner, and review trigger. Revisit decisions when assumptions change.