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