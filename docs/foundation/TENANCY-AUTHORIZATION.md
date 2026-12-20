# Tenancy, identity, and authorization specification

**Status:** design baseline; physical schema and policy implementation are not selected.

## 1. Core distinction

Authentication answers who is signed in. Authorization answers what that identity may do, to which resource, in which context, and under what conditions. A valid session must never imply access to every record associated with an email, institution, or Workspace.

AQENLY must support individual learners at launch and preserve a path to institutional contexts without forcing all individual users into an organization.

## 2. Conceptual actors and scopes

- **Person/account:** authenticated principal and personal settings.
- **Learner profile:** learning identity, preferences, goals, and personal evidence.
- **Institution/organization:** legal or operational entity that owns an institutional workspace.
- **Membership:** explicit, revocable relationship between a person and an organization.
- **Workspace context:** Exams, Admissions, Academic, Driving, or Professional context; not an authorization boundary by itself.
- **Goal:** learner-owned or institution-assigned objective with explicit ownership and sharing policy.
- **Resource:** document, answer, assessment, plan, report, conversation, or other protected object.

A person may have a private learner profile and memberships in multiple organizations. Institutional membership must not silently expose personal learning history.

## 3. Ownership and sharing rules

Every persisted resource must have:
- immutable resource identifier;
- owner principal or owning organization;
- tenant/scope identifier where applicable;
- classification and sensitivity;
- explicit sharing mode;
- creation and update provenance;
- retention/deletion policy;
- authorization policy reference.

Default sharing is private to the creating learner. Sharing with a teacher, guardian, coach, or institution requires a defined relationship, purpose, scope, and revocation behavior. Public resources must be intentionally published and reviewed.

## 4. Authorization decision

Evaluate access using all relevant dimensions:
1. authenticated principal;
2. resource owner and tenant;
3. active membership and membership status;
4. role and scoped permissions;
5. resource sharing grant;
6. action (read, create, update, delete, export, share, administer);
7. purpose and contextual restrictions;
8. resource state and retention status.

Deny by default. Never rely on hidden UI controls as authorization.

## 5. Role model

Do not implement one global role string. Use scoped roles and explicit permissions.

Candidate individual permissions: manage own profile, goals, materials, responses, plans, exports, and consent.

Candidate institutional roles (to validate): owner, administrator, educator/instructor, evaluator, learner, guardian, auditor/support. Each role must map to least-privilege actions and may be constrained by class, cohort, course, or assigned learner.

Support personnel access must be time-bound, reason-coded, auditable, and restricted; no routine unrestricted access to learner content.

## 6. Mandatory negative tests

- User A cannot read, update, delete, export, or infer User B's private resources by changing IDs.
- Organization A cannot access Organization B's data.
- Removed/suspended members lose access immediately or within a defined, tested revocation window.
- A teacher sees only assigned cohorts/learners and only approved data categories.
- Guardian access does not automatically include all private conversations or unrelated records.
- An institution cannot access a learner's personal goals merely because the learner joined a class.
- Signed file URLs expire and cannot be reused outside intended scope.
- Background jobs execute with scoped service identity and cannot widen access.
- Search, vector retrieval, analytics, exports, caches, and logs enforce the same isolation as primary database reads.
- Account deletion, membership removal, and resource transfer preserve audit and retention rules without leaving orphaned access.

## 7. Implementation constraints

- Authorization must be enforced server-side and, where supported, at the data layer.
- If row-level security is used, test policies as real user roles, including anonymous, authenticated, service, and cross-tenant cases.
- Never expose service-role credentials to clients.
- Avoid client-supplied tenant IDs as trusted authority; derive or validate scope from authenticated membership.
- Treat object storage, search indexes, embeddings, exports, and asynchronous workers as separate authorization surfaces.
- Cache keys must include principal/tenant and policy-relevant scope.
- Use short-lived signed URLs and verify object ownership before issuing them.

## 8. Decisions still required

- Individual-only launch vs limited institution pilot.
- Whether organizations are tenants, billing entities, or both.
- Membership invitation and domain-verification rules.
- Guardian/minor relationship model.
- Support access and emergency access procedure.
- Retention and deletion behavior for shared institutional evidence.
- Legal basis and controller/processor roles for each B2B workflow.

These decisions require workflow mapping, threat modeling, and legal review before schema or policy implementation.