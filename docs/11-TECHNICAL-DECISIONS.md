# Technical decisions

## Brand artwork and static assets

Use the web files and 128 px icon from the supplied COHDEI-Brand package. Keep print and working files out of the export. CI checks source hashes, dimensions, matching paths and transforms, exact colours and the central cross. The React logo component and build scripts share `src/config/brand.ts`. The build creates a photographic social image and copies the supplied ICO for clients that request the root path.

The asset workflow uses Sharp during the GitHub Actions build. Local photos have width-specific WebP sources and JPEG recovery. The focus index, chapter thumbnails and lower home photographs load as they approach the viewport. Without scripting they use native picture elements.

## Progressive interaction

The primary links remain ordinary links. The work submenu uses a disclosure, the phone menu uses a modal dialog and the emblem explanation uses native radios. The story uses six photographic tabs, an associated panel, back and forward controls and a text transcript. Each focus area provides a separate context photograph in its TypeScript and Zod definitions. The Earth canvas enhances a persistent still image only after drawing.

## Donations and privacy

The donation page and homepage invitation are public. The static build only exposes a giving link for a configured HTTPS URL without embedded credentials. A donation address is optional and validated separately. The website has no payment form or transaction handling. Privacy covers the site's actual interactions. The standalone accessibility page was retired while assistive features and automated accessibility checks remain.

## Static export

- Date: 2026-12-24
- Decision: Use `output: "export"` and `trailingSlash: true`.
- Reason: Cloudflare Pages compatibility and no custom backend.
- Alternatives: Node hosting.
- Consequences: No Next.js image optimiser, headers or redirects at runtime. Security headers live in `public/_headers`.

## TypeScript 5.9

- Date: 2026-12-24
- Decision: Pin TypeScript 5.9.3.
- Reason: `eslint-config-next@16.5.3` requires TypeScript `<6.1.0`.
- Alternatives: TypeScript 7, which is current but incompatible with the Next ESLint config.

## No public image credits

- Date: 2026-12-24
- Decision: Do not show image sources on the public UI.
- Reason: Product direction from the organisation.
- Consequences: Licensing records remain in `docs/ASSET-REGISTER.md`.
