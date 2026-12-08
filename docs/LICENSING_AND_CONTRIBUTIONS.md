# Licensing decision and contributions

**Current status: the repository is public, but has NO LICENSE yet.** That means it is not currently offered as licensed open-source software. This is intentional while independent public code ownership, dependency licenses and release scope are reviewed.

## Intended outcome

The project owner intends to publish useful, independently installable legal-research and document-preparation software **free and open source**. Candidate OSI-approved licenses include Apache-2.0 for permissive reuse and AGPL-3.0-or-later where reciprocal source availability for hosted modifications is preferred. No selection is represented as final; third-party license compatibility and the intended distribution model must be considered.

A future LICENSE file governs *only* material that the copyright holder has the right to license. A general declaration cannot grant rights over proprietary architecture, confidential case materials, third-party data, or code with incompatible licenses.

## Contribution policy before license selection

- Issues proposing requirements, public-source links, accessibility improvements, reproducible synthetic tests and threat cases are welcome.
- Please do not submit substantive source-code pull requests until a project license and contribution terms are published. Unsolicited code may not be accepted.
- Do not publish legal-client data, private proceedings, unpublished proprietary source, full custom GPT instructions, model weights, API tokens, or protected internal receipts.
- For documentation corrections, clearly state the source and whether text or media is reused from a third party.
- GitHub Issues are publicly visible and are **not** a confidential legal-help service.

## Before accepting code

Select the appropriate license; document authorship and provenance; determine contributor sign-off and copyright handling; consider patent provisions, third-party restrictions, legal-data redistribution, and licenses of OCR/model dependencies. Publish an acceptance process and versioned release criteria.

Nothing here creates a public software warranty, legal representation relationship, or entitlement to private research material.

## Decision briefing — 2026-12-08 (proposal; no license applied)

- [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0): permissive redistribution and modification with notices, attribution and contributor patent grant. Allows closed downstream adaptations; broad adoption may be easier.
- AGPL-3.0: reciprocal obligations for covered modified software, including source availability for users interacting remotely under section 13. Does not prohibit commercial activity or guarantee free hosted service. The [OpenFisca license text](https://github.com/openfisca/openfisca-core/blob/294e98684ecadd0764e1a35ca55abb7116e5932f/LICENSE) was inspected; GNU official page could not be retrieved in this session. Verify exact grant (only vs or-later) and compatibility before selecting.
- MIT/BSD are permissive alternatives with simpler notice requirements; Apache includes an express patent grant. LGPL-covered libraries, MPL-covered files and AGPL-covered code require separate combination and distribution review. Bluebell contains both GPL and LGPL license texts; exact package/file grants remain unresolved.
- Suggested decision: AGPL-3.0-or-later if reciprocal availability of modified hosted core is the owner's overriding objective; Apache-2.0 if adoption by courts, legal aid and downstream developers with minimal reciprocity obligations is paramount. Neither restricts charging for service. Consider upstream-compatible contributions under their own terms, and a separate documentation/data rights policy. No artificial service boundary guarantees license compatibility.
- Before applying a license, approve the exact public-original file set (including website and tests), audit ownership and third-party notices, identify excluded assets/data, and establish contributor sign-off terms. Do not relicense upstream work or private material. No dependency is admitted by this comparison. See [pinned candidate inventory](RESEARCH_AND_PRIOR_ART.md).
