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
