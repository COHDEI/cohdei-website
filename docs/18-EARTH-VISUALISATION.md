# Earth visualisation

The first chapter of the One Health story on the homepage and `/one-health/` shows Earth facing Africa. Its purpose is to introduce shared land and water before moving to a village landscape. The view carries no project locations or claims about where COHDEI works.

## Reader experience

Scrolling brings the globe slightly closer and shifts the view towards West Africa. A visitor can drag the globe horizontally. Scrolling remains native to the story and never forces a chapter change. The six chapter controls and the next button work independently of WebGL. Choosing a different chapter pauses the globe.

Readers who prefer reduced motion see a still Earth and can select each illustration at their own pace. With JavaScript disabled, the static image and a text account of all six chapters are available. If the interactive section fails, a section boundary displays the text and a link to continue.

## Artwork and preparation

GitHub Actions runs `scripts/prepare-earth-textures.mjs`. See [the asset register](ASSET-REGISTER.md) for sources and licensing.

- NASA Blue Marble colour imagery supplies the 2K and 4K maps and an approximate relief layer. Colour textures use sRGB sampling with lighting in linear space.
- The cloud preparation step reads the source PNG’s alpha channel or the JPEG’s luminance. The scene uses a separate, lightly drifting cloud layer. NASA Black Marble supplies optional night lighting.
- The 1000 × 1000 JPEG fallback uses the same colour source, a centre near 16° E and 8° N, and a navy background. The live globe accounts for the longitude origin in Three.js sphere geometry.
- Soft directional light and a thin atmospheric rim keep the focus on the land and ocean. Both versions use historical imagery.

## Loading and recovery

`OneHealthExperience` waits until the illustration is within 300 px of the viewport. On coarse pointers the Earth chapter must remain visible for half a second before starting WebGL. Reduced motion bypasses the probe. Where browsers expose the settings, data saving or less than 2 GB of device memory selects the static image.

`useWebGLCapabilities` checks for WebGL2, a maximum texture size of at least 2048 and anisotropic filtering support. It releases the probe context and caches the result. The scene loads through a dynamic import. The fallback stays visible until a live frame has drawn.

The 2K colour texture loads first. If it fails, a capable desktop can retry with 4K. The same responsive 520 or 1000 px still remains mounted through capability checks, chunk loading and scene initialisation. On context loss the still returns and the canvas remains mounted. After restoration the scene must draw again before replacing the still image.

## Rendering budget

- Mobile widths through 768 px and devices with a texture limit below 4096 start with 64 sphere segments and the 2K map. They skip additional map requests. The device pixel ratio cap is 1.25 on mobile and 1 with limited texture support.
- Capable desktops use 128 segments and a pixel ratio cap of 1.75. Bump, cloud and night maps are optional at runtime. A visible, ready desktop scene can upgrade to 4K. Upgrade failure leaves the 2K colour map in place.
- React Three Fiber renders on demand while the camera settles, the user scrolls or drags, or scene resources change. Elapsed frame time is clamped. Rendering stops offscreen, during other chapters, on context loss and when the tab is hidden.
- Unmounting releases listeners, queued frame work, textures, materials, geometry and the WebGL renderer.

The interactive community map remains deferred. See [future features](FUTURE-FEATURES.md).
