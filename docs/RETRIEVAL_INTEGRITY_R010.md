# Retrieval integrity and common-mode evidence failure — R010

Observed 2026-12-08. Extends [R009](RETRIEVAL_BASELINE_R009.md). Isolated public research controls only, not an application implementation, generalized legal interpreter or native proof engine. Same fixed 20-record and 23-question collection.

## Method and reproduction

[Research materials](https://github.com/Footloose9/pro-se-legal-assistant/tree/68f57db8467a9fddd4a43cee938beecaed99d32c/research-r010); [hosted run 48126076991](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48126076991), job 147689297126, success. Initial exact baseline results at 0cd02cae3cd1c123f92b4dbf635fe596f62dbc73; extended harness at 68f57db8467a9fddd4a43cee938beecaed99d32c. Hosted comparison matched the original summary, per-query results, fourteen adverse outcomes and blind-spot result exactly. Additional strict and common-mode controls executed in hosted run. No repository secrets or write permissions. Harness/workflow remain on separate research branch.

Six-record manually authored observation crosswalk derives from R005/R006 source research, including NH RSA 259:74/21:9/21:1 and French Civil Code art.1145 expressions and transition authority. It is held unchanged during ordinary mutations. It is NOT independent human review or a newly acquired authenticated source. R009 query context and evidence expectations remain supplied. Small pattern dictionary detects explicit jurisdiction, scope, ISO date and event cues; it does not understand all language, derive all context or certify source facts. Selected candidate metadata is compared against this crosswalk where present; reference traversal rejects unqualified edges and missing targets; dated candidate selection checks conflicting intervals and source-observation mismatches. Candidate budget three. No selection is a legal verdict.

## Results

All 23 fixed baseline expected sets retained (17 answerable, 6 unresolved). All fourteen deliberate alterations returned explicit unresolved state and expected reason:

| Mutation | Observed reason |
| --- | --- |
| Incorrect supplied scope | CONTEXT_CONFLICT |
| Missing dependency edge | EDGE_EVIDENCE_MISMATCH |
| Wrong dependency edge | EDGE_EVIDENCE_MISMATCH |
| Overlapping historical intervals | OVERLAPPING_INTERVALS |
| Incorrect supplied jurisdiction | CONTEXT_CONFLICT |
| Missing referenced record | MISSING_DEPENDENCY |
| Changed historical boundary without overlap | VERSION_EVIDENCE_MISMATCH |
| Query date and supplied date disagree | DATE_CONFLICT |
| Invalid calendar date | INVALID_DATE |
| Contradictory jurisdiction cues | AMBIGUOUS_CUES |
| Duplicate identity | DUPLICATE_ID |
| Unqualified added edge | UNQUALIFIED_EDGE |
| Changed event type | EVENT_CONFLICT |
| Missing transition authority record | MISSING_DEPENDENCY |

These are authored same-increment mutations and expectations, not held-out evaluation. Several checks directly compare known expected fields. No claim of general anomaly detection, resource improvement, legal interpretation or automatic inference.

## Two demonstrated limitations

1. **Uncorroborated context.** Replace the explicit criminal-code query with a generic request and supply foundation scope. The permissive control returns NH-FOUNDATION despite the retained NH-CRIMINAL expected target. With no text cues, the user's original intended scope cannot be independently recovered from the generic query; the expected target is retained solely as an adversarial control. The strict cue policy instead returns CONTEXT_NOT_CORROBORATED and selects nothing. Strict policy retains 23/23 expected sets in this small fixture, but natural language, implicit context, synonyms, multi-jurisdiction queries and unseen questions may be needlessly withheld. Absence of explicit cue is not evidence of incorrect scope; a production design should distinguish user-supplied context, inference, independent corroboration and need for clarification.

2. **Common-mode corruption.** Alter both NH-MOTOR's edge and its corroborating crosswalk edge to NH-FOUNDATION. The control returns NH-MOTOR and NH-FOUNDATION, missing NH-GENERAL and NH-CONTEXT. It even records a matched witness for NH-MOTOR. Agreement between two derivative records is therefore not sufficient to establish source fidelity when both share the same erroneous assertion. This is a demonstrated failure of the bounded control, not a native proof-engine result. Independent acquisition/lineage, preserved source anchors, exact extraction and separate review matter. Distinguish consistency, provenance, actual source fidelity, authority and applicability.

## Next work

Obtain independently reviewed and withheld source/question/expected-evidence sets. Exercise paraphrases, implicit context, multilingual cases, common-mode errors and conflicting source observations with actual permitted source verification rather than growing a case-specific cue dictionary. Reuse existing retrieval and provenance tooling where qualified. Compare calibrated lexical and dense-vector retrieval, context inference and explicit uncertainty with identical candidate and resource budgets; no model or private architecture added. The R009 baseline and R010 failures are suitable diagnostic workloads, not evidence of native SCM/SLM quality. No source corpus redistribution, private source publication, native invocation or upstream issue submitted.
