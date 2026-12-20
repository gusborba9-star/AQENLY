# AI Provider Eligibility and Minor-Safety Review

**Review date:** 2026-12-20  
**Status:** preliminary contractual screening from published provider materials; not legal advice, not a signed provider approval, and not a final vendor selection.

## 1. Why this is a release gate

AQENLY's intended audience spans public-exam candidates, admissions candidates, school learners, university learners, and professional learners. Some cohorts are predictably under 18. A provider cannot be approved solely because its model performs well or its API is technically callable.

Every model route must pass two separate gates:
1. **Contractual eligibility:** the provider's current terms permit the specific AQENLY product, user population, use case, data class, geography, and deployment mode.
2. **Operational child safety and privacy:** AQENLY has implemented the safeguards, notices, age/guardian flows, monitoring, escalation, retention, and deletion controls required by law and provider policy.

An API backend call does not automatically remove restrictions that apply to the customer application or its end users.

## 2. Preliminary provider screen

| Provider/API family | Published position relevant to minors | Preliminary AQENLY status |
|---|---|---|
| OpenAI API | OpenAI publishes explicit under-18 developer guidance requiring age-appropriate disclosures, content safeguards, monitoring/reporting, and reasonable age assurance where appropriate. It says personal data of children under 13 or below the applicable digital-consent age should not be processed without Zero Data Retention. The Services Agreement also requires parental/guardian consent for minors using OpenAI Services. | **Conditionally eligible for evaluation**, subject to contractual confirmation, applicable Brazilian law review, age/guardian controls, child-safety program, and ZDR before any prohibited under-age personal-data processing. |
| Anthropic Claude API | Anthropic publishes specific guidance for organizations whose products let minors directly interact with its APIs. It calls for additional safeguards such as age verification, moderation/filtering, monitoring/reporting, educational guidance, regulatory compliance, and disclosure that users are interacting with AI. Anthropic may audit compliance. | **Conditionally eligible for evaluation**, subject to required safeguards, written confirmation for AQENLY's exact audience and use cases, privacy/legal review, and operational readiness. |
| Google Gemini API / Google AI Studio | Gemini API Additional Terms effective 2026-03-23 state that the developer must be 18+ and must not use the services in an API Client directed toward or likely to be accessed by people under 18. The terms also characterize the services as for professional/business development, not consumer use. | **Blocked for AQENLY user-facing flows exposed to minors under the published terms; additional eligibility unresolved for the adult-facing B2C SaaS use case.** Do not route minor-facing requests or build a dependency on this API unless Google provides explicit written authorization/clarification covering AQENLY's product, audience, and use. |
| Google Cloud Generative AI services | Current Google Cloud Service Specific Terms include an age restriction against use in websites, customer applications, or online services directed toward or likely to be accessed by under-18 users. | **Treat as blocked for minor-facing AQENLY flows** unless the exact product terms and written Google clarification establish otherwise. Do not assume Vertex AI removes the restriction. |

This table is a screening decision, not a legal opinion. Terms may change, and provider product families can have distinct contractual regimes. Re-check exact terms immediately before procurement and launch.

### OpenRouter aggregator (not a model provider)
OpenRouter's published Terms of Service describe the service as an aggregator/proxy to third-party model APIs, require the customer to select and assess models for its use case, preserve applicable Model Provider Terms, and note that providers may restrict organizations, regions or users. Its published Terms and Privacy Policy also state an 18+ eligibility condition for use of its service. The scope of that age condition for a business API customer serving downstream learners is not sufficiently clear from the public materials reviewed. Treat OpenRouter as **contractually unresolved for minor-facing AQENLY use** until written clarification and DPA/legal review are complete. OpenRouter endpoint retention tiers (ZDR, Safety Retention, Retention and Training) do not replace review of the underlying provider or any enabled tool/subprocessor. See [OpenRouter Terms](https://openrouter.ai/terms/), [OpenRouter Privacy Policy](https://openrouter.ai/privacy/), and [OpenRouter FAQ](https://openrouter.ai/docs/faq).

## 3. Primary source record

### OpenRouter
- [Terms of Service](https://openrouter.ai/terms/): customer model-selection responsibility, Model Provider Terms, user/content license, prompt logging opt-in and service eligibility.
- [Privacy Policy](https://openrouter.ai/privacy/): API payload and file handling, provider transmission, retention and transfer disclosures.
- [FAQ](https://openrouter.ai/docs/faq): request metadata, prompt/completion logging defaults, provider data policies and retention tiers.
- [Zero Data Retention documentation](https://openrouter.ai/docs/guides/features/zdr): ZDR, Safety Retention, Retention and Training distinctions and exceptions.

### OpenAI
- [Under-18 guidance for API developers](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance): additional safeguards for applications serving minors; special restriction concerning personal data of children under 13 or below applicable digital-consent age without Zero Data Retention.
- [OpenAI Services Agreement](https://cdn.openai.com/osa/openai-services-agreement.pdf): API may be integrated into customer applications and made available to end users; customer must obtain/maintain necessary consents; minors may not use Services without parental or guardian consent; customer content is not used to improve services unless explicitly agreed under this agreement.
- [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data): endpoint-specific retention and Zero Data Retention eligibility must be checked. Do not infer ZDR coverage for every feature or endpoint.

### Anthropic
- [Guidelines for Organizations Serving Minors](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors): age verification, moderation/filtering, monitoring/reporting, educational guidance, regulatory compliance, and AI-interaction disclosure.
- [Child safety guidance for developers](https://support.claude.com/en/articles/15591275-child-safety-guidance-for-developers): developer responsibilities for direct minor interaction, safety program, detection, and escalation.
- [API data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention): retention depends on endpoint, feature, and approved arrangements; verify each exact feature and any Zero Data Retention agreement.

### Google
- [Gemini API Additional Terms of Service](https://aistudio.google.com/docs/terms): effective 2026-03-23; Age Requirements and Use Restrictions sections; paid/unpaid data-use terms are separate from age eligibility.
- [Google Cloud Service Specific Terms](https://cloud.google.com/terms/service-terms): Generative AI Service age restriction; confirm the exact product schedule applicable to any proposed Google Cloud route.

## 4. Required AQENLY safeguards before serving minors

The platform must define and validate, at minimum:
- age-band handling and proportionate age assurance, without collecting excess identity data;
- guardian consent/authorization where required, with verifiable records and withdrawal handling;
- school/institution roles and boundaries, including guardian, educator, administrator, and learner visibility;
- age-appropriate AI disclosure, onboarding, controls, and explanations;
- content moderation for prompts, uploads, retrieved material, generated outputs, and tool results;
- controls for sexual content, grooming, exploitation, self-harm, violence, dangerous instructions, and other child-safety risks;
- monitoring, reporting, escalation, incident preservation, and legally required notifications;
- safeguards against profiling, manipulative engagement, inappropriate personalization, and overreliance;
- data minimization, purpose limitation, retention, deletion, export, and provider-specific processing controls;
- separation of adult-only capabilities from minor-facing experiences where the law or provider contract requires it;
- documented safety testing across all five Workspaces and supported languages.

A generic content filter or an age checkbox is not a child-safety program. The design must reflect the actual product surfaces, content types, user interactions, and escalation responsibilities.

## 5. Brazil-specific legal review

Before any minor cohort is enabled, obtain qualified Brazilian legal/privacy review covering LGPD, the best-interest principle, child/adolescent data processing, guardian consent where applicable, school/institution processing roles, international data transfers, retention, profiling, and applicable child/adolescent online-safety rules. The [Brazil Digital Child Protection](BRAZIL-DIGITAL-CHILD-PROTECTION.md) specification maps Lei nº 15.211/2025 (ECA Digital), LGPD Article 14, and ANPD Enunciado nº 1/2023 to product requirements.

Do not assume that the US COPPA threshold of 13 defines the Brazilian age/consent threshold. Provider-specific under-13 clauses and Brazilian legal requirements are separate controls; the stricter applicable constraint governs the route.

## 6. Provider approval checklist

A provider/model/feature route cannot move from candidate to approved until the record contains:
1. exact legal entity, API product, endpoint, model, feature, and terms version;
2. explicit age eligibility for every target cohort and geography;
3. data categories, purpose, retention, deletion, training use, residency, and subprocessors;
4. signed DPA and other required contractual documents;
5. written provider clarification for ambiguous restrictions;
6. ZDR or other required retention configuration verified for the exact endpoint/features;
7. child-safety safeguards and incident escalation tested;
8. task-specific quality, latency, availability, and cost benchmarks;
9. fallback route that independently passes the same eligibility and data-policy checks;
10. owner, legal/privacy approval, review date, and change-monitoring trigger.

No provider approval can be inherited by a different endpoint, model family, cloud marketplace, managed-agent feature, or region without reviewing its terms.

## 7. Decision

For the current AQENLY audience, retain provider-neutral orchestration and use OpenRouter as the preferred aggregator architecture only. OpenRouter itself is a separate contractual gate, not a substitute for downstream provider eligibility. Treat OpenAI API and Anthropic API as conditional candidates for controlled evaluation after child-safety and legal gates are designed. Exclude Google Gemini API and Google Cloud Generative AI from minor-facing routes under the current published restrictions. Separately, obtain written Google clarification that the consumer-facing AQENLY SaaS model is permitted under the professional/business-purpose restriction before considering any adult-only route.

Do not make a provider selection or send real learner/minor data to any provider as part of this documentation work.
