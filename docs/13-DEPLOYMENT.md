# Deployment

Preferred host: Cloudflare Pages, serving the `out/` directory.

The GitHub build installs from the frozen lockfile. `pnpm build` creates the social preview, serves the supplied Apple icon, copies the approved ICO, prepares Earth textures, generates responsive photography and runs the Next.js static export.

Do not change DNS, MX, SPF, DKIM or DMARC without authorisation.

Environment variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_PARTNERSHIP_EMAIL`
- `NEXT_PUBLIC_VOLUNTEER_EMAIL`
- `NEXT_PUBLIC_KOBO_VOLUNTEER_URL`
- `NEXT_PUBLIC_DONATION_URL`
- `NEXT_PUBLIC_DONATION_EMAIL`

Set the optional giving URL only after COHDEI confirms the public HTTPS destination. A verified enquiry address may be published independently. Without a giving URL, `/donate/` explains that online giving is unavailable. Rebuild the static site after changing settings.

Analytics remain disabled until an approved Cloudflare Web Analytics configuration exists.
