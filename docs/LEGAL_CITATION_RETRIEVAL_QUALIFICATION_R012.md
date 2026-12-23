# Legal citation and source retrieval qualification — R012

Observed 2026-12-23 UTC. This is a bounded public research artifact for issue #2. It does not add a citation parser, retrieval dependency, legal-data corpus, live API call, credential, or legal conclusion. The fixture contains only synthetic text and public source URLs.

## Decision boundary

Citation extraction answers: “What citation-like string appears in this text?”

Source discovery answers: “Which public or access-controlled record might correspond to it?”

Source verification requires checking the cited authority against the identified source, preserving the exact source revision or retrieval date, and recording conflicts or unavailable access.

Jurisdiction qualification additionally requires the governing jurisdiction, court or issuing body, authority type, applicable event/date, and any transition or version evidence. None of these states may be inferred solely from a parsed citation or a matching search result.

The following states remain distinct:

- PARSED_ONLY: a citation-like string was extracted; no source was checked.
- SOURCE_DISCOVERED: a candidate source was located; verification is incomplete.
- SECONDARY_UNVERIFIED: an index or reproduction located a candidate; the primary source was not checked.
- SOURCE_VERIFIED: the cited text or record was checked against a declared source.
- CONTEXT_CONFLICT: source evidence exists but jurisdiction, date, scope, or other supplied context conflicts.
- ACCESS_HOLD: a source may exist, but access was not authorized or was unavailable.
- NO_CITATION: no citation was supplied or safely extracted.
- UNKNOWN: the evidence is insufficient to classify the claim.

SOURCE_VERIFIED does not imply that the authority applies to a user's facts, that the source is current for an earlier event, or that an extracted proposition is legally correct.

## Public building-block review

| Building block | Exact public observation | Function | Rights/access boundary | Missing-data behavior |
|---|---|---|---|---|
| [eyecite](https://github.com/freelawproject/eyecite) | Current repository commit adf10613d733573a6bbdd5498780b06594a825c7; pyproject.toml declares BSD-2-Clause | Syntactic extraction and citation objects for U.S. legal citation forms | BSD-2-Clause applies to the repository code; it is not a blanket license for cited opinions, statutes, filings, or other fetched material | Extraction failure or ambiguous citation remains UNKNOWN/PARSED_ONLY; no authority verification is implied |
| [reporters-db](https://github.com/freelawproject/reporters-db) | Current repository commit 2bf7fe58540cfc450a65218c8170261f82522cb0; pyproject.toml and repository license declare BSD-2-Clause | Reporter and citation-abbreviation metadata used by citation tooling | Code/package rights do not establish rights to redistribute every authority identified by the metadata | Unknown reporter, edition, court, or date remains unresolved; do not fabricate a reporter match |
| [juriscraper](https://github.com/freelawproject/juriscraper) | Current repository commit eb4f37a425654bd7c02b15b6c2a5773674ba42d3; repository identifies BSD-2-Clause | Site-specific collection of court metadata, opinions, oral arguments, and some PACER content | BSD-2-Clause covers the scraper code; each court site, document, and retrieved record requires separate access and rights review. Friendly crawling guidance is not permission for unrestricted collection | Blocked, changed, or missing court pages are ACCESS_HOLD/UNKNOWN; a scraper result is not authority verification |
| [CourtListener REST API](https://wiki.free.law/c/courtlistener/help/api/rest/v4/rest-api-v47) | API documentation states default authenticated limits of 5 requests/minute, 50/hour, and 125/day; usage is rolling and concurrent | Search/index/retrieval service for opinions, filings, dockets, and citation relationships | Service terms govern use. Court filings may contain third-party copyrighted material; attribution, credential, automation, and redistribution rules remain separate from software licenses | Throttling, unavailable records, or index-only matches are visible as ACCESS_HOLD/SECONDARY_UNVERIFIED; check the primary source |
| [NH RSA index](https://www.gc.nh.gov/rsa/html/indexes/default.aspx) and [RSA 21:9](https://gc.nh.gov/rsa/html/I/21/21-9.htm) | State publisher currently labels the index as updated through the 2026 regular session; individual HTML is an observed source page | Candidate New Hampshire statutory source and section locator | The page observation does not itself establish historical currentness, official bound-volume status, amendment lineage, or permission to redistribute a corpus | Preserve section, URL, observation date, source note, and applicable-date evidence separately; missing version evidence is UNKNOWN |
| [District of New Hampshire access guidance](https://www.nhd.uscourts.gov/content/can-members-public-view-cases-and-documents-ecf) with [PACER](https://pacer.uscourts.gov/) and [GovInfo](https://www.govinfo.gov/) | The court states that ECF case documents require PACER registration; certain opinions are available free through GovInfo | Federal court document and opinion access routes | No PACER credentials or docket files are used by this research artifact; public availability of an opinion does not imply unrestricted access to every filing | Credential-gated or unavailable docket material is ACCESS_HOLD; a free opinion route still requires source and date verification |

## Synthetic qualification controls

tests/fixtures/legal-citation-qualification-r012.json contains six synthetic cases covering:

1. citation extraction without source verification;
2. a discovered New Hampshire source without currentness or applicability qualification;
3. a verified source with conflicting jurisdictional context;
4. a CourtListener/index result without primary-source verification;
5. a PACER access boundary without credentials or private filings; and
6. a request containing no safely extracted citation.

The executable contract test is tests/legal-citation-qualification-r012.test.cjs. It checks that parsing never silently becomes verification, that jurisdiction conflict remains visible, that access holds are not converted into guessed results, and that no citation is invented when context is absent.

## Reuse and integration disposition

- eyecite, reporters-db, and juriscraper are qualified here as candidate public building blocks, not dependencies.
- CourtListener, NH General Court pages, PACER, and GovInfo are qualified as source/access surfaces, not as interchangeable authority providers.
- No source text, docket, case record, credentials, or third-party corpus is copied into the repository.
- No production legal function, jurisdiction support claim, or legal-accuracy claim is made.
- Any future adapter must carry source identity, revision/date, jurisdiction, authority type, access requirements, rate limits, failure states, and rights observations through the neutral evidence model.

## Remaining work

Independent or blind question/evidence pairs are still required. A future adapter qualification should separately test citation parsing, primary-source retrieval, jurisdiction/date qualification, stale-version handling, missing data, and access throttling. Until then, the correct result for insufficient evidence is an explicit hold or unknown state, not a plausible legal answer.
