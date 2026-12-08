# Selective semantic dataset retrieval — R008

Observed 2026-12-08. Extends R007 without overwriting historical observations. Read-only research; no corpus download, model installation, or application implementation.

## Corrected acquisition scope and configuration
The actual Dataset Viewer API [splits](https://datasets-server.huggingface.co/splits?dataset=AgentPublic%2Flegi) returns config latest, split train, no pending or failed splits. [Size](https://datasets-server.huggingface.co/size?dataset=AgentPublic%2Flegi) returns partial=false, 2,206,451 rows, 19 columns, 11,903,424,099 bytes original and Parquet files, and 39,377,507,699 estimated in-memory bytes. The earlier R007 282 GB repository-level figure is not the active split's file size; preserve both as distinct provider-reported scopes, not measured local usage. The active in-memory estimate exceeds a 32 GB machine before runtime overhead. Selective acquisition remains appropriate.

The R007 default-config 404 was an incorrect configuration selection. Corrected exact-ID filter request for LEGIARTI000032041070 returned zero rows with partial=true, so it cannot establish source absence. Requests for the two target IDs initially returned asynchronous read receipts, mistakenly treated as empty responses by the caller; repeated read-only requests occurred before that distinction was recognized. One receipt was followed to completion; other requests not adjudicated, including the second target. Do not repeat a pending request; follow its existing receipt. No full filter coverage claim.

## Actual one-row selective retrieval
[Rows API](https://datasets-server.huggingface.co/rows?dataset=AgentPublic%2Flegi&config=latest&split=train&offset=0&length=1) successfully returned one row, partial=false, total 2,206,451. Only derived metadata was retained in this report; no source text, vector values or raw row copied to repository.

| Field | Observation |
| --- | --- |
| Row index | 0 |
| doc_id | LEGIARTI000045300589 |
| chunk_id | LEGIARTI000045300589_1 |
| Provider status | VIGUEUR |
| start_date / end_date | 2022-03-07 / 2999-01-01 |
| text length | 2409 UTF-16 code units |
| links physical type | string; decoded JSON array, 4 entries |
| embeddings_bge-m3 physical type | string; decoded JSON array, 1024 entries, all finite numbers |
| Schema | 19 columns; chunk_index int32, other 18 string fields |

This directly confirms that the link and embedding fields are serialized strings for the observed row. The 2999 date is a provider sentinel, not a guarantee of future legal effect. A direct attempt to resolve the same source identifier at Légifrance via web retrieval was inaccessible; no independent source alignment or legal currentness established. The live viewer response was not tied to a verified immutable dataset revision; row index is not a stable identity. No link target/direction validation, vector similarity test, whole-corpus completeness, chunk reconstruction, historical record recovery or legal interpretation claimed.

## Existing upstream contracts
Bluebell's [README](https://github.com/laws-africa/bluebell) describes a markup parser, Python unparse, and Rust/WASM parse variants. Its [AGENTS.md](https://github.com/laws-africa/bluebell/blob/main/AGENTS.md) specifies canonical XML parity between Rust and Python for parsed Bluebell text, not arbitrary lossless AKN document interchange. Cobalt's [change log](https://github.com/laws-africa/cobalt/blob/master/CHANGELOG.md) documents AKN 3.0 validation support. R004/R005 observations justify asking about explicit 3.1 support and loss/anchor behavior, not alleging a violation of an unpromised arbitrary round-trip contract. No upstream issues filed.

## Next test
Use bounded permitted selective retrieval of independently identified versions, verify immutable source snapshot or observation hashes, compare exact identifier retrieval and version filters against lexical/vector candidates on a small held-out set. Establish complete candidate coverage or explicitly abstain; a partial-filter zero must not be scored as absence. Verify official source identity and links before using derived metadata for applicability. Keep exact source and derived identity distinct; no new model or corpus dependency selected.
