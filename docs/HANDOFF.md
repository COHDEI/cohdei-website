# Handoff

`main` contains the merged redesign from pull request #3. Later brand, Earth and reliability work continues on `feat/cohdei-premium-redesign`.

The redesign replaces the crescent logo with the Community Emblem, rebuilds the homepage, introduces a realistic Earth, and removes internal development language from public pages. The mobile menu is a full-screen surface, and the Earth fallback remains visible until the WebGL scene has drawn. WebGL2 is required for the live Earth. The scene loads near the One Health section, starts with the 2K colour map, and upgrades on capable desktop devices. Rendering pauses offscreen, GPU resources are disposed on unmount, and pixel ratio, geometry and motion are capped for the device. The selected identity remains subject to organisational approval.

PR #4 merged at `3d5e49f` after CI, visual review and Vercel passed. The refined Community Emblem adds person, livestock and leaf cues in responsive, light, dark, monochrome and favicon SVGs; this work is pushed as `a403582` on `feat/cohdei-premium-redesign`. GitHub returned 403 when creating a follow-up PR, and local GitHub CLI credentials are invalid. Restore pull request write access or open a PR from the branch, then inspect CI and visual artifacts.
