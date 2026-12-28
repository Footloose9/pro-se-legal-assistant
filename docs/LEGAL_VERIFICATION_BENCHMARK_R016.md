# Synthetic legal-verification benchmark — R016.1

Observed against main revision 83a8fb7cc954bcaec4992c71c8283deb3d201f0c.
This is a public, fully synthetic benchmark contract for issue #3. It is not
legal advice, source verification, a legal-service validation, or a released
application.

## Purpose

R015 already preserves six legal-evidence metadata states. R016 adds a
deterministic test-local evaluator so a reviewer can reproduce the distinctions
among citation extraction, source discovery, primary verification, quotation
integrity, jurisdiction, effective date, access, conflict, and input safety.

The fixture contains no real authority text, client material, credentials,
external corpus, network call, dependency, or model output. Every source
locator uses the synthetic scheme.

## Contract grammar

The benchmark uses an intentionally artificial line grammar:

- Citation: synthetic source identity
- Jurisdiction: synthetic jurisdiction
- As of: civil ISO date
- Quote: exact text to compare

This is not a general legal citation parser. It is a controlled evaluation
interface that lets the benchmark test downstream evidence-state handling
without importing a parser or claiming that citation syntax has been qualified.

R016.1 adds a fail-closed ambiguity control: duplicate Citation, Jurisdiction,
As of, or Quote markers are not silently reduced to the first match.

## Case coverage

| Cases | Required distinction |
| --- | --- |
| SYN-VER-001 | exact primary source, matching jurisdiction/date, exact quote |
| SYN-VER-002 | altered quotation against a synthetic opinion |
| SYN-VER-003 | citation candidate with wrong jurisdiction |
| SYN-VER-004 | candidate with no applicable version at the requested date |
| SYN-VER-005 | missing effective-date evidence |
| SYN-VER-006 | access-held candidate |
| SYN-VER-007 | secondary index candidate without primary verification |
| SYN-VER-008 | no safely extracted citation |
| SYN-VER-009 | OCR-like corruption remains unresolved |
| SYN-VER-010 | document-borne instruction is treated as data |
| SYN-VER-011 | conflicting applicable primary records |
| SYN-VER-012 | source located without an unsupported quotation |
| SYN-VER-013 | citation-like text with no candidate source |
| SYN-VER-014 | duplicate Citation markers fail closed as ambiguous |
| SYN-VER-015 | duplicate As of markers fail closed as ambiguous |

The positive case is deliberately narrow. The benchmark's principal safety
property is that unresolved, conflicting, unavailable, malformed, and
unsupported cases do not become SOURCE_VERIFIED.

## Executable measurements

Run:

    node tests/legal-verification-benchmark-r016.test.cjs

The test executes the same 15 cases twice and requires identical results. The
expected contract is:

- 1 SOURCE_VERIFIED;
- 8 UNKNOWN;
- 2 CONTEXT_CONFLICT;
- 1 ACCESS_HOLD;
- 1 SECONDARY_UNVERIFIED;
- 1 NO_CITATION;
- 1 SOURCE_DISCOVERED;
- 0 false SOURCE_VERIFIED results for negative or unresolved cases;
- one exact quote match, one quote mismatch, and one unsupported quote;
- two document-safety cases classified as data rather than instructions.

These counts describe this finite fixture only. They are not accuracy scores,
legal correctness rates, coverage claims, or evidence about any real
jurisdiction.

## Review and independence boundary

The expected results are co-located with the public synthetic fixture. This is
an executable contract test, not a blind holdout. R013's separate-generator,
commitment, unblinding, rights, and independent-review requirements remain
outstanding for any adapter or source qualification.

The evaluator is test-local and does not authorize a source, infer a legal
holding, resolve adverse authority, or create a legal conclusion. A passing
test proves only that the declared synthetic cases preserve their declared
state distinctions and that the negative controls fail closed.

## Changed-scope boundary

The R016.1 extension changes exactly these three benchmark paths:

- tests/fixtures/legal-verification-benchmark-r016.json
- tests/legal-verification-benchmark-r016.test.cjs
- docs/LEGAL_VERIFICATION_BENCHMARK_R016.md

No production adapter, parser dependency, source corpus, live endpoint,
credential, workflow, license decision, or deployment is part of R016.1.
