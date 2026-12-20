# AQENLY Threat Model

**Status:** initial threat model. Requires technical review, implementation-specific refinement, and periodic reassessment.

## 1. Scope and assumptions

Protect learner accounts, personal and institutional learning data, documents, assessments, source credentials, AI interactions, billing entitlements, and operational infrastructure across web/mobile clients, APIs, storage, search, background jobs, external model providers, and integrations.

Assume attackers may be unauthenticated, authenticated malicious users, compromised accounts, abusive institutional users, malicious document authors, compromised vendors, or insiders with excessive access. Public source content and user uploads are untrusted.

## 2. Assets and security objectives

| Asset | Primary security objective |
|---|---|
| Account credentials and sessions | Confidentiality, integrity, revocation |
| Learner responses, goals, history, conversations | Strict confidentiality and controlled sharing |
| Institutional rosters and reports | Tenant isolation and least privilege |
| Documents, extracted text, embeddings | Confidentiality, integrity, deletion propagation |
| Official source snapshots and requirements | Integrity, provenance, availability |
| Assessment items, answer keys, scoring rules | Integrity, controlled exposure, anti-abuse |
| AI prompts, outputs, tool actions | Data minimization, authorization, auditability |
| Entitlements and usage balances | Integrity, fraud resistance, idempotency |
| Secrets and provider credentials | Confidentiality, rotation, least privilege |
| Audit and security events | Integrity, restricted access, retention |

## 3. Trust boundaries

1. Browser/mobile client ↔ application/API.
2. Authenticated user ↔ organization/tenant scope.
3. Application ↔ relational database.
4. Application ↔ object storage and signed URLs.
5. Application ↔ queues/workers and scheduled jobs.
6. Application ↔ search/vector indexes and caches.
7. Application ↔ external model providers and tools.
8. Source collectors ↔ public/third-party websites.
9. Production ↔ preview/development/CI.
10. Support/admin operators ↔ customer data.
11. Payment provider ↔ entitlement and billing events.

Each boundary needs authentication, authorization, validation, logging, rate limits, and failure behavior appropriate to its risk.

## 4. Threat scenarios and required controls

### T-01 Cross-learner or cross-tenant access
**Abuse:** change object IDs, tenant IDs, search filters, or API parameters to access another learner or institution.

**Controls:** deny-by-default server authorization; scoped queries; database RLS or equivalent; derive tenant context from trusted membership; negative tests for read/write/delete/export/search; cache isolation.

### T-02 Document and prompt injection
**Abuse:** uploaded PDF, website, OCR text, or retrieved content contains instructions intended to override system policy, reveal secrets, or invoke tools.

**Controls:** treat all content as data, never authority; isolate extraction from action-capable agents; delimit and label untrusted content; allowlist tools and arguments; prohibit secrets in model context; require authorization and confirmation independent of model output; test adversarial corpora.

### T-03 Malicious or malformed files
**Abuse:** parser exploit, decompression bomb, oversized file, embedded payload, polyglot file, or malicious macro.

**Controls:** quarantine, MIME signature verification, size/page/ratio limits, malware scanning, sandboxed parsing, no macro execution, timeouts, resource quotas, parser patching, safe failure and deletion.

### T-04 Signed URL leakage
**Abuse:** private document URL is copied, logged, or reused by an unintended recipient.

**Controls:** short expiry, object-scope checks before issuance, no public buckets for private content, avoid URL logging/referrer leakage, revoke/rotate where supported, test expiry and cross-tenant access.

### T-05 Search/vector leakage
**Abuse:** retrieval returns chunks from another user/tenant or from content whose rights expired.

**Controls:** tenant and ACL filters before retrieval, metadata parity with primary store, deletion propagation, cache-key scope, retrieval authorization tests, source rights checks.

### T-06 Background job privilege escalation
**Abuse:** worker trusts user-supplied tenant/resource IDs or uses broad service credentials to access unrelated records.

**Controls:** scoped job payload, server-created authorization context, least-privilege service identities, idempotency, job ownership checks, audit, isolated queues where needed.

### T-07 AI data exfiltration or unsafe action
**Abuse:** model is induced to reveal context, call an unauthorized tool, change a plan, share content, or spend credits.

**Controls:** task-specific context minimization, tool allowlists, explicit permissions, confirmation for consequential actions, budget checks outside model, audit, reversible actions, red-team tests.

### T-08 Account takeover and recovery abuse
**Abuse:** credential stuffing, weak recovery, session theft, email change takeover.

**Controls:** rate limits, MFA options, secure recovery, session revocation, anomaly detection proportionate to privacy, secure cookies/tokens, notification of sensitive account changes.

### T-09 Entitlement and payment manipulation
**Abuse:** replay webhooks, forge usage events, race concurrent requests, or exploit client-side plan checks.

**Controls:** signed provider event verification, idempotency keys, server-side entitlement checks, immutable usage ledger, concurrency tests, reconciliation, no client-trusted balance.

### T-10 Content and answer-key tampering
**Abuse:** alter official source facts, answer keys, scoring, or item provenance.

**Controls:** immutable source versions, reviewer workflow, separation of author/reviewer for high-impact content, audit, integrity hashes, correction notices, rollback to prior validated version.

### T-11 Public repository and CI compromise
**Abuse:** secrets or personal data committed; malicious dependency/action or workflow exfiltrates secrets.

**Controls:** repository visibility policy, secret scanning, minimal workflow permissions, pinned actions where feasible, dependency review, protected main, no production secrets in PR workflows, artifact retention review.

### T-12 Insider/support overreach
**Abuse:** support or institutional staff access private learner content outside assigned purpose.

**Controls:** scoped roles, just-in-time access, reason codes, approval for sensitive access, time limits, immutable audit, periodic access review, customer-visible transparency where appropriate.

### T-13 Minor-user privacy and profiling
**Abuse:** inappropriate data collection, profiling, exposure, or contact.

**Controls:** age-appropriate design and notices, data minimization, guardian/educator legal model, restricted profiling/ads, safeguarding and escalation policy, retention controls, launch cohort gating.

### T-14 Availability and abuse
**Abuse:** automated scraping, denial of service, costly AI loops, upload floods, notification spam.

**Controls:** per-user/IP/tenant rate limits, quotas, request budgets, concurrency limits, backpressure, abuse monitoring, circuit breakers, queue controls, graceful degradation.

## 5. Security requirements before implementation

- Data-flow diagram for every sensitive category.
- Threat-to-control mapping with owner and test evidence.
- Authorization matrix for all resource/action pairs.
- Secret inventory and rotation/revocation procedure.
- Secure file-processing architecture and adversarial test corpus.
- AI prompt-injection and tool-abuse evaluation suite.
- Search/vector/cache isolation and deletion test plan.
- Account recovery and session lifecycle design.
- Incident response, breach assessment, and notification runbook.
- Backup encryption, restore testing, and access controls.
- Production/preview/CI separation and deployment permissions.
- Dependency and CI supply-chain controls.

## 6. Security testing strategy

Test positive and negative authorization paths for every entity and action. Include IDOR/BOLA, cross-tenant search, expired signed URLs, deleted document retrieval, race conditions, replayed payment events, prompt injection, malicious files, SSRF-like URL ingestion, webhook spoofing, quota bypass, and support-role misuse.

Use synthetic data in CI and preview. Do not use production learner data for test fixtures.

## 7. Residual risk and release gate

A threat model is not a certification. Before launch, assign likelihood/impact, owner, mitigation, verification evidence, and residual risk for each relevant threat. Any unresolved critical cross-tenant exposure, secret compromise, unsafe file execution, or unauthorized consequential AI action blocks release.

### T-15 Protected-content redistribution and bulk extraction
**Abuse:** an entitled user shares an original file or durable URL, automates page/segment requests, shares credentials, or redistributes a large collection to unauthorized recipients.

**Controls:** private storage; no durable public original-file URL; server-side entitlement and rights checks for every delivery; short-lived scoped tokens; page/segment rate and concurrency limits; individualized privacy-preserving watermark; anomaly detection with graduated response; restricted audit and incident workflow; takedown/revocation support; negative tests for guessed IDs, token replay, direct API access, and cross-account access. Do not rely on hiding a download button.

**Residual risk:** a user can photograph, screenshot, record, or manually reproduce content already rendered on their device. The product must not promise absolute prevention. Prioritize scalable redistribution and bulk extraction while preserving normal reading.

### T-16 Rights misuse and unauthorized derivative processing
**Abuse:** AQENLY displays, OCRs, indexes, sends to an AI provider, summarizes, translates, or generates exercises from content without the corresponding license/authorization; expired or revoked rights remain usable in caches or derivatives.

**Controls:** rights metadata with operation-specific permissions and effective dates; preflight authorization for display and every derivative operation; provider/cohort eligibility checks; source/version lineage; cache/index/embedding deletion or invalidation on revocation; license expiry jobs and audit; human/legal review for ambiguous rights; separate user-uploaded/private content path. A public URL or user upload is not proof of commercial redistribution permission.

**Release tests:** entitlement expiry, license expiry/revocation, takedown propagation, derivative disabling, cache/index invalidation, watermark traceability, and private-upload isolation.