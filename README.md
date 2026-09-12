# GTA Autobody

Website for GTA Autobody, a collision repair and paint shop at 9 Tangiers Rd, North York.

Live at https://www.gtaautobody.ca (Vercel). Single page, built with Vite and React,
pre-rendered to static HTML at build time.

## Commands

```bash
npm install
npm run dev      # local dev server on :3000
npm run images   # regenerate AVIF/WebP from assets-src/images
npm run build    # vite build + prerender to static HTML
npm run preview  # serve the built output
npm run lint     # tsc --noEmit
npm test         # API handler tests
```

## How the build works

`npm run build` runs two steps:

1. `vite build` produces the JS, CSS and asset bundle in `dist/`.
2. `scripts/prerender.mjs` bundles `src/entry-server.tsx`, renders the app to an HTML
   string, and writes it into `dist/index.html` in place of the empty root div. It also
   injects the JSON-LD and writes `sitemap.xml` and `robots.txt`.

The page therefore contains its own content before any JavaScript runs, which matters
for a local business: crawlers that do not execute JS, including most of the ones behind
AI answer engines, would otherwise see an empty document.

## Images

Originals live in `assets-src/images/` and are never deployed. `npm run images` crops
each one to the aspect ratio the layout actually uses, writes AVIF and WebP into
`public/images/`, and regenerates `src/generated/images.ts` with the intrinsic
dimensions. The `<Picture>` component reads those dimensions, so `width`/`height` in the
markup cannot drift from the files on disk.

To add portfolio photos: drop the files in `assets-src/images/`, add matching entries to
`TARGETS` in `scripts/optimize-images.mjs`, run `npm run images`, then fill in
`PORTFOLIO` in `src/data.ts`.

## The quote form

The form posts to `/api/contact`, a Vercel function that emails the lead through Resend.
It needs these environment variables set in the Vercel project:

| Variable | Required | Notes |
|---|---|---|
| `RESEND_API_KEY` | yes | Without it the endpoint returns 503 and the form tells the customer to call instead |
| `CONTACT_TO` | no | Defaults to `info@gtaautobody.ca` |
| `CONTACT_FROM` | no | Must be a domain verified in Resend |

The endpoint never reports success for a lead it did not deliver. `npm test` covers that
behaviour, including the case where the API key is missing.

## Unverified claims

`UNVERIFIED_CLAIMS` in `src/data.ts` gates anything a customer could check that the shop
has not confirmed: the Google rating, the year the business opened, the lifetime warranty,
and the 15-minute quote promise. Everything gated there is hidden from the page. Confirm
the real figures with the owner, update the values, and set `verified: true`.

`PORTFOLIO` is empty for the same reason. The previous entries paired stock images of
different vehicles as one job's before and after.
