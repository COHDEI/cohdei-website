# Technical architecture

The site is a Next.js App Router application with `output: "export"`. Pages are server components by default. Interactive islands handle navigation, motion and the One Health canvas.

Content lives in `src/content` and is read through `contentRepository`. The current adapter is local and asynchronous so a CMS adapter can replace it later.

There is no custom backend.
