# AQENLY — Product Blueprint

**Version:** 1.0-draft  
**Status:** Strategic baseline; subject to structured validation  
**Category:** Learning Intelligence Platform  
**Tagline:** Intelligence That Evolves.

## 1. Executive definition

AQENLY is a unified platform for learning, preparation, assessment, and competency development. It converts a learner's objective and the knowledge required to achieve it into a continuously adaptive cycle of diagnosis, planning, practice, feedback, revision, and evidence-based progress measurement.

AQENLY must not be reduced to a question bank, course marketplace, static study schedule, document summarizer, or generic AI assistant. Its strategic value comes from connecting these capabilities through a persistent model of the learner and the knowledge being learned. It must also provide a specialized pedagogical agent that actively teaches, diagnoses understanding, selects interventions, checks independent learning, and continuously adapts its instruction. AQENLY does not monetize access to generic answers that general-purpose models can already produce; it monetizes specialized learning intelligence, continuity, reliable execution, evidence, and measurable learner outcomes.

**Core promise:** Transform any learning objective, examination, public notice, syllabus, or study material into focused daily practice, accurate feedback, intelligent revision, and measurable progress.

## 2. Strategic product principles

1. **One platform, five Workspaces.** Exams, Admissions, Academic, Driving, and Professional are specialized experiences over a shared core, not five disconnected products.
2. **Depth before feature count.** A capability is complete only when its end-to-end workflow, failure modes, observability, and acceptance criteria work.
3. **Evidence-based intelligence.** Recommendations and mastery estimates must use observed evidence and disclose uncertainty.
4. **Cumulative learning.** Knowledge and learning history should remain useful when the learner changes goals or Workspaces, while equivalence is always verified rather than assumed.
5. **Human agency.** AI may recommend and perform explicitly authorized actions; material changes must be explainable, auditable, and reversible where feasible.
6. **Source integrity.** Official, licensed, adapted, user-provided, and AI-generated content must be distinguishable.
7. **Privacy and safety by design.** Apply data minimization, access isolation, age-appropriate protections, and applicable law from the beginning.
8. **Sustainable economics.** Measure cost and quality per learner, document, assessment, and AI interaction before scaling.
9. **Incremental evolution.** Preserve validated behavior and use controlled changes, tests, and migration plans.
10. **Accessible premium experience.** Deliver a coherent, responsive, multilingual product with accessibility as a quality requirement.

## 3. Users and jobs to be done

- Individual learners preparing for a defined examination or selection process.
- Students organizing school, university, and course requirements.
- Candidates preparing for licensing and regulatory knowledge tests.
- Professionals pursuing certifications or structured competency development.
- In later institutional phases: schools, universities, driving schools, preparatory courses, employers, and certification providers.

Primary jobs:
- Understand what must be learned and what matters most.
- Determine current strengths and gaps.
- Know what to study next and why.
- Practice with reliable, relevant questions and tasks.
- Correct the cause of errors, not merely see a score.
- Retain knowledge over time.
- Understand readiness and uncertainty.
- Reuse prior learning when pursuing a new objective.

## 4. Product structure: five Workspaces

All five Workspaces must be available in the initial public product launch. Depth and coverage may be staged transparently, but each Workspace must support a real, validated end-to-end learner journey at launch. A navigation item, landing page, mock dashboard, or disconnected demo does not count as availability. See [the Workspace Launch Acceptance Matrix](docs/workspaces/ACCEPTANCE-MATRIX.md).

### 4.1 AQENLY Exams
Public examinations and competitive selection processes:
- opportunity and examination radar;
- institution, role, specialty, eligibility, compensation, vacancies, location, stages, fees, deadlines, and status;
- official notices, amendments, schedules, prior exams, answer keys, and source provenance;
- subject/topic maps, exam-board profiles, diagnostics, adaptive plans, practice, simulations, revision, error notebook, written-response workflows, and readiness reporting;
- comparison across opportunities and detection of changes caused by amendments.

Separate current official requirements from historical patterns. Historical frequency is evidence, not a prediction or guarantee.

### 4.2 AQENLY Admissions
ENEM, vestibular, and admissions:
- target institutions, courses, exam formats, competencies, and subject areas;
- diagnostic assessment, adaptive planning, practice, simulations, and revision;
- essay writing and rubric-based feedback with explicit criteria and confidence;
- progress and readiness by competency and target.

### 4.3 AQENLY Academic
School and higher education:
- institution, course, grade/year, semester, discipline, and assessment calendar;
- ingestion and organization of PDFs, slides, notes, assignments, and prior assessments;
- concept maps, diagnostics, preparation for assessments, exercises, revision, and performance reports;
- support for differing curricula without assuming a universal syllabus.

### 4.4 AQENLY Driving
Driver licensing and traffic education:
- jurisdiction, Detran/authority, licensing category, and applicable regulation;
- traffic legislation, signs, defensive driving, first aid, environment, and vehicle basics where required;
- practice, simulations, error analysis, and regulatory update monitoring;
- future institutional workspace for driving schools, subject to separate validation.

### 4.5 AQENLY Professional
Professional certifications and competency development:
- certification objectives, skill frameworks, prerequisites, and renewal requirements;
- structured learning paths, practice, assessments, evidence, and progress reports;
- future institutional and employer training workflows.

## 5. Shared intelligence core

The following engines are logical domains. They do not mandate premature microservices.

### 5.1 Learning Engine
Structures objectives, curricula, requirements, concepts, prerequisites, explanations, and learning activities. Supports structured and unstructured source material with provenance.

### 5.2 Assessment Engine
Creates and delivers diagnostic assessments, practice, simulations, and evaluations. Tracks item provenance, answer rationale, difficulty, rubric, and version.

### 5.3 Mastery Engine
Estimates knowledge and competency mastery from multiple signals: correctness, difficulty, recency, repeated errors, response time where meaningful, hints, retention checks, and transfer/application tasks. It must distinguish observed performance from inferred mastery and expose confidence and evidence.

### 5.4 Planning Engine
Builds and recalibrates plans from goals, deadlines, required topics, importance/weight, prerequisites, learner availability, mastery, retention, and observed pace. Every plan change should explain the reason and impact.

### 5.5 Performance Engine
Reports mastery, retention, progress, recurring errors, practice quality, readiness, and learning efficiency. Avoid vanity metrics that do not guide decisions.

### 5.6 Opportunity Engine
Discovers and matches relevant examinations, admissions, certifications, and learning opportunities. Each record needs source, status, freshness, confidence, and verification history.

### 5.7 AQENLY Professor — specialized pedagogical agent
The AQENLY Professor is the primary teaching capability across all five Workspaces. It is not a generic chat persona or a single prompt. It is a bounded pedagogical system that combines domain knowledge, the learner model, assessment evidence, instructional strategies, and validated content to conduct a continuous teaching cycle: identify the learning objective; estimate prior understanding; select an instructional intervention; explain or demonstrate; elicit learner reasoning; assess comprehension; diagnose errors cautiously; reinforce or advance; and verify retention or transfer later.

The Professor must:
- teach proactively when evidence indicates a gap, not wait exclusively for a learner question;
- adapt explanation depth, examples, analogy, language, pacing, and modality to the learner and task;
- use guided questions and productive struggle where appropriate, but become more explicit when repeated attempts or learner context show that scaffolding is insufficient;
- distinguish a knowledge gap, misconception, interpretation failure, procedural error, recall failure, and insufficient evidence without overdiagnosing from one response;
- ground teaching in the active Workspace requirements, validated materials, source versions, rubrics, and item provenance;
- generate practice only with declared provenance and quality checks;
- test understanding through novel items, application, delayed retrieval, and transfer rather than relying only on chat satisfaction or assisted correctness;
- record validated learning evidence, confidence, intervention history, and outcomes in the learner model;
- explain why it selected an intervention and what evidence would justify advancing, repeating, or changing strategy.

The Professor is a shared orchestration capability with Workspace-specific pedagogical profiles and domain knowledge. It may use several models or deterministic tools behind the AQENLY-owned gateway; it must not be implemented as five unrelated chatbots or as an unconstrained autonomous agent. The dedicated [Pedagogical Agent Operating Model](docs/foundation/PEDAGOGICAL-AGENT-OPERATING-MODEL.md) defines its lifecycle, quality gates, safety boundaries, and acceptance criteria.

### 5.8 AQENLY Assistant — platform and action interface
A contextual platform assistant aware of the active Workspace, objectives, learning history, materials, plan, assessments, revisions, opportunities, and schedule. It helps users navigate AQENLY, understand decisions, compare goals, manage workflows, and request actions. Teaching interactions should be routed to the AQENLY Professor rather than handled as an unstructured generic chat. The Assistant can recommend and execute permitted platform actions; consequential actions require confirmation and an audit trail.

### 5.9 Intelligence orchestration
Use a provider-independent, AQENLY-owned AI Gateway with task routing, model fallbacks, caching, structured outputs, evaluations, cost accounting, safety controls, and quotas. OpenRouter is the preferred aggregator and first adapter, not the owner of policy, canonical learner state, or authorization. Every model/provider endpoint must be explicitly allowlisted by task, data class, age cohort, geography, contractual eligibility, retention policy, and benchmark evidence. Unknown routes fail closed. See [OpenRouter AI Gateway](docs/foundation/OPENROUTER-AI-GATEWAY.md), [AI Orchestration](docs/foundation/AI-ORCHESTRATION-OPERATING-MODEL.md), and [AI Evaluation and Unit Economics](docs/foundation/AI-EVALUATION-AND-UNIT-ECONOMICS.md).

### 5.10 Domain and evidence boundaries

The engines above are logical capabilities, not permission to mix canonical state. Identity/access, Workspace/goals, knowledge catalog, source/content, assessment, learning evidence, planning, opportunity, AI orchestration, commercial entitlements, communications, and audit/analytics have distinct ownership. See [Domain Model](docs/foundation/DOMAIN-MODEL.md).

Keep observations, deterministic scores, inferred estimates, recommendations, and outcomes separate. Mastery and readiness are versioned estimates with evidence and uncertainty, never unqualified facts. See [Learning Intelligence Specification](docs/foundation/INTELLIGENCE-SPECIFICATION.md).

## 6. Learning lifecycle

1. **Goal capture:** objective, target, deadline, constraints, and learner preferences.
2. **Requirement modeling:** syllabus, notice, curriculum, rubric, competency framework, or other authoritative requirements.
3. **Material ingestion:** upload, extract, OCR, classify, segment, and validate.
4. **Diagnosis:** establish a baseline and uncertainty.
5. **Planning:** prioritize topics and allocate realistic study capacity.
6. **Guided learning:** the AQENLY Professor selects and delivers a pedagogical intervention using explanations, examples, Socratic prompts, worked examples, practice, and active recall as appropriate.
7. **Assessment:** evaluate knowledge and application, including independent performance without answer assistance.
8. **Error intelligence:** classify causes and prescribe corrective interventions.
9. **Revision:** schedule reinforcement based on forgetting risk and evidence.
10. **Measurement:** evaluate mastery, retention, progress, and readiness.
11. **Recalibration:** update the plan when evidence, requirements, or constraints change.

## 7. Universal learning memory

### Learning Passport
A portable learner record of goals, competencies, assessments, learning evidence, mastery estimates, gaps, and progression.

When a learner changes from a public examination to ENEM, university, or a professional certification, prior knowledge can inform the next diagnostic. The system must verify retention and requirement equivalence; it must not automatically transfer mastery between differently defined competencies.

Separate:
- **Shared intelligence:** reusable knowledge structures, source metadata, validated content, question metadata, and aggregate insights where lawful.
- **Individual intelligence:** personal history, responses, goals, materials, preferences, and learning plans.

Any aggregate contribution requires an appropriate legal basis, privacy controls, and safeguards against re-identification. User documents are private by default.

## 8. Document and content intelligence

Accept, subject to validated limits: PDF, DOCX, PPTX, XLSX, TXT, images, scans, photographs, exams, notices, and learning materials.

Pipeline:
1. upload authorization, file validation, malware/security checks, and size limits;
2. extraction and OCR with page-level traceability;
3. layout, table, image, formula, and section recognition;
4. classification and topic/requirement extraction;
5. source and version identification;
6. quality checks, confidence scoring, and human correction path;
7. structured storage and indexing;
8. downstream use by Learning, Assessment, and Planning engines.

Do not silently treat unreadable, incomplete, or ambiguous extraction as authoritative.

### Shared base vs individual plan
A reusable base analysis may be created for a specific examination/role/edition/version. Each learner still receives an individual diagnosis and plan. Identity must account for issuing body, examination/edition, role, specialty, modality, notice version, and amendments. Amendments should update affected requirements incrementally while preserving unaffected validated work.

Do not redistribute user-uploaded source documents by default. Respect copyright, licenses, terms, privacy, and provenance.

## 9. AQENLY Radar and source strategy

The Exams Radar should model lifecycle states such as forecast, authorized, committee formed, examination board selected, notice published, registration open/closed, exam scheduled, results, appointments, amended, suspended, and cancelled.

For each record, show source links and last verification. Prefer official primary sources for confirmation. Aggregators and search engines can support discovery but must not be treated as final authority.

Collector architecture should support independent connectors, source registry, coverage, reliability, cadence, license/terms, last successful collection, failures, and manual review. Flow: discover → identify → confirm primary source → collect → validate → process → publish → monitor.

SEO landing pages and free tools may support acquisition, but must display freshness and source quality. Potential free tools include notice analyzer, diagnostic, placement/readiness assessment, time calculator, exam comparison, and gap detector.

## 10. Differentiating capabilities

- **AQENLY Professor:** a proactive, domain-specialized teaching system that diagnoses understanding, adapts instruction, prescribes interventions, and verifies independent learning and retention. Its quality is measured by learner improvement, not conversation volume.
- **Readiness Score:** evidence-backed readiness estimate with confidence, factors, and limitations.
- **Opportunity Match:** compare learner competencies with new opportunities and identify gaps.
- **Multi-Goal Intelligence:** manage multiple goals, overlap, scheduling, and trade-offs.
- **Study Copilot:** guide a study session from objective through practice, correction, and next action.
- **Material Intelligence:** organize materials, detect duplicates, map coverage, and flag contradictions.
- **Content Gap Detector:** compare learner materials against authoritative requirements.
- **Learning Efficiency:** measure mastery/retention gains against time and intervention cost.
- **Explain My Progress:** explain progress or stagnation with evidence and concrete interventions.
- **Intelligent Error Notebook:** classify conceptual, interpretive, procedural, calculation, recall, attention, and application failures.
- **Question provenance:** label official, adapted, licensed, user-submitted, or AI-generated content; never misrepresent generated questions as official.
- **Collaborative quality signals:** allow reports of incorrect answers, duplicates, outdated content, and ambiguous questions, with review and moderation.

## 11. Experience and design

The experience should be premium, focused, and low-friction. The central dashboard prioritizes active goals, next best actions, plan, performance, upcoming deadlines, and AQENLY Assistant.

Design requirements:
- responsive desktop, tablet, and mobile;
- light and dark themes;
- Portuguese and English foundations;
- accessible interaction and semantic structure;
- consistent shared components with restrained Workspace accents;
- clear loading, empty, error, offline, and permission states;
- explainable AI-generated recommendations and visible source provenance.

The approved visual direction is Midnight Navy, Graphite, Electric Blue, Tech Cyan, Ice White, and Silver, with Violet as a controlled accent. Inter is the primary interface typeface; Montserrat may be used for institutional display elements.

## 12. Business model

AQENLY must not charge primarily for generic answers, summaries, or one-off study plans that general-purpose AI can produce. Subscription value must come from the persistent learning system: specialized teaching, validated domain context, cumulative learner intelligence, adaptive execution, reliable monitoring, assessments, progress evidence, and outcomes over time. The free tier must demonstrate genuine learning value; paid tiers may expand capacity, depth, automation, feedback, and continuity, not artificially hide entire Workspaces.

All five Workspaces should be available across individual tiers. Differentiate plans by capacity, quotas, advanced analysis, and service levels — not by hiding entire Workspaces.

Candidate tiers for validation:
- Free;
- Essential;
- Pro;
- Premium.

Previously discussed price hypotheses (not approved prices): R$34.90, R$54.90, and R$79.90 monthly for paid tiers, with annual equivalents to be tested. Validate willingness to pay, conversion, retention, cost-to-serve, and competitive positioning before committing.

Potential metered add-ons: AI credits, document processing, essay correction, special simulations, advanced reports, and licensed materials. Avoid unlimited AI promises until actual unit economics are proven.

Institutional expansion may include schools, universities, driving schools, preparatory courses, employers, and certification providers. Marketplace and teacher ecosystems are later options, subject to rights, quality, and economics.

## 13. Architecture direction (hypotheses, not final decisions)

A modular application is preferred initially over premature microservices. Candidate stack:
- Next.js, React, TypeScript, and a governed design system;
- PostgreSQL/Supabase for relational data, authentication, and storage where validated;
- asynchronous workers/queues for ingestion and long-running jobs;
- provider-independent AI orchestration;
- hybrid search only where evaluation demonstrates value;
- explicit domain boundaries and versioned APIs/events where needed.

Architecture must be validated against security, data isolation, workload, operational complexity, cost, portability, and team capability. Avoid locking strategic decisions based only on familiarity.

## 14. Security, privacy, and trust

Design for applicable Brazilian LGPD requirements and other applicable jurisdictions. Define data inventory, purpose, legal basis, retention, deletion, export, access, processor relationships, and incident handling. Account for minors and educational contexts before launch.

Required controls include tenant/user isolation, authorization tests, secure file handling, short-lived signed URLs, secrets management, rate limits, audit logs, backups, recovery tests, monitoring, and least privilege. Public repositories must never contain secrets, personal learner data, or private operational configuration.

## 15. Quality and launch gates

A Workspace is not complete because its route or screen exists. Completion requires validated end-to-end workflows, error handling, accessibility, responsive behavior, security tests, observability, documentation, and acceptance evidence.

Before public launch, validate:
- end-to-end journeys across all five Workspaces;
- content and assessment quality;
- AI quality, safety, latency, and cost;
- privacy, security, and authorization;
- mobile and accessibility;
- billing, quota enforcement, cancellation, and refunds where applicable;
- analytics, monitoring, backups, and recovery;
- support and incident procedures;
- sustainable unit economics.

## 16. Delivery governance

Requirements must be traceable from strategic intent through product requirements, implementation, acceptance criteria, and test evidence. See [Requirements Traceability](docs/foundation/REQUIREMENTS-TRACEABILITY.md) and [Delivery Governance](docs/foundation/DELIVERY-GOVERNANCE.md). Content, question, and source quality must follow [Content Quality Standard](docs/foundation/CONTENT-QUALITY.md). AI tasks must follow [AI Governance](docs/foundation/AI-GOVERNANCE.md). Initial risks are tracked in [Risk Register](docs/foundation/RISK-REGISTER.md).

## 17. Open decisions

The following remain explicit validation items, not settled facts:
- initial launch cohort and depth per Workspace;
- exact stack and hosting topology;
- authoritative source coverage and licensing;
- question/content acquisition and review model;
- mastery and readiness calibration methodology;
- AI provider/model routing and evaluation set;
- plan limits, prices, and unit economics;
- institutional product boundary and launch timing;
- data retention and minor-user policy details.

Changes to this Blueprint require a documented rationale and, where material, an Architecture/Product Decision Record.

## 13. AQENLY Library & Content Intelligence

AQENLY Library is the controlled in-platform environment for authorized study materials. It connects a Protected Reader to Material Intelligence and the AQENLY Professor so that licensed or otherwise authorized content can become source-grounded explanations, practice, assessment, and revision. It is a strategic learning capability, not merely a PDF repository.

The product must distinguish AQENLY-owned/commissioned, third-party licensed, official/public-source, user-uploaded personal, and AQENLY-generated derivative content. User uploads are private by default and must not be redistributed or reused for other learners without separate authorization. Every asset requires rights/provenance metadata and operation-specific permissions.

The Protected Reader prioritizes preventing direct-file and bulk redistribution: private storage, server-side entitlement checks, short-lived scoped delivery, page/segment rendering, individualized watermarking, extraction-abuse controls, audit, and revocation. AQENLY does not promise to prevent every personal photograph or screenshot; the principal threat is scalable unauthorized distribution. Reading, personal annotations, and redistribution are separate rights. See [AQENLY Library & Content Intelligence](docs/foundation/CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md) for the complete policy, architecture, rights matrix, acceptance criteria, and phased delivery.