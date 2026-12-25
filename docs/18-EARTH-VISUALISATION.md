# Earth visualisation

The One Health section uses a React Three Fiber Earth.

## Assets

NASA Blue Marble Next Generation colour imagery, a derived bump map, an alpha cloud composite, and an optional night-light map are prepared in GitHub Actions by `scripts/prepare-earth-textures.mjs`. Files live in `public/earth/`. NASA is credited internally. The site does not use NASA insignia or imply endorsement.

The static fallback is an orthographic Africa-facing Earth rendered from the same colour map during texture preparation.

## Behaviour

- Africa is the opening focal point.
- Desktop scroll progress moves the camera and rotation through five chapters.
- Chapter controls remain keyboard accessible.
- The scene loads when the section approaches the viewport.
- The static fallback stays visible until the first WebGL frame has drawn.
- Reduced motion, missing WebGL, context loss, or load failure shows `/earth/earth-fallback.jpg`.
- Mobile uses the 2K colour texture, native scrolling and chapter controls.

## Deferred

The interactive Nigeria community map remains deferred. See `docs/FUTURE-FEATURES.md`.
