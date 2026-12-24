# Deployment

Preferred host: Cloudflare Pages, serving the `out/` directory.

Build steps: `pnpm install --frozen-lockfile`, then `pnpm build`. The `prebuild` script generates brand rasters and prepares Earth textures.

Do not change DNS, MX, SPF, DKIM or DMARC without authorisation.

Environment variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_PARTNERSHIP_EMAIL`
- `NEXT_PUBLIC_VOLUNTEER_EMAIL`
- `NEXT_PUBLIC_KOBO_VOLUNTEER_URL`

Analytics remain disabled until an approved Cloudflare Web Analytics configuration exists.
