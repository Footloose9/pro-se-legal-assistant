# Open-Source Conformance Declaration

Status: working repository declaration; not a legal-service certification.

This repository adopts the [Open Source Conformance Standard](https://github.com/Footloose9/agent-conformance-lab/blob/main/docs/OPEN_SOURCE_CONFORMANCE_STANDARD.md) with additional safeguards for legal-source accuracy, jurisdictional scope, and user-controlled document preparation.

## Repository identity and current status

Pro Se Legal Assistant, also described as Open Legal Brain, is an early-stage public research and development project. It is intended to support accessible, privacy-conscious legal research and document preparation for self-represented litigants.

At this revision, the repository must not be represented as:

- a functioning legal assistant;
- a verified legal-research engine;
- a court filing service;
- legal advice or attorney representation;
- a released application supporting any jurisdiction.

New capabilities require separate evidence. A project description, mockup, prompt, citation extraction, or model output does not establish legal correctness.

## Legal evidence classes

Public materials must distinguish:

- **Source discovered:** a candidate statute, rule, opinion, form, or official instruction was located;
- **Citation extracted:** a reference was parsed from a document;
- **Source verified:** the cited authority was checked against an authoritative source;
- **Jurisdiction-qualified:** jurisdiction, court, subject matter, and applicable date were established;
- **Reproduced:** the retrieval or verification procedure was rerun under declared conditions;
- **Derived:** a conclusion was calculated or transformed from declared sources;
- **Proposed:** an architecture, workflow, or future feature;
- **Unknown:** correctness or applicability remains unestablished;
- **Contradicted:** a source, date, jurisdiction, or reproduction conflicts with the claim.

These classes must not be collapsed. Finding a citation is not verifying the source. Verifying a source is not determining that it applies to a user's facts. A generated document is not a filed document.

## Jurisdiction and temporal discipline

Every material legal-source claim should identify, where applicable:

- jurisdiction and court;
- authority type;
- source publisher or issuing body;
- publication, effective, event, and retrieval dates;
- exact source revision, URL, docket, citation, or document identifier;
- quoted or extracted passage;
- limitations and unresolved conflicts.

New Hampshire and the United States District Court for the District of New Hampshire may be proposed pilot scopes, but no jurisdiction is supported by this declaration merely because it appears in project planning.

Conflicting sources must be preserved and escalated for review. A current webpage does not automatically establish the historical law applicable to an earlier event.

## Agnostic implementation boundary

The project may use local models, hosted models, retrieval systems, rule engines, document parsers, or other tools. No particular model, vendor, runtime, API, language, or hosting service is part of the legal semantics.

Concrete retrieval, parsing, citation, model, and document-output integrations must remain replaceable adapters that declare:

- identity and revision;
- jurisdiction and source capabilities;
- input/output contract;
- network and credential requirements;
- resource limits;
- failure, refusal, timeout, and unavailable states;
- whether output is advisory, extracted, verified, or merely proposed.

The neutral legal evidence model must not inherit unsupported claims from an adapter.

## Privacy and safety

The public repository must not contain credentials, private legal documents, personal identifiers, wallet material, or unnecessary sensitive data. Synthetic fixtures should be used for tests whenever real user material is not necessary.

Any future live retrieval or document workflow must state:

- what leaves the user's device;
- what is retained;
- what source is consulted;
- whether the output is deterministic or model-generated;
- what human verification remains required;
- whether the workflow can create external side effects.

No repository content authorizes filing, service, signing, submission, or communication with a court or opposing party.

## Reproducibility and evidence ledger

Each material test or research claim should record:

```text
claim_id
jurisdiction
claim
evidence_class
source
source_revision_or_date
method
expected_result
observed_result
counter_evidence
limitations
review_status
```

Failed retrievals, stale sources, ambiguous citations, and jurisdiction mismatches must remain visible. They are evidence about the system's limits, not reasons to silently substitute a plausible answer.

## Public contribution path

Contributors should identify whether a contribution concerns:

- source discovery;
- citation parsing;
- source verification;
- jurisdiction or effective-date qualification;
- synthetic test design;
- retrieval or model adapter behavior;
- document preparation;
- documentation or accessibility.

Every proposed legal claim should include its source and exact revision or date. Security issues should follow [SECURITY.md](../SECURITY.md), and ordinary contributions should follow [CONTRIBUTING.md](../CONTRIBUTING.md).

## Current limitations

This declaration does not establish:

- legal correctness of any generated or extracted output;
- support for any jurisdiction;
- attorney review or legal representation;
- completeness of any source collection;
- suitability for filing or litigation;
- privacy or security of an unimplemented future workflow.

The exact reviewed commit controls. Subsequent changes require renewed review.
