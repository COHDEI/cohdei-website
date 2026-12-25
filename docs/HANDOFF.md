# Handoff

`main` contains the merged redesign from pull request #3. Later brand, Earth and reliability work continues on `feat/cohdei-premium-redesign`.

The redesign replaces the crescent logo with the Community Emblem, rebuilds the homepage, introduces a realistic Earth, and removes internal development language from public pages. The mobile menu is a full-screen surface, and the Earth fallback remains visible until the WebGL scene has drawn. WebGL2 is required for the live Earth. The scene loads near the One Health section, starts with the 2K colour map, and upgrades on capable desktop devices. Rendering pauses offscreen, GPU resources are disposed on unmount, and pixel ratio, geometry and motion are capped for the device. The selected identity remains subject to organisational approval.

PR #4 contains the Earth context-loss assertion fix from `3d5e49f`; CI, visual review and Vercel passed on that revision. The Community Emblem has since been refined to show a person, a livestock face and a leaf, with matching responsive, light, dark and monochrome variants. Run GitHub CI and inspect its visual artifacts for the logo update. Merge was blocked because the connected GitHub integration returned 403 and local GitHub CLI credentials are invalid. Restore GitHub pull request write access before merging.
