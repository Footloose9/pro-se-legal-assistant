# Security policy

**Status:** early project foundation; no deployed service or downloadable application, so no supported security release versions yet.

## Vulnerabilities and confidential disclosure

Do **not** publish exploitable vulnerability details, private case files, keys, access tokens, private model prompts, security configurations, or personal identifiers in public issues or pull requests.

**Private vulnerability reporting is enabled for this repository.** Use the repository **Security → Advisories → Report a vulnerability** flow to send details privately. GitHub Issues are public and must not be used for confidential disclosure.

## Intended future protections

- Local-first and least-privilege document processing.
- Untrusted PDF, OCR, website, retrieved case text and model-output handling.
- Prompt-injection resistance; outside text cannot grant authority to tools or change user permissions.
- Data minimization, user-controlled model/provider choice, and explicit consent for external processing.
- No automated court account access, signing, filing, or privileged system mutation.
- Independent tests for source tampering, leakage, wrong citations, corrupt documents, and restored backups.

These are **design requirements**, not certified or already installed controls.

## User safety

Do not use this repository as a place to share facts about an active personal legal matter. Always verify current authoritative court rules and filing requirements independently. No project contribution makes the contributor an attorney for a user.
