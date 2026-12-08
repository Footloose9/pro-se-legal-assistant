# Bounded comparative legal retrieval baseline — R009

Observed 2026-12-08. Extends [R001](SCOPED_LEGAL_DEFINITIONS_R001.md), [R002](SCOPED_LEGAL_DEFINITIONS_R002.md), [R006](DIRECT_SOURCE_OBSERVATIONS_R006.md) and [R008](SELECTIVE_RETRIEVAL_R008.md). Public research control only; not a legal application, native SCM implementation, dense-vector benchmark or legal-accuracy certification.

## Fixed research collection and protocol

[Exact source-derived records and questions](https://github.com/Footloose9/pro-se-legal-assistant/blob/bd21e701260b78da89d5f7e0da3f406efe429ebf/research-r009/records-and-queries.json), [reproduction harness](https://github.com/Footloose9/pro-se-legal-assistant/blob/bd21e701260b78da89d5f7e0da3f406efe429ebf/research-r009/retrieve.cjs), [observed baseline results](https://github.com/Footloose9/pro-se-legal-assistant/blob/bd21e701260b78da89d5f7e0da3f406efe429ebf/research-r009/observed-results.json). Twenty records from the previous 19 source-record groups plus NH RSA 21:1 (construction qualification). Original English summaries and manually assigned jurisdiction, scope, term, citation, reference edges and date metadata, not a primary-source corpus or automatically extracted facts. Seven jurisdictional contexts. Twenty-three questions, of which 17 have a specified expected evidence set and 6 have empty expected sets (no qualified selection). Expected evidence and metadata authored in the same increment by the same researcher, not independent/blind review. Date selection is bounded to the earlier French specimen; no global currentness claim. The first expected ID is the primary target, remaining expected IDs support the source chain or transition.

Four methods using a maximum of three retrieved records per question:
- Exact: literal citation equality, only when a citation field is explicitly supplied (2/23 queries); does not select expression dates or follow references. Not a general search method.
- Lexical: BM25 (k1=1.2, b=0.75), Unicode accent-normalized tokens, query text over record jurisdiction/scope/term/citation/summary, no explicit filters.
- Scoped: same lexical ranking after explicit supplied jurisdiction/scope/term filters, applicable interval/event restriction for date-bounded records, and literal citation when provided. Missing required context or no candidates yields no results. Metadata fields are supplied, not inferred from query text; exact scope is especially strong supervision.
- Expanded: scoped retrieval plus directed recorded dependency traversal, deduplication and identical three-record cap.

Executed in isolated JavaScript tool runtime using the identical run function preserved in the Node reproduction harness. No package installed, model loaded or owner terminal used. No timing or memory comparison claimed. No dense model, SLM, native SCM, proof engine or actual legal reasoning exercised. Research branch not merged to main.

## Observed baseline

| Method | First expected ID /17 | Complete expected set /17 | Mean recall@3 on 17 | No result on 6 unresolved cases | Nonexpected returned records, all 23 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Exact citation only | 2 | 0 | 4.90% | 6 | 1 |
| Unfiltered BM25 | 14 | 13 | 90.20% | 0 | 47 |
| Scoped ranking | 17 | 11 | 80.39% | 6 | 0 |
| Scoped + directed edges | 17 | 17 | 100% | 6 | 0 |

Mean recall averages each positive query's intersection with its expected set divided by the expected set size. First-result score means exact equality to the first expected ID. Complete means all expected IDs retrieved; nonexpected candidates are not necessarily irrelevant or false legal assertions, only outside the defined expected set. Empty return on an unresolved case is a narrow control; a useful application should expose competing candidates, explicit reason and missing context rather than silently returning nothing. Lexical ranking has no abstention policy, so its negative-case score is not a fair comparison of calibrated decision systems. Exact citation result is intentionally sparse and the first of two expressions can be coincidentally right. Do not treat it as a general retrieval quality measure.

Observed Q03 NH motor-vehicle question: lexical returns NH-MOTOR, NH-CONTEXT, NH-CRIMINAL; misses referenced NH-GENERAL. Scoped returns NH-MOTOR alone. Expanded returns NH-MOTOR, NH-GENERAL, NH-CONTEXT. Q13/Q14 date-dependent French questions have identical lexical top three despite differing act dates; explicit date filtering selects the corresponding expression and expansion includes transition authority. Q16–Q21 cover missing jurisdiction, unknown act date, pre-coverage date, wrong event type, absent jurisdiction and post-observation date. Complete recall increases on this small curated collection; no demonstrated generalization, causation beyond fixed test, production recommendation or independent accuracy score. Near-oracle context labels and handcrafted edges favor the expanded method; results are a baseline and diagnostic, not evidence that a model can derive these labels reliably.

## Reproduction and adverse metadata controls

[Hosted reproduction run 48124982983](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48124982983), [adverse harness](https://github.com/Footloose9/pro-se-legal-assistant/blob/bd21e701260b78da89d5f7e0da3f406efe429ebf/research-r009/adverse.cjs). Separately checks unchanged expected answers when context is wrong, a necessary edge is missing, a wrong edge is injected, dates overlap, or jurisdiction is wrong. No secrets or repository write permissions; separate research branch. Hosted run completed with conclusion success. Exact baseline comparison marker in executed log: true. Adverse outputs (original expected evidence retained):

- `ADVERSE {"label":"incorrect scope supplied","id":"Q01","method":"expanded","got":["NH-FOUNDATION"],"expected":["NH-CRIMINAL"],"top1":false,"recall":0,"complete":false,"abstain":null,"wrongCandidates":1}`
- `ADVERSE {"label":"missing reference edge","id":"Q03","method":"expanded","got":["NH-MOTOR"],"expected":["NH-MOTOR","NH-GENERAL","NH-CONTEXT"],"top1":true,"recall":0.3333333333333333,"complete":false,"abstain":null,"wrongCandidates":0}`
- `ADVERSE {"label":"incorrect reference edge","id":"Q03","method":"expanded","got":["NH-MOTOR","NH-FOUNDATION"],"expected":["NH-MOTOR","NH-GENERAL","NH-CONTEXT"],"top1":true,"recall":0.3333333333333333,"complete":false,"abstain":null,"wrongCandidates":1}`
- `ADVERSE {"label":"incorrect historical interval","id":"Q13","method":"expanded","got":["FR-CAPACITY-2018","FR-CAPACITY-2016","FR-TRANSITION"],"expected":["FR-CAPACITY-2016","FR-TRANSITION"],"top1":false,"recall":1,"complete":true,"abstain":null,"wrongCandidates":1}`
- `ADVERSE {"label":"wrong jurisdiction supplied","id":"Q01","method":"expanded","got":[],"expected":["NH-CRIMINAL"],"top1":false,"recall":0,"complete":false,"abstain":null,"wrongCandidates":0}`

## Next substantive evaluation

Obtain independently reviewed question/expected evidence pairs and keep them held out from metadata design. Compare uncertain or automatically inferred context against supplied-context controls, including wrong/missing/contradictory scope, incomplete source coverage, and adversarial reference/version mutations. Validate edges and version evidence rather than trusting them; overlapping dates may require abstention. Current narrow control is not a general overlap detector. Include calibrated lexical abstention and a query/document vector baseline using a separately qualified existing embedding model or source-provided vectors with aligned identities; compare fixed candidate budgets and resource measurements. Do not conflate retrieval recall with legal advice, authority or reasoning. No corpus redistribution, dependency admission, private software publication, native execution or acceptance.
