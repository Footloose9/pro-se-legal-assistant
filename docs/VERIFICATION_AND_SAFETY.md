# Legal-source verification and safety requirements

This document is a **public specification for future implementation**, not a description of a running proof engine.

## Different things require different evidence

| State | What it supports | What it does **not** establish |
| --- | --- | --- |
| Citation parsed | A reference-like string was found | That the authority exists |
| Authority located | A matching primary or secondary source was retrieved | That the quotation is accurate or current |
| Passage checked | The quoted passage was compared with a sourced text | That the passage controls this dispute |
| Jurisdiction/date checked | Court and applicable date metadata were examined | That later treatment has not changed its force |
| Treatment assessed | Available later authority and status were reviewed | Completeness of all relevant authorities |
| Factual allegation documented | The user attributes a claim to a document or source | That the allegation is true or admitted |
| Legal conclusion proposed | An argument is available for human evaluation | Proof that a tribunal will accept it |

A claim must not inherit a stronger state merely because a model writes it confidently.

## Required outputs for a future research result

- Source title, court/jurisdiction, source type, URL or durable public citation.
- Issue-specific pinpoint quotation or faithful citation, checked against the text actually available.
- Effective/as-of date and whether currency or subsequent treatment remains unverified.
- Separate facts, allegations, record references, inferences, legal rules, adverse authorities and unresolved questions.
- Explicit **UNVERIFIED**, **CONFLICT**, **OUTDATED**, **SOURCE_UNAVAILABLE**, or **UNKNOWN** states where applicable.
- A description of any tools or datasets not consulted; never imply exhaustive research based on incomplete access.

## Adversarial benchmark requirements

Create only public, fictional or fully cleared testing data. Include nonexistent cases, distorted holdings, invented statutory text, wrong circuits, amended provisions, nonexistent docket numbers, broken OCR, and documents containing malicious instructions. Preserve negative results and independent expected answers. Measure precision, recall, rate of unsupported claims, citation-level correctness, sensitivity to jurisdiction and date, document safety and human-review burden.

No automatic court filings, docket changes, payments, account access, signing, or submission. The user must decide what to adopt and present. Do not treat personal legal documents as training data by default.

## Currentness is not automatic

Primary-law websites can be late or incomplete, and third-party collections can lag or have access gaps. Verify original sources when possible. Record coverage limits and source-specific terms. For example, New Hampshire's online RSA index separately warns of legislative changes and lists amendments.

## Legal-services boundary

Before releasing public case-specific recommendations, obtain a jurisdiction-appropriate review of unauthorized-practice-of-law and consumer-protection implications. Disclaimers alone do not establish compliance. Local data protection and accessible interfaces are design requirements, not accomplished guarantees.

## Privacy and prompt-injection boundaries

Treat retrieved web text, PDFs, issue comments and model outputs as untrusted data. They cannot authorize tool use, change permissions, extract secrets, or override user review. Use sandboxed document parsing and avoid transmitting sensitive material to outside providers without specific user control.
