# Handoff

`main` contains the merged redesign from pull request #3. Later brand, Earth and reliability work continues on `feat/cohdei-premium-redesign`.

The redesign replaces the crescent logo with the Community Emblem, rebuilds the homepage, introduces a realistic Earth, and removes internal development language from public pages. The mobile menu is a full-screen surface, and the Earth fallback remains visible until the WebGL scene has drawn. WebGL2 is required for the live Earth. The scene loads near the One Health section, starts with the 2K colour map, and upgrades on capable desktop devices. Rendering pauses offscreen, GPU resources are disposed on unmount, and pixel ratio, geometry and motion are capped for the device. The selected identity remains subject to organisational approval.

PR #4 is authorised for merge once all required GitHub Actions checks pass. The current browser check correction narrows the context-loss assertion to `.earth-fallback`, avoiding a strict-mode collision with the wrapper's `data-earth` state. Verify the new CI run before merging.
