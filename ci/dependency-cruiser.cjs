// From The New Engineering Ladder, Appendix A.6.
// .dependency-cruiser.cjs
module.exports = {
  forbidden: [
    {
      name: 'no-cross-package-deep-imports',
      severity: 'error',
      comment: 'Import another package only through its public entrypoint (src/index.ts).',
      from: { path: '^packages/([^/]+)/' },
      to: {
        path: '^packages/[^/]+/',
        pathNot: ['^packages/$1/', '^packages/[^/]+/src/index\\.ts$']
      }
    },
    {
      name: 'no-raw-http-clients',
      severity: 'error',
      comment: 'Use @platform/http-client instead of raw HTTP libraries.',
      from: { path: '^packages/' },
      to: { path: 'node_modules/(axios|node-fetch|got|undici)/' }
    },
    {
      name: 'no-raw-node-network',
      severity: 'error',
      comment: 'A client hand-rolled on node:https skips @platform/http-client too.',
      from: { path: '^packages/' },
      to: { dependencyTypes: ['core'], path: '^(node:)?(https?|http2|net|tls)$' }
    }
  ],
  options: {
    tsPreCompilationDeps: true,
    doNotFollow: { path: 'node_modules' }
  }
};
