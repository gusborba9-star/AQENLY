# Security, privacy, and trust baseline

This document is a design baseline, not a legal opinion or a completed compliance assessment.

## Data classification

At minimum, classify:
- public information and public source metadata;
- internal product and operational metadata;
- personal learner data and learning history;
- sensitive content that may appear in user-uploaded documents;
- credentials, tokens, secrets, and payment/security data.

Collect only what is necessary for defined purposes. Learner uploads and responses are private by default.

## Required controls

- authentication and least-privilege authorization;
- strict user/tenant isolation with automated negative authorization tests;
- secure upload validation, malware scanning strategy, size/type limits, and isolated processing;
- short-lived signed access to private objects;
- secret management outside source control;
- rate limits, abuse controls, and quota enforcement;
- audit events for sensitive access and consequential actions;
- encryption in transit and at rest through validated infrastructure;
- backup, restore drills, retention, and deletion workflows;
- monitoring, alerting, incident response, and vulnerability management;
- dependency and supply-chain review.

## Privacy and LGPD

Before launch, map data, purposes, legal bases, retention, processors, international transfers, data-subject rights, and incident processes. Define age policy and protections for minors before accepting their data. Obtain qualified legal review for product-specific obligations.

Shared intelligence must not expose identifiable learner data. Aggregation requires a lawful basis and technical safeguards against re-identification.

## Public repository rules

Never commit:
- API keys, tokens, passwords, private keys, or connection strings;
- .env files containing real values;
- personal learner data, uploaded documents, or production exports;
- private incident reports or sensitive infrastructure details;
- third-party materials without rights to redistribute.

Use placeholders in examples and keep local secrets in ignored files or approved secret stores.
