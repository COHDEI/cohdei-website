# Creative audit

Audit date: 2026-12-25. Source: repository `main` at `0ba928a` and the live site at https://cohdei.vercel.app/.

## What is worth keeping

- Static Next.js export, typed content repository, unpublished collections, and CI-only verification.
- Blue as the institutional colour.
- Documentary Nigerian and West African photography already licensed through Pexels.
- Honest emerging-organisation status, without fabricated impact.

## Weaknesses

| Issue                                                | Affected area                              | Correction                                                        | Priority |
| ---------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------- | -------- |
| Nested crescent logo does not communicate One Health | `public/brand/*`, `Logo`                   | Replace with a new institutional mark and full asset set          | High     |
| Three icosahedra and a circle fallback               | `OneHealthScene`, fallback SVG             | Realistic Earth with Africa as the opening view                   | High     |
| Split-screen hero and repeated image/text rows       | Homepage                                   | Full-viewport photographic hero and distinct section compositions | High     |
| Motion is mostly fade-and-rise                       | Reveal, homepage                           | GSAP timelines, masked type, image masks, page transitions        | High     |
| Duplicate Get Involved actions                       | Header                                     | One primary action; concise nav                                   | Medium   |
| Public copy reads like internal notes                | Homepage, About, Contact, Volunteer, legal | Institutional language without missing-feature commentary         | High     |
| Some alt text does not match the photograph          | Hero, focus areas, communities             | Rewrite descriptions from visible content                         | High     |
| Docs still describe unfinished V1 setup              | `docs/ACTIVE-STATE.md`, handoff, progress  | Reconcile with merged `main` and this redesign                    | Medium   |
| Visual review is too narrow                          | CI screenshots                             | More viewports, section captures, motion recordings, WebGL checks | High     |

## Live copy problems

The live homepage says verified field activities will be published later and that impact figures will not be published until verified. Contact says official emails have not been confirmed. About says leadership will be published when approved. These statements are accurate internally and unsuitable as public institutional language.

## Photography notes

- `/images/hero/hero-farmer-cattle.jpg` shows a woman crouching with peppers among grazing cattle. The current alt text is incomplete.
- `/images/health/kaduna-clinician.jpg` shows a clinician taking blood pressure. The current alt is broadly accurate.
- `/images/animals/farmer-cattle-adamawa.jpg` shows a herder walking toward cattle. The current alt is broadly accurate.
- `/images/community/woman-harvesting-yams.jpg` shows a woman seated with yams, not preparing harvested yams in a generic setting.
- `/images/community/market-katsina.jpg` shows a woman speaking while holding a shoe beside a large calabash.

## Implementation order

1. Brand and design system.
2. Navigation, motion, hero, Earth.
3. Homepage storytelling and internal pages.
4. Copy, alt text, mobile, CI visual review.
