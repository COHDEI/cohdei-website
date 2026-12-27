# Motion and interactions

Motion should make a relationship or a change of state easy to follow. Readers can move through the pages without waiting for an introduction or completing a sequence. See [the motion system](19-MOTION-SYSTEM.md) and [Earth visualisation](18-EARTH-VISUALISATION.md).

## One Health story

The homepage and One Health page share six photographic chapters. Readers can select a thumbnail, go back, advance or start again. The tab list supports arrow keys, Home and End. The active photograph has descriptive alternative text. The chapter label, position and underline show the current selection.

The first image pairs an aerial view of farmland and a river with the Africa-facing globe. Later photographs show a watercourse, a tea harvest, a herd, a health check and a conversation outside a home. The Care emblem appears beside the final photograph. This sequence illustrates a question about where to put a community water point. The photographs come from different places and do not document a COHDEI project.

## Scrolling and fallbacks

The approach path uses GSAP ScrollTrigger. Lenis is an optional dynamic import for desktop pointer devices without a reduced-motion preference. Touch scrolling remains native.

Reduced motion disables the photo transitions, makes the text immediately readable and substitutes a static Earth. Visitors without WebGL can still explore every chapter. With JavaScript disabled, the section includes a text transcript of the story.
