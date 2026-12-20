# Source Registry and Content Rights Operations

**Status:** operational specification. No source is approved for commercial collection or redistribution merely because it is public or technically accessible.

## 1. Purpose

Maintain a governed catalog of sources used to discover, verify, ingest, transform, display, and monitor AQENLY content. Source reliability and legal permission are separate dimensions: a source may be authoritative but not reusable, or reusable but not authoritative for a particular fact.

## 2. Source registry record

Every connector/source must record:
- stable source ID and publisher/authority;
- official name, domain, canonical entry point, API/feed/documentation;
- jurisdiction, subject area, and data classes;
- authority level for each fact category;
- discovery, verification, and content roles;
- collection method (API, feed, bulk download, manual, permitted crawl);
- authentication and credential owner, if any;
- terms of service, license, copyright notice, and robots/crawl constraints where applicable;
- permitted actions: discover, fetch, store, transform, summarize, display, quote, redistribute, commercial use;
- attribution requirements and rate limits;
- retention, cache, and deletion constraints;
- source cadence, last checked, last successful fetch, and freshness SLA proposal;
- reliability history, error rate, and known coverage gaps;
- rights reviewer, decision date, expiry/review trigger, and evidence link.

## 3. Authority classification

Use a per-fact hierarchy rather than one universal ranking:
1. competent official issuing authority for the fact;
2. official gazette/legislation or official examination body;
3. authorized institutional publication;
4. licensed provider with documented provenance;
5. reputable secondary source;
6. aggregator/community submission;
7. search result or unverified social post.

A secondary source may discover a record but cannot override a current official source. Conflicting authoritative sources remain unresolved until the competent authority or legal interpretation resolves them.

## 4. Rights decision matrix

For each source, assess independently:
- access permission;
- automated collection permission;
- storage permission;
- text/data mining permission;
- transformation/derivative permission;
- display/excerpt permission;
- redistribution permission;
- commercial-use permission;
- attribution requirements;
- database rights and contractual restrictions;
- personal-data processing implications;
- geographic and temporal scope.

Decision states:
- **Approved:** permitted scope documented and reviewer identified.
- **Conditional:** only listed actions permitted; technical enforcement required.
- **Link-only:** may link to source; do not copy protected content.
- **Manual-review:** no automated use until resolved.
- **Rejected:** use prohibited or unacceptable risk.
- **Expired:** approval no longer valid pending reassessment.

Never infer permission from public accessibility, robots.txt, an API being reachable, or another site's use of the same data.

## 5. Connector lifecycle

Proposed → technical discovery → authority review → rights review → security/privacy review → test collection → quality evaluation → approved limited rollout → monitored operation → suspended/retired.

Before rollout, prove:
- source identity and fact authority;
- permitted collection and commercial use;
- stable parsing and version detection;
- rate limits and failure handling;
- provenance retention;
- deletion and takedown handling;
- source freshness and operational owner.

## 6. Collector behavior

- Prefer documented APIs, feeds, bulk downloads, and official open-data channels.
- Respect authentication, terms, rate limits, robots directives, and technical constraints; legal permission is not replaced by robots directives.
- Identify collector with a responsible contact where appropriate.
- Use conditional requests and incremental sync when permitted.
- Avoid repeated full crawls and unnecessary load.
- Store source snapshots only within allowed retention.
- Hash versions and retain retrieval metadata.
- Make collection idempotent and observable.
- Stop automatically on rights expiry, takedown, authentication failure, or abnormal source behavior pending review.

## 7. Derived content and user uploads

For each derivative, retain source relationships, transformation, model/tool version, author/reviewer, and rights basis. A summary, extracted table, question, embedding, or normalized fact may still be a derivative subject to restrictions; do not assume transformation eliminates rights obligations.

User uploads are private by default. User possession does not automatically grant AQENLY rights to redistribute or train models on the material. Obtain appropriate notice/permission and enforce the user's sharing choice.

## 8. Initial source research queue

Research candidates for AQENLY Exams include:
- Imprensa Nacional / Diário Oficial da União and INLABS;
- official federal, state, and municipal gazettes;
- official examination-board and organizing-body pages;
- official agency and institution portals;
- open-data portals and documented APIs;
- authorized or openly licensed datasets.

Candidates are not approvals. Each source requires a completed registry entry and rights decision before commercial collection or display beyond linking/metadata permitted by the source.

For Admissions, Academic, Driving, and Professional, identify the competent authority and content owner per exam, institution, jurisdiction, or certification framework. A generic web search is a discovery mechanism, not a rights or authority decision.

## 9. Monitoring and takedown

Provide a contact and process for rights complaints, corrections, takedowns, and source-owner requests. On credible notice:
1. preserve only the minimum audit evidence legally necessary;
2. suspend affected publication/collection when risk warrants;
3. identify dependent derivatives, items, plans, and notifications;
4. assess user impact;
5. remove/restrict content as required;
6. document decision and notify affected parties when appropriate;
7. prevent automatic re-ingestion until cleared.

## 10. Release gate

No source-backed public fact or content asset is production-ready without an authority decision, rights state, provenance, freshness policy, and correction/takedown path. Unresolved commercial-use rights are a blocker for copying, storing, transforming, or redistributing protected material.

## 11. Initial evidence review — Brazil public-examination discovery (20 December 2026)

The following are **candidate source assessments**, not blanket legal approvals. Revalidate terms, API behavior, and coverage before operational rollout.

### 11.1 Imprensa Nacional / INLABS

Official portal: https://inlabs.in.gov.br/acessar.php  
Automation repository: https://github.com/Imprensa-Nacional/inlabs  
Official institution: https://www.gov.br/imprensanacional/pt-br

Observed facts:
- INLABS provides DOU publication content in XML and PDF as an experimental open-data format.
- Its portal states daily availability from 10:00 Brasília time and warns that the XML format does not replace the certified publication.
- The public automation repository states INLABS keeps the most recent four months available there; older collections require the Open Data portal.

AQENLY treatment:
- **Discovery/collection candidate:** yes, subject to access and use review.
- **Authority for final legal/publication confirmation:** the certified official publication remains controlling.
- **Potential use:** identify relevant acts, discover notices/amendments, retain source references and compare publication versions where permitted.
- **Open question:** the reviewed pages do not, by themselves, settle all commercial storage, transformation, excerpt, redistribution, and retention rights for every content category. Record a rights decision before copying or republishing content.
- **Operational limitation:** do not assume INLABS is a permanent historical archive; design for historical-data sources and official links.

### 11.2 Querido Diário / Open Knowledge Brasil

API documentation: https://docs.queridodiario.ok.org.br/pt-br/latest/utilizando/api-publica.html  
Access/coverage levels: https://queridodiario.org.br/acesso  
Terms: https://queridodiario.org.br/termos  
Project: https://ok.org.br/projetos/querido-diario/

Observed facts:
- The project exposes a public API for searching municipal official gazettes.
- Its documentation gives a reference rate of 60 requests per minute and asks consumers to use a low request rate to protect service stability.
- The project describes CC BY 4.0 coverage for its available content, while noting that material may identify a different specific license.
- Municipal coverage is uneven and classified into access levels; some municipalities have no source or unavailable/closed formats.

AQENLY treatment:
- **Discovery candidate:** strong for municipal-gazette discovery in supported territories.
- **Rights candidate:** CC BY 4.0 where the specific material is covered and no exception overrides it; preserve attribution and license evidence.
- **Not a national completeness guarantee:** use coverage levels per municipality; never infer absence of a notice from no API result.
- **Collection method:** prefer documented API use, obey the published rate guidance, cache only as permitted, and preserve API/source provenance.
- **Critical caution:** the API result is a discovery/processing path; verify the underlying official act and issuing authority before treating a fact as definitive.

### 11.3 Radar Concursos — open dataset

Dataset: https://radardeconcurso.com.br/dados  
Terms: https://radardeconcurso.com.br/termos

Observed facts:
- The dataset page explicitly offers a CSV, data dictionary, declared coverage limits, and CC BY 4.0 licensing including commercial use with attribution.
- The publisher states that its coverage is not the universe of Brazilian public examinations and identifies Cebraspe as its most complete series, with historical coverage from 2015.
- Its terms distinguish reusable factual data from the publisher's own organization/presentation and prohibit high-volume automated scraping or republishing the site/acervo as a substitute.

AQENLY treatment:
- **Candidate for licensed discovery metadata:** yes, under the dataset-specific CC BY 4.0 terms and attribution conditions.
- **Do not scrape/rehost the website or its full presentation:** use the published dataset, not automated extraction of the site.
- **Coverage limitation:** treat as a supplementary discovery feed, not a national source of truth.
- **Verification:** every opportunity and critical fact must be confirmed against the linked official notice/authority.
- **Provenance:** store dataset version/retrieval date, attribution, source URL, and any downstream corrections.

### 11.4 Examination boards and organizing bodies

Candidate official portals include:
- Cebraspe: https://www.cebraspe.org.br/
- FGV Conhecimento: https://conhecimento.fgv.br/concursos
- Vunesp: https://www.vunesp.com.br/
- Fundação Carlos Chagas: https://www.concursosfcc.com.br/
- Instituto AOCP: https://www.institutoaocp.org.br/
- Fundação Cesgranrio: https://www.cesgranrio.org.br/
- Quadrix: https://www.quadrix.org.br/

These portals are high-value sources for discovering the board's own notices, schedules, results, and answer keys. Their content is not automatically licensed for AQENLY to reproduce. For each board, evaluate terms, copyright notices, automated access restrictions, downloadable materials, question/gabarito rights, and permitted linking/excerpting separately. Until rights are documented, prefer metadata and links to the official source over copying full documents or question text.

### 11.5 Source status at this review

| Source | Discovery value | Authority for current fact | Rights posture | Coverage caveat |
|---|---|---|---|---|
| INLABS | High for DOU acts | Official publication channel; certified publication controls | Manual rights review for commercial copying/derivatives | Recent window in INLABS; historical archive separate |
| Querido Diário API | High for supported municipal gazettes | Verify issuing authority/original act | CC BY 4.0 where applicable; check item-specific exception | Municipality-level uneven coverage |
| Radar Concursos CSV | High supplementary metadata | Not primary; verify official notice | CC BY 4.0 dataset with attribution | Not universe; Cebraspe depth is strongest |
| Board portals | High for board-managed events | Strong for board's own publication | Manual rights review before reproduction | Board-specific, not national opportunity coverage |

No connector above should be marked fully **Approved** for unrestricted commercial ingestion on the basis of this review alone. The source registry must capture the exact permitted operations and evidence before activation.


## Library-specific rights and permitted operations

A source or asset used by AQENLY Library must not be approved through a single generic “commercial use” flag. Record operation-specific permissions for storage, in-platform display/streaming, page/segment rendering, OCR, extraction, indexing, search/embeddings, external AI processing, summaries/translations/adaptations, exercise generation, excerpts/thumbnails, accessibility transformations, caching/backups, and institutional sublicensing where relevant.

Each permission must have an evidence reference, rights holder/provider, audience, territory, effective period, attribution requirement, revocation/takedown path, and review owner. If a required permission is absent, expired, ambiguous, or revoked, fail closed for that operation. Reading may remain available when AI processing is not authorized, if the display license remains valid.

Separate AQENLY-owned/commissioned content, third-party licensed content, official/public-source content, private user uploads, and AQENLY-generated derivatives. A user upload is not evidence of redistribution rights and must remain private by default. Public availability does not automatically grant commercial reuse. A paid subscription grants access only within the rights and entitlement scope; it does not grant copyright ownership or onward distribution rights.

On expiry, revocation, or takedown, propagate the decision to reader delivery, cached assets, OCR, search indexes, embeddings, AI retrieval, and derivatives as required by the applicable rights. Preserve only records that may lawfully remain, such as learner-authored notes or audit evidence, and remove or redact protected excerpts when required. See [AQENLY Library & Content Intelligence](CONTENT-LIBRARY-AND-PROTECTED-DELIVERY.md).
