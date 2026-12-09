# Braiden Miller - Portfolio

Source for [braidenmiller.com](https://braidenmiller.com/): professional experience,
personal engineering projects, approach, and contact.

## Start here

| You need to… | Guide |
| --- | --- |
| Explore the portfolio | [Live site](https://braidenmiller.com/) |
| Update copy, projects, or layout | [Content ownership and review](docs/README.md#update-the-site) |
| Update the PDF | [Resume generation and mirroring](docs/resume-maintenance.md) |
| Understand the demo's architecture | [Public engineering guides](https://app.braidenmiller.com/about/developer/overview) |

This repository owns the deployed portfolio frontend. Platform Demo owns the
separate in-app profile and contact backend. The portfolio currently uses direct
email, LinkedIn, and phone links. A future form needs its own Platform Demo route
admission and delivery work.

## Develop and verify

Install from the committed npm lockfile and start the React 19 / MUI 9 / React Router 7 /
Create React App development server:

```text
npm ci
npm start
```

Before review:

```text
npm test -- --watchAll=false --runInBand
npm run build
```

The PR workflow also checks exact PDF regeneration with pinned Python
dependencies. Use the [review checklist](docs/README.md#review-a-change) for
layout, navigation, accessibility, and resume checks. The Docker builder pins
Node 18 and PR CI pins Node 24.18.1; toolchain modernization is separate work.

## Release

1. Pass the current-head Portfolio CI checks.
2. Merge the reviewed PR; the main-branch workflow publishes a source-labelled image.
3. Update the immutable Portfolio image pin through Home Lab Infrastructure.
4. Verify the private preview, promote through Argo Rollouts, and check both public hostnames, assets, resume, and contact links.
5. Refresh the personal-site standby through its existing owner.

See [LICENSE](LICENSE) for terms.
