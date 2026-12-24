# Technical decisions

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
