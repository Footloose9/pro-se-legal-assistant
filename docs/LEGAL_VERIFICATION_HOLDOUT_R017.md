# Independent holdout protocol — R017

Observed against main revision dbecda7d22ce829cf1173b0db6ca9b231e8cbc7d.
This is a protocol and public synthetic input envelope for issue #3. It is not
an executed blind evaluation, adapter qualification, legal-service validation,
or legal correctness claim.

## Purpose

R016 established an executable co-located contract fixture. R017 separates the
public input envelope from the expected-result artifact so a future evaluation
can be run without giving the adapter or run operator the gold outcomes in
advance.

The public repository cannot provide secrecy by itself. Because all repository
branches are public and the current maintainer identity is not an independent
reviewer, this PR deliberately stops before claiming a blind holdout. The
commitment status is NOT_COMMITTED and the run status is NOT_EXECUTED.

## Public input envelope

The public fixture is:

    tests/fixtures/legal-verification-holdout-inputs-r017.json

It contains nine synthetic cases covering:

- exact primary verification;
- altered quotation;
- jurisdiction mismatch;
- date/version mismatch;
- access hold;
- secondary-only evidence;
- conflicting primary observations;
- OCR-like corruption and document-borne instruction; and
- nonexistent citation-like text.

It contains source observations sufficient for an evaluator to reproduce the
input conditions, but it contains no expected status, gold result, observed
result, or legal conclusion.

The executable protocol test is:

    node tests/legal-verification-holdout-protocol-r017.test.cjs

That test verifies the separation invariant: expected outputs are absent,
source locators are synthetic, rights are explicitly synthetic-cleared, and
the public envelope is not mislabeled as an executed evaluation.

## Required independent sequence

A legitimate holdout requires a separate reviewer or generator boundary:

1. Freeze and inspect the public input envelope and exact commit.
2. Independently create the expected-result envelope using the declared result
   schema. Include status, reason, candidate identity, quote outcome,
   jurisdiction/date outcome, access outcome, and input-treatment outcome for
   every case.
3. Store the expected-result envelope outside the public repository or in a
   genuinely access-controlled location.
4. Canonicalize the expected envelope as UTF-8 JSON with sorted object keys and
   no insignificant whitespace. Compute its SHA-256 digest.
5. Publish the digest and exact expected-envelope identity before giving any
   expected results to the adapter or run operator.
6. Run the adapter using only the public inputs and the declared environment.
   Record the adapter identity, source revision, resource limits, network and
   credential state, and raw result envelope.
7. Publish the raw result envelope and its digest without changing the input
   set.
8. Unblind the expected envelope, compare case by case, and report precision,
   false SOURCE_VERIFIED results, correct UNKNOWN/ACCESS_HOLD behavior,
   quote outcomes, conflict preservation, repeatability, and reviewer
   disagreement.
9. Retain failed, unresolved, and unavailable cases. Do not convert a failed
   holdout into a passing fixture by editing the expected result.

## Current status

R017 has not created a commitment, run an adapter, or received independent
review. It therefore establishes protocol readiness only. R013's rights,
independent reviewer, source/access, commitment, unblinding, and reproducibility
requirements remain open.

A future commitment must identify:

- input revision and exact commit;
- expected-envelope schema and revision;
- canonicalization method;
- SHA-256 digest;
- reviewer/generator identity boundary; and
- the pre-run publication location.

## Changed-scope boundary

This increment contains exactly three new public paths:

- tests/fixtures/legal-verification-holdout-inputs-r017.json
- tests/legal-verification-holdout-protocol-r017.test.cjs
- docs/LEGAL_VERIFICATION_HOLDOUT_R017.md

No production adapter, parser dependency, source corpus, credential, workflow,
license decision, external endpoint, or deployment is added.
