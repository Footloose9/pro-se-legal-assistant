# Public/private source boundary

**Purpose:** make public-interest legal software and research accessible without
exporting proprietary development architecture, private legal case records,
protected security material, or other intellectual property not approved for
public release.

## Eligible public material

- Newly authored public-facing mission statements, roadmap, user experience, and release requirements.
- Independently reproducible tests using invented legal scenarios clearly labeled synthetic.
- Public-domain statutes, rules, or judicial decisions only when their source and reuse rights are checked.
- Third-party components only after exact license, attribution, dependency, and update review.
- Independently authored code designed to work without private control-plane services.
- Summaries of measured public tests with failures, limits, and complete methodology.

## Not eligible without separate owner-directed source review

- Private source code, internal designs, directories, hashes, system receipts, architectural wiring, credentials, keys, worker inventories, logs, or unreleased security methods.
- Personal pleadings, private client material, exhibits with personal identifiers, evidence archives, docket access credentials, or unredacted real-person matters.
- Private instructions, proprietary knowledge files, training datasets, or generated materials copied without separate rights and disclosure review.
- Drafts, code, or data imported from other repositories without verifying origin, license, rights, and attribution.
- Internal proof, authority, reconciliation, or control-plane implementations and private testing outcomes not explicitly cleared for publication.

**Public repository != permission to declassify private content.**

## Release gate for a future code contribution

1. Origin and owner-authorization verification.
2. No private source or proprietary dependency; no hidden private-runtime requirement.
3. Independent source and history review, including comments, logs, metadata, test fixtures, and previous commits.
4. Secret and personal-information checks; automated scanning is defense in depth, not a guarantee.
5. Third-party license and SBOM review.
6. Reproducibility and safe testing with public or fictional material.
7. Exact approved public-file set, with independent post-publication readback.

If the boundary fails, withhold that artifact and continue independent public
research. Do not rewrite or delete private history to conceal provenance. Do not
push an entire existing working directory or mirror a private repository.

## Source and governance statement

This public project does not inherit private authority, private source, or private
operational state from any internal system. It is an independent public research
project and does not represent an official court, agency, law firm, law school,
Free Law Project, or third-party vendor.
