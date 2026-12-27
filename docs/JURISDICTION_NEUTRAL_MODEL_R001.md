# Jurisdiction-neutral legal information model R001

**Status:** synthetic contract only; not a legal service, source corpus, or authority determination.  
**Issue:** [#5](https://github.com/Footloose9/pro-se-legal-assistant/issues/5)  
**Observed:** 2026-12-26

## What this increment adds

The fixture at [jurisdiction-neutral-model-r001.json](research-fixtures/jurisdiction-neutral-model-r001.json) makes a narrow part of the proposed model executable without importing third-party code or legal material:

- two fictional jurisdictions share the term `vehicle` without being merged;
- each jurisdiction has two versioned expressions with half-open applicability intervals;
- manifestations retain source locators, byte digests and a separate rights record;
- provisions retain source-native anchors, exact synthetic text and expression identity;
- definitions point to the defining provision and carry scope, interval and qualification state;
- authority relations remain typed and evidence-linked; no universal rank is inferred;
- the AKN crosswalk records preservation obligations and explicit limitations.

The test at [jurisdiction-neutral-model-r001.test.cjs](../tests/jurisdiction-neutral-model-r001.test.cjs) exercises the existing deterministic definition resolver against those records.

## Falsifiers enforced

The test must:

1. resolve the correct version at the exact boundary `2025-01-01`;
2. keep Orchard and Harbor definitions separate despite the identical term;
3. return `UNKNOWN` for a missing or invalid event date;
4. return `CONFLICT` when two qualified texts overlap;
5. return `UNKNOWN` when an interval boundary is uncertain;
6. preserve source and rights identities as separate records;
7. reject the idea that an AKN-shaped mapping proves legal meaning or authority.

## Boundary

All locators, texts, digests and rights records are synthetic. The passing test proves only deterministic handling of the fixture's distinctions. It does not establish that a real jurisdiction, document, definition, translation, citation, authority relation or license is verified.

No package, corpus, model, external schema, private record or runtime service was added. A future AKN round-trip or real-source adapter requires separate source, rights, schema-version and review qualification.
