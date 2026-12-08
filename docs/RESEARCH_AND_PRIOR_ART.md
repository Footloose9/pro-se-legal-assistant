# External legal research resources and prior art

**Research inventory as of December 8, 2026.** Listing a tool does **not** mean it is installed, integrated, endorsed, license-cleared for all uses, or that its data is verified complete. Follow each source's current documentation, license, terms, and usage limitations.

## Potential open-source building blocks

| Resource | Potential reuse | Relevant cautions |
| --- | --- | --- |
| [Free Law Project / eyecite](https://github.com/freelawproject/eyecite) | Citation extraction and resolution of short-form references | Parsing a citation does **not** verify that an opinion exists or supports a claim; upstream is BSD-2-Clause. |
| [Free Law Project / reporters-db](https://github.com/freelawproject/reporters-db) | U.S. legal reporter abbreviations and parsing metadata | License and date coverage must be reviewed; upstream BSD-2-Clause. |
| [Free Law Project / juriscraper](https://github.com/freelawproject/juriscraper) | Collection of court website metadata | Scraping permissions, reliability and rate limits vary; upstream BSD-2-Clause. |
| [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF) | Searchable text layers on scanned PDFs | MPL-2.0 for core, additional dependencies and licenses; not a safe public upload endpoint by default. |
| [CourtListener](https://www.courtlistener.com/) | Case-law metadata and source retrieval; [API v4](https://wiki.free.law/c/courtlistener/help/api/rest/v4/api-usage) | Authentication, rate limits, costs, data coverage and redistribution rights must be checked; not an unlimited free API. |

## Primary-source candidates

- [New Hampshire Revised Statutes Online](https://gc.nh.gov/rsa/html/indexes/default.aspx): check update date, amendments, and effective-date questions.
- [New Hampshire Judicial Branch](https://www.courts.nh.gov/): court rules, forms, judicial decisions and filing procedures.
- [U.S. District Court for the District of New Hampshire](https://www.nhd.uscourts.gov/): local rules and [self-represented ECF guidance](https://www.nhd.uscourts.gov/node/553).
- [GovInfo](https://www.govinfo.gov/): federal statutes, regulations and published official federal materials.
- [U.S. Courts](https://www.uscourts.gov/): federal rules and court-system reference materials.

Do not assume a third-party synopsis, a model's summary, a citation parser, and an authenticated official source have the same evidentiary value. A primary source can still be stale or incomplete for a particular date.

## Scientific background

- Magesh et al., *Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools*, Journal of Empirical Legal Studies (2025): https://law.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools/
- Dahl et al., *Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models*, Journal of Legal Analysis (2024): https://doi.org/10.1093/jla/laae003

These studies motivate direct citation/quotation validation and careful held-out tests. They do not constitute a benchmark of this project, which has not yet released a legal AI engine.

## Candidate evaluation sequence

1. Verify source terms, update freshness, technical maintenance, accessibility, dependency risks and license conditions.
2. Test upstream tools independently on public/synthetic fixtures.
3. Check outputs against ground-truth legal sources and negative cases.
4. Integrate only the necessary reusable components into a **separately licensed public implementation**.
5. Preserve the distinction between software correctness, data provenance and legal merit.

No third-party code or database is copied into this repository by this inventory. Links are references, not claims of endorsement or partnership.

## International interoperability and reuse qualification — 2026-12-08

This is a source-backed preliminary qualification, not dependency admission or a complete global inventory. Repository observations below refer to the latest commit returned by GitHub at inspection, not necessarily a released package. Review exact file notices, dependencies, package artifacts, security and rights before adoption.

### Standards and existing representations

| Standard | Evidence and use | Qualification boundary |
| --- | --- | --- |
| [Akoma Ntoso / LegalDocML](https://www.oasis-open.org/tc-legaldocml/) | [AKN 3.1 approval](https://groups.oasis-open.org/discussion/akoma-ntoso-v2-0-part-2-akn-3-1-approved-as-an-oasis-standard-effective-2-oct), effective 2026-10-02; primary document interchange candidate. | Exact 3.1 schema and implementation conformance still require testing; do not claim compatibility merely from AKN 3 support. |
| [LegalRuleML 1.0](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/legalruleml-core-spec-v1.0.html) | OASIS Standard 2021-08-30; represents temporal, jurisdictional and defeasible rules, competing interpretations and source-provision links. | Interoperability research, not automatic legal reasoning or evidence of a correct interpretation. Review specification IPR and schema terms. |
| [URN:LEX RFC 9676](https://www.rfc-editor.org/rfc/rfc9676.html) | May 2025 informational RFC, independent submission; distinguishes work, expression, manifestation and item, with jurisdiction-sensitive naming. | Preserve issuer-assigned identifiers; local aliases are not official identifiers. Not an IETF Standards Track specification. |
| [ELI](https://eur-lex.europa.eu/content/help/eurlex-content/eli.html?locale=en) / [ECLI](https://eur-lex.europa.eu/content/help/eurlex-content/ecli.html?locale=en) | Legislative and case-law identity/metadata interoperability candidates. | Official help pages returned bot challenge during this review; detailed mapping, country participation and terms remain open. |

### Maintained software: source-pinned preliminary comparison

| Component and observed commit | License evidence | Proposed reuse and next qualification |
| --- | --- | --- |
| [eyecite](https://github.com/freelawproject/eyecite/tree/5785fca804c29f521514c658d4f7295c24fd31ba) (2026-11-20) | [BSD-2-Clause file](https://github.com/freelawproject/eyecite/blob/5785fca804c29f521514c658d4f7295c24fd31ba/LICENSE) inspected | Direct reuse candidate for U.S. citation extraction; benchmark ambiguities and non-U.S. failure; upstream asks for CLA for contributions. |
| [reporters-db](https://github.com/freelawproject/reporters-db/tree/1bc9d4671743163a051618c4f70e89526568cfb8) (2026-12-08) | GitHub BSD-2-Clause metadata | Direct reuse alongside eyecite; confirm exact file and coverage, avoid duplicate reporter data. |
| [juriscraper](https://github.com/freelawproject/juriscraper/tree/bff4be0a014d36f012019bb20af783112f00c67f) (2026-12-01) | GitHub BSD-2-Clause metadata | Integration candidate only when official API unavailable and retrieval permitted; verify per-source terms and maintenance. |
| [Indigo](https://github.com/laws-africa/indigo/tree/8f411e0768d426c1b5845ec2ab4106f1d6f3fce8) (2026-12-07) | [LGPL-3.0-or-later notice](https://github.com/laws-africa/indigo/blob/8f411e0768d426c1b5845ec2ab4106f1d6f3fce8/LICENSE) inspected; API metadata NOASSERTION | Django legislation publishing platform; use as interoperability/reference and possible separate service, not mandatory runtime. Test deployment and AKN 3.1 support. |
| [Cobalt](https://github.com/laws-africa/cobalt/tree/cfae024569f5276d5b2c90bda405d8682efc6dde) (2026-06-18) | [LGPL-3.0-or-later notice](https://github.com/laws-africa/cobalt/blob/cfae024569f5276d5b2c90bda405d8682efc6dde/LICENSE) inspected | Lightweight Python AKN/FRBR manipulation; preferable first experiment over deploying entire Indigo stack. |
| [Bluebell](https://github.com/laws-africa/bluebell/tree/e46417fdee2bbfa6d1967e870033215bb9c6c42f) (2026-12-01) | GitHub GPL-3.0 metadata; both GPL and LGPL texts present; package/file grants unresolved | AKN parser, Python and optional Rust. Upstream says it always emits structurally valid output, even for bad input; structural validity is not semantic fidelity. Hold dependency admission until actual grants and failure modes reviewed. |
| [docassemble](https://github.com/jhpyle/docassemble/tree/fd036801061b2c0fe4fb7e30b4c6df8bbbfa67db) (2026-12-07) | GitHub MIT metadata | Guided interviews and document generation; integrate later, assess hosting burden and privacy, do not rewrite an interview engine. |
| [Assembly Line](https://github.com/SuffolkLITLab/docassemble-AssemblyLine/tree/9601301825656e7a5c7015a9aaa81f1a3b26bf91) (2026-12-08) | GitHub MIT metadata | Adapt accessible court-form workflows; separate template rights and procedural review. |
| [OpenFisca](https://github.com/openfisca/openfisca-core/tree/294e98684ecadd0764e1a35ca55abb7116e5932f) (2026-11-30) | AGPL-3.0 text inspected; later-version grant not established | Separate scoped rules-as-code experiment, not universal reasoning engine; resolve copyleft and country-package rights. |
| [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF/tree/208b91959a73bb11ffd5d3203df507bb8487787a) (2026-12-06) | GitHub MPL-2.0 metadata | Later local OCR integration; review subprocess dependencies and isolation. |

All ten repositories were non-archived at inspection. Activity does not establish correctness or security. No dependency was installed or benchmarked. Likely lowest operational cost: eyecite and Cobalt as bounded libraries (pending clearance); Indigo and docassemble as optional services; OCR and larger local inference are workload-dependent. Measure rather than assume.

### Legal-data sources and costs

| Source | Observed evidence | Proposed acquisition and limitations |
| --- | --- | --- |
| [GovInfo](https://www.govinfo.gov/bulkdata/) | Official XML bulk collections including eCFR, public/private laws and USLM beta, Federal Register, and Statutes at Large. [Policies](https://www.govinfo.gov/about/policies) distinguish government works from third-party copyrighted material. | Prefer bounded official XML and document-level provenance. Free public access is not blanket permission for embedded material. |
| [CourtListener citation lookup](https://wiki.free.law/c/courtlistener/help/api/rest/v4/citation-lookup) | Existing authenticated lookup: match, ambiguity, missing, malformed and throttled outcomes. [Usage](https://wiki.free.law/c/courtlistener/help/api/rest/v4/api-usage) reports account quotas; default citation scope 60/minute at observation. | Integrate optionally after terms review. Send citations rather than private full text by default; no account or API test conducted. A database miss is not proof of nonexistence; lookup is not current treatment. |
| [Laws.Africa Content API](https://platform.laws.africa/services/content-api/) | Structured text/HTML/PDF/AKN and version metadata; [commercial content plans](https://laws.africa/platform/content/) quote R500k to R3m per country/year depending on scope, exclude VAT, and restrict use. | Do not treat open-source Indigo as permission to acquire or redistribute maintained commercial corpora. Seek explicit public-interest terms or independently permitted official sources; no purchase or API subscription. |
| [LawCodex](https://github.com/LawCodex) | Provider's 2026-10-15 inventory reports 74 full, 81 partial and 43 minimal jurisdiction entries using its own definitions; [US repository](https://github.com/LawCodex/us) explicitly omits state law and other categories, some sources archived/older. | Discovery and sampling only; per-jurisdiction source/rights review, exact version and primary-text comparison before acquisition. Not authoritative global coverage. |
| [NH legislature](https://gc.nh.gov/rsa/html/indexes/default.aspx) / [NH courts](https://www.courts.nh.gov/) / [D.N.H.](https://www.nhd.uscourts.gov/) | Official pilot leads; prior website QA court site returned 403 to automated request. | Inspect source update, amendments, applicable dates and access conditions. Do not bypass restrictions or infer nonexistence. |
| [EUR-Lex](https://eur-lex.europa.eu/) / [UK legislation](https://www.legislation.gov.uk/) | Official discovery candidates; detailed API and reuse documentation retrieval incomplete this session. | Further qualification; distinguish consolidated vs original text and territorial extent, language and authority. |
| [WorldLII](https://www.worldlii.org/) / [WIPO Lex](https://www.wipo.int/wipolex/en/) | Discovery candidates; prior automated WorldLII probe returned 403. | Confirm local publisher authority, historical coverage, access and individual dataset rights. |

No entire corpus was imported. No external service was configured. All prices and coverage figures are provider-reported snapshots, not project commitments or independently audited coverage.
