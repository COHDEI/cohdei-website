# COHDEI website

Official website of the Community One Health Development Empowerment Initiative.

This repository contains the first public website: a statically generated Next.js application with a typed content layer, original brand assets and GitHub Actions verification.

## Local policy

Resource-intensive work for this project runs on GitHub Actions. See `AGENTS.md` and `docs/`.

## Scripts

These scripts are intended for CI:

- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Deployment

The production build exports static files to `out/` and is compatible with Cloudflare Pages.
