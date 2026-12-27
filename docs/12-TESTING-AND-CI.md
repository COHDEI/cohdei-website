# Testing and CI

Use GitHub Actions exclusively. The CI workflow installs from the lockfile and checks formatting, content, lint, types, unit tests, static export, asset integrity, internal links, Playwright journeys and axe results. If formatting fails, CI publishes a suggested patch, restores the checked-out sources and still enforces formatting before success.

The mobile Chromium test records Event Timing samples where available. Lighthouse runs three mobile lab navigations for home, About, One Health and Contact. The summary reports per-metric medians. Thresholds generate warnings. Consult the actual scores, metrics and report files before making claims.

The separate Visual review workflow generates screenshot sheets, individual images and motion recordings. Inspect them using the [review checklist](20-VISUAL-REVIEW.md).
