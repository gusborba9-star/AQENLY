# Delivery governance and definition of done

## 1. Work item contract

Every meaningful feature or change must have:
- user problem and measurable outcome;
- scope and explicit non-goals;
- affected Workspace(s) and shared domains;
- dependencies and data migrations;
- authorization/privacy/content-rights impact;
- normal, empty, error, retry, and edge-case flows;
- acceptance criteria and test evidence;
- observability and cost implications;
- documentation and rollback/recovery plan.

## 2. Definition of ready

Work is Ready only when:
- problem and user journey are understood;
- domain owner and source of truth are identified;
- dependencies and unresolved decisions are visible;
- acceptance criteria are testable;
- security/privacy and rights risks are assessed;
- design and API/data contracts are sufficiently stable.

## 3. Definition of done

A feature is Done only when:
- implementation matches approved specification;
- unit, integration, end-to-end, regression, and authorization tests appropriate to risk pass;
- failures, retries, idempotency, and concurrency are handled;
- responsive and accessibility checks pass;
- telemetry and error reporting exist;
- AI/content quality gates pass where applicable;
- cost/quotas are measured and enforced;
- documentation, changelog, and operational notes are updated;
- independent gap audit is completed;
- acceptance evidence is linked to the work item/PR.

A route, mockup, schema, or successful happy-path test alone is not completion.

## 4. Change control

- Use short-lived feature branches and focused pull requests.
- Never commit directly to main for substantive work.
- Separate documentation, application code, migrations, and infrastructure changes where practical.
- Require review for security, data model, billing, and AI behavior changes.
- Use additive/expand-contract migrations where feasible.
- Do not deploy, migrate production, enable paid services, or rotate/modify external credentials without explicit authorization.
- Record decisions in ADRs and update Blueprint/Roadmap only when strategic scope changes.

## 5. Verification evidence

A PR description should state:
- objective and scope;
- implementation summary;
- files/domains changed;
- tests run and results;
- security/privacy/rights assessment;
- migration and deployment impact;
- known limitations;
- rollback plan;
- screenshots or traces for user-visible flows when relevant.

## 6. Release progression

Use environments with explicit data boundaries. Local/CI must not accidentally connect to production. Promotion requires a known commit SHA, passing checks, migration review, backup/recovery readiness, and explicit release authorization.

## 7. Status vocabulary

Proposed → Ready → In progress → Blocked → Validated → Released, with Deferred/Rejected for decisions. "Validated" requires evidence; "Released" requires a confirmed deployment and post-release check.
