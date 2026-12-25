# Earth visualisation

The One Health section uses a React Three Fiber Earth.

## Assets

NASA Blue Marble Next Generation colour imagery, a derived bump map, an alpha cloud composite, and an optional night-light map are prepared in GitHub Actions by `scripts/prepare-earth-textures.mjs`. Files live in `public/earth/`. NASA is credited internally. The site does not use NASA insignia or imply endorsement.

The static fallback is an orthographic Africa-facing Earth rendered from the same colour map during texture preparation.

## Capability detection

`useWebGLSupport` creates one offscreen canvas, requests a WebGL2 context, records maximum texture size and anisotropy, then releases the context. The result is cached for the session. React rendering does not create further detection contexts.

Three.js 0.188 requires WebGL2. If WebGL2 is missing, or the maximum texture size is below 2048, the static fallback is shown. Devices that cannot hold a 4096 texture receive the 2K colour map.

## Behaviour

- Africa is the opening focal point.
- Desktop scroll progress moves the camera and rotation through five chapters.
- Chapter controls remain keyboard accessible.
- The scene loads when the section approaches the viewport.
- Three.js stays out of the initial hero bundle. The 2K colour map loads first, then optional maps, then the 4K colour map on capable desktop devices.
- The static fallback stays visible until the first WebGL frame has drawn.
- Canvas setup, context-loss listeners, night-texture loading and first-frame signalling all run in effects and clean up on unmount.
- Unmounting the scene disposes textures, materials, geometries and the WebGL renderer.
- An Earth error boundary catches scene, texture and chunk-load failures and keeps the static fallback in place.
- A section boundary keeps the One Health narrative available if the interactive chapter itself fails.
- If the WebGL context is lost, rendering stops and the static fallback returns. The canvas stays mounted so a restored context can draw again.
- If the 2K colour map fails, the scene retries the 4K map. If both colour maps fail, the static fallback is shown. A later 4K upgrade failure leaves the 2K scene in place.
- Night, bump and cloud maps are optional. A missing optional map does not take down the scene.
- Reduced motion, missing WebGL2, limited texture capability, context loss, or load failure shows `/earth/earth-fallback.jpg`.
- Colour textures use mipmaps and linear filtering. Geometry is denser on desktop than on mobile or limited texture devices.
- Device pixel ratio is capped at 1.75 on desktop, 1.25 on mobile, and 1 when the maximum texture size is below 4096.
- Camera and rotation use elapsed frame time with exponential damping, and large frame gaps are clamped so motion stays independent of refresh rate.
- Mobile uses the 2K colour texture, native scrolling and chapter controls.
- Rendering pauses when the Earth panel is offscreen or the page is hidden, then resumes when the panel is visible again.

## Deferred

The interactive Nigeria community map remains deferred. See `docs/FUTURE-FEATURES.md`.
