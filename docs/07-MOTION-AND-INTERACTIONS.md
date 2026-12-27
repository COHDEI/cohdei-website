# Motion and interactions

Motion should make a relationship or a change of state easy to follow. Readers can move through the pages without waiting for an introduction or completing a sequence. See [the motion system](19-MOTION-SYSTEM.md) and [Earth visualisation](18-EARTH-VISUALISATION.md).

## Community slideshow

The first photograph is part of the initial page. Later images load on demand. The last successful photograph stays visible while the next loads. The headline and links stay fixed. There are no slideshow buttons or position indicators. Escape stops rotation while the hero is in view and no menu is open. With reduced motion or without JavaScript the first photograph remains in place.

## One Health story

The homepage and One Health page share six photographic chapters. Readers can select a thumbnail, go back, advance or start again. The tab list supports arrow keys, Home and End. The active photograph has descriptive alternative text. The selected chapter has a heavier label and a ring around its thumbnail.

The first image pairs an aerial view of farmland and a river with the Africa-facing globe. Later photographs show a watercourse, a tea harvest, a herd, a health check and a conversation outside a home. The approved emblem appears beside the final photograph. This sequence illustrates a question about where to put a community water point. The photographs come from different places and do not document a COHDEI project.

## Header and menu

The header reserves space on every page. It is transparent over white at the top of Home and solid white on scroll and on other routes. The logo stays the same as the page moves. The transparent menu button opens a deep purple native dialog with the reverse logo and unnumbered white links. The two strokes rotate into a close symbol and the links appear in sequence. Close, Escape and link selection expand a white circle from the same point. The dialog keeps keyboard focus until the transition finishes. Closing without navigation returns focus to the trigger.

## Scrolling and fallbacks

The approach path uses GSAP ScrollTrigger. Lenis is an optional dynamic import for desktop pointer devices without a reduced-motion preference. Touch scrolling remains native.

Reduced motion disables the photo transitions, makes the text immediately readable and substitutes a static Earth. Visitors without WebGL can still explore every chapter. With JavaScript disabled, the section includes a text transcript of the story.
