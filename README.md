# Pro Se Legal Assistant
### Open Legal Brain · Public research and development

**Status: early-stage public project.** This repository contains a public research website, a fictional educational demonstration, a project charter, research references, verification requirements and a development roadmap. **It does not yet contain a functioning legal assistant, verified legal-research engine, court filing service, or usable software release.**

## Purpose

Open Legal Brain is a public research and development initiative dedicated to creating **free, open-source, privacy-conscious legal research and document-preparation software** for self-represented litigants worldwide. Our mission is to make legal information more accessible, intelligible and independently verifiable, so individuals can better understand their rights, obligations and available legal remedies. We seek to support informed judgment and user-controlled preparation of legal documents.

The intended architecture is globally extensible, with **New Hampshire state courts and the U.S. District Court for the District of New Hampshire** proposed as the initial pilot. Each jurisdiction requires its own source, authority, language, applicable-date and procedural validation. No jurisdiction is yet supported by a released application.

## What we aim to develop

- **Legal-source research:** locate statutes, rules, opinions, and authoritative court instructions, showing jurisdiction, date, and provenance.
- **Citation and quotation verification:** distinguish citation extraction from actual source verification; identify nonexistent, inaccurate, ambiguous, superseded, or unavailable authorities.
- **Evidence and chronology tools:** organize user-provided documents and distinguish allegations, evidence, inference, and judicial findings.
- **Document preparation:** help compose and review briefs, motions, memoranda, and related forms, with editable exports and court-specific checks.
- **Critical evaluation of legal arguments:** show potentially controlling adverse authority, material counterarguments, procedural constraints, and uncertainty instead of simply agreeing with a position.
- **Local-first, replaceable AI:** test whether smaller local models combined with verifiable retrieval and conventional software can provide useful results on ordinary computers.

These are **research goals**, not demonstrated capabilities.

## Principles

1. **Source before assertion.** Do not fabricate citations, quotes, case holdings, court rules, deadlines, or factual evidence.
2. **Uncertainty is meaningful.** Mark disputed, outdated, unverified, or unavailable material explicitly.
3. **Jurisdiction and time matter.** Legal authority is not interchangeable among courts, jurisdictions, and dates.
4. **Human control.** No autonomous court filing, signing, legal representation, or privileged account access.
5. **Privacy by design.** Minimize disclosure of case details. Do not place personal legal matters in public GitHub issues or pull requests.
6. **Reproducibility.** Public demonstrations use synthetic or properly cleared material and objectively testable results.
7. **Independent public implementation.** Any publicly released application must work without access to private research systems or proprietary code.

## What is available now?

| Area | Status |
| --- | --- |
| Public research charter and development roadmap | Published |
| Source, privacy, and verification requirements | Published |
| Public research website and fictional definition example | Published; educational example only |
| Legal citation extraction or source-verification implementation | **Not implemented here** |
| Case document organizer or brief drafting application | **Not implemented here** |
| Downloadable release, hosted service, or court-filing integration | **Not available** |
| Open-source code license | **Not selected yet** |

The repository is public, but **publication alone does not constitute an open-source license**. A separately reviewed license and independently releasable code are planned. See [licensing and contribution policy](docs/LICENSING_AND_CONTRIBUTIONS.md).

## Public website

- [Website source](docs/index.html) · [Publishing and maintenance](docs/SITE_PUBLISHING.md)
- [Public research website](https://footloose9.github.io/pro-se-legal-assistant/) — initial publication verified December 8, 2026. The website is not a release of the legal application.

## Read the project plan

- [Scope and jurisdiction](docs/PROJECT_SCOPE.md)
- [Development roadmap and acceptance criteria](docs/ROADMAP.md)
- [Legal verification and evaluation requirements](docs/VERIFICATION_AND_SAFETY.md)
- [Independent legal-evidence qualification gate](docs/LEGAL_EVIDENCE_QUALIFICATION_GATE_R013.md)
- [Existing public-source research and reuse qualification](docs/RESEARCH_AND_PRIOR_ART.md)
- [Proposed jurisdiction-adaptive legal-information model](docs/LEGAL_INFORMATION_MODEL.md)
- [Public/private boundary](docs/PUBLIC_PRIVATE_BOUNDARY.md)
- [Hardware and local-first research rationale](docs/HARDWARE_RESEARCH.md)
- [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## Legal and safety notice

This is an **unreleased software research project**, not a lawyer, law firm, legal representation service, or verified legal-advice system. Nothing in this repository establishes the accuracy of a legal argument or guarantees court acceptance or a particular outcome. People preparing actual filings must independently verify sources, current rules, filing requirements, and deadlines. A disclaimer alone does not resolve unauthorized-practice-of-law questions; those must be reviewed before any public service or feature launch.

## Participation

Research suggestions and proposals for independently verifiable tests are welcome through GitHub Issues. **Never upload client files, private briefs, passwords, API keys, personal identifiers, or confidential legal facts.** Public code contributions await an explicit licensing and intellectual-property review.

Project maintained at [Footloose9/pro-se-legal-assistant](https://github.com/Footloose9/pro-se-legal-assistant). No fundraiser or finished product is being represented by this repository.
