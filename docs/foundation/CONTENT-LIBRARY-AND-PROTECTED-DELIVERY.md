# AQENLY Library & Content Intelligence

**Status:** accepted product direction; implementation, licensing, technical controls, and commercial scope remain subject to validation.  
**Scope:** shared capability across Exams, Admissions, Academic, Driving, and Professional.  
**Strategic role:** convert authorized learning materials into a controlled, interactive, measurable learning experience.

## 1. Product definition

AQENLY Library is the in-platform environment where learners discover, access, read, annotate, study, and revisit learning materials. It is not merely a file repository or PDF viewer. It connects the material itself to AQENLY's knowledge model, Material Intelligence, Assessment Engine, Learning Engine, Planning Engine, and AQENLY Professor.

The product objective is to make materials actionable: a chapter, page, diagram, or concept can become a source-grounded explanation, a learning activity, a practice item, a diagnosed gap, or a scheduled revision—provided the relevant rights authorize that use.

**Core value proposition:** access authorized learning materials in one place and turn them into guided, traceable, personalized learning.

AQENLY must not imply that it owns, endorses, or has rights to redistribute a work merely because a user or administrator can upload it.

## 2. Content classes and rights boundaries

Every asset must belong to an explicit rights and origin class. The class determines who may access it, what processing is permitted, how long it may be retained, and whether it may be used to create derivatives.

| Class | Examples | Default access | Required basis |
|---|---|---|---|
| AQENLY-owned or commissioned | Original apostilas, guides, diagrams, lessons | Entitled subscribers or specified cohorts | Documented ownership/assignment and contributor agreements |
| Third-party licensed | Publisher books, teacher materials, commercial courses | Only within license scope and active entitlement | Written license covering the exact delivery and processing uses |
| User-uploaded personal | Student's own PDFs, notes, slides, photos, handouts | Private to uploader by default | User authorization/representation plus applicable legal basis; no platform-wide redistribution |
| Official/public material | Public notices, public curricula, official documents | According to source terms and applicable law | Source provenance and specific reuse/processing assessment; public availability is not blanket commercial permission |
| AQENLY-generated derivative | Summary, concept map, explanation, exercise, transcript | Derived from source rights and AQENLY policy | Rights to create, store, display, and commercialize that derivative, plus validation and provenance |

A content record must carry, at minimum: origin class, rights holder/provider, source, license or authorization reference, permitted audiences, permitted territories, effective dates, expiry/revocation state, allowed operations, attribution requirements, redistribution restrictions, and review status.

No content enters a shared catalog until rights and provenance are reviewed. User uploads must never become shared catalog material by default. A learner's private upload must not be exposed to another learner, organization, search result, model context, or training corpus without a separate valid authorization and legal basis.

## 3. Protected Reader — controlled in-platform delivery

The default experience for protected materials is a Protected Reader. It should render content within AQENLY without exposing the original downloadable file or a durable public URL.

Preferred delivery pattern:
- private object storage and server-side authorization on every content request;
- page/segment rendering or short-lived, narrowly scoped delivery tokens;
- no public bucket, permanent share URL, or direct original-file link for protected catalog content;
- short-lived authorization bound to the user, entitlement, asset, and session;
- revocation and expiry checks during access, not only when opening the reader;
- no sensitive content or reusable delivery token in analytics, error logs, referrers, or client telemetry;
- server-side enforcement for all page, text, image, OCR, and derivative requests.

The browser necessarily receives pixels or other renderable representations to display a page. Therefore, no web reader can guarantee that a determined user cannot capture what is displayed. The goal is to prevent easy bulk extraction and direct file redistribution, reduce automated abuse, and preserve traceability—not to claim absolute copy prevention.

A PDF viewer with a hidden download button is not sufficient as the complete protection design. PDF.js or another rendering library may be evaluated as a presentation component, but authorization, entitlement checks, protected delivery, rights enforcement, audit, and abuse controls must remain server-side.

## 4. Reading, personal notes, and prohibited redistribution

Define three distinct user rights:

1. **Read:** display the material while the account, entitlement, license, and access conditions remain valid.
2. **Personal annotation:** create private highlights, bookmarks, notes, and study markers. Export of a learner's own notes may be allowed, provided it does not reproduce protected source content beyond permitted quotation or excerpts.
3. **Redistribute:** sharing, forwarding, publishing, bulk copying, reselling, or making protected material available to people outside the authorized audience is prohibited unless the rights holder expressly permits it.

Photography or an individual screenshot for personal study is treated as a residual capture risk, not the primary threat to optimize against. AQENLY should not promise to block every screenshot or photograph. The priority is preventing the original file, reusable links, bulk page extraction, shared credentials, and large-scale unauthorized distribution.

Terms of use and content licenses must define personal use, prohibited redistribution, permitted annotations, enforcement, reporting, and proportionate consequences. A photograph can still be redistributed unlawfully; the distinction is about risk prioritization, not an exemption from copyright or license restrictions.

## 5. Anti-redistribution controls

Apply controls proportionate to asset value, license terms, and abuse signals:

### 5.1 Individualized watermarking
- Dynamic, user/session-specific watermark on protected pages or rendered segments.
- Prefer a partially masked account identifier or pseudonymous trace code, with a server-side mapping available only to authorized security personnel.
- Include session or issuance metadata where useful; avoid exposing unnecessary personal data.
- Vary placement and, where appropriate, opacity/rotation without obstructing reading.
- Ensure accessibility and legibility; provide a clean reading mode only where rights and risk policy permit.
- Do not rely on a watermark as the sole control: it deters and helps investigate leaks but does not prevent capture.

### 5.2 Account and session abuse
- Server-enforced entitlement on every protected access.
- Configurable concurrent-session/device policy, with reasonable recovery and device-change flows.
- Detect abnormal access velocity, broad page enumeration, repeated token reuse, suspicious geographic/device changes, and automated request patterns.
- Apply graduated rate limits, step-up verification, temporary holds, or review based on risk; avoid automatic permanent bans from a single weak signal.
- Do not collect invasive device fingerprints where a less intrusive signal is sufficient.

### 5.3 Extraction resistance
- Do not expose original protected PDFs or long-lived object URLs.
- Limit page/segment request rates and concurrent extraction jobs.
- Use short-lived, scoped tokens and server-side revocation.
- Separate reader delivery from unrestricted document download and export endpoints.
- Prevent protected content from leaking through search snippets, public previews, caches, logs, support tools, or AI traces.
- Test direct API calls and IDOR/BOLA attempts; hiding a UI control is not an authorization control.

### 5.4 Audit and incident handling
Record minimum necessary events: asset, user/account pseudonymous ID, entitlement decision, session, page/segment access, timestamp, coarse abuse signal, action taken, and policy version. Restrict audit access, define retention, and avoid storing page content in security logs.

Provide an investigation workflow: detect → preserve relevant evidence → assess confidence and impact → notify/review where appropriate → apply proportionate action → support appeal → document resolution. Do not expose a user's full identity in a watermark or to other learners.

## 6. Material Intelligence and AQENLY Professor integration

For content whose rights permit processing, Material Intelligence should:
- extract structure with page/section/figure/table traceability;
- map content to versioned subjects, topics, concepts, competencies, and requirements;
- identify coverage gaps, duplicates, inconsistencies, and possible outdated passages;
- retain source spans and confidence for derived facts;
- distinguish source text from AI-generated summaries, explanations, and exercises;
- support learner questions anchored to the currently viewed passage;
- allow the Professor to explain a selected section, teach prerequisites, compare concepts, ask a diagnostic question, or generate a practice activity;
- link an activity and resulting evidence to the source version and relevant knowledge nodes;
- schedule retrieval/revision based on learner evidence, not merely on pages viewed.

Reading time, page views, highlights, and completion markers are engagement observations—not proof of mastery. Only valid assessment and retrieval evidence may update mastery estimates.

The model/provider must receive only the minimum authorized excerpts needed for a task. Provider eligibility, data class, age cohort, retention, and license permissions must be checked before processing. If AI processing is not licensed, the asset may remain readable while AI-derived features are disabled.

## 7. Rights clearance and license operations

A license review must explicitly cover, as applicable:
- hosting and storage;
- in-platform display, streaming, and page/segment rendering;
- OCR, extraction, indexing, search, embeddings, and retrieval;
- processing by external AI providers and subprocessors;
- summaries, translations, adaptations, concept maps, transcripts, and generated questions;
- display of excerpts, quotations, diagrams, and thumbnails;
- accessibility functions, including screen readers, text alternatives, and text-to-speech;
- caching, backup, disaster recovery, and deletion timelines;
- user cohorts, number of seats, territory, term, pricing model, and attribution;
- sublicensing or institutional access, if any;
- takedown, expiry, revocation, audit, and treatment of learner annotations/derivatives after termination.

A generic permission to "use the material" is insufficient. Rights must match each operation. Legal review is required for copyright exceptions, user representations, public-domain/open-license status, and commercial use. The platform must support disabling a processing or distribution operation when its permission is absent or expires.

## 8. Accessibility, usability, and offline behavior

- Support keyboard navigation, semantic structure, text scaling, contrast, and assistive technologies.
- Provide accessible alternatives where a protected visual or scanned asset is not independently accessible, subject to rights and technical feasibility.
- Preserve learner-created notes and bookmarks according to the learner's data rights and retention policy.
- Avoid overlays, watermarks, or controls that make ordinary reading materially harder.
- Do not promise offline access by default. Offline storage creates a local-copy and revocation problem and conflicts with the default no-download model. Consider it only for content whose license expressly permits offline caching and with a separately reviewed encrypted/offline access design.

## 9. Entitlements, lifecycle, and revocation

Every protected access must validate:
- authenticated account and learner context;
- asset availability and publication state;
- subscription/plan entitlement or specific purchase/grant;
- license audience, territory, time window, and usage limits;
- session/device policy and abuse status;
- any institutional or guardian scope required for the cohort.

On cancellation, expiry, license revocation, takedown, account suspension, or rights-holder instruction, stop new access promptly and revoke active delivery tokens where supported. Define separately how long annotations, learning evidence, and lawful user-created notes remain available. Do not delete learner records indiscriminately when only a content license has expired; detach or redact protected excerpts as required.

## 10. Product and security acceptance criteria

A release candidate must demonstrate:
1. a user without entitlement cannot open a protected asset by URL, API, guessed ID, search, or cached request;
2. one learner cannot access another learner's private upload, notes, annotations, or derived artifacts;
3. protected catalog assets are not exposed through public storage or durable original-file URLs;
4. short-lived delivery tokens expire and cannot be reused outside their intended scope;
5. entitlement expiry and license revocation stop new delivery and invalidate active access within the defined revocation objective;
6. direct API calls cannot bypass page/segment limits or authorization;
7. concurrent-session and abnormal extraction controls are server-enforced and tested;
8. watermarks are individualized, traceable through restricted mappings, and do not materially impair reading;
9. private user uploads are not added to shared catalogs, search corpora, or model contexts for other users;
10. each AI-derived output has source/version provenance and is disabled where rights do not permit processing;
11. annotations remain private and any export excludes protected source content unless explicitly permitted;
12. keyboard, screen-reader, zoom, and mobile reading paths are tested;
13. logs and analytics do not contain full document contents, credentials, or reusable tokens;
14. incident, takedown, appeal, and deletion/revocation paths are tested.

A UI demonstration or a disabled download button does not satisfy these criteria.

## 11. Metrics and validation

Measure:
- time from entitlement grant to successful first reading;
- reader completion and accessibility failure rates;
- proportion of assets with complete rights metadata;
- percentage of AI-derived outputs with source traceability;
- unauthorized access denial rate and false-positive rate;
- suspicious extraction events per 1,000 reading sessions;
- time to revoke access after entitlement/license termination;
- confirmed redistribution incidents and time to resolution;
- support contacts caused by reader friction;
- learning outcomes from Professor-supported material use versus passive reading.

Do not optimize solely for pages viewed or time in reader. Validate whether the Library improves learning efficiency, retention, and learner outcomes.

## 12. Delivery sequence and open decisions

1. **Foundation:** rights metadata, private asset lifecycle, authorization contract, threat model, audit events, deletion/revocation, and accessibility requirements.
2. **Initial reader:** secure in-platform reading for AQENLY-owned/commissioned or otherwise cleared materials, plus private learner uploads. User uploads remain private by default.
3. **Learning integration:** source-grounded Professor interactions, annotations, concept mapping, exercises, and revision for rights-cleared assets.
4. **Catalog expansion:** publisher/teacher licenses, collection management, entitlement packages, and institutional rights.
5. **Marketplace (later):** creator onboarding, rights verification, moderation, royalties/revenue share, takedowns, quality controls, and dispute handling.

Before freezing implementation, validate rendering architecture, page/segment delivery, OCR and accessibility, watermark robustness, abuse thresholds, storage/egress economics, and license templates. No DRM vendor, provider, or rendering library is selected by this document.

## 13. Non-goals and explicit limitations

- Guaranteeing that no user can photograph, screenshot, record, or manually reproduce displayed content.
- Treating every personal capture as the same risk as bulk redistribution.
- Assuming that paid subscription grants copyright ownership or redistribution rights.
- Turning private learner uploads into a shared AQENLY library without separate permission.
- Treating AI-generated summaries or questions as automatically licensed, accurate, or source-equivalent.
- Building a creator marketplace before rights, moderation, payments, and demand are validated.

This specification is a product and architecture baseline, not evidence that controls are implemented or that a license/legal review has been completed.
