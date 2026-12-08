# Structured acquisition and semantic retrieval qualification — R007

**Observed 2026-12-08; research only.** Extends [R006](DIRECT_SOURCE_OBSERVATIONS_R006.md). Public-source documentation and bounded retrieval observations, not an application implementation or an executed corpus benchmark.

## German native format

The [German government portal guidance](https://www.gesetze-im-internet.de/hinweise.html) identifies its [DTD 1.01](https://www.gesetze-im-internet.de/dtd/1.01/gii-norm.dtd), [daily XML inventory](https://www.gesetze-im-internet.de/gii-toc.xml), and consolidated legislation as distinct from official promulgation. Direct URL-read returned the DTD text (8,915 characters excluding delivery footer; decoded representation, not raw bytes). Header reports version 1.01, 2012-06-25, juris GmbH on behalf of the Federal Ministry of Justice. [BGB index](https://www.gesetze-im-internet.de/bgb/) returned 485,383 characters and actual relative XML download link xml.zip, resolving to https://www.gesetze-im-internet.de/bgb/xml.zip . No archive contents observed.

The DTD contains the following observed structure (identifiers are source vocabulary; paraphrased meaning):

| Native structure | Candidate public-model mapping | Qualification boundary |
| --- | --- | --- |
| dokumente, norm; optional doknr/builddate | Document grouping, source-native record identifier, build observation | Do not infer permanent provision identity or effective date from builddate. |
| metadaten / jurabk / enbez | Statute abbreviation, section label | Combine with source-native identity; labels alone are not unique. |
| ausfertigung-datum / fundstelle | Enactment/issuance and publication reference candidates | Verify meaning and official gazette; not automatic effective date. |
| gliederungseinheit / titel | Hierarchy, heading | Keep hierarchy and original order. |
| standangabe / standtyp / standkommentar | Publisher statements of legislative state | Preserve distinct from independently established applicability intervals. |
| textdaten / text / Content / P | Operative mixed-content text | Preserve ordering, markup and separate footnotes; text normalization is a derivative. |

The actual DTD declaration permits multiple norm elements, and textdaten is optional per norm. Do not assume every record is an operative provision. Existing source types allow mixed content, citations, revisions, tables and notes. The DTD does not by itself establish cross-reference resolution, historical lineage or legal applicability. The DTD and BGB ZIP direct downloads attempted from the isolated Linux environment both failed with temporary DNS resolution failure. No ZIP acquisition, DTD compile, XML-to-HTML comparison, or raw-byte hash claimed. No external DTD execution, bulk acquisition or reproduction of the DTD in the repository.

Next bounded test: retrieve the actual official ZIP and DTD in an authorized environment with reachability; record raw hashes, bound compressed and expanded sizes, disallow archive path traversal and external entities/network resolution; select §§1, 106, 107, compare source identity and decoded operative text with R006, retain source-note/footnote and hierarchy distinctions. Verify official gazette lineage separately.

## French structured and semantic retrieval candidate

[DILA LEGI](https://www.data.gouv.fr/datasets/legi-codes-lois-et-reglements-consolides) is the underlying consolidated historical collection; [API](https://www.data.gouv.fr/dataservices/legifrance) requires registration for PISTE, while the official dataset description identifies direct HTTPS/FTPS distribution. Keep official promulgation and derived data separate. No account, key, bulk archive or API call made.

The [DINUM vectorized LEGI dataset](https://www.data.gouv.fr/datasets/legi-codes-lois-et-reglements-consolides-vectorises) links directly to [AgentPublic/legi](https://huggingface.co/datasets/AgentPublic/legi). Government catalog identifies Open Licence 2.0, updated 2026-12-06, unspecified temporal coverage. Its data preview reports an invalid Parquet footer; do not infer that the linked full dataset is corrupt. The linked dataset viewer reports 2,206,451 rows and 282 GB total file size, not number of distinct statutes or measured local storage. Provider card claims multiple legal statuses including modified, deferred, repealed and transferred; viewer reports nine observed status classes. Reconcile actual coverage rather than assuming every described status is present.

The card describes native doc_id, derived chunk_id/chunk_index, XXH64 of formatted chunk, status, title, date bounds, notes, directed legal links, text, formatted chunk_text and BGE-M3 embeddings stored as serialized JSON strings. Provider uses 1,024-token chunks without overlap; actual text reconstruction and completeness not verified. The preview shows link and embedding strings, while the card describes links as structured objects. Validate actual physical types and decoding rather than trusting the card as schema. Dates such as 2999-01-01 act as provider-described sentinels; preserve literal value and interpretation separately; do not infer legal validity until that year. XXH64 change detection is not cryptographic source authentication. Embedding similarity is not legal equivalence or authority.

Two targeted dataset-server filter requests for the R002 article identifiers LEGIARTI000032041070 and LEGIARTI000036829833 returned HTTP 404 with the attempted default configuration. This is an endpoint/configuration retrieval failure, not proof that the records are missing. No rows, vectors, full corpus or model downloaded. Verify available configs, fixed dataset revision, size and license notices before selective acquisition. Do not install the complete corpus on a modest local machine.

## Research comparison design

For the earlier article 1145 transition and NH reference workload, compare exact identifier and source/version-filtered retrieval, lexical retrieval, vector retrieval, and evidence-qualified combined retrieval using equal candidate budgets and separately reviewed expected sources. Record per-query retrieval recall, wrong-version and wrong-jurisdiction rate, qualifier preservation, abstention, latency and measured peak memory/disk. Rank by measured evidence, not model labels. Include wrong-date near-neighbor, reference-direction reversal, negation removal, misleading semantic similarity, incomplete corpus and dangling-link cases. Keep original source text authoritative only according to its actual legal status; retain derived chunks and embeddings as retrieval artifacts. A similar chunk must never establish an exact definition match, applicability or valid reasoning.

This is a research protocol; no retrieval benchmark or independent expected-answer review executed. No software dependency, corpus, license, public application or external upstream issue admitted. Preserve the R001–R006 evidence and limitations.
