# Public project scope and proposed jurisdictional pilot

**Status:** proposed scope, not a deployed or licensed legal service. **Date:** December 8, 2026.

## Intended audience

Self-represented litigants, public-interest researchers, educators, and developers who need to locate and analyze legal materials and prepare reviewable documents. The eventual software must be accessible to nontechnical users; it is not intended to replace counsel or courts.

## Candidate first jurisdiction

New Hampshire state courts and the U.S. District Court for the District of New Hampshire are the **proposed first pilot**, within a globally extensible architecture designed from the outset. These courts exercise distinct jurisdictions and operate under different procedural requirements. This is a proposal, not a claim that any NH rule or procedure has been implemented.

Relevant starting sources:
- New Hampshire statutes: https://gc.nh.gov/rsa/html/indexes/default.aspx (inspect legislative amendments and date of law).
- New Hampshire Judicial Branch: https://www.courts.nh.gov/ (current court rules, forms and self-help material).
- District of New Hampshire: https://www.nhd.uscourts.gov/ ; court guidance on self-represented ECF permissions: https://www.nhd.uscourts.gov/node/553 .
- Federal statutes and documents: https://www.govinfo.gov/ .

Always establish court, governing jurisdiction, procedural posture, issue, and relevant event dates before selecting authority. Treat citation and source verification separately from a conclusion about legal merit.

## Candidate user journeys

1. Browse official source links and read exact primary-law passages, including date and jurisdiction context.
2. Search legal citations and identify references that cannot be resolved to actual authority.
3. Organize evidence with source, exhibit, page, date, and explicit distinctions among allegations, evidence, inferences and findings.
4. Prepare a structured *editable draft* for human inspection, including opposing positions and known limitations.
5. Produce a filing-preparation checklist pointing to actual court rules and forms, without filing on the user's behalf.

## Out of scope for first release

- Promising legal outcomes or declaring arguments legally proved because a model generated them.
- Automatically signing, filing, serving, or paying fees; authenticating to court accounts.
- Any blanket claim that procedural rules are the same across jurisdictions.
- Uploading user legal files to public GitHub, public model APIs, or outside services without meaningful informed control.
- Reusing private work, source, account information, or proprietary software without an explicit disclosure and rights review.
- Autonomous representation or a service claiming to be a law firm.

## Definition of first useful release

An independently installable, publicly licensed package that runs without the developer's private software and can (a) handle synthetic or cleared source documents; (b) identify and verify a bounded class of legal citations; (c) label unverified or outdated references; (d) export a user-reviewable research note; and (e) pass independently verifiable negative tests. No date promised.
