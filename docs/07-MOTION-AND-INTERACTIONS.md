# Motion and interactions

Motion should make a relationship or a change of state easy to follow. Readers can move through the pages without waiting for an introduction or completing a sequence. See [the motion system](19-MOTION-SYSTEM.md) and [Earth visualisation](18-EARTH-VISUALISATION.md).

## One Health story

The homepage and One Health page share six chapters. The reader can choose a chapter directly, follow the next button or start again. The tab list supports the arrow keys, Home and End. The selected tab and the accompanying heading and paragraph identify the chapter without relying on colour. Changing chapters never jumps the page to a new scroll position.

1. **World** introduces shared ecosystems with an Africa-facing Earth.
2. **Water** follows a drop from a village tap to the ground.
3. **Plants** traces the water into soil as roots, a stem and leaves appear.
4. **Animals** shows how livestock depend on water and grazing land.
5. **People** shows a conversation with a health worker.
6. **One Health** gathers the landscape into the supplied Care emblem and explains the white cross.

The illustrations are separate from the identity artwork. The closing reveal uses a mask over the unchanged emblem. The programme pages reuse the illustrated landscape alongside explanatory text.

## Scrolling and fallbacks

The approach path uses GSAP ScrollTrigger. Lenis is an optional dynamic import for desktop pointer devices without a reduced-motion preference. Touch scrolling remains native.

Reduced motion keeps the illustrations still, makes the text immediately readable and substitutes a static Earth. Visitors without WebGL can still explore every chapter. With JavaScript disabled, the section includes a text transcript of the story.
