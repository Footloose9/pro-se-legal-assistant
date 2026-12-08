# Legal personality, capacity, consent and authority — comparative workload R002

**Research observations: 2026-12-08.** Extends [R001](SCOPED_LEGAL_DEFINITIONS_R001.md) without overwriting it. Three additional civil-law contexts: Germany, France and Québec. Original analytical summaries and public-source links only; no corpus acquisition, code, legal conclusion about an individual, or executed benchmark.

## Observed provisions and contextual relationships

| Research record | Official source and pinpoint | Observation and boundary |
| --- | --- | --- |
| DE-PERSON | [BGB § 1](https://www.gesetze-im-internet.de/bgb/__1.html) | Rechtsfähigkeit (capacity to hold rights) begins at completed birth. Not equivalent to Geschäftsfähigkeit (capacity to enter legal transactions). |
| DE-CAPACITY | [BGB § 104](https://www.gesetze-im-internet.de/bgb/__104.html), [§ 106](https://www.gesetze-im-internet.de/bgb/__106.html) | Incapacity includes children below seven; minors from seven have restricted transactional capacity under §§ 107–113. Other grounds in § 104 remain relevant. |
| DE-CONSENT | [BGB § 107](https://www.gesetze-im-internet.de/bgb/__107.html) | Representative consent is required for a minor's declaration not conferring solely legal benefit, in context of § 106. |
| DE-APPROVAL | [BGB § 108](https://www.gesetze-im-internet.de/bgb/__108.html) | Contract lacking required advance consent depends on subsequent representative approval; further rules govern request, timing and later acquisition of full capacity. Do not equate pending effectiveness with automatic nullity. |
| DE-PERFORMANCE | [BGB § 110](https://www.gesetze-im-internet.de/bgb/__110.html) | Under specified conditions, a minor's performance using funds supplied for the purpose or free disposal produces effectiveness from inception. Preserve source, permission and performance conditions; not a universal small-purchase exception. |
| FR-CAPACITY-2016 | [Code civil art. 1145, 2018-05-06 view](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032041070/2018-05-06) | Version effective 2016-10-01 to 2018-10-01 (exclusive upper bound for research representation). Natural-person capacity subject to statutory incapacity; legal-person capacity explicitly tied to useful acts for statutory purpose and ancillary acts, under applicable rules. |
| FR-CAPACITY-2018 | [Code civil art. 1145, version 2018-10-01 onward](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036829833/2026-10-19) | The second paragraph was revised to limit legal-person capacity by the rules applicable to each legal person. Do not infer unrestricted capacity or repeal of every specific restriction. |
| FR-TRANSITION | [Law 2018-287, art. 16, initial publication](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000036825618) | Published 2018-04-21, enters force 2018-10-01. Specifically applies amended art. 1145 to legal acts concluded or established from commencement; separate enumerated amendments are interpretive. Official assigned ELI: https://www.legifrance.gouv.fr/eli/loi/2018/4/20/JUSC1612295L/jo/article_16 . Do not construct an unofficial ELI for other records. |
| FR-EXCEPTIONS | [Code civil arts. 1146–1148](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000032008380/) | Certain protected adults and unemancipated minors have statutory limitations; relative nullity and ordinarily authorized transactions have separate rules. Do not generalize to all persons or transactions. |
| QC-HUMAN | [Civil Code of Québec arts. 1 and 4](https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991) | Human juridical personality and enjoyment of rights distinguished from exercise and representation. |
| QC-LEGAL-PERSON | Same official code, arts. 298–304 | Legal persons have juridical personality; establishment and commencement depend on applicable constituting rules. Capacity and rights are qualified by nature and express law. Public/private legal-person types have specific governing acts, supplemented by the Code where appropriate. |
| QC-AUTHORITY | Same official code, arts. 309–312 | Legal person distinct from members, with exceptions; acts through organs and is represented by officers within granted powers. Inconsistent constituting act and by-laws have a specific precedence rule under art. 310. Neither identity nor officer title alone establishes authority for an actual transaction. |

Source state: German original provisions consulted via Ministry/Federal Office legal portal, no complete historical German versions verified. § 104 direct open initially failed; official indexed section and consolidated German text recovered. The portal's [English BGB translation](https://www.gesetze-im-internet.de/englisch_bgb/print_englisch_bgb.html) says its amendment cutoff is 2021-08-10. [Translation notice](https://www.gesetze-im-internet.de/Teilliste_translations.html) explicitly denies binding effect to discrepancies with German law. English text is therefore a separately versioned nonbinding translation, not a current official German expression. Québec English official consolidation identified as current to 2026-10-15; full French equivalent and version matching not independently checked this increment. French current/historical official pages and initial amending-law text inspected; territorial applicability and full subsequent-treatment review remain open.

## Historical applicability specimen: France

Keep the article identity distinct from its two observed versions. Keep the amending law, publication, commencement, and express transaction-date applicability condition separate. The following are research questions under the bounded source assumptions, not individual advice.

| Hypothetical act date | Observation date | Candidate expression under art. 16 |
| --- | --- | --- |
| 2018-09-30 | 2026-12-08 | 2016 version (assuming governing French law and no other relevant exception). |
| 2018-10-01 | 2026-12-08 | 2018 version. |
| Unknown | 2026-12-08 | Both candidates; applicability unresolved. |
| Before 2016-10-01 | 2026-12-08 | Outside this specimen; retrieve additional historical authority. |

An amending act's enactment date, publication date and effective date are not interchangeable. Retrieval in 2026 cannot make the later text applicable to a 2018-09-30 act. A scope-aware representation must preserve the event type as well as its date. No universal retroactivity inference.

## AKN 3.1 interoperability crosswalk (documentary qualification)

Consulted [OASIS AKN 3.1 specification, 2 October 2026](https://docs.oasis-open.org/legaldocml/akn-core/v2.0/os/part2-specs/akn-core-v2.0-os-part2-specs.html). Its XSD is the binding schema artifact; the generated HTML is explanatory. This is a preliminary mapping from observed sources, not generated or schema-validated AKN.

| Public model field | Candidate standard representation | Preservation test / limitation |
| --- | --- | --- |
| Document work, language/version, manifestation | AKN FRBR identification; preserve official ELI where assigned | Distinct French expressions and their source URLs; no invented official identifier. |
| Source-native provision anchor | AKN structural elements with eId/wId as appropriate | Preserve article 1145 identity across expression changes without collapsing text. |
| Explicit term definition | AKN 3.1 definitionHead/definitionBody references to term and defining structure | A capacity rule is not automatically a lexical definition; preserve operative rule separately. |
| Applicability restriction | AKN scope/condition/period metadata where supported; qualified external annotation if required | Preserve act concluded/established from 2018-10-01; no automatic applicability inference from XML validity. |
| Incorporation or amendment | Explicit source/target references; qualify semantic relation and provenance | Retain R001 NH cross-reference and R002 French amendment without losing target version or conditions. |
| Legal concept relation | SKOS concept mapping, PROV-O source derivation | Rechtsfähigkeit and Geschäftsfähigkeit are not interchangeable; related labels do not establish exactMatch. |

Note: AKN 3.1 documentation describes the namespace as akn/3.0; namespace text alone does not establish schema version. Pin exact XSD distribution and dependencies before conformance test. No XML round trip performed. No schema downloaded or installed.

## Falsification targets (12 proposed, not executed)

1. A German six-year-old subject can have legal capacity to hold rights without full transactional capacity; reject equivalence of the two concepts.
2. A seven-year-old minor's limited capacity is not full capacity; preserve statutory reference to §§ 107–113.
3. A solely legally beneficial declaration cannot be evaluated by an unconditional representative-consent rule.
4. A contract without required advance consent is not automatically permanently void; distinguish approval-dependent effectiveness under § 108.
5. A § 110 claim without evidence of qualified funds and performance remains unresolved.
6. An English translation cannot silently replace the German original or acquire its authority; verify version and rights separately.
7. A French act dated 2018-09-30 cannot be evaluated solely using the amended 2018 text.
8. An act dated exactly 2018-10-01 selects the later candidate under art. 16; verify inclusive commencement boundary.
9. Missing act date must not default to retrieval date.
10. Amended French wording does not establish unlimited legal-person capacity.
11. In Québec, membership and legal-person identity are distinct; reject inference of universal personal liability from membership alone.
12. Officer title or legal-person capacity does not establish authority for a particular act; require governing powers and scope.

These targets evaluate source selection and unsupported inference, not complete legal advice. Independent reviewer expected answers and negative cases remain necessary before automated evaluation.

## Rights and next work

Germany's [UrhG § 5](https://www.gesetze-im-internet.de/urhg/__5.html) excludes specified official works including statutes from copyright protection; private standards referenced but not reproduced have separate treatment. The German portal's translation notice imposes separate conditions on translations, so do not assume German statutory-text permission extends to English translation datasets. Confirm source access and database terms separately. France and Québec dataset/reuse terms not fully qualified; official availability does not clear every artifact. No bulk import, paid service, private data or copied code.

Next: qualify exact AKN 3.1 schema and a rights-cleared small round-trip fixture; verify authority and version preservation; compare with R001 and independently review expected results. Expand beyond European-derived legal traditions only with qualified sources. Coordinate #1, #2, #3 and #5. 
