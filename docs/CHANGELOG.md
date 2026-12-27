# Changelog

## 2026-12-27

- Reduced the primary mobile menu text by 7% while preserving the row heights and desktop typography.
- Increased the Compact navigation logo to 144–180 px on phones and small tablets and 192–224 px on desktop. Kept the header height, footer artwork and mobile Donate treatment unchanged.
- Reduced actions to a consistent 44 px height. The mobile menu has a full-width white Donate button. Desktop Donate and other page actions fit their labels.
- Fit the home hero and header into one visible screen. Added a soft fade between the photographs and headline on mobile. Added a white menu exit, subtle photograph movement, scroll-linked depth, directional chapter changes and staggered section and footer entrances. Reduced motion keeps interactions immediate.
- Applied the approved deep purple and kraft identity across all 14 routes, navigation, menu, story, interactive controls and error pages. Set the homepage copy over four rotating community photographs with a warm sand and kraft tint. Removed the slideshow controls and kept automatic rotation with a static reduced-motion fallback. Redesigned the purple footer and removed text underlines across pages and navigation.
- Supplied original responsive logos, a new sharing image, icon metadata and build checks for the original artwork and the central cross.
- Reduced the navigation logo and added transparent icon-only controls, a purple mobile menu with unnumbered white links and staggered text and photography reveals with reduced-motion support.
- Added the public Donate page, homepage invitation and links throughout navigation. Online giving requires a verified external URL.
- Shortened the privacy notice and removed the separate Accessibility page from the site, navigation and sitemap.

- Replaced the illustrated One Health sequence and focus page artwork with registered photography. Added chapter previews and a previous control.
- Redesigned the focus links, community section and participation invitation. Grouped footer links by purpose and ended the page with the full name beneath the approved logo.

- Integrated the approved Care Final package and retired the previous public artwork. Updated typography, palette, icons, manifest, sharing metadata and structured data.
- Reworked the homepage and all public routes, including the focus areas, participation pathways, legal pages and error states. Kept unpublished collections hidden.
- Added a responsive menu, keyboard disclosures, five-part interactive emblem, six illustrated chapters and a corrected Africa-facing Earth with persistent fallback.
- Generated responsive photographs and a 1200 × 630 social preview through CI. Expanded browser journeys, visual sheets, motion recordings and Lighthouse measurement.
- Refined the headline, phone crop, tablet type, Contact photograph, loading state and touch-device rendering after inspecting the Actions artifacts.

## 2026-12-25

- Began the premium redesign: new Community Emblem identity, cinematic homepage, realistic Earth visualisation, and public copy without internal development notes.
- Extended the redesign with GSAP hero choreography, scroll-linked Earth chapters, cinematic internal page openings, and expanded visual review coverage.
- Corrected the mobile menu overlay, held the Earth fallback until WebGL is ready, and applied Prettier formatting from GitHub Actions.
- Replaced the crescent mark with the Community Emblem, added a full brand asset set, required WebGL2 for the Earth scene, and restored sticky chapter framing.
- Moved Earth canvas listeners, texture loading and first-frame signalling into effects that clean up on unmount.
- Isolated Earth and One Health failures behind error boundaries so the fallback and surrounding page stay available.
- Handled WebGL context loss by pausing the Earth scene, showing the fallback, and resuming if the context is restored.
- Recovered Earth texture failures by retrying the 2K colour map and treating night, bump and cloud maps as optional.
- Loaded the Earth scene progressively: keep Three.js out of the hero bundle, start near the One Health section, show the 2K colour map first, then upgrade.
- Disposed Earth GPU resources on unmount and suspended rendering while the panel is offscreen or the page is hidden.
- Capped Earth pixel ratio and geometry, and made camera and rotation damping independent of refresh rate.
- Fixed the WebGL context-loss browser assertion to target the visible fallback element.
- Refined the Community Emblem to show human, animal and environmental health in the mobile symbol and desktop lockup.
- Retired the rejected Community Emblem, introduced the Confluence mark and desktop descriptor, and removed the hero “Scroll” prompt.
- Replaced the rejected Confluence mark with a type-led COHDEI wordmark, Three Pillars signature and people/animals/environment descriptor.

## 2026-12-24

- Created the COHDEI website foundation, brand assets, content layer, public pages, motion system and CI workflows.
- Added professional border radius across buttons, controls and photography.
- Made hero, page, image, scroll, navigation and One Health motion visible while keeping reduced-motion support.
