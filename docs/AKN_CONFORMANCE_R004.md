# Executed AKN 3.1 conformance and upstream round-trip research R004

**2026-12-08 | Bounded public research, not an application release.** Follows [R003](AKN_SCHEMA_QUALIFICATION_R003.md). The isolated container again failed DNS for OASIS, GitHub raw content and PyPI. An isolated public GitHub Actions branch supplied an independently inspectable execution route with no repository secrets, write permissions or owner-terminal access. No private architecture, data or runtime used. Research harness and workflow remain on a separate branch, not merged to main.

## Reproduction evidence

- [Initial source-archive wheel run 48118123648](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48118123648), exact harness revision b44ef93018f41a888ce32fec55bd8d0f1e921c82.
- [Wheel/source layout comparison run 48118250265](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48118250265), abf95fa0ef51afd8cf39afaf1e715ccd778d0228.
- [Expanded reference/text and release control run 48118434549](https://github.com/Footloose9/pro-se-legal-assistant/actions/runs/48118434549), b48c9ccdd78cf614ca5ca26aabf1693f0f103363.
- [Fictional complete specimen](https://github.com/Footloose9/pro-se-legal-assistant/blob/b48c9ccdd78cf614ca5ca26aabf1693f0f103363/research-r004/specimen.xml), [research harness](https://github.com/Footloose9/pro-se-legal-assistant/blob/b48c9ccdd78cf614ca5ca26aabf1693f0f103363/research-r004/check.py), [isolated workflow](https://github.com/Footloose9/pro-se-legal-assistant/blob/b48c9ccdd78cf614ca5ca26aabf1693f0f103363/.github/workflows/research-akn-r004.yml).

Ubuntu 24.04 hosted runner; Python 3.12.3, lxml 5.4.0, libxml2 2.13.8, iso8601 2.1.0. Cobalt [cfae024569f5276d5b2c90bda405d8682efc6dde](https://github.com/laws-africa/cobalt/tree/cfae024569f5276d5b2c90bda405d8682efc6dde) reports 9.0.2; Bluebell [e46417fdee2bbfa6d1967e870033215bb9c6c42f](https://github.com/laws-africa/bluebell/tree/e46417fdee2bbfa6d1967e870033215bb9c6c42f) reports 5.1.0. Version strings are source-revision metadata, not evidence of released artifacts. Build dependencies not fully pinned. Workflow succeeded as an observation harness, not as a claim that all validators/parsers passed. Tests explicitly print failures and exceptions. This is a single fictional document and bounded mutations; no production legal corpus or legal reasoning evaluated.

## 1. Official schema downloaded and compiled

| OASIS artifact | Raw bytes | Raw SHA-256 |
| --- | ---: | --- |
| [akomantoso30.xsd](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/akomantoso30.xsd) | 257230 | 8f1fe3e187ee5e6f5bc9dfb013f7d9195de6516f077ce10726bedf6260f8b70a |
| [xml.xsd](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/schemas/xml.xsd) | 8836 | 61960fb3131e38022caad5360e2f33a3382578ab3c80cd58bd74320ede61b20c |

Observed raw hashes and R003 normalized hashes matched across the runs. No signed-distribution attestation or independent ZIP verification. lxml XMLSchema compiled with local import and no network resolution in the parser. No third-party schemas redistributed.

## 2. Actual differential validation (pinned source layouts)

| Specimen | Official 3.1 | Cobalt bundled strict | Cobalt bundled lenient |
| --- | --- | --- | --- |
| Complex definition, links and scope | Accept | Reject | Reject |
| Legacy control (remove analysis, replace defBody with span) | Accept | Accept | Accept |
| Missing required definitionBody href | Reject | Reject | Reject |
| Dangling definitionBody href #missing | Accept | Reject | Reject |
| Duplicate eId p1 | Reject | Reject | Reject |
| Remove scope annotation | Accept | Reject | Reject |

The official XSD rejects the required-attribute and uniqueness violations but accepts the unresolved URI and omitted optional scope annotation. An independent limited local-reference check detected #missing. Cobalt rejects definitions and defBody as unexpected, including in both bundled validation modes; strict additionally reports duplicate eId. Do not infer from bundled rejections that they detect the new metadata-specific errors; unsupported structure is a confounder. The legacy control is not a proof of comprehensive backwards compatibility.

## 3. Actual round trips

Cobalt Act parse/to_xml preserved canonical XML, five selected fields (exact paragraph text at p1, definition links, exclusion, expression URI and provision reference), and official 3.1 validation. Repeated in both archive-built installed and pinned source layouts. This demonstrates generic preservation for one document, not complete 3.1 semantic support.

Bluebell pure-Python unparse/reparse from the pinned source layout returned:

- Both visible body paragraphs exactly equal (the comparison uses joined itertext stripped at paragraph edges).
- Same expression URI.
- Zero definitions containers and zero defBody elements; no definitionHead/Body links and no structured scope exclusion.
- Regenerated eIds: sec_1__p_1 and sec_1__p_2 instead of p1 and p2; retained href #p1 now unresolved in this specimen. The initial exact-id paragraph selector returned null because the identifier changed, not because the paragraph text disappeared.
- Official 3.1 schema still accepted the result.

This demonstrates a specific lossy text-interchange path on the chosen input, not a claim that Bluebell promises lossless full-document interchange or that all input types fail. The visible exclusion sentence survived while the structured scope did not. Preserve native source XML for authoritative data; use Bluebell selectively for its intended text workflows and detect, document or reconcile unsupported content and reference changes before accepting a transformed artifact. No silent downgrade.

## 4. Packaging observation and limits

Wheels built from pinned GitHub source archives installed successfully but lacked Cobalt XSD resources and Bluebell akn_text.xsl respectively; validator calls raised FileNotFoundError and Bluebell unparse raised OSError. The source layout control using PYTHONPATH restored the resources without altering upstream files. The inspected pyproject files use setuptools and setuptools_scm and have no explicit package-data section for these resources. Absence in archive-built wheels is observed, not a proven general upstream packaging cause. Released wheel control could not obtain exact cobalt==9.0.2 (available versions reported through 9.0.1), so the exact pair of released wheels was not tested. No claims about published wheel defects; released versions, VCS checkout builds, Rust/WASM paths and security/dependency audit remain separate qualifications.

## 5. Reuse and upstream contribution candidates

Retain Cobalt for observed document-preserving operations; select explicit normative schema release independently of namespace; keep bundled strict/lenient outcomes separate. Retain Bluebell as a useful text parser with a non-lossless boundary for this specimen. Neither tool alone establishes source authority, complete references, scope or legal applicability. Candidate upstream collaboration: (a) ask Cobalt maintainers about explicit AKN 3.1 schema selection and regression fixtures; (b) ask Bluebell maintainers about supported metadata/anchor round-trip contract, loss reporting and reference remapping; (c) reproduce archive-built package resource omissions against maintainer-recommended build workflow and actual published wheels before reporting a packaging bug. Focused issue/PR search found no matches for selected terms (Cobalt 3.1/package data, Bluebell akn_text.xsl/definitionBody); not an exhaustive duplicate search. No external issue submitted, no upstream patch or license decision made.

Next: independently reproduce against current released packages and upstream supported build/round-trip contracts; qualify actual legal-source permissions, then apply scoped reference and version checks to R001/R002 specimens. The 22 legal falsifiers remain unexecuted. No native proof-engine or private system acceptance established. The test code is public research-only branch material, not licensed application code. Maintain its exact revision for reproducibility without merging its workflow into main.
