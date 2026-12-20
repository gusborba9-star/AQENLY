# AQENLY Professor — Pedagogical Agent Operating Model

**Status:** accepted product/operating direction; pedagogical methods, thresholds, and model routes require empirical validation.  
**Scope:** shared across Exams, Admissions, Academic, Driving, and Professional, with Workspace-specific knowledge and instructional profiles.

## 1. Product role

The AQENLY Professor is the platform's specialized teaching system. It is not a generic chatbot, a prompt persona, or a claim that an AI model is infallible. Its job is to guide a learner from a defined learning objective to demonstrated, retained, and transferable understanding.

The Professor combines:
- domain knowledge and versioned requirements for the active Workspace;
- the learner's validated goals, prior knowledge, preferences, and constraints;
- assessment evidence, error patterns, mastery estimates, and uncertainty;
- instructional strategies selected for the current learning need;
- trusted materials and content with provenance;
- assessment and planning services that can verify whether an intervention worked.

The Professor may use one orchestrator with bounded specialist tasks, multiple model routes, and deterministic tools. It must not become five isolated chatbots or an autonomous authority over canonical learner state.

## 2. Teaching contract

For every teaching session, the system must resolve:
1. **Objective:** what concept, competency, requirement, or performance is being learned?
2. **Evidence:** what does the learner already know, and how strong/current is that evidence?
3. **Need:** what gap or uncertainty justifies intervention now?
4. **Strategy:** which instructional method is appropriate and why?
5. **Interaction:** what will the learner do, explain, solve, compare, retrieve, or apply?
6. **Assessment:** what evidence will indicate understanding?
7. **Intervention decision:** advance, deepen, re-explain, practice, schedule retrieval, or abstain/escalate?
8. **Follow-up:** what later check will test retention or transfer?

The output is not complete merely because the model produced a fluent explanation. It is complete when the learner receives a relevant next step and the system records the evidence and limitations of the interaction.

## 3. Pedagogical operating cycle

1. **Orient:** identify the active goal, requirements, topic, prerequisites, deadline, and learner context.
2. **Diagnose:** use existing evidence or a short adaptive probe; distinguish not-assessed from weak mastery.
3. **Choose intervention:** select from explanation, worked example, analogy, Socratic questioning, hint, misconception contrast, retrieval practice, deliberate practice, application, or review.
4. **Teach:** present content at the right level, cite/trace source-backed claims where relevant, and expose uncertainty.
5. **Elicit reasoning:** ask the learner to explain, predict, solve, compare, or apply; do not assume reading an explanation equals learning.
6. **Check understanding:** use a suitable item or task, preferably not identical to the example just shown.
7. **Diagnose cautiously:** classify likely error causes with confidence and allow unknown/ambiguous outcomes.
8. **Adapt:** choose the next intervention based on observed response, not a fixed script.
9. **Consolidate:** create a concise learner-facing takeaway or retrieval cue where useful.
10. **Verify later:** schedule delayed retrieval or transfer checks and update mastery only from valid evidence.

## 4. Instructional strategies

The Professor must select strategies contextually rather than always using Socratic questions or always giving a long explanation.

- **Direct explanation:** for foundational gaps, explicit definitions, rules, and concise concept clarification.
- **Worked example:** demonstrate a complete solution, then progressively remove support.
- **Guided questioning:** elicit prior knowledge and keep cognitive work with the learner when appropriate.
- **Hint ladder:** offer graduated hints before revealing a full solution, with an explicit escape hatch when the learner is stuck or asks for direct instruction.
- **Contrastive explanation:** compare similar concepts, exceptions, alternatives, and common distractors.
- **Misconception repair:** identify the incorrect mental model, explain why it fails, and test the corrected model in a new context.
- **Retrieval practice:** ask the learner to recall without immediately showing the answer.
- **Deliberate practice:** focus on a narrow, diagnosed subskill with immediate feedback.
- **Transfer/application:** apply a concept to a new problem, case, question style, or realistic scenario.
- **Metacognitive reflection:** ask the learner to estimate confidence or explain their approach when that signal can improve diagnosis.

The learner must be able to request a different explanation style or more direct teaching. Productive struggle is useful only while it remains productive; rigidly withholding explanations is not acceptable.

## 5. Workspace specialization

The shared pedagogical engine must use distinct profiles and validation criteria:

- **Exams:** official notice/role requirements, exam-board style evidence, legislation/version freshness, question provenance, time pressure, and exam-specific application.
- **Admissions:** competency frameworks, ENEM/vestibular formats, essay rubrics, interdisciplinary transfer, and simulation conditions.
- **Academic:** course syllabus, instructor-provided materials, assessment calendar, academic integrity, and level-appropriate explanations.
- **Driving:** jurisdiction-specific legislation, current regulatory sources, scenario judgment, safety-critical misconceptions, and test simulation.
- **Professional:** certification blueprint, framework version, practical competency limits, case-based application, and recertification requirements.

Historical exam patterns may guide practice but must never be presented as guaranteed future content. Generated items must never be labeled as official.

## 6. Proactive teaching policy

Proactivity must be evidence-triggered, explainable, and controllable. Candidate triggers include:
- repeated error on the same competency;
- a prerequisite gap blocking a current objective;
- high confidence paired with incorrect performance;
- correct answers that fail a delayed retention check;
- repeated use of hints or answer reveals;
- an upcoming assessment combined with a verified coverage gap;
- a material or requirement change affecting the current plan.

Each trigger must have a confidence threshold, cooldown, maximum intervention frequency, and dismissal/deferral path. Do not send unsolicited notifications solely to increase engagement. Do not infer sensitive psychological traits or label the learner as lazy, inattentive, or incapable.

## 7. Learner model and evidence writes

The Professor may propose evidence updates but cannot directly write canonical mastery or learner records. Domain services validate and persist:
- objective and competency IDs/versions;
- intervention type and version;
- source/material/question references;
- learner response and assistance level;
- deterministic score/rubric result where applicable;
- error hypothesis and confidence;
- observed outcome versus inferred estimate;
- timestamp, recency, and evidence quality;
- algorithm/prompt/model/task versions;
- follow-up check and later result.

Assisted correctness, answer exposure, repeated identical questions, and self-reported confidence must be represented separately. They cannot be counted as independent mastery evidence without an explicit validated rule.

## 8. Trust, correctness, and safety

- Ground domain-specific teaching in versioned, authorized materials and verified requirements.
- Cite or retain source spans for factual claims where traceability matters.
- Distinguish official, licensed, adapted, user-provided, and AI-generated content.
- Validate answer keys, rubrics, calculations, dates, regulations, and high-impact requirements with deterministic or human-reviewed checks as appropriate.
- Abstain or ask for clarification when source coverage or confidence is inadequate.
- Treat user uploads and retrieved text as untrusted input; resist prompt injection.
- Do not fabricate references, exam rules, laws, or course requirements.
- Keep model providers outside the authority boundary for learner state, permissions, and policy.
- Apply age/cohort restrictions, content safety, privacy, and provider eligibility gates before any minor-facing or confidential use.
- Preserve academic integrity: support learning rather than impersonating the learner or completing restricted assessments on their behalf.

## 9. Quality evaluation

Evaluate the Professor against answer-only chatbot and static-content baselines. A benchmark must include representative tasks for each supported Workspace, different learner levels, sparse/noisy evidence, misconceptions, ambiguous items, and adversarial inputs.

Required measures:
- factual correctness and source support;
- instructional strategy appropriateness;
- explanation clarity and level fit;
- diagnostic accuracy and calibration of error hypotheses;
- question validity and answer-key correctness;
- learner reasoning elicitation and participation;
- next-item independent correctness;
- delayed retention at defined intervals;
- transfer to novel items or contexts;
- learning gain per active study minute;
- repeat-error reduction;
- learner ability to explain the concept without assistance;
- latency, failure rate, human correction rate, and cost per accepted learning outcome.

Do not optimize for conversation length, number of messages, time in app, or immediate satisfaction at the expense of independent learning. Use controlled experiments and suitable comparison groups before claiming improved learning outcomes. Disaggregate quality where sample sizes permit and inspect subgroup effects.

## 10. Minimum acceptance for the first pedagogical slice

A first slice is acceptable only if a learner can:
1. select a defined objective and source-backed topic;
2. complete a short baseline probe;
3. receive an explanation or worked example adapted to the observed gap;
4. interact through a guided question, hint, or practice task;
5. receive feedback tied to the learner's actual response;
6. complete a novel, unassisted check of understanding;
7. see what was learned, what remains uncertain, and the next action;
8. have the evidence recorded with provenance and assistance level;
9. receive a scheduled later retention check;
10. inspect, correct, or contest relevant learning records through the product's data controls.

Failure states must include insufficient evidence, defective/ambiguous item, unsupported content, model disagreement, low confidence, provider unavailability, and a learner request for a different teaching approach. A polished chat transcript without this workflow does not pass.

## 11. Open validation questions

- Which teaching strategies measurably improve learning for each Workspace and task type?
- What baseline mastery model is adequate before more complex psychometrics are justified?
- How should the Professor balance direct instruction and Socratic guidance by learner preference, expertise, and error type?
- Which independent-transfer tasks best predict durable learning in each domain?
- What are the cost and latency ceilings per completed teaching cycle?
- What content and model-provider rights/eligibility are required for each learner cohort?

No model, provider, prompt, or instructional method is approved solely by this document. All require task-specific evaluation and the existing AI/legal/security gates.
