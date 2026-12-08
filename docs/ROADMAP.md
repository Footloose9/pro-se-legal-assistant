# Public roadmap

**Application research proposal; the public research website and fictional educational example are available, but no legal application has been released.** Public milestones may change as the implementation is tested.

## R0 — Public project foundation
- [x] Establish a distinct public GitHub repository with accurate early-development status.
- [x] Document mission, confidentiality boundary, initial scope, candidate upstream resources, and verification criteria.
- [x] Publish the public research website and bounded fictional educational example; see [publication evidence](SITE_PUBLISHING.md).
- [ ] Settle the public code license, third-party reuse obligations, and public/private source provenance review.
- [ ] Define a contributor privacy policy, release governance and local-first threat model.

## R1 — Evidence and jurisdiction groundwork
- [ ] Identify current official-source endpoints and permitted public-domain or licensed corpora.
- [ ] Record courts, jurisdiction, authority type, publication date, effective date, and later-treatment limits.
- [ ] Build a frozen **synthetic** test corpus; include fabricated case citations, inaccurate quotations, superseded rules, and missing sources.
- [ ] Establish reproducible extraction, retrieval, verification, and human-review rubrics.

**Acceptance:** each source has traceable provenance; known false/unknown citations are never reported as verified.

## R2 — Narrow useful legal citation prototype
- [ ] Evaluate existing permissively licensed citation tools such as Free Law Project's eyecite and reporters-db.
- [ ] Distinguish (1) citation found in text, (2) authority located, (3) quote checked, (4) jurisdiction/date checked, and (5) current treatment reviewed.
- [ ] Label uncertainty explicitly; report extraction accuracy and false positive/false negative cases.
- [ ] Make results independently reproducible without private services or mandatory cloud AI.

**Acceptance:** an independent reviewer can recover sources, repeat tests, and see each unsupported claim flagged.

## R3 — Evidence and document preparation
- [ ] Evaluate local PDF/OCR parsing, document provenance, exhibit references, and chronology.
- [ ] Prepare editable research notes and draft documents based on user-approved text.
- [ ] Handle corrupt/malicious documents, excessive input, and prompt injection as untrusted data.
- [ ] Provide explicit warnings for unverified authorities, case-specific procedural uncertainty, and missing supporting facts.

**Acceptance:** fabricated authorities, unsourced quotes, and invalid citations appear as failures/unknown, never as successful proof.

## R4 — Legal reasoning evaluation and safety
- [ ] Evaluate opposing authority and material counterarguments, not mere persuasive prose.
- [ ] Test with adversarial and unfamiliar questions, including different jurisdictions and dates.
- [ ] Seek independent legal and technical review, including unauthorized-practice-of-law boundaries.
- [ ] Publish failures, coverage and limitations alongside successes.

**Acceptance:** task-specific metrics and limitations published; no broad claim of general legal correctness.

## R5 — Independently usable public release
- [ ] Choose and publish an OSI-compatible license with provenance-cleared public code.
- [ ] Publish installation guide, repeatable tests, accessibility review, privacy policy and maintainer documentation.
- [ ] Verify the application works without private internal services.
- [ ] Mark a release only after reproducible local smoke tests and user-controlled export.

**Not presently promised:** specific release date, universal jurisdiction coverage, automatic filing, free API capacity, or any superiority over commercial legal research systems.

## Hardware hypothesis

The public tool should be usable on ordinary computers where feasible. A powerful development workstation would support optional large-model comparisons, faster testing and research. It would **not** be an assumed requirement for every user. See [hardware rationale](HARDWARE_RESEARCH.md).

## Honest reporting

Each milestone must distinguish proposed, implemented, tested, independently reproduced, and released. A passing syntactic test is not proof that legal advice is correct or suitable for an actual case.
