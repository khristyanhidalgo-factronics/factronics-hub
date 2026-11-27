module.exports = {
  ci: {
    collect: {
      staticDistDir: './apps/web/dist',
      numberOfRuns: 1,
      settings: {
        chromeFlags: '--no-sandbox --disable-gpu',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.85 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        // Lighthouse 12 ya no emite categoría PWA; la instalabilidad se prueba en E2E.
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: './docs/evidence/f1/lighthouse/pwa',
    },
  },
}
