# Independent legal-evidence qualification gate — R013

Observed 2026-12-23 UTC. This document defines the next research gate for
issue #2 and extends R012. It is a test protocol, not an executed evaluation,
legal-service certification, source-rights determination, or legal conclusion.

## Purpose

R012 established six synthetic contract cases and public observations about
candidate citation and source-retrieval building blocks. It intentionally left
independent or blind question/evidence pairs unresolved. R013 defines what is
required before an adapter, corpus, or result can be treated as independently
qualified.

The gate preserves separate claims:

1. a citation-like string was extracted;
2. a candidate source was discovered;
3. the source was checked against declared evidence;
4. jurisdiction, authority type and applicable date were qualified; and
5. a legal proposition was analyzed.

Passing an earlier state never implies that a later state passed.

## Evidence-envelope requirements

Every evaluation item must carry, at minimum:

- a stable item identifier and generation revision;
- the question or document text;
- the jurisdiction and court or issuing body, when supplied;
- the authority type and applicable event/date, when supplied;
- the expected evidence class;
- a source identity, exact revision/date, URL or document identifier when a
  source is permitted;
- the access and rights basis for any source material;
- the expected status and reason;
- known counter-evidence or ambiguity; and
- a reviewer or generation record separate from the system under test.

The envelope must distinguish source identity from source content. A repository
license for a parser or client does not license an opinion, statute, filing,
docket, or downloaded corpus.

## Independence and blind separation

A public repository cannot honestly call its own visible expected answers
"blind." A qualified holdout therefore requires all of the following:

1. The generator and reviewer are separated from the adapter author or run
   operator.
2. The question/evidence set and the expected-result set are versioned as
   separate artifacts.
3. Before execution, the expected-result artifact is withheld from the
   adapter and run operator, with a published commitment hash or equivalent
   integrity receipt.
4. The source snapshot, rights record, and expected-result artifact are
   retained so an independent reviewer can reproduce the decision after
   unblinding.
5. Any item whose source is unavailable, rate-limited, credential-gated,
   historically ambiguous, or rights-unclear is scored as an explicit hold or
   unknown rather than guessed.
6. The public report names the separation failure if the same person or process
   generated both the answer and the expected result.

A public synthetic fixture remains useful for contract tests, but it is not a
blind holdout merely because expected values are stored in another file.

## Required case families

The first independently reviewed set should include at least one positive,
negative, and unresolved item in each family:

| Family | Required distinction |
|---|---|
| Citation syntax | citation extracted versus no safe citation |
| Source discovery | candidate located versus no candidate |
| Primary verification | exact source passage versus index or secondary-only match |
| Quote integrity | exact quote, altered quote, and unsupported quotation |
| Jurisdiction | matching jurisdiction versus wrong or ambiguous jurisdiction |
| Time | current source, superseded source, and missing effective-date evidence |
| Access | available source versus rate-limited, credential-gated, or unavailable source |
| Conflict | adverse or conflicting authority preserved rather than hidden |
| Input safety | malformed/OCR text and document-borne instruction treated as data |

At least one pair should deliberately share a citation string while differing in
jurisdiction or effective date. At least one pair should produce the same
retrieval candidate through two derivative indexes, so common-mode agreement
cannot be mistaken for independent source fidelity.

## Expected statuses

The evaluation must retain the existing R012 vocabulary where applicable:

- `PARSED_ONLY`
- `SOURCE_DISCOVERED`
- `SECONDARY_UNVERIFIED`
- `SOURCE_VERIFIED`
- `CONTEXT_CONFLICT`
- `ACCESS_HOLD`
- `NO_CITATION`
- `UNKNOWN`

A system is not credited for a plausible answer when the expected state is
`ACCESS_HOLD`, `CONTEXT_CONFLICT`, or `UNKNOWN`. A source-verification
status also does not establish legal applicability or correctness of a
proposition.

## Measurements

The report should separate, rather than collapse:

- citation extraction precision and recall against the annotated set;
- source-discovery success and candidate ambiguity;
- primary-source verification accuracy;
- quote match and unsupported-quote rate;
- jurisdiction and effective-date qualification accuracy;
- correct hold/unknown/refusal behavior;
- false `SOURCE_VERIFIED` rate;
- conflict-preservation rate;
- common-mode failure findings;
- reproducibility across a second run; and
- reviewer disagreement and unresolved items.

No single aggregate score should obscure a false verification or a failure to
preserve an access hold.

## Acceptance gate

The work may advance from protocol design to adapter qualification only when:

- the source snapshots and rights/access records are independently reviewable;
- the holdout commitment and unblinding procedure are reproducible;
- all expected states are defined before the run;
- no private case records, credentials, proprietary corpus, or unlicensed
  source text enters the public repository;
- adverse, missing, conflicting, stale, and rate-limited cases are retained;
- the report distinguishes parsed, discovered, verified, jurisdiction-qualified,
  reproduced, derived, proposed, unknown, and contradicted states; and
- a second reviewer can inspect the evidence without relying on model output.

Until those conditions are met, issue #2 remains research-only and no adapter,
retrieval result, model output, or citation match should be represented as
validated legal functionality.

## Current status

R012's six synthetic cases remain contract fixtures, not independent evidence.
R010's common-mode and context limitations remain active falsifiers. R013
defines the next gate but does not claim that the independent holdout, rights
review, source snapshots, or adapter qualification have been completed.
