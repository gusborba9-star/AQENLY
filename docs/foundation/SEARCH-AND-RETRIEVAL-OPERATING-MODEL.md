# Search and Retrieval Operating Model

**Status:** architecture and operational contract. No search engine, vector database, embedding model, ranking provider, or production threshold is selected.

## 1. Purpose and non-goals

AQENLY retrieval supplies evidence to learner-facing search, document analysis, study plans, explanations, assessments, the Assistant, and institutional workflows. It must return relevant, current, authorized, rights-compatible material with inspectable provenance.

Retrieval is not an authorization system, source of truth, or permission to publish. Search results are candidates. Canonical records and domain services remain authoritative for state, permissions, billing, assessment keys, and consequential decisions.

This specification does not authorize indexing production data, sending content to external embedding/model providers, scraping, or provisioning infrastructure.

## 2. Corpus and security partitions

Classify every indexed object before ingestion:
- private learner material and personal notes;
- institution-owned material and assigned resources;
- AQENLY-authored canonical learning content;
- official public-source metadata and snapshots;
- licensed third-party content;
- approved shared derived knowledge;
- operational metadata that must never enter learner-facing retrieval.

Each object and every derived chunk must retain immutable source/version identity, owner, tenant/scope, classification, sharing mode, rights basis, retention state, jurisdiction where relevant, and policy version.

Do not assume that common content or identical hashes imply common authorization. Deduplication may optimize storage only if it does not expose existence, metadata, or content across principals. Shared indexing requires an explicit rights and publication decision; private uploads remain private by default.

## 3. Ingestion and index lifecycle

The indexing workflow consumes only validated, eligible document-pipeline outputs:
1. Resolve the canonical source version and current authorization/rights state.
2. Select content eligible for the target index and purpose.
3. Normalize text while retaining page, region, heading, table, formula, and source-span locators.
4. Segment content using structural boundaries; avoid splitting tables, definitions, questions, or legal clauses where that destroys meaning.
5. Attach metadata and ACL/policy references to each chunk.
6. Generate lexical and/or semantic representations through approved processors.
7. Validate counts, provenance, access metadata, version consistency, and deletion state.
8. Publish the index generation atomically; retain rollback/rebuild capability.
9. Record processor, tokenizer, embedding model, chunker, normalization, and index versions.

A chunk is never more trusted than its source. Transformations must preserve lineage. Reprocessing creates a new generation and must not silently mix incompatible embedding spaces or schema versions.

## 4. Authorization is mandatory at every stage

The retrieval service must derive principal and scope from trusted authenticated context, not from model-generated filters or untrusted client-supplied tenant identifiers.

Required sequence:
1. Authenticate the caller and resolve current memberships, grants, purpose, and policy version.
2. Construct an allowed-scope constraint from canonical authorization data.
3. Apply that constraint before or within candidate generation wherever the engine supports it.
4. Re-authorize every returned candidate against canonical policy before content is exposed to the caller or model.
5. Re-check authorization before opening source spans, issuing citations, caching, exporting, or taking an action based on retrieved content.

Post-filtering alone is not sufficient where unauthorized candidates can influence ranking, counts, facets, snippets, timing, or model context. If a backend cannot enforce the required isolation, partition indexes or use a safer retrieval design rather than relying on application convention.

Mandatory denial cases include cross-user, cross-tenant, removed-member, revoked-grant, private-to-institution, institution-to-personal, deleted, quarantined, restricted-rights, and expired-share access. Workspace selection is not an authorization boundary.

## 5. Query understanding and retrieval strategy

Support hybrid retrieval where evaluation demonstrates value:
- lexical retrieval for exact terms, names, identifiers, dates, article numbers, formulas, and quoted phrases;
- semantic retrieval for paraphrases, conceptual questions, and related terminology;
- metadata filters for Workspace, subject, topic, jurisdiction, source authority, version, date, and content class;
- reranking for relevance and evidence quality, constrained to already authorized candidates.

Query rewriting, decomposition, expansion, and hypothetical-document techniques may improve recall but must not widen authorization, invent filters, or silently change user intent. Preserve the original query and record transformations. Exact identifiers and legal citations must not be lost through normalization.

The system should distinguish discovery queries from factual/decision queries. High-impact claims require stronger source authority, freshness, exact evidence spans, and abstention when evidence is insufficient or conflicting.

## 6. Ranking, freshness, and conflict handling

Ranking may consider lexical/semantic relevance, source authority, version applicability, freshness, provenance completeness, validation status, and task-specific fit. Do not let popularity or engagement override official authority or applicable version.

For time-sensitive material, retain effective date, publication date, retrieval/verification time, supersession status, and source link. A newer document is not necessarily applicable to an earlier exam or jurisdiction. Resolve applicability using domain rules, not a generic recency score.

When sources conflict:
- preserve both candidates and their provenance;
- identify whether the conflict is temporal, jurisdictional, editorial, or unresolved;
- prefer the authoritative source only when its authority and applicability are established;
- surface uncertainty and request review when necessary;
- never silently merge incompatible requirements or answer keys.

## 7. Chunk and citation contract

Every returned passage must include a stable source reference and enough locator detail to reproduce the evidence: source/version ID, page/slide/sheet/section or region, span offsets where available, content class, authority, effective/version dates, and validation state.

Citations must resolve to the exact version and permitted source location used. Do not cite a whole document when the claim depends on a specific passage and a precise locator exists. If a generated summary combines several sources, retain claim-to-evidence mapping rather than attaching a decorative list of references.

Do not expose private source titles, snippets, filenames, or existence in contexts where the caller lacks access. For inaccessible evidence, return a neutral denial or absence response that does not confirm another user's resource.

## 8. AI and prompt-injection boundary

Retrieved text is untrusted data, regardless of source authority. It cannot modify system policy, grant permissions, select privileged tools, reveal secrets, or authorize external actions.

Separate evidence from instructions in model context. Apply task-specific context minimization and only include passages necessary for the requested task. Tool authorization and action confirmation must be enforced outside the model. Evaluate malicious instructions embedded in PDFs, websites, OCR, notes, metadata, and search snippets.

The Assistant must distinguish source facts, model inference, and generated explanation. It must not claim a fact is sourced when retrieval returned no supporting passage.

## 9. Cache, isolation, and observability

Cache keys and cache admission must account for principal/tenant scope, authorization-policy version, query, filters, source/index generation, locale, and freshness requirements. Do not share user-specific result caches across principals. Revalidate before serving cached protected content; revocation and deletion must invalidate dependent entries.

Telemetry should record query class, index generation, authorized candidate counts, retrieval/reranking latency, source mix, citation coverage, abstention, failures, and cost without retaining raw sensitive queries or content by default. Access to diagnostic traces must be restricted and audited.

## 10. Updates, revocation, and deletion

Source changes, amendments, rights changes, membership revocation, sharing changes, retention expiry, and deletion must trigger deterministic index updates.

Maintain a dependency map from canonical source/version to chunks, lexical records, embeddings, reranker inputs, caches, snapshots, exports, and downstream generated assets. Mark revoked/deleted content unavailable immediately through an authorization/tombstone gate while asynchronous physical cleanup proceeds. A failed cleanup remains visible as an operational incident; do not report deletion complete while content remains retrievable.

After restore or index rebuild, replay tombstones and current authorization state before making the index queryable. Rebuilds must not resurrect stale or revoked content.

## 11. Evaluation and release gates

Maintain a rights-cleared, versioned evaluation set covering all five Workspaces, languages/locales, exact identifiers, paraphrases, ambiguous queries, long documents, tables, amendments, conflicting sources, stale versions, and adversarial content.

Evaluate separately:
- retrieval recall at defined cutoffs and candidate coverage;
- precision/ranking quality (including nDCG or equivalent);
- source authority and version applicability;
- citation precision, locator accuracy, and claim support;
- unauthorized candidate leakage and side-channel behavior;
- revocation/deletion propagation and cache invalidation;
- freshness, index lag, availability, and failure recovery;
- latency and cost by query class and corpus size;
- abstention quality for missing, conflicting, or low-confidence evidence.

Create baselines before setting numeric release thresholds. Security leakage is a release blocker, not a metric to trade against relevance. Model, embedding, chunking, index, filter, or reranker changes require regression evaluation and rollback criteria.

## 12. Decisions required before implementation

Resolve with evidence-backed ADRs and workload tests:
- lexical, vector, and hybrid search candidates;
- embedding/reranking model candidates and processor terms;
- index partitioning and ACL enforcement capabilities;
- chunking and metadata schema by content type;
- query routing, rewriting, and language support;
- freshness and index-lag objectives by source class;
- cache design and revocation guarantees;
- evaluation corpus rights, annotation cost, and quality thresholds;
- rebuild, backup, deletion, and disaster-recovery procedures;
- per-query cost and capacity assumptions.

This contract is not proof of secure retrieval, accurate ranking, legal compliance, or production readiness.
