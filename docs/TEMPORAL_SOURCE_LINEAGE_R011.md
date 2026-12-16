# Temporal source lineage and applicability — R011

Observed 2026-12-08. Extends [R010](RETRIEVAL_INTEGRITY_R010.md) and [R009](RETRIEVAL_BASELINE_R009.md). Public documentary research and bounded metadata comparison only. Not an application, legal opinion, automated source extraction, or independently reviewed benchmark.

## Primary source register

| ID | Source and anchor | Role |
|---|---|---|
| NH-CODE | [RSA 541-A:1](https://gc.nh.gov/rsa/html/LV/541-A/541-A-1.htm), VII-a, XI–XV-a, source note | Codified text with effective-date markers |
| NH-ACT | [2026 NH Laws ch. 254, SB486 final](https://gc.nh.gov/bill_status/legacy/bs2016/billText.aspx?id=1240&sy=2026&txtFormat=html), §§ 2–4, 33 | Chaptered enactment, amendment marks, commencement |
| NH-DOCKET | [Official legislative docket](https://gc.nh.gov/bill_status/legacy/bs2016/Bill_docket.aspx?lsr=2051&sortoption=&sy=2026&txtgstatus=05&txtsessionyear=2026), July 9 entry | Legislative process record; confirms July 2 approval and Jan 1 commencement |
| NH-2025 | [2025 RSA 541-A:1](https://law.justia.com/codes/new-hampshire/title-lv/chapter-541-a/section-541-a-1/) | Secondary historical reproduction; XIII already excludes agencies |
| NH-PUB | [RSA 541-A:15](https://gc.nh.gov/rsa/html/LV/541-A/541-A-15.htm), I, I-a and effective-date markers | Statutory official-version and certification framework |
| NH-GUIDE | [How to double-check an online rule](https://gc.nh.gov/rules/About_Rules/checkrule.aspx) | Explanatory guidance, not legislative text |
| NH-GUIDE2 | [Official version guidance](https://gc.nh.gov/rules/about_rules/official_version.aspx) | Explanatory guidance, not legislative text |
| NH-ADOPT | [Effective adopted rules as filed](https://gc.nh.gov/rules/adoptions/default.aspx) | Actual public directory awaiting certification |
| CA-6 | [Canadian Interpretation Act s. 6](https://laws-lois.justice.gc.ca/eng/acts/I-21/section-6.html) | Commencement and cessation rules |
| CA-43 | [s. 43](https://laws-lois.justice.gc.ca/eng/acts/I-21/section-43.html) | Effects of repeal |
| CA-44 | [s. 44](https://laws-lois.justice.gc.ca/eng/acts/I-21/section-44.html) | Repeal and substitution |
| CA-45 | [s. 45](https://laws-lois.justice.gc.ca/eng/acts/I-21/section-45.html) | Limits on inference from legislative change |

Web-rendered text inspected; not raw byte acquisition, cryptographic source authentication, or independent human review. NH-CODE, NH-ACT and NH-DOCKET are different records of a shared legislative process, not three independent lawmaking authorities. NH-2025 is a derivative historical reproduction, not an authoritative original. No full source corpus copied. Canadian pages report different consolidation horizons; s. 6, 44 and 45 opened with current-to 2026-11-12, s. 43 search result reported 2026-07-21 (another rendering 2026-09-21). Do not silently upgrade these to December currentness.

## Observations and correction

NH-ACT § 33 specifies 2027-01-01 commencement, separately from 2026-07-02 approval. NH-DOCKET confirms both. NH-CODE presents pairs of old and enacted-future text for amended paragraphs. On six selected anchors:

| Anchor | Amendment section | Paired date markers in NH-CODE | Visible textual delta in NH-ACT | Original semantic observation |
|---|---|---|---|---|
| VII-a | 254:2 | yes | yes | Express rule treatment and incorporation mechanism; prior XV already includes forms within rule definition |
| XI | 254:3 | yes | yes | Order defined by adjudicative scope |
| XII | 254:3 | yes | yes | Named/admitted parties in adjudicative proceedings; earlier express entitlement-seeking language removed |
| XIII | 254:3 | no | no | Agency exclusion already present; historical secondary reproduction agrees |
| XIV | 254:3 | yes | yes | Presiding officer tied to adjudicative proceedings |
| XV-a | 254:4 | yes | yes | Electronic form expressly added |

The preliminary characterization of XIII as a newly added exclusion is incorrect on this evidence. An amendment range can include unchanged provisions. The express rule treatment in VII-a is not proof that forms were never rules previously. No conclusion about substantive retroactivity, standing, signature validity in a particular case, or judicial interpretation is established.

## Source conflict

NH-GUIDE describes a 120-day certification period; NH-PUB I specifies 60 days for agency certification in both displayed expressions. NH-GUIDE2 describes online access after certification and denies official status to online representations generally; NH-PUB provides for online publication of effective filed rules and later certified versions as official versions under its conditions. NH-ADOPT actually lists filed rules awaiting certification. Preserve the conflicts as observed, rather than silently rewriting guidance or treating all official-domain pages as equally authoritative. Determine the rule-specific document, effective date, filing and certification state before making a claim about an individual rule. No agency contacted and no individual rule authenticated.

## Executed bounded metadata checks

In isolated JavaScript tool runtime, manually encode each row above as [anchor, pairedMarkerBoolean, visibleDeltaBoolean, chapterSection, semanticLabel]. Compare the two booleans for each row using strict equality: 6/6 matched. This checks consistency of hand-entered observations, not automatic text extraction or legal meaning. Both observations were authored by the same researcher after reading the sources. No independent blind set.

For the five changed anchors use ISO date comparison against 2027-01-01, with observation horizon 2026-12-08. Actual outputs:

| Date | Selected expression label | Status |
|---|---|---|
| 2026-07-02 | pre-amendment | within observed horizon |
| 2026-12-08 | pre-amendment | within observed horizon |
| 2026-12-31 | pre-amendment | projection from observed enactment |
| 2027-01-01 | enacted future expression | projection from observed enactment |

This is a fixed date-boundary check, not a historical coverage assertion for arbitrary earlier dates or proof of future effectiveness. Later amendments and transition rules must be checked when applicable.

Four deliberately false assertions evaluated using literal comparisons; all returned false:
1. Approval date equals commencement date (2026-07-02 === 2027-01-01).
2. XIII has a paired change marker (true === false).
3. Two witnesses assigned the same legislative lineage NH-2026-254 establish two independent lineages (distinct lineage count === 2).
4. Guidance period equals statutory period (120 === 60).

The third is a demonstration of a declared lineage rule, not an automatic provenance discovery. The fourth compares explicitly transcribed claims, not a resolution of every procedural deadline. No model loaded, package admitted, source parser, timing benchmark, or hosted rerun. These are transparent small checks, not held-out evaluation.

## International comparison and proposed model refinement

Canadian Interpretation Act s. 6 gives jurisdiction-specific commencement/cessation rules. Section 43 preserves certain accrued legal consequences and remedies despite repeal. Section 44 addresses continuity and procedure under replacement legislation; s. 45 limits inferences about prior law and judicial construction based on amendment or reenactment. These are federal Canadian rules, not universal rules and not authority for NH law.

Keep separate:
- Legislative work, expression/version, and manifestation/source representation.
- Enactment date, commencement date, observation horizon, and relevant event dates.
- Textual change, semantic interpretation, and actual applicability.
- Lineage, authority type, source anchor, retrieval status, and independent corroboration.
- Transition/savings provisions, procedural posture, unresolved conflicts, and need for further authority.

A date-selected expression is only candidate evidence. It cannot establish applicability without the relevant jurisdictional and transition analysis.

## Next evaluation

Acquire and freeze new independently reviewed question/evidence pairs before retrieval or metadata design. Include conflicting official guidance, unchanged provisions inside amendment ranges, future enactments, missing event dates, intervening amendments, repeal/savings, replacement procedures, and multilingual expressions. Preserve negative outcomes. Challenge correlated source errors with separately acquired evidence and explicit shared lineage. Compare existing retrieval and provenance tooling under matched budgets; retain a true UNKNOWN state when authority or applicability is unresolved. No licensing decision, new dependency, application code, upstream publication, or third-party corpus redistribution in this increment.
