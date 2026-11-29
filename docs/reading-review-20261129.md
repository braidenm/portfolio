# Portfolio reading review — November 29

This presentation and navigation review starts from `d2ac885155ba7dccef75026884abc4f86aae49ab`.
It records local candidate verification. Exact-head CI, image publication,
deployment and final live acceptance belong to the release PR.

## Scope and changes

| Area reviewed | Result |
| --- | --- |
| Navigation | Renamed “Work” to “Projects,” added Background, and made section arrival move keyboard focus to its heading. Native hashes retain bookmarks and Back/Forward. |
| Keyboard access | Added Skip to content; mobile selection hands focus to the section after the drawer closes. Escape returns to the menu opener. Top controls focus the introduction. |
| Hero and highlights | Retained the transparent navigation until scroll, original mountain photograph and alt text, technical-lead framing, API standards, reusable libraries and domain-extraction story. |
| Experience | Retained employer titles, dates, confirmed outcomes and load-test qualifications. Visible examples remain separate from optional role details. |
| Projects | Replaced implementation-heavy opening bullets with user behavior and purpose. Each disclosure names its project. Public app, guide and feature-example links remain visible. |
| Approach | Retained the photo-removal example, optional standards, and four AI-assisted steps with people owning product, architecture and release decisions. |
| Skills and background | Simplified the skills heading and removed repeated leadership copy from the background introduction. Qualifications remain unchanged. |
| Contact, footer and metadata | Retained direct contact links, public profiles and senior-engineer positioning. No contact form or private repository action was added. |
| Resume | Retained Preview resume, Open PDF and Download. No generator, version or PDF bytes changed. |

Staff-level scope is supported by confirmed technical leadership, large-project
ownership, API standards and reusable search libraries. Staff is a hiring
interest, not an invented employment title. No new metrics or adoption claims
were added. Featured projects remain limited to Platform App Lab and Media Transfer.

Concise entry points and optional detail follow patterns used by
[Slack](https://docs.slack.dev/), [Stripe](https://docs.stripe.com/) and
[GitHub](https://docs.github.com/en/get-started) documentation.

## Verification

- All 17 component/content tests pass. Production build passes: main JavaScript
  122.85 kB gzip, entry `main.4fa0fbee.js`. Local Node is 22.22.3; the CI runtime
  remains authoritative. Existing Browserslist-age warnings remain.
- All 24 final production-build journeys pass without retries in Chromium,
  Firefox and WebKit at 320, 390, 768, 900, 1024, 1440 and 1920px, plus 844×390
  landscape. Two additional Chromium phone/desktop journeys pass with normal
  motion. The build stayed fixed during each complete run.
- Journeys cover skip navigation, section focus and header clearance, mobile
  menu selection/Escape, Back/Forward, direct background links, keyboard
  disclosures, header states, photo loading and horizontal containment.
- Resume checks cover dialog containment, body scroll locking, independent
  Open PDF/download URLs, exact PDF hash, Escape and focus restoration. The
  unchanged SHA-256 is `d637ef9b304d2f9dcb235833b6e2b8bc12731a4d8728833100d0e7648ff369b6`.
  Representative public desktop/phone screenshots were inspected.

Earlier runs are retained: 8/24, 21/24, 21/24 and 23/24 passed before the final
run. Product corrections made the skip link an explicit keyboard stop, kept its
layout styling with the component, and removed duplicate section-focus paths.
The harness also needed to await scroll-driven header rendering and the Approach
destination before interacting with its disclosure. The last disclosure failure
preceded that arrival check; it does not establish a separate production defect.
No sleeps, weaker assertions or automatic retries were added.

Anonymous baseline browser checks returned 200 for both hostnames and their
versioned PDF. They selected `main.8323b40e.js`, matching the prior accepted
`08fff90d` image/serving receipt, and the unchanged PDF hash. An earlier Python
HTTP attempt returned 403 and is recorded separately. Browser writes were
blocked. These observations do not claim this candidate is deployed.

No authenticated behavior, physical-device PDF rendering, screen-reader
conformance or external-profile availability is claimed. Runtime, API, security,
resume content and deployment configuration are outside this change.
