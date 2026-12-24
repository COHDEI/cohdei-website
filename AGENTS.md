# COHDEI engineering instructions

COHDEI is the Community One Health Development Empowerment Initiative, an emerging NGO working at the intersection of human, animal and environmental health.

This repository is the official website. The product vision is a credible, original, accessible public site that explains One Health, invites participation and never invents organisational claims.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, Lenis, Three.js, React Three Fiber, Drei, Lucide, Zod, pnpm, Vitest, Playwright, GitHub Actions.

## Design rules

- Original editorial identity. No generic NGO or SaaS templates.
- Blue is the primary identity colour.
- No unnecessary borders. Use whitespace, type, photography and contrast.
- Use clean professional border radius on buttons, controls and photography. Radius is not a border.
- No fabricated statistics, partners, team members, testimonials or completed projects.
- No image source credits on the public UI. Keep licensing notes in `docs/ASSET-REGISTER.md`.
- Hide empty collections from navigation and the sitemap.

## Content integrity

Do not invent beneficiary figures, registration numbers, office addresses, emails, KoboToolbox URLs or social accounts.

## Mobile

Mobile is first-class. Provide readable type, 44px targets, no horizontal overflow, dedicated compositions where needed, and a designed mobile menu.

## GitHub CI only

Do not run local installs, builds, tests, lint, typecheck, image processing or browser automation. Verify through GitHub Actions.

## Session startup

1. Read this file.
2. Read `docs/ACTIVE-STATE.md`, `docs/PROGRESS.md`, `docs/HANDOFF.md`.
3. Read relevant technical decisions.
4. Inspect git status and latest CI.
5. Continue from the recorded state.

## Session completion

Update ACTIVE-STATE, PROGRESS, HANDOFF and CHANGELOG so they match the repository.

## Scope

V1 is a frontend, content-driven, statically generated website. Excluded: custom backend, database, CMS, auth, payments, dashboards, chatbot, newsletter.

## Documentation

- [Product overview](docs/00-PRODUCT-OVERVIEW.md)
- [Requirements](docs/01-PRODUCT-REQUIREMENTS.md)
- [Brand](docs/02-BRAND-IDENTITY.md)
- [Design system](docs/03-DESIGN-SYSTEM.md)
- [Information architecture](docs/04-INFORMATION-ARCHITECTURE.md)
- [Technical architecture](docs/05-TECHNICAL-ARCHITECTURE.md)
- [Content architecture](docs/06-CONTENT-ARCHITECTURE.md)
- [Motion](docs/07-MOTION-AND-INTERACTIONS.md)
- [Responsive design](docs/08-RESPONSIVE-DESIGN.md)
- [Accessibility and performance](docs/09-ACCESSIBILITY-AND-PERFORMANCE.md)
- [Implementation plan](docs/10-IMPLEMENTATION-PLAN.md)
- [Technical decisions](docs/11-TECHNICAL-DECISIONS.md)
- [Testing and CI](docs/12-TESTING-AND-CI.md)
- [Deployment](docs/13-DEPLOYMENT.md)
- [Future CMS](docs/14-FUTURE-CMS-INTEGRATION.md)
- [Content requirements](docs/15-CONTENT-REQUIREMENTS.md)
- [Creative audit](docs/16-CREATIVE-AUDIT.md)
- [Art direction](docs/17-ART-DIRECTION.md)
- [Earth visualisation](docs/18-EARTH-VISUALISATION.md)
- [Motion system](docs/19-MOTION-SYSTEM.md)
- [Visual review](docs/20-VISUAL-REVIEW.md)
- [Production readiness](docs/21-PRODUCTION-READINESS.md)
- [Future features](docs/FUTURE-FEATURES.md)
- [Active state](docs/ACTIVE-STATE.md)
- [Progress](docs/PROGRESS.md)
- [Handoff](docs/HANDOFF.md)
- [Changelog](docs/CHANGELOG.md)
- [Asset register](docs/ASSET-REGISTER.md)
