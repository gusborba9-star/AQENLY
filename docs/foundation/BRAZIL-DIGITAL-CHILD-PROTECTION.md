# Brazil: Digital Child Protection and Education-Platform Requirements

**Review date:** 2026-12-20  
**Status:** preliminary product/compliance mapping from primary legal and ANPD sources. Not legal advice; final applicability, interpretation, and implementation must be reviewed by qualified Brazilian counsel.

## 1. Scope and applicability presumption

AQENLY is intended to serve learners preparing for school assessments, ENEM/vestibular, public exams, driving qualification, and professional development. Some intended users will be children or adolescents. The platform should therefore be designed on the presumption that the Brazilian Digital Child and Adolescent Statute (Lei nº 15.211/2025, ECA Digital) applies to relevant AQENLY services, because Article 1 covers information-technology products or services directed to minors in Brazil or likely to be accessed by them.

The statutory "likely access" assessment considers sufficient probability of use and attractiveness to minors, ease of access/use, and significant privacy, safety, or biopsychosocial-development risk. AQENLY's education-oriented purpose and school/admissions workspaces make this a material applicability issue, not a remote edge case.

The law entered into force on **17 March 2026**. Article 39 modulates the application of specified obligations according to product/service characteristics and functionality, the provider's influence over content, user count, and provider size. Do not assume every provision applies identically to every AQENLY feature; document the applicability assessment with counsel.

## 2. Primary legal sources

- [Lei nº 15.211/2025 — ECA Digital, consolidated text](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm): especially Articles 1, 3, 5–8, 10–18, 22, 27–30, 34–40 and Article 41-A (effective date).
- [Lei nº 13.709/2018 — LGPD, consolidated text](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm): Article 14 and general principles, legal bases, data-subject rights, security, and international transfer provisions.
- [Enunciado CD/ANPD nº 1, de 22 de maio de 2023](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes): confirms that processing children's and adolescents' data may rely on legal bases under LGPD Articles 7 or 11, provided the best interests of the child/adolescent are observed and prevail in the concrete case.
- [ANPD guidance on legitimate interest and children's/adolescents' data](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_legitimo_interesse.pdf): additional context on the best-interest assessment.

## 3. Product requirements mapped from the ECA Digital

### 3.1 Best interests and privacy by default

Articles 3, 5 and 7 establish priority protection, best interests, high levels of privacy/data protection/security, and the most protective available default settings for services directed to or likely accessed by minors.

AQENLY design requirements:
- private learner profile, notes, documents, responses, and performance by default;
- no public learner profiles or public progress/scoreboards by default;
- granular, purpose-bound sharing with explicit visibility explanations;
- minimum necessary data collection and retention;
- no cross-tenant or cross-learner data exposure through analytics, retrieval, memory, or AI;
- age-appropriate notices and privacy explanations for learners and guardians;
- less-protective settings require a justified purpose and informed, age-appropriate choice where legally permitted;
- no dark patterns that weaken privacy or parental safeguards.

### 3.2 Risk management and age-appropriate content

Articles 6 and 8 require reasonable preventive measures against specified harmful content and risks, age-appropriate content assessment, systems to prevent access to illegal or manifestly age-inappropriate material, and measures to prevent compulsive use.

AQENLY design requirements:
- content-safety policy covering user prompts, uploads, OCR, retrieved sources, generated questions/explanations, assistant responses, and any user-to-user content;
- age-band suitability controls and escalation paths for high-risk interactions;
- safeguards against sexual exploitation/abuse, grooming, harassment, violence, self-harm, suicide, dangerous instructions, and prohibited products/practices;
- age-appropriate classification and clear disclosure of the service's intended age range;
- study reminders and streaks must not create coercive or compulsive engagement loops;
- no manipulative scarcity, pressure, or reward mechanics that encourage excessive use;
- documented risk assessment for each Workspace and AI capability.

### 3.3 Age assurance and verification-data minimization

Articles 10–14 address age-appropriate experiences and age signals. Article 12 provides for proportionate, auditable, technically secure age-band mechanisms by app stores and operating systems, parental supervision mechanisms, and privacy-preserving age signals to applications. Article 13 limits data collected for age verification to that purpose. Article 14 requires providers in scope to adopt technical and organizational measures to receive age information and prevent inappropriate access.

AQENLY design requirements:
- define age bands and feature eligibility before deciding whether age assurance is needed;
- prefer a privacy-preserving age signal or proportionate assurance mechanism where available and appropriate;
- do not collect identity documents, face scans, or exact birth dates by default merely because an age band is needed;
- if verification data is collected, isolate it, restrict access, set short retention, and use it solely for age verification;
- define a fallback and appeal process for incorrect age classification;
- assess separately the requirements for a web/PWA service and any future native app distribution through app stores.

### 3.4 Parental supervision and controls

Articles 16–18 establish information and parental-supervision expectations for services within scope, including accessible controls and information, notices when controls are active, and capabilities such as time-use limitation/monitoring. Article 39 requires proportionality assessment for the listed obligations.

AQENLY product requirements to evaluate and design:
- guardian relationship and authorization model that does not grant unrestricted access to all learner content by default;
- clear, age-appropriate visibility into what guardians can and cannot see;
- configurable study-time limits and quiet periods;
- controls for purchases and transactions;
- reviewable account/privacy settings and safety controls;
- visible notice when guardian controls are active;
- separate learner and guardian experiences;
- safe procedures for disputed guardianship, custody changes, revocation, and account recovery.

The exact required control set and proportionality for AQENLY must be confirmed through legal review. Do not treat parental supervision as a blanket authorization to expose private learner communications or every educational record.

### 3.5 AI-specific review

Article 17, §4, VIII requires regular review of AI tools in the parental-supervision context, with specialist/competent-body participation and technical criteria for safety and suitability for minors, including the ability to disable AI features that are not essential to basic system operation.

AQENLY design requirements:
- maintain an inventory of every AI feature, model, prompt, tool, data category, risk tier, and target age cohort;
- conduct documented pre-release and periodic child-safety evaluations with qualified specialists;
- provide a control to disable non-essential AI capabilities for a minor account where applicable;
- preserve a usable deterministic learning experience when non-essential AI is disabled;
- separate AI-generated suggestions from official content, grades, answer keys, and canonical mastery records;
- test hallucination, harmful-content, prompt-injection, overreliance, emotional manipulation, and inappropriate personalization risks;
- log review outcomes and remediation without retaining unnecessary sensitive prompts or documents.

### 3.6 Advertising, profiling, and monetization

Article 22 prohibits behavioral profiling for commercial advertising directed at children and adolescents, and prohibits certain emotional/immersive techniques for that purpose.

AQENLY design requirements:
- do not use learner performance, inferred interests, emotional state, or behavioral profiles to target commercial advertising to minors;
- avoid ad-based monetization in minor-facing experiences unless legal review confirms a compliant design;
- separate learning personalization from commercial targeting;
- do not sell or share learner profiles for advertising;
- ensure subscription upsells, promotions, and purchase prompts are age-appropriate and do not pressure minors;
- assess purchase/transaction controls and guardian approval where required.

### 3.7 Reporting, moderation, and incident response

Articles 27–30 establish obligations concerning detection/removal/reporting of certain severe child-rights violations, user reporting channels, and notice/appeal processes. Their application is modulated by Article 39 and must be assessed against AQENLY's actual content and interaction features.

AQENLY design requirements:
- accessible reporting channel for suspected child-rights violations;
- triage, preservation, and escalation procedures for apparent exploitation, abuse, grooming, kidnapping, or other reportable content;
- qualified human review for high-severity cases;
- removal and appeal workflows with reason codes and audit records;
- legal reporting and evidence-retention procedures defined with counsel;
- incident response covering AI outputs, uploaded content, retrieval sources, and user communications.

### 3.8 Provisions requiring feature-specific applicability assessment

Do not automatically classify AQENLY as a social network. Article 24 and related provisions apply to social-network providers and depend on the service's actual principal purpose and features. If AQENLY later adds community feeds, direct messaging, public profiles, or user-to-user content distribution, reassess the classification and obligations before launch.

Similarly, reporting, moderation, transparency-reporting thresholds, and other provisions in Articles 27–32 must be mapped to AQENLY's actual content-control capabilities, user population, and scale under Article 39. Do not claim that every threshold or social-network duty applies today.

## 4. LGPD Article 14: legal basis is not a one-size-fits-all consent checkbox

LGPD Article 14 requires processing children's and adolescents' personal data to serve their best interests. Its §1 requires specific and prominent consent from at least one parent/legal guardian when consent is the legal basis for processing children's data.

However, ANPD Enunciado nº 1/2023 clarifies that processing children's and adolescents' data may rely on legal bases under LGPD Article 7 or Article 11, provided the best interests of the child/adolescent are observed and prevail in the concrete case.

Therefore:
- do not assume parental consent is the only possible legal basis for every processing activity;
- do not assume that a generic account-level consent authorizes every purpose;
- document the legal basis and best-interest assessment per processing purpose and data category;
- when relying on consent for children's data, implement specific, prominent, verifiable parental/legal-guardian consent;
- make notices and rights processes accessible to both learner and responsible adult as appropriate;
- keep processing necessary and proportionate, including for personalization, analytics, AI, and institutional reporting.

## 5. AQENLY implementation gates

Before enabling minor accounts or minor-facing AI:
1. Complete a feature-by-feature ECA Digital applicability matrix, including Article 39 proportionality.
2. Complete a Brazilian LGPD legal-basis and best-interest assessment per data purpose.
3. Define age bands, age assurance, and privacy-preserving age signals.
4. Define guardian identity/authority, consent, revocation, and learner autonomy boundaries.
5. Implement privacy-protective defaults and data minimization.
6. Design parental controls and age-appropriate learner/guardian experiences.
7. Create an AI safety review program with specialist participation and feature-disable controls.
8. Implement content moderation, reporting, escalation, and legally required retention/reporting runbooks.
9. Test all five Workspaces, including uploads, generated content, Assistant, search/retrieval, and institutional access.
10. Obtain written legal/privacy sign-off and document residual risks before public release.

## 6. Decision

Treat ECA Digital and LGPD child/adolescent protections as foundational product requirements, not post-launch compliance tasks. AQENLY should not rely on a self-declared age checkbox or a generic parental-consent screen as its complete solution. Build proportionate, privacy-preserving age handling, guardian controls, age-appropriate AI safeguards, and reporting/escalation into the architecture from the beginning.

This document is a product-design mapping of primary legal texts and ANPD guidance, not a definitive legal interpretation. Counsel must confirm scope, regulations, deadlines, proportionality, and feature-specific duties before implementation and launch.
