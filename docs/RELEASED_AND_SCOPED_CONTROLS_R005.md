# Released packages and scoped source controls — R005

**2026-12-08 | Research only.** Follows [R004](AKN_CONFORMANCE_R004.md). One completed isolated [hosted run 48120805219](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48120805219), job 147670535472, exact harness commit 7ff35f60e403c9c77cdbf51fb89a59ecb55a962e. [Source-derived records and research harness](https://github.com/Footloose9/pro-se-legal-assistant/tree/7ff35f60e403c9c77cdbf51fb89a59ecb55a962e/research-r005); [isolated workflow](https://github.com/Footloose9/pro-se-legal-assistant/blob/7ff35f60e403c9c77cdbf51fb89a59ecb55a962e/.github/workflows/research-scoped-r005.yml). Public inputs only, no secrets, write permissions, application implementation or private system. Workflow/harness remain separate from main. No dependency admission. Prior evidence retained.

## Released artifacts and reproduced outcomes

PyPI publisher provenance identifies [Cobalt 9.0.1](https://pypi.org/project/cobalt/9.0.1/) (2024-12-09, source publishing commit f6fcad486459cfb11fc0b73aa51967cd5e1385b9) and [Bluebell 5.0.0](https://pypi.org/project/bluebell-akn/5.0.0/) (2026-07-13, publishing commit 4506eca4203d2eeee91c2260657465bd571bebdc). Both actual wheel SHA-256 checks matched PyPI-published values before installation:

| Released wheel | SHA-256 |
| --- | --- |
| cobalt-9.0.1-py3-none-any.whl | 8339d0edcc470381ce0fc62daa8bd419f7cc731ffd83fcf57a7c6cf0b526e640 |
| bluebell_akn-5.0.0-py3-none-any.whl | cc98ff975410f3b2fcbc2165ec7451424280b67e27447233c8ae5fe0173c30dd |

Both released wheels contain the required runtime resource checked (Cobalt strict XSD and Bluebell akn_text.xsl), and both strict/lenient validation and unparse ran. Thus the missing-resource observation from R004 applies to its tested development-source archive builds, not these released wheels. This does not isolate the cause or prove all packaging paths are correct. PyPI attestation metadata was observed, not independently signature-verified. Hosted Python 3.12.3, lxml 5.4.0, libxml2 2.13.8, iso8601 2.1.0; no laptop performance claim.

Both official raw schema hashes matched R004. All six official validation and bundled strict/lenient outcomes reproduced. Cobalt canonical round-trip and five selected field comparisons reproduced. Bluebell retained both body paragraphs and expression URI but omitted structured definitions, definition body elements, scope and definition links; regenerated paragraph anchors and retained the dangling #p1 reference. The result still passed official 3.1 validation. The release control confirms the narrow interoperability boundary, not a general failure of an upstream promised contract.

## Real-source observations and executed narrow controls

Revisited official [NH RSA 259:74](https://gc.nh.gov/rsa/html/XXI/259/259-74.htm), [21:9](https://gc.nh.gov/rsa/html/I/21/21-9.htm), and [21:1](https://gc.nh.gov/rsa/html/I/21/21-1.htm). The first incorporates the second; the second uses permissive modality; the chapter's construction rule conditions application on legislative intent and statutory context. Revisited [French article 1145 earlier version](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041070/2018-05-06), [later version](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036829833/2026-10-19), and [Law 2018-287 art.16 consolidated](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000036828142/2018-10-01). Initial publication URL failed on this retrieval; official consolidated transition recovered. Article 16 expressly differentiates the act-date applicability of art.1145 from other amendments designated interpretive. Preserve this qualification, not generic temporal assumptions.

Six manually curated source-derived records with original summaries/IDs and source links, not copied raw text or automatic extraction. French later-expression coverage capped conservatively at the dated official view 2026-10-19; this does not imply repeal on the next day or exhaustively verify historical applicability. NH observations are not historical source versions. The test control traverses the declared reference/qualifier chain and selects from two explicitly encoded expression intervals only when the supplied jurisdiction, event type, and transition record match. Expected values are authored in the same research increment, not independently reviewed. The control is deliberately narrow and partly hardcoded, not a generalized legal reasoning algorithm or semantic parser.

| Executed check | Observed result |
| --- | --- |
| NH explicit reference/qualifier chain | NH25974 -> NH219 -> NH211 |
| NH permissive modality | Preserved |
| NH contextual exceptions | Both preserved |
| NH deliberately missing target | MISSING |
| NH deliberately introduced cycle | CYCLE |
| FR act 2018-09-30 | FR1145-2016 |
| FR act 2018-10-01 | FR1145-2018 |
| FR act on publication 2018-04-21 | FR1145-2016 |
| FR missing event date | UNRESOLVED_CONTEXT |
| FR retrieval date supplied as event type | UNRESOLVED_CONTEXT |
| Wrong jurisdiction | UNRESOLVED_CONTEXT |
| FR event 2016-09-30 | OUTSIDE_OBSERVED_COVERAGE |
| FR event 2026-10-20 | OUTSIDE_OBSERVED_COVERAGE |
| FR invalid date 2018-02-30 | INVALID_DATE |
| FR deliberately missing transition | UNRESOLVED_TRANSITION |
| FR deliberately conflicting intervals | AMBIGUOUS |

Run log LEGAL_TOTAL 16 16, assertion all passed. These controls overlap selected R001/R002 proposed falsifiers; do not add them to a cumulative legal-accuracy score or claim the original 22 were executed independently in full. They test behavior over manually curated facts, not extraction, full source history, authority, legal interpretation, case-specific applicability or native proof. No benchmark against SLM or native software. No evidence of source-date currentness beyond the explicitly observed scope.

## Data rights and acquisition lead

Official DILA [LEGI dataset](https://www.data.gouv.fr/datasets/legi-codes-lois-et-reglements-consolides) provides consolidated national legislation including modified and repealed versions. [Official API description](https://www.data.gouv.fr/dataservices/legifrance) identifies free registered access via PISTE, Open Licence 2.0, API and portal terms, quotas, JSON and metadata. DILA distinguishes official website authentication of opposable electronic Journal officiel law from API distribution. This is an unusually useful acquisition candidate for version studies. Inspect exact dataset terms, source attribution, API quotas, historical coverage, exclusions and permitted storage before importing. No account, key, subscription, bulk download or corpus redistribution. NH source-specific reuse and historical acquisition remain open.

## Next qualified work

Prepare focused, public-only upstream reports about explicit schema-version selection and supported text round-trip/loss contract, after broader duplicate and maintainer-contract review. Do not report published-wheel resource omission. Advance independent expected-answer review and direct source-to-record extraction/verification; qualify LEGI versioned source acquisition and NH source rights. Evaluate semantic scope and references beyond handcrafted fixed records, without equating date selection with applicability. No native acceptance, private changes or final licensing decision.
