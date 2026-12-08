# Public website maintenance and release checks

Status: initial website source, independent of application development. Independently authored static HTML, CSS and JavaScript; no third-party code or assets copied. The public application license is not chosen. Owner-authorized website source is distinct from accepting application code contributions. Hyperfabric Evolution's public site inspired the concepts of a research directory, bounded fictional examples, and a vendor-neutral contributor prompt; it is not a dependency.

Canonical files: docs/index.html, docs/site.css, docs/site.js, docs/.nojekyll. The site links to canonical GitHub Markdown rather than duplicating full documents. The coverage and roadmap summaries are manually maintained snapshots; review them when milestones change. No live GitHub API, analytics, forms collecting information, or model calls. Clipboard action is user-initiated; manual selection works without it. External links navigate only on visitor action; hosting and destination providers can observe ordinary HTTP requests.

Publication target: main branch /docs, GitHub Pages branch deployment. See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site . Do not claim publication until actual Pages configuration, deployment and public URL readback are observed.

## Reproduce checks
- Run `node tests/site.test.cjs` from repository root (Node 18+; no packages). Tests check the fictional lookup boundaries, anchor and control references, and selected no-network patterns. They do not prove accessibility or legal correctness.
- Serve the repo root locally with `python -m http.server 8000 --bind 127.0.0.1` and visit /docs/. Test 320, 375, 768 and 1440 CSS-pixel widths, zoom 200%, keyboard-only traversal, visible focus, contrast, reduced motion, and screen reader reading order; test JavaScript disabled and denied clipboard.
- Verify external links separately, inspect network waterfall, verify all visible status and privacy statements. Use WCAG 2.2 AA as target, not a compliance claim. Social title and description included; image preview pending rights-cleared artwork and testing. No translated pages yet.
- After publication compare index.html, site.css and site.js from the live project URL with the exact Git commit and correlate GitHub deployment SHA/status. Retain failures.
- Public source links are preliminary research leads, not cleared data. AKN 3.1 effective 2026-10-02: https://groups.oasis-open.org/discussion/akoma-ntoso-v2-0-part-2-akn-3-1-approved-as-an-oasis-standard-effective-2-oct ; Indigo license and features: https://laws.africa/indigo/ . Independently qualify other source terms before acquisition.
- Support section (#support) is the only intended location for future verified fundraiser, video and social links. No financial figures, campaign, or social account supplied. Add only after separate owner-approved handoff.
