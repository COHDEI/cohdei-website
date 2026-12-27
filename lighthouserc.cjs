module.exports = {
  ci: {
    collect: {
      startServerCommand: "pnpm exec serve out -l 4173 --no-clipboard",
      startServerReadyPattern: "Accepting connections",
      url: [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/about/",
        "http://127.0.0.1:4173/one-health/",
        "http://127.0.0.1:4173/contact/",
      ],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
        "categories:best-practices": ["warn", { minScore: 0.95 }],
        "categories:seo": ["warn", { minScore: 0.95 }],
        "largest-contentful-paint": ["warn", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["warn", { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "screenshots/lighthouse",
    },
  },
};
