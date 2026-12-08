# AKN 3.1 schema qualification and XML preservation experiment R003

**2026-12-08 | Research only.** Extends [R001](SCOPED_LEGAL_DEFINITIONS_R001.md) and [R002](SCOPED_LEGAL_DEFINITIONS_R002.md). No application implementation, dependency admission or native/private testing claimed.

## 1. Official release evidence

The OASIS [standards archive](https://www.oasis-open.org/standards/) identifies Akoma Ntoso Version 2.0 Part 2, AKN 3.1, approved 2026-10-02. The [published schema directory](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/) exposes akomantoso30.xsd, xml.xsd and akomantoso30.xml. The [explanatory specification](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/akn-core-v2.0-os-part2-specs.html) says the XSD is normative. Main schema imports ./xml.xsd. Retrieved both XSD texts through an authorized URL-reading interface. The main schema header calls itself the 2025-06-11 final release of AKN 3.0, yet the official 2026-10-02 distribution supplies it for AKN 3.1. Neither filename, header nor namespace alone identifies the official distribution.

| Observed artifact | Text length (characters) | Normalized text SHA-256 |
| --- | ---: | --- |
| [akomantoso30.xsd](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/akomantoso30.xsd) | 257229 | 501ee6bd5abf677617ce202ceb5632000b541c4936a9ec2a733c659bf0ccca41 |
| [xml.xsd](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/xml.xsd) | 8834 | b16f4648f57489cdb6983ed79f0f111307c514c3b5c033432a7e1f7516dce881 |

Method: remove tool delivery footer, trim trailing whitespace, normalize CRLF to LF, hash UTF-8 text. SHA-256 implementation checked against the standard abc test vector. These fingerprints identify normalized retrieved text, NOT original HTTP bytes, ZIP signature or cryptographic publisher attestation. Archive ZIP retrieval unavailable through web interface. No raw distribution pin or XSD compile claimed. Main schema contains CC BY 4.0 license notice; companion XML schema and documentation have their own terms; preserve notices, verify exact grants before redistribution. No third-party schema copied into repository.

## 2. Existing component gap — actual source comparison

Cobalt inspected at [cfae024569f5276d5b2c90bda405d8682efc6dde](https://github.com/laws-africa/cobalt/tree/cfae024569f5276d5b2c90bda405d8682efc6dde). Bundled [strict schema](https://github.com/laws-africa/cobalt/blob/cfae024569f5276d5b2c90bda405d8682efc6dde/cobalt/xsd/akomantoso30.xsd) Git blob 4d22bc4450842a97432640dac15e878ec4c56662; XML companion blob 2e550bf50ec3fa292ee084df45f49c1c841c6436. Both bundled files differ from official 3.1 retrieved text.

Count distinct literal element-name declarations matching xsd:element with name attribute (source-text comparison, not schema compilation): official 341, Cobalt strict 315. Additional names in official source: annex, appendix, col, colgroup, court, defBody, definition, definitionBody, definitionHead, definitions, foreignText, judgmentSummary, mediaContainer, near, noteSection, regulation, schedule, scope, subschedule, tbody, tfoot, thead, tocHeading, tocNum, tocPointer, witness. No Cobalt names absent from the official set under this method. Not a comprehensive schema diff: type, attribute, group and content-model changes also matter. Official source contains defines and scope declarations absent from this bundled schema.

Cobalt [schemas.py](https://github.com/laws-africa/cobalt/blob/cfae024569f5276d5b2c90bda405d8682efc6dde/cobalt/schemas.py) maps the common 3.0 namespace to bundled schemas; validate defaults to strict=False. Its [package metadata](https://github.com/laws-africa/cobalt/blob/cfae024569f5276d5b2c90bda405d8682efc6dde/pyproject.toml) requires Python >=3.12 and lxml >=3.4.1,<6.0.0; LGPLv3+. Do not assume default validation proves current standard conformance. Generic XML handling may still be reusable; verify behavior rather than rejecting entire library.

Bluebell [pinned Python metadata](https://github.com/laws-africa/bluebell/blob/e46417fdee2bbfa6d1967e870033215bb9c6c42f/pyproject.toml) explicitly declares LGPLv3+, Python >=3.12, cobalt>=9.0.0 and lxml>=3.4.1; parser supports parse/unparse. This partially resolves previous repo-level GPL/LGPL ambiguity for the Python package; review Rust/WASM, file grants and exact released artifacts independently. Bluebell is a markup parser, not a general legal-semantic resolver. No package installed or run. Candidate disposition: preserve both upstream reuse paths; separate authoritative schema validation from parser behavior, and seek minimal upstream-compatible fixes after reproduction.

## 3. Executed narrow preservation experiment

Original [fictional XML fragment specimen](research-fixtures/akn-preservation-r003.xml) extends Orchard teaching example. Its outer research wrapper is NOT AKN and this is NOT a schema-conformant legal document. Source byte SHA-256 07b38607281d8f11e9652843495ab4d0b465ea39d0cd3b985bd13bce34678f08; canonical XML SHA-256 b862fc2f800e4e2de3a9d34780cb8d882fef5a4c43795dfe65caa2b9418d25e7. Synthetic references and identifiers are nonofficial; no rights claim over any legal corpus. The new exception and permit sentence are fictional extensions for this experiment, not changes to the website's simpler fixture.

Environment: isolated ChatGPT Linux container, Python 3.13.5, lxml 6.1.1, libxml2 2.14.6. This lxml version is outside the pinned Cobalt dependency range. No laptop resource measurements. Direct official-schema download failed DNS resolution in this container; alternate download failed. The available URL-reading route retrieved text but was not a schema execution route. Did not use owner's terminal, install packages or execute private software.

Method: parse the specimen with lxml XMLParser(resolve_entities=False, no_network=True, load_dtd=False); compare canonical XML before and after serialization/reparse. Project each element recursively into expanded tag, attributes, text, tail and ordered children, serialize/reparse JSON, rebuild with original root namespace map, compare canonical XML. This generic tree representation is a research control, not a proposed semantic storage architecture. Independently specify expected field values and compare after reconstruction; alter one field at a time and verify corresponding comparison detects change. No claim of universal XML round-trip preservation (comments, processing instructions, varying namespace declarations etc. not tested).

| Check group | Result |
| --- | --- |
| XML parse/serialize canonical equality | 1/1 |
| Generic tree-to-JSON-to-XML canonical equality | 1/1 |
| Independent field expectations | 9/9 |
| Deliberate field alterations detected | 9/9 |
| Total | 20/20 |

Field expectations and alterations (one per row):

| Field | Expected | Alteration detected |
| --- | --- | --- |
| Identity | Same work urn:example:orchard:rule:1, expression IDs old/new, previous=old | New work changed to urn:example:wrong |
| Interval | old from 2020-01-01 until-exclusive 2025-01-01; new from 2025-01-01 | New from 2025-01-02 |
| Language/status | en, fictional-original (new expression) | unofficial-translation status substituted |
| Definition | a bicycle; a bicycle or cart | New body replaced by a cart |
| Scope | emergency-service exclusion | Excludes attribute deleted |
| Definition link | #body1 | #missing |
| Incorporation reference | #p1 | #wrong |
| Modality | A permit may be issued under paragraph 1. | may replaced by must |
| Mixed content | vehicle means a bicycle or cart, except in emergency service. | Definition body tail replaced with period |

These checks compare actual output with specified expectations and demonstrate the importance of preserving mixed-content tails and qualified links. They do NOT prove legal meaning, validate references across all scopes, prove source authority, measure SCM/SLM performance, or execute the earlier 22 legal falsifiers. Reproduction: use the linked fixture and environment, compare canonical XML via etree.tostring(method='c14n'), and repeat the above projection and mutation procedure. Full executable harness not committed because public application licensing remains undecided; this is a research protocol and result, not an automated repository test suite.

## 4. Next executable research requirements

- Obtain official raw XSD plus imports and distribution hashes in an authorized isolated research environment; verify schema compilation with no network resolution. Pin exact schema and compatible lxml, Cobalt and Bluebell versions (rights first).
- Author complete AKN document with valid identification, analysis and body using original fictional material; validate positive and intentionally invalid fragments against 3.1 and bundled strict/lenient schemas independently. Distinguish schema validity from reference resolution and legal applicability.
- Run Cobalt parse/serialize and Bluebell parse/unparse where supported; compare canonical structure, text, anchors, scope, language, expression dates, unsupported content and explicit loss report. Never silently downgrade to 3.0. Independently reproduce before upstream issue/patch.
- Compare actual legal-source examples only after source rights and version qualification; original French applicability and NH reference findings remain relevant. No new application framework or proprietary dependency.
