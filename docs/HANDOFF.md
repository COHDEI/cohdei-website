# Handoff

`main` contains the merged redesign from pull request #4.

The redesign rebuilds the homepage, introduces a realistic Earth, and removes internal development language from public pages. The current proposed logo is a type-led COHDEI wordmark with three blue pillars on one shared baseline and the descriptor "People / Animals / Environment". The same full lockup scales down for mobile. The crescent, Community Emblem and Confluence concepts are retired. The mobile menu is a full-screen surface, and the Earth fallback remains visible until the WebGL scene has drawn. WebGL2 is required for the live Earth. The scene loads near the One Health section, starts with the 2K colour map, and upgrades on capable desktop devices. Rendering pauses offscreen, GPU resources are disposed on unmount, and pixel ratio, geometry and motion are capped for the device. The selected identity remains subject to organisational approval.

PR #4 merged at `3d5e49f` after CI, visual review and Vercel passed. Current unreviewed work removes the hero Scroll label and replaces the rejected pictorial and abstract marks with the type-led Three Pillars lockup across responsive, light, dark, monochrome and favicon SVGs. GitHub returned 403 when creating a follow-up PR, and local GitHub CLI credentials are invalid. Restore PR write access or open a PR manually, then inspect CI and visual artifacts.
