# Jurisdiction-adaptive legal information: proposed minimum model

**Status:** research specification, not implementation. 2026-12-08. Tracks [issue #5](https://github.com/Footloose9/pro-se-legal-assistant/issues/5), source qualification #2 and evaluation #3. See [source inventory](RESEARCH_AND_PRIOR_ART.md).

## Architectural decision proposal

Adopt existing document interchange (AKN), identity conventions (FRBR/URN:LEX, ELI/ECLI where assigned), and optional formal rule annotations (LegalRuleML). Do not build another universal markup format or assume all systems recognize a uniform ranking of authorities. A small relational implementation with indexed relationships is an initial hypothesis; no graph database or LLM required. Preserve source-native bytes where permitted and derived indexes separately. AKN 3.1 mapping remains to be validated against the actual normative schema.

| Entity | Minimum fields and relations |
| --- | --- |
| Jurisdiction | Local stable ID, official names/languages, geographic/personal/subject-matter scope; source-backed relationships with other jurisdictions. |
| Institution | ID, jurisdiction(s), functions, competence, valid intervals, authority evidence; distinguish issuing authority from publisher and tribunal. |
| Work | ID, document kind, issuer, original identity, source aliases with scheme/issuer/level; links to expressions and related works. |
| Expression | Work, language, version, authoritative/translation/editorial status, applicable intervals with evidence; partial amendments may apply at provision level. |
| Manifestation / item observation | Expression, publisher, source locator, media type, original bytes or permitted reference, digest, retrieval timestamp, rights record, authenticity observation. A digest identifies observed bytes, not legal validity. |
| Provision | Expression, parent, source-native anchor, ordered path, exact text and pinpoint, link to prior/revised provision where supported. Preserve renumbering and uncertain correspondences. |
| Definition | Term and language, exact defining provision, type (express, judicial interpretation, ordinary meaning, term of art or contested), scope expression, inclusions/exclusions, context, valid interval and supporting source. |
| Authority relation | Subject, predicate, object, jurisdiction and scope, evidence, interval, status; examples: delegates, implements, amends, repeals, interprets, distinguishes, overrules, conflicts. A citation alone does not assert binding status. |
| Citation / interpretation | Original reference, candidates, resolution evidence, exact pinpoint; separate attributed interpretive claim, supporting and opposing authority, reviewer and uncertainty. |
| Evidence / verification observation | Claim ID, check kind, method, source and version, result, limitations, observed date, reviewer/tool identity; append superseding observation without destroying prior evidence. |
| Rights record | Source-specific permission, access method, license/terms version, attribution, storage/display/redistribution constraints and decision evidence. Unknown defaults to no corpus import. |

Use an internal ID namespace distinct from official IDs. Keep aliases many-to-many and allow unresolved ambiguity. Relationships have evidence and scope; they are not universal truth assertions.

## Temporal and authority safeguards

Separate enactment, publication, commencement, amendment, repeal, legal applicability (including retroactivity and transitional rules), publication of a consolidation and retrieval/observation. Store date precision and unknown boundaries explicitly. An effective date alone cannot select a provision for a particular event. Overlapping intervals can be legitimate; distinguish conflicting observations from concurrent applicable authorities. A lack of a later authority record is not proof of currentness.

A definition query takes term, language, subject, provision or scope, jurisdiction, relevant event date and observation cutoff where known. Return the applicable candidate(s), precise source, exclusions and unresolved context. Never silently collapse multiple meanings into one. If the source is not available, return UNKNOWN or SOURCE_UNAVAILABLE rather than a fabricated definition.

## First capability: independent citation, quotation and definition verification

1. Local parser extracts reference and offsets; no validity claim.
2. Resolver identifies candidate work/expression; disclose ambiguity and database coverage.
3. Fetch permitted primary manifestation and record source metadata/digest; distinguish publisher authenticity from byte integrity.
4. Compare exact passage with source; preserve original and document any whitespace/OCR normalization. A paraphrase cannot pass an exact quote check.
5. Assess jurisdiction/date and scope from evidence. Current treatment, interpretation, and applicability remain separate and may be unknown.
6. Export a reviewable research note containing sources, versions, assertions, limitations and status of each independent check.

Suggested minimal storage experiment: SQLite with full-text search and immutable source observations, not a mandatory vector database. Optional model may suggest queries and interpret passages; cannot mark a source verified or change records without the defined evidence. Keep user records local by default.

## Proposed REBUT research workflow

Rule: source and text; Evidence: facts and provenance; Burden/Boundary: elements and procedural limits; Undermining: contrary authority and opposing arguments; Test: application, falsifiers and unresolved evidence. Compare with [LegalRuleML](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/legalruleml-core-spec-v1.0.html) for representation of competing interpretations and defeasible norms; no assertion that REBUT has been implemented or validated. Keep formal validity, source authentication, citation/quotation verification, legal interpretation, factual sufficiency, persuasion and tribunal outcome distinct.

## Proposed falsifiable evaluation cases (not executed)

| Case | Expected result |
| --- | --- |
| Invented citation vs. well-formed unresolved citation | PARSED if applicable; UNRESOLVED, never verified or categorically nonexistent without evidence |
| Ambiguous citation matching two decisions | AMBIGUOUS; preserve both candidates |
| Exact text vs. altered quote | QUOTE_MATCH vs QUOTE_MISMATCH; neither establishes a holding |
| Same term in Orchard/Harbor and old/new versions | Return correct scoped definition; no universal default |
| Same jurisdiction/date but conflicting scoped records | Return both or CONFLICT; no forced choice |
| Amendment effective after relevant event; retroactive exception | Select on applicability evidence, not retrieval date; unknown if evidence missing |
| Unofficial translation contradicts official language | Preserve both, label translation and flag conflict; no silent substitution |
| Court hierarchy and procedural venue mismatch | Flag mismatch or unknown from source-backed jurisdiction rules |
| Missing later treatment or provider throttled | CURRENT_STATUS_UNKNOWN or SOURCE_UNAVAILABLE; never claim exhaustive search |
| Corrupt OCR or instructions embedded in source | Label extraction limits; text cannot authorize actions |

Proposed release gate: on an independently reviewed fixed corpus, zero false VERIFIED results in negative fixtures; report denominator, all errors and uncertainty/abstention, precision/recall per task, source coverage and resource usage. This is a finite test target, not proof of legal correctness. Record time, memory, disk, provider costs and review effort; run on ordinary laptop before optional acceleration.

## Required next evidence

Pin official AKN 3.1 schema and representative permitted source material; compare Cobalt and Bluebell output against structure, source text and identifiers. Confirm license grants and dependencies first. Do not publish executable application code before owner license decision. Independently qualify NH/federal primary-source access and at least one contrasting jurisdiction without expanding supported-feature claims.

## Initial real-source research workload

[Scoped legal definitions: person](SCOPED_LEGAL_DEFINITIONS_R001.md) records seven source observations, including a statutory incorporation by reference, scope and modality differences, and two Canadian language expressions. Ten proposed falsifiers remain unexecuted. Use them to challenge the model without claiming implemented verification.

### Comparative capacity and authority workload

[Research R002](SCOPED_LEGAL_DEFINITIONS_R002.md) extends the initial workload to Germany, France and Québec. It distinguishes capacity to hold rights, transactional capacity, consent, representation, and scoped authority; includes an observed French amendment with an explicit applicability transition, separate translation status, and a preliminary AKN crosswalk. Twelve falsifiers proposed; no implementation or schema-conformance claim.

### Schema qualification and preservation control

[R003](AKN_SCHEMA_QUALIFICATION_R003.md) records a verified source-level gap between official AKN 3.1 and Cobalt's pinned bundled schema (26 additional declared names), exact normalized text fingerprints, and 20/20 narrow XML preservation/mutation checks on an original fictional fragment. No XSD conformance, Cobalt/Bluebell execution, legal semantic model round-trip or native proof claim. Maintain schema-release identity independently of namespace.

### Executed schema and upstream round-trip qualification

[R004](AKN_CONFORMANCE_R004.md) resolves the R003 schema execution blocker using isolated hosted research runs. Official XSD compilation, six document variants, pinned Cobalt strict/lenient and parse/serialize, and Bluebell Python text round trip were exercised. Cobalt preserved the specimen but rejects the new structures with its bundled schemas; Bluebell retained visible paragraphs but lost complex definition metadata and structured scope, and regenerated anchors without resolving one retained reference. Official validation alone accepts the latter. Preserve these as scoped observations, not general legal verification or native acceptance.

### Released packages and source-derived controls

[R005](RELEASED_AND_SCOPED_CONTROLS_R005.md) reproduces R004's interoperability results with checksum-verified published Cobalt 9.0.1 and Bluebell 5.0.0 wheels. Released runtime resources present; archive-built resource failures are not generalized. Six manually curated official-source observations support 16/16 executed narrow reference, modality, exception and temporal selection controls, including missing/cyclic/ambiguous evidence. These are same-increment research expectations, not general legal reasoning or independently reviewed accuracy. DILA LEGI/PISTE identified as historical-source candidate.

### Direct source observation and currentness qualification

[R006](DIRECT_SOURCE_OBSERVATIONS_R006.md) reports six retrieved NH/German operative text nodes, six positive source-marker controls and six deliberate alterations detected in the URL-reading control. Distinct publisher update claims, consolidated vs promulgated source status, XML acquisition leads and encoding boundaries are recorded. Hosted DOM control has separately tracked outcomes; no automated legal interpretation, corpus acquisition or independently reviewed accuracy claim.

### Structured and semantic retrieval source qualification

[R007](STRUCTURED_ACQUISITION_R007.md) records the actual German DTD and BGB archive-link observations, native-format mapping, and the French public-sector derived LEGI dataset candidate. Binary XML acquisition failed DNS; two targeted dataset filters returned 404. No XML validation or retrieval benchmark claimed. Separate original source identity and legal status from derived chunks, embeddings and similarity; retain source-directed relations and version boundaries.

### Selective derived dataset retrieval

[R008](SELECTIVE_RETRIEVAL_R008.md) resolves the actual latest/train configuration, distinguishes split size (11.9 GB stored, 39.4 GB estimated memory) from repository-level size, and verifies one actual row's serialized links and 1024-dimensional finite vector. A corrected historical identifier filter returned partial=true and zero rows; absence is not established. No source alignment, retrieval benchmark or corpus import.

### Bounded comparative retrieval baseline

[R009](RETRIEVAL_BASELINE_R009.md) records executed four-method retrieval over 20 source-derived records and 23 same-increment questions. Context filtering improves first-result selection but needs reference traversal for complete evidence. Perfect expanded result is conditional on manually supplied context and edges, not an independent accuracy result. Adverse metadata and separate reproduction evidence tracked; no dense-vector or native model benchmark.

### Retrieval integrity and common-mode evidence failure

[R010](RETRIEVAL_INTEGRITY_R010.md) reproduces all 23 fixed expected sets and detects 14 authored corruptions with explicit unresolved reasons. Strict cue corroboration avoids one unsupported-context selection but is not general comprehension. A deliberately corrupted record and matching observation crosswalk still yield a wrong dependency, demonstrating that derivative agreement is not independent source fidelity. No native or held-out benchmark claim.
