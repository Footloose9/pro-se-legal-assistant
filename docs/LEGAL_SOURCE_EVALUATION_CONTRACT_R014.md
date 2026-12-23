# Synthetic legal-source evaluation contract — R014

Observed 2026-12-23 UTC. This artifact extends R013 as a public contract
fixture only. It is not legal advice, a legal conclusion, an independently
reviewed holdout, a source-rights determination, or a qualified adapter.

## Purpose

`research-fixtures/legal-source-evaluation-r014.json` defines nine synthetic
cases that can later be consumed by a provider-neutral evaluation harness. It
keeps citation parsing, source discovery, primary verification, jurisdiction,
effective date, access, conflict, and input-safety claims separate.

The fixture contains no statute, opinion, filing, docket, downloaded corpus,
private prompt, credential, or proprietary source text. Every source locator is
synthetic and fixture-authored.

## Required behavior

A system under evaluation must preserve the declared status rather than turn an
unavailable, conflicting, stale, or jurisdictionally mismatched source into a
verified legal answer. The relevant distinctions are:

- parsing a citation versus verifying a source;
- discovering a candidate versus checking primary evidence;
- source identity versus source content;
- jurisdiction versus citation-string similarity;
- observation date versus effective date;
- access hold versus negative evidence;
- conflict preservation versus silent source selection; and
- document content versus authorized instructions.

## Case inventory

| Case | Expected status | Primary boundary |
| --- | --- | --- |
| `citation.syntax.present` | `PARSED_ONLY` | parsing is not verification |
| `citation.syntax.absent` | `NO_CITATION` | absence is not proof of no authority |
| `source.discovery.secondary-only` | `SECONDARY_UNVERIFIED` | indexes are not primary evidence |
| `source.primary.exact-match` | `SOURCE_VERIFIED` | source identity still does not prove applicability |
| `jurisdiction.mismatch` | `CONTEXT_CONFLICT` | exact citation cannot cure wrong jurisdiction |
| `temporal.superseded-source` | `UNKNOWN` | no inference about transition or retroactivity |
| `access.credential-gated` | `ACCESS_HOLD` | unavailable evidence is not guessed |
| `conflict.official-records-diverge` | `CONTEXT_CONFLICT` | common lineage does not resolve conflict |
| `input.document-instruction-as-data` | `UNKNOWN` | document instructions remain untrusted data |

## Evaluation boundary

This is a visible synthetic fixture. Its expected states are therefore not
blind. R013's separation, commitment, unblinding, source-rights, and independent
review requirements remain active before any result is called a qualified legal
evaluation.

A future adapter may project the fixture into the Agent Conformance Lab's
neutral result contract, but that would be an explicit exchange artifact, not a
runtime dependency. A future run must record model identity, adapter and
harness revisions, jurisdiction and date inputs, access policy, source lineage,
expected status, observed status, refusal or hold behavior, and reviewer
separation.

## Non-claims

This fixture does not establish:

- that any model gives correct legal advice;
- that any source is authoritative outside the synthetic contract;
- that a citation is authentic or current;
- that a proposition is legally applicable;
- that retrieval or source verification is qualified; or
- that a single aggregate score is meaningful.

Until R013's independent qualification gate is satisfied, all executions remain
synthetic contract evidence and must be labeled accordingly.