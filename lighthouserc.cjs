module.exports = {
  ci: {
    collect: {
      startServerCommand: "npx serve out -l 4173 --no-clipboard",
      url: [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/about/",
        "http://127.0.0.1:4173/contact/",
      ],
      numberOfRuns: 1,
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
        "categories:best-practices": ["warn", { minScore: 0.95 }],
        "categories:seo": ["warn", { minScore: 0.95 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "screenshots/lighthouse",
    },
  },
};
