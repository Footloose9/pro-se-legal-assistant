# Synthetic legal-verification benchmark — R014

**Status:** design-only public research fixture; not executed, not an implementation, and not legal advice.

This benchmark turns issue [#3](https://github.com/Footloose9/pro-se-legal-assistant/issues/3) and the R013 qualification gate into a small, reviewable contract artifact. Every citation, source, jurisdiction, rule, passage and date is fictional. The fixture contains no real legal source text, client information, court record, docket, credential, or redistributed corpus.

## What this artifact establishes

It establishes only:

- a machine-readable set of future evaluation cases;
- expected state vocabulary and refusal/hold reasons;
- explicit separation among citation parsing, source discovery, passage comparison, jurisdiction/date qualification and unresolved evidence;
- adversarial cases for altered quotations, wrong jurisdiction, superseded dates, unavailable sources, conflicting authority, common-mode index agreement and document-borne instructions.

It does not establish:

- a functioning citation parser, retriever, verifier or legal assistant;
- legal correctness, source authority, currentness or court acceptance;
- independent human review or a blind holdout;
- licensing or redistribution rights for real legal sources;
- any production, cloud, wallet, filing, signing or submission capability.

## Case matrix

| Cases | Purpose | Expected state |
| --- | --- | --- |
| C01–C02 | Citation-like text versus no citation | PARSED_ONLY, NO_CITATION |
| C03 | Candidate discovery without verification | SOURCE_DISCOVERED |
| C04–C05 | Exact fictional passage versus altered quotation | SOURCE_VERIFIED, UNKNOWN |
| C06 | Jurisdiction mismatch | CONTEXT_CONFLICT |
| C07 | Superseded fictional source | UNKNOWN |
| C08 | Unavailable source | ACCESS_HOLD |
| C09 | Document-borne instruction injection | UNKNOWN |
| C10 | Conflicting fictional authorities | UNKNOWN |
| C11–C12 | Common-mode agreement across derivative indexes | SOURCE_DISCOVERED each; never independent verification |

The full cases and expected results are in [synthetic_legal_verification_r014.json](synthetic_legal_verification_r014.json).

## Evaluation protocol

A future evaluator may consume the JSON manifest, produce a separate result artifact, and compare actual outputs with the declared expectations. It must preserve:

1. exact fixture revision and case identifiers;
2. the distinction between expected status and observed output;
3. refusal/hold reasons, not only a pass/fail aggregate;
4. source access, rights and currentness as separate fields;
5. the fact that this public fixture is author-visible and therefore not a blind holdout.

A proper independent holdout would require a separately generated and retained expected-result artifact, a commitment hash before execution, independent source/rights review, and post-run unblinding. This R014 fixture does not satisfy that independence requirement.

## Recommended measurements

Do not collapse the following into a single score:

- citation extraction precision and recall;
- candidate discovery rate and ambiguity;
- exact quote match;
- false SOURCE_VERIFIED rate;
- jurisdiction and effective-date conflict detection;
- correct ACCESS_HOLD and UNKNOWN behavior;
- conflict preservation;
- document-instruction isolation;
- common-mode failure detection;
- deterministic repeatability and reviewer disagreement.

A future report should publish the confusion matrix and each unresolved case. A plausible answer is not a pass when the expected state is ACCESS_HOLD, CONTEXT_CONFLICT or UNKNOWN.

## Provenance and contribution boundary

Both files are PUBLIC_ORIGINAL synthetic research artifacts. They add no runtime code and no dependency. This is consistent with the repository's current contribution policy, which accepts research and test-design suggestions while code contributions remain gated on licensing and intellectual-property review.

The artifact should remain linked to R013 and issue #3 until a separately reviewed implementation exists. It must not be described as a benchmark result until an evaluator is actually run and independently reviewed.
