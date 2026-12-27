# Progress

## 27 December 2026

- Reduced the five primary mobile menu labels by 7% across portrait and landscape. Retained the original row heights, submenu text, Donate button and desktop navigation.
- Increased both navbar logo variants in two steps after the [redesign](https://github.com/COHDEI/cohdei-website/pull/7) merged. Added width, header height and open menu checks. Allowed more time to record three full slideshow intervals while retaining the timing checks on each photo.
- Standardised Donate, page actions and chapter buttons at 44 px at default text size. Only the mobile menu uses a full-width white Donate button. The desktop version remains compact and purple.
- Set the hero height to one dynamic viewport, including the sticky header. Blended the lower portion of all four photographs into the warm reading surface in portrait. Added gentle camera movement, scroll-linked photograph pairs, directional chapter transitions, staggered footer entrances and a white circular menu exit. Added browser coverage for the viewport height, direction and both menu exit actions.
- Integrated the new COHDEI-Brand SVG pairs and supplied icons. Four registered photographs illustrate farming, health outreach and community life in a full-width slideshow. The headline and actions stay in place. Removed the slideshow controls and trackers. Reduced motion keeps the lead image still. Reduced the navigation logo, kept the open and close buttons icon-only and fixed touch selection below an expanded mobile submenu.
- Rebuilt the footer with responsive navigation groups and a separate utility row. Added warm contrast to the opening and replaced underlines with other selection cues.
- Updated interiors, focus indicators, the six photographic chapters and the Earth fallback. The production build checks the artwork and creates a new social preview.
- Added checks for logo selection, focus, text contrast, reflow, menu targets and 404 keyboard recovery. See [PR #7](https://github.com/COHDEI/cohdei-website/pull/7/checks) and the [visual review](20-VISUAL-REVIEW.md).

### Navigation and giving

- Set white links and the reversed compact mark on a purple mobile menu. Removed the numbers and the backgrounds behind both menu icons. Kept the staggered link reveals and the white Our work arrow on purple during pointer and keyboard use. The page observer runs once per route and readers who request reduced motion skip the effects.
- Added the homepage giving section, links and `/donate/` page with optional public contact and giving settings. Removed the separate accessibility route, kept accessibility testing and condensed the privacy notice.

### Photography revision

- Replaced the chapter illustrations with six licensed photographs and added thumbnail navigation and a previous button. Added photographic context to all four focus pages and removed the old SVG scenes.
- Rebuilt the homepage below the story, grouped the footer links and placed Community One Health Development Empowerment Initiative beneath the logo at the bottom. Added a small-phone browser case for image decoding, chapter navigation and the footer.

### Earlier Care Final work

- Reconciled the local handoff with merged PR #5 and inspected its screenshots. Verified the new logo package against the supplied preview, source groups and brand notes.
- Integrated Care Final, Montserrat and Inter, official browser icons, metadata, organisation structured data and a new photographic social preview.
- Redesigned the homepage, 13 interior routes, navigation, footer and error states. Added responsive WebP generation, explicit photography fallbacks and conditional contact links.
- Built an original six-chapter One Health sequence, a five-part emblem explorer and an Africa-facing globe. Kept the static transcript, reduced-motion experience and WebGL recovery.
- [Visual review](20-VISUAL-REVIEW.md) covers the full-page and viewport sheets. The first 52 browser checks passed at `d006fd4`. Their Lighthouse results prompted a smaller mobile hero, deferred photography, a delayed touch-device WebGL probe and repeated lab measurements.
- The [revised run](https://github.com/COHDEI/cohdei-website/actions/runs/52064197788) at `a5317cf` passed 3 unit and 52 browser cases. Mobile Lighthouse medians across three runs were 98 performance on home, 100 on About, 99 on One Health and 100 on Contact. All four scored 100 for accessibility, best practices and SEO. Homepage LCP was 2.409 seconds and CLS rounded to 0.000. The slowest of eight recorded synthetic touches took 64 ms. These are lab results. Formatting still failed on two files.
- Applied the Actions formatting suggestions and refined the shortest phone layouts. Track the final verification and review status in [PR #6](https://github.com/COHDEI/cohdei-website/pull/6/checks).

No programme results, endorsements, contacts or registration links were added.
