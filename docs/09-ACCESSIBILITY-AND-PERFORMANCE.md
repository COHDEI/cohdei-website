# Accessibility and performance

The target is WCAG 2.2 AA. Automated scans supplement manual checks of keyboard order, zoom, contrast, reading order, assistive technology and pointer access.

The site uses semantic links, a skip link, a modal mobile menu, a native disclosure and a radio group for the interactive emblem. Story chapters have an equivalent text transcript without JavaScript. Reduced motion selects still artwork and disables decorative movement.

The static export uses local files. Each photograph offers width-specific WebP sources and its original JPEG. A failed responsive request retries the original. A second failure keeps the frame and accessible description. Priority photographs request early loading. The globe and approach animation load near their sections.

Lighthouse targets are performance 90, accessibility 95, best practices 95 and SEO 95. Aim for LCP at most 2.5 s, CLS at most 0.1 and field INP at most 200 ms. A single navigation or a handful of synthetic interactions cannot establish field performance.
