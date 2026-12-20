# Identity, Learner, Guardian and Institution Operating Model

**Status:** product and authorization contract; legal applicability and age-assurance method remain subject to qualified Brazilian counsel.  
**Scope:** individual launch with safe extension to institutional contexts.

## 1. Core identity distinction

An account is an authentication principal, not automatically a learner, guardian, organization, student record or billing owner.

Model separately:
- **Account:** credentials, login methods, security state and account recovery.
- **Person:** the real-world individual represented by an account or managed learner profile.
- **Learner profile:** learning history, goals, documents, assessments, evidence and preferences.
- **Guardian relationship:** a scoped, verifiable and revocable relationship with a learner, subject to applicable law and age/capacity.
- **Educator relationship:** a scoped instructional grant, not ownership of a learner's personal account.
- **Institution:** legal/organizational context, memberships, policies and delegated administration.
- **Billing customer:** payer and subscription/entitlement owner; may differ from learner.

One account may manage multiple learner profiles where legally appropriate. A learner may participate in personal and institutional contexts without merging private data by default.

## 2. Role and access principles

Roles are contextual and do not imply global access:
- learner;
- guardian;
- educator;
- institution administrator;
- organization owner;
- support operator with time-limited break-glass grant;
- platform administrator;
- background worker/service identity.

No role grants blanket access to all learner data. Every grant is scoped by learner, institution, purpose, resource, action, duration and policy version.

## 3. Default visibility

Private by default:
- documents and uploads;
- notes, drafts and conversations;
- answers and attempts;
- plans and schedule;
- error notebook;
- mastery estimates and readiness;
- personal goals and preferences.

Guardian and educator views must be purpose-limited. A guardian dashboard must not automatically expose raw private notes, conversation transcripts, every answer or sensitive disclosures. It may expose only the legally appropriate and explicitly defined summaries, safety notices and learning progress. The exact visibility matrix must be approved before minors are onboarded.

Educators and institutions receive only resources necessary for the declared educational purpose and authorized by the appropriate legal/contractual basis. Membership alone is not consent to inspect private learner materials.

## 4. Guardian relationship lifecycle

A relationship must carry:
- learner identity/profile and guardian identity;
- relationship type and verification evidence;
- legal basis and purpose;
- scope of visibility/actions;
- age/capacity policy applied;
- start, expiry, revocation and review dates;
- consent/authorization evidence where required;
- actor and audit history.

Lifecycle: INVITED → CLAIMED → VERIFICATION_PENDING → ACTIVE_LIMITED → SUSPENDED/REVOKED/EXPIRED. Do not activate elevated access based only on possession of an email link or a self-asserted relationship.

Handle disputed guardianship, multiple guardians, custody restrictions, learner objection, guardian account compromise, learner reaching legal age, transfer between institutions, revocation and recovery. Escalate ambiguous or contested cases; do not let support staff resolve them informally.

## 5. Age and autonomy policy

Do not collect exact date of birth or identity documents unless necessary and legally justified. Evaluate privacy-preserving age assurance and age-band approaches. Age data must have separate purpose, access, retention and deletion rules.

Define age bands and progressive autonomy only after Brazilian legal review. A parental consent checkbox is not a universal legal basis for all child/adolescent processing. For each purpose, record legal basis, best-interest assessment, transparency duties and whether guardian involvement is required.

A learner's access to their own records, correction, export and deletion rights must be preserved subject to applicable law. Guardian access does not automatically override learner rights or confidentiality.

## 6. Account creation and recovery

- Do not create a learner's full account by silently binding it to a guardian's credentials.
- Support invitation and claim flows with identity verification proportionate to risk.
- Use secure, expiring, single-use invitations; bind them to exact learner/profile and scope.
- Re-authenticate for high-risk guardian, export, account, payment or permission changes.
- Recovery must not transfer learner ownership to an unverified claimant.
- Notify affected parties of relationship creation, scope changes, revocation and security-sensitive actions where appropriate.

## 7. Institutional separation

Institutional participation is a separate context with its own membership, legal roles, processing purpose, data retention, educator assignments and exit behavior. Define controller/operator roles contractually before institution onboarding.

When a learner leaves an institution:
- revoke institutional grants;
- preserve the learner's personal account and eligible personal learning history;
- apply institutional retention/deletion rules to institution-owned records;
- retain audit evidence only as legally justified;
- never silently transfer institution-owned material into the learner's private corpus.

## 8. Release gates

Before enabling a minor-facing cohort:
- Brazilian counsel approves age bands, legal bases, guardian/educator role matrix and notices;
- age-assurance method and data minimization are reviewed;
- guardian relationship verification, dispute and revocation flows pass tests;
- private learner data remains inaccessible without explicit scoped grant;
- child-safety escalation and reporting responsibilities are staffed and tested;
- learner and guardian rights flows are tested across applicable Workspaces;
- provider eligibility is approved for every AI route used by the cohort.

This document does not authorize minor onboarding or settle legal questions that require counsel.
