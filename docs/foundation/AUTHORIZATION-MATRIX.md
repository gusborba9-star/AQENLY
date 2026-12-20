# Resource Authorization Matrix

**Status:** policy contract for design and testing; not implemented access control or legal approval.

## 1. Decision model

Every access decision evaluates:

`principal + action + resource + owner + scope + relationship + grant + purpose + state`

Default is deny. A successful login, matching email, Workspace membership, cohort enrollment, or possession of an object ID is never sufficient by itself.

Actions are distinct: discover, read, create, update, delete, export, share, administer, and execute. Permission to read a resource does not imply permission to export, share, or administer it.

## 2. Actors

- **Anonymous visitor:** no authenticated identity.
- **Learner owner:** authenticated owner of a private learner profile/resource.
- **Invited collaborator:** person with an explicit, limited resource grant.
- **Educator:** institutional member assigned to a cohort/learner and approved data scope.
- **Institution administrator:** manages organization configuration and memberships, not automatically private learner content.
- **Guardian:** verified relationship with narrowly defined, age-appropriate access.
- **Support operator:** time-bound, reason-coded exceptional access; no standing unrestricted access.
- **System worker:** non-human principal restricted to a named job, resource scope, and service purpose.
- **Public publisher:** authorized actor publishing reviewed public content.
- **Commercial service:** billing integration with access only to required payment/entitlement references.

## 3. Baseline authorization matrix

Legend: **Own** = own private resource; **Grant** = only explicit scoped grant; **Assigned** = assigned learner/cohort and approved categories; **Org** = organization configuration only; **Job** = scoped service task; **No** = denied by default.

| Resource class | Anonymous | Learner owner | Collaborator | Educator | Org admin | Guardian | Support | Worker |
|---|---|---|---|---|---|---|---|---|
| Public opportunity/source metadata | Read published | Read | Read | Read | Read | Read | Read | Job |
| Private goal and plan | No | Own | Grant | Assigned summary only | No | Grant/approved summary | Break-glass only | Job |
| Learner responses and attempts | No | Own | No unless explicit | Assigned + approved scope | No | Age/purpose-limited grant | Break-glass only | Job |
| Mastery/evidence/readiness | No | Own | Grant | Assigned + approved scope | Aggregate only by default | Age/purpose-limited grant | Break-glass only | Job |
| Private uploaded documents | No | Own | Grant per document | Assigned only if shared | No | Explicit grant | Break-glass only | Job |
| Private conversations/Assistant history | No | Own | No by default | No by default | No | No by default | Break-glass only | Job with minimized context |
| Organization settings | No | No | No | Limited delegated settings | Org | No | Break-glass only | Job |
| Memberships and cohort rosters | No | Own membership view | No | Assigned cohort | Org | No | Break-glass only | Job |
| Canonical reviewed learning content | Read published | Read | Read | Read | Read | Read | Read | Job |
| Draft/review queue content | No | Submit/report | Submit/report | Assigned reviewer | Only if separately assigned | No | Break-glass only | Job |
| Subscription and usage details | No | Own billing view | No | No | Org billing only if payer | No | Limited support fields | Job |
| Payment credentials | No | Provider-hosted flow only | No | No | Provider-hosted flow only | No | No | No |
| Audit/security records | No | Own security activity where exposed | No | No | Org-scoped administrative events | No | Need-to-know | Job-scoped |

This matrix is intentionally conservative. A cell marked Grant, Assigned, or Job is not a blanket allow; the conditions below are mandatory.

## 4. Conditional access rules

### 4.1 Learner ownership
- Resolve the learner profile and resource owner from trusted server-side records.
- Reject client-supplied owner or tenant identifiers unless independently verified against the authenticated principal and active relationship.
- Owner access remains subject to resource state, legal restrictions, and account status.
- A learner cannot access another learner's private data by guessing, changing, or replaying identifiers.

### 4.2 Collaborator grants
A grant must specify grantor, grantee, resource or resource category, allowed actions, purpose, start/expiry, revocation state, and audit provenance. Default scope is read-only and narrow. A grant to a report does not grant access to underlying answers, documents, or conversations.

### 4.3 Educators and institutions
- Educator access requires active membership plus explicit assignment to the learner/cohort and approved data categories.
- Organization administrators may manage organization settings and memberships but do not inherit private learner access.
- Enrollment does not automatically expose all learner history.
- Institution-level analytics must be aggregated with minimum cohort thresholds and re-identification safeguards; threshold values require privacy review.
- Removing a membership or assignment revokes all dependent grants.

### 4.4 Guardians and minors
Guardian access requires a verified relationship and a defined legal/purpose basis. Access must be age-appropriate, transparent, revocable where applicable, and limited to approved categories. Private conversations and unrelated personal records are excluded by default. Exact rules require legal review before supporting minors.

### 4.5 Support and break-glass
- No standing support access to learner content.
- Exceptional access requires authorized role, incident/ticket reference, reason, scope, expiry, and immutable audit event.
- Notify the user where lawful and safe; any exception must be documented.
- Emergency access is reviewed after use and automatically expires.
- Support must not retrieve raw payment credentials or unrelated conversation content.

### 4.6 System workers
Each job receives a service identity, task type, resource allowlist, tenant/owner scope, expiry, and correlation ID. Workers must not accept arbitrary tenant scope from a message payload without resolving it against canonical state. Elevated service credentials must never be exposed to clients or reused as unrestricted worker identity.

## 5. Required enforcement surfaces

The same policy must be enforced consistently across:
- database reads and writes;
- object storage and signed URL issuance;
- search indexes, vector stores and reranking;
- caches and CDN/private responses;
- background jobs and event consumers;
- exports, reports and analytics;
- AI context construction and tool execution;
- notifications and deep links;
- support and administrative consoles.

A result hidden in the UI but retrievable through an API, search result, cache, export, or signed URL is an authorization failure.

## 6. Mandatory negative and lifecycle tests

1. User A cannot read, update, delete, export, or share User B's private goal, plan, response, document, report, or conversation by changing an identifier.
2. A member of Organization A cannot access Organization B resources, even with a valid session and guessed IDs.
3. An organization administrator cannot read private learner answers or conversations without a separate explicit grant.
4. An educator cannot access an unassigned learner or unapproved data category.
5. A collaborator cannot expand a report grant into access to source documents or underlying evidence.
6. A revoked grant stops working for direct API, cached, search, export, and signed-URL paths within the approved revocation window.
7. A removed/suspended member loses organization access and cannot reuse old sessions or invitation links.
8. A guardian cannot access excluded private conversations or unrelated records.
9. A worker cannot widen scope by altering job payload tenant, owner, object, or operation fields.
10. Search/vector retrieval returns no cross-principal or cross-tenant snippets, counts, metadata, or existence signals.
11. AI tools cannot invoke actions beyond the user's effective permissions; prompt content cannot grant authority.
12. Export jobs re-check authorization at execution time, not only request time.
13. Support access expires and is fully attributable to an approved incident.
14. Account deletion, organization departure, ownership transfer, and retention hold preserve intended access and audit behavior.
15. Anonymous access cannot enumerate unpublished opportunities, private files, learner identities, or internal identifiers.

## 7. Test design requirements

For each protected resource type, test a policy matrix across:
- principal state: anonymous, active, suspended, deleted;
- ownership: self, other user, same organization, different organization, unowned/system;
- relationship: none, active membership, inactive membership, assigned, unassigned, explicit grant, revoked grant;
- action: read, create, update, delete, export, share, administer, execute;
- resource state: draft, published, archived, deleted, under legal hold;
- access path: API, database, storage, search, cache, worker, AI, export.

Use generated identities and synthetic records. Tests must assert both allowed and denied outcomes and must not rely only on UI-level checks.

## 8. Implementation gate

Before schema or application authorization code:
- map every logical entity to owner, scope, classification, and policy;
- choose the authorization enforcement strategy and threat-model it;
- define revocation latency and cache invalidation semantics;
- decide institutional and guardian launch scope;
- specify worker identity and delegation model;
- define data export, deletion, legal hold, and audit retention;
- design automated negative tests for every protected data surface.

This document is not evidence that any control currently exists. Do not claim compliance until implementation and independent tests pass.
