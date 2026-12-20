# AQENLY Initial Risk Register

**Status:** initial qualitative register; owners and residual ratings must be assigned before launch.

| ID | Risk | Impact | Initial mitigation / gate |
|---|---|---|---|
| R-01 | Five Workspaces create excessive breadth and shallow workflows | High | One shared core; explicit end-to-end acceptance per Workspace; no decorative completion |
| R-02 | Mastery/readiness scores imply more certainty than evidence supports | High | Transparent baseline, uncertainty, calibration, conservative release gate |
| R-03 | Copyright or source terms prohibit commercial collection/use | Critical | Source registry, rights review, no unclear ingestion/redistribution |
| R-04 | Public repository exposes implementation or operational details | High | No secrets/data; review public commits; private sensitive material; define IP disclosure policy |
| R-05 | Learner or institutional data crosses authorization boundaries | Critical | Threat model, tenant matrix, RLS/equivalent, negative tests, security review |
| R-06 | Minors use product without adequate age and privacy controls | Critical | Define age policy, legal basis, guardian/educator roles and safeguards before onboarding minors |
| R-07 | AI produces incorrect questions, explanations, or extracted requirements | High | Provenance, schema validation, evaluations, human review by risk |
| R-08 | AI costs exceed subscription economics | High | Task-level metering, quotas, model routing, budgets, contribution-margin gates |
| R-09 | Regulatory or notice data becomes stale | High | Source freshness, official verification, stale-state behavior, alerting |
| R-10 | Cross-Workspace concept mapping falsely transfers mastery | High | Versioned mappings, equivalence types, confidence, fresh diagnostics |
| R-11 | Product scope expands before demand is validated | High | Prioritization by learner outcome, staged depth, evidence gates |
| R-12 | Vendor lock-in or operational complexity impairs delivery | Medium/High | Modular boundaries, portability review, avoid premature microservices |
| R-13 | Weak item quality undermines diagnostics and mastery | High | Question lifecycle, provenance, calibration, reporting and correction |
| R-14 | Plans overfit to estimated study time or unrealistic schedules | Medium/High | Feasibility checks, learner feedback, scenario disclosure |
| R-15 | Public launch lacks recovery, monitoring, or incident readiness | Critical | Release gate for backups, restore drills, observability, incident runbooks |
| R-16 | Selected AI provider terms prohibit or constrain use in a platform likely to be accessed by minors | Critical | Provider-by-provider age/use eligibility review; written approval for ambiguous terms; enforce route deny rules; complete minor-safety and Brazilian legal review before processing learner data |
| R-17 | AQENLY's likely access by children/adolescents triggers ECA Digital and LGPD obligations not reflected in product design | Critical | Feature-by-feature legal applicability matrix; privacy-by-default; age assurance minimization; guardian controls; AI safety review/disable controls; reporting/escalation; qualified Brazilian counsel sign-off before minor onboarding |
| R-18 | OpenRouter or a selected model/provider endpoint is contractually ineligible for AQENLY's downstream minor-facing education product or data classes | Critical | Obtain written OpenRouter clarification and DPA; evaluate each downstream provider/model/endpoint and its terms; maintain route-level default-deny allowlist; do not send confidential/minor data before approval |

## Required follow-up

Before production:
- assign an accountable owner to every Critical/High risk;
- record likelihood, impact, inherent and residual ratings;
- identify early-warning indicators;
- link mitigations to roadmap items and acceptance evidence;
- review after architecture, legal, and threat-model assessments.


## AQENLY Library risks to track

| Risk | Impact | Required mitigation / evidence |
|---|---|---|
| Unclear or insufficient content rights | Copyright claims, takedowns, forced disablement, commercial exposure | Operation-specific rights register; written license evidence; legal review; fail-closed permissions |
| Bulk redistribution or shared accounts | Loss of content value, license breach, publisher distrust | Protected delivery, short-lived scoped tokens, individualized watermarking, server-side entitlement, abuse monitoring and incident workflow |
| Overly restrictive reader controls | Reading friction, accessibility failures, churn | User testing, accessible reader, proportional thresholds, avoid intrusive device fingerprinting |
| False confidence in DRM | Residual copying and legal exposure | Explicitly document screenshot/photography limits; do not promise absolute prevention; test scalable extraction controls |
| Derivatives outlive source rights | Unauthorized continued use in AI/search/materials | Asset-to-derivative lineage, expiry/revocation propagation, cache/index invalidation, audit |
| Private uploads leak into shared contexts | Privacy and copyright violations | Private-by-default isolation; cross-user/tenant negative tests; no shared reuse without separate authorization |
| AI processing exceeds license scope | Provider/legal exposure | Per-operation permission checks and provider/cohort eligibility gate; disable unauthorized AI features |
