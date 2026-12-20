# Publication Status

Status: proposed; working declaration, not a certification.

## Repository identity

- Repository: Footloose9/pro-se-legal-assistant
- Reviewed commit: 05454c50f299fc8fdb28311a6fbe8593e1953539
- Suite role: jurisdiction-aware legal research domain track
- Lineage: original
- Canonicality: public-research

## Scope and evidence

This repository retains its existing domain-specific declaration and documentation. The machine-readable profile binds this repository to the shared suite contract without changing its domain behavior.

- Evidence classes: observed, reproduced, derived, proposed, unknown
- Reproducible commands:
  - `node --check docs/site.js`
  - `node tests/site.test.cjs`

The commands passed in an isolated checkout of `b9885af0a26d19315737e8b69ae3a85f7a098093` with Node v24.22.1. The test exercises 10 fictional jurisdiction/date lookups and static site assertions, not real-law verification. The site workflow runs these commands without installing project dependencies, accessing user cases, or using provider credentials.

## Public/private boundary

Public artifacts are limited to declared source, documentation, synthetic fixtures, and sanitized reports. Do not publish credentials, private prompts, private conversations, wallet material, unrestricted endpoints, or unreviewed raw traces.

## Side effects

Declared policy: manual-opt-in.

Any network, device, filesystem, account, or external-state effect must be declared by the relevant artifact or workflow. Evidence does not grant authority to mutate external state.

## Licensing and attribution

- SPDX expression: not established in this profile
- License review: unknown
- Preserve upstream notices and review benchmark-data terms separately from source-code licensing.

## Limitations

- This is not a legal-service certification or substitute for licensed counsel.
- Claims must remain bounded by jurisdiction, date, authority, and source quality.

This record does not certify correctness, security, legal validity, interoperability, authority, or production readiness.
