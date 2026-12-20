# AQENLY Professional — Functional Specification

**Status:** pre-implementation specification. Certification frameworks and content rights require validation per provider.

## 1. Purpose and boundary

Help professionals prepare for certifications, assessments, and structured competency development. AQENLY tracks preparation evidence; it does not award credentials or claim official certification status unless verified through an authorized issuer integration.

## 2. Target identity and framework version

A target is defined by certifying body, credential/certification, edition or framework version, jurisdiction, exam format, prerequisites, competency domains, renewal/continuing-education requirements, and source provenance.

Framework versions are immutable. A new blueprint, exam format, or renewal rule creates a new target version and impact analysis. Distinguish official prerequisites from AQENLY recommendations and employer-specific skills.

## 3. Supported objective types

- exam-based professional certification;
- practical/skills assessment;
- competency framework or role-based skill development;
- continuing education and recertification;
- employer-defined learning objective, once institutional controls exist.

Do not conflate preparation completion with credential issuance, license status, or professional authorization.

## 4. Learner journey

1. Select a supported credential, framework, or custom objective.
2. Review issuer, version, prerequisites, exam format, renewal and source links.
3. Confirm target date, available time, experience, and prior evidence.
4. Complete a baseline assessment mapped to the framework.
5. Review competency gaps and an explainable learning path.
6. Practice with scenario-based, knowledge, or practical tasks appropriate to the domain.
7. Receive feedback against explicit criteria and evidence.
8. Reassess after revision and track retention.
9. Review readiness evidence, remaining gaps, and renewal obligations.

## 5. Competency evidence

Each competency record must define framework/version, level, observable behavior, evidence type, assessment method, reviewer/source, date, confidence, and expiration/revalidation rule if applicable.

Evidence types may include knowledge questions, scenario decisions, practical demonstrations, work samples, supervisor attestations, and issuer records. Do not infer practical competence solely from multiple-choice accuracy.

Cross-framework mapping must state relation type (equivalent, broader, narrower, prerequisite, related, incomparable), evidence, confidence, and reviewer. No automatic transfer of mastery without valid mapping and reassessment.

## 6. Content and intellectual property

Certification providers may restrict redistribution of exam questions, study materials, logos, and blueprint details. Maintain rights status and source terms. Do not scrape or reproduce protected exam content without permission. Use original, licensed, or user-provided content within applicable rights. Label generated practice as AQENLY-generated.

## 7. Renewal and continuing education

Track renewal deadlines, continuing-education units/hours, required domains, evidence submissions, and source version where supported. Distinguish reminders based on official rules from user-entered dates. Do not claim a renewal requirement is current without source verification.

## 8. Institutional and employer boundary

Individual launch may support private professional goals. Employer dashboards, manager access, team analytics, and competency attestations require separate institutional specification, legal review, and clear employee notice. An employer must not access private study history by default.

## 9. Failure and edge cases

- unsupported certification: allow private custom goal but label framework as unverified;
- changed exam blueprint: version target and re-map evidence;
- expired credential: distinguish expired, renewal pending, and unverified status;
- missing issuer confirmation: show AQENLY preparation evidence only;
- practical skill not observable online: mark evidence gap and suggest an appropriate offline assessment, without claiming competence;
- rights unclear: block ingestion/publication of protected source material;
- framework mappings disputed: expose uncertainty and require review.

## 10. Workspace acceptance tests

- Given a named certification, when target details are shown, then issuer, framework version, prerequisites, and sources are visible or explicitly unavailable.
- Given a framework update, when a learner has an active plan, then affected competencies are identified and the previous evidence remains traceable.
- Given only multiple-choice evidence for a practical competency, when mastery is reported, then the system does not claim practical competence.
- Given no issuer verification, when a learner completes preparation, then the report states preparation evidence and does not claim credential issuance.
- Given uncertain content rights, when a protected item is imported, then it is not redistributed or published.
- Given an employer context, when no explicit institutional permission exists, then private learner records remain inaccessible.

## 11. Metrics and release gate

Measure framework coverage/version freshness, competency evidence coverage, practical-vs-knowledge evidence separation, calibration, retention, assessment quality, renewal reminder accuracy, content-rights incidents, and cost per assessed competency. Publish supported credentials and framework versions; do not imply universal certification coverage.