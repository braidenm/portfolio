# Portfolio visual refinement

Owner feedback supersedes the November 27 decision to use an opaque header.
Josh’s Forest Service is work for a friend, not a portfolio demonstration. It
has been removed from the project list and public project actions. Its separate
site and deployment have not been changed.

## Presentation

- The fixed navigation is transparent at the top and fills with navy after
  scrolling. Its height stays constant. Initial hash navigation and returning
  to the top update the same state. Reduced motion disables the color transition.
- The mountain photo starts at the top of the page. Desktop gives the image
  more height; phone and tablet show the photo above the introduction instead of
  placing paragraphs over the person. A local gradient supports navigation and
  text contrast without darkening the whole photo uniformly.
- A green outcomes band leads into white experience, pale green projects,
  warm approach, blue skills, and a dark contact section. Short gradient joins
  connect the reading flow. Content widths and the revised wording are retained.
- The existing resume PDF, version, preview actions, career facts and public
  engineering guide links are unchanged.

## Verification

All 14 content/interaction tests pass. The production build passes on Node
24.22.2 (main JavaScript 122.54 kB gzip); existing legacy-toolchain and
Browserslist-age warnings remain.

Eighteen production-build browser journeys pass without retries in Chromium,
Firefox and WebKit at widths 320, 390, 768, 1024, 1440 and 1920. Each checks the
transparent/filled/top-return header states, a direct section URL, photo loading,
no horizontal overflow, two personal projects with no friend-site link,
section navigation, a keyboard disclosure and resume open/download/close.
Representative desktop and phone screenshots were inspected, including section
colors and the visible person in the photo.

The initial browser harness checked dialog removal synchronously during the
existing close animation and failed all 18 cases at that assertion. The harness
now awaits actual dialog detachment. No product code, transition duration or
assertion was relaxed to obtain the final result.

Public live deployment acceptance is recorded separately on the PR. No
physical-device PDF painting, screen-reader conformance, external profile
availability, authenticated journey or production feature mutation is claimed.
