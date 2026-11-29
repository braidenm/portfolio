const developerDocs = 'https://app.braidenmiller.com/about/developer';

export const projects = [
  {
    id: 'platform-app-lab',
    title: 'Platform App Lab',
    badge: 'Personal project / self-hosted platform',
    description: 'A personal platform for building and operating real application workflows with Kotlin, Spring Boot, Axon, and React.',
    guideLink: { label: 'Developer guide', href: `${developerDocs}/overview` },
    liveUrl: 'https://app.braidenmiller.com/',
    accent: 'primary',
    exampleLink: { label: 'See one feature end to end', href: `${developerDocs}/walkthroughs/media-removal` },
    capabilitiesTitle: 'What it demonstrates',
    capabilities: [
      'Separate command handling and query projections for event-sourced domain lifecycles.',
      'API contracts and owned boundaries for authorization, email, and storage integrations.',
      'Structured diagnostics, correlation identifiers, metrics, and operational administration.',
    ],
    deliveryEvidenceTitle: 'Delivery and tradeoffs',
    deliveryEvidence: [
      'Specifications, ADRs, generated documentation, and scoped unit, integration, contract, and browser checks.',
      'Immutable images, exact-commit deployment, health checks, and rollback support.',
      'Ports/adapters adoption is partial; cross-module boundary debt is documented. The Developer guide records each integration’s scope and activation limits.',
    ],
    evidenceLinks: [
      { label: 'Axon and CQRS', href: `${developerDocs}/axon-cqrs` },
      { label: 'API contracts', href: `${developerDocs}/api-contracts` },
      { label: 'Ports and adapters', href: `${developerDocs}/ports-adapters` },
      { label: 'Observability', href: `${developerDocs}/observability` },
    ],
    technologies: ['Kotlin', 'Spring Boot', 'Axon', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'media-transfer',
    title: 'Media Transfer',
    badge: 'Application within Platform App Lab',
    description: 'A photo and video sharing app within Platform App Lab, with guest contributions, original downloads, and resumable uploads.',
    guideLink: { label: 'Media guide', href: `${developerDocs}/media-lifecycle` },
    liveUrl: 'https://app.braidenmiller.com/media',
    accent: 'secondary',
    capabilitiesTitle: 'What you can try',
    capabilities: [
      'Batch uploads with progress and retries, contributor controls, and original-file preservation.',
      'Media derivatives, playback, retention windows, and capacity safeguards.',
      'A storage port with local and S3-compatible adapters.',
    ],
    deliveryEvidenceTitle: 'Verification and limits',
    deliveryEvidence: [
      'API, integration, and browser regression tests cover upload and download workflows.',
      'Transfer telemetry distinguishes file-transfer time from backend request latency.',
      'Native iPhone Share / Save to Photos still requires physical-device acceptance; browser automation alone does not prove it.',
    ],
    evidenceLinks: [
      { label: 'Media lifecycle', href: `${developerDocs}/media-lifecycle` },
      { label: 'Storage boundaries', href: `${developerDocs}/ports-adapters` },
    ],
    technologies: ['Kotlin', 'Spring Boot', 'Axon', 'Uppy / TUS', 'ffmpeg', 'Local + S3 storage', 'Playwright'],
  },
];
