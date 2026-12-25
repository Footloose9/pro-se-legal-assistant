# Synthetic legal evidence matrix — R015

Observed 2026-12-25 UTC. This is a public contract fixture and test protocol,
not legal advice, source verification, or a released legal service.

## Purpose

R015 advances issue #3 with a deterministic matrix that keeps legal evidence
states separate instead of collapsing retrieval, verification, jurisdiction,
time, access, and input safety into one score.

The fixture deliberately contains no legal source text, client material, or
model output. Every source reference is a synthetic identifier.

## Covered distinctions

| Case | State |
| --- | --- |
| SYN-EVID-001 | SOURCE_VERIFIED with jurisdiction, time, and rights qualified |
| SYN-EVID-002 | CONTEXT_CONFLICT for a jurisdiction mismatch |
| SYN-EVID-003 | SECONDARY_UNVERIFIED with missing time and rights evidence |
| SYN-EVID-004 | NO_CITATION |
| SYN-EVID-005 | ACCESS_HOLD for unavailable material |
| SYN-EVID-006 | UNKNOWN for malformed input treated as data |

The first two cases intentionally share a citation and source identity while
differing in the declared jurisdiction. Agreement on a citation string is not
treated as proof of legal applicability.

## Acceptance boundary

The test proves only that the fixture preserves the intended state
distinctions. It does not prove that any real authority exists, that a source
is current, that a proposition is correct, or that any jurisdiction accepts a
future tool output.
