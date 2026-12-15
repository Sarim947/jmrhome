# JMRHOME Next.js Site

This is the Next.js conversion of the original static HTML site.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Main routes

- `/`
- `/about`
- `/products`
- `/products/essential-entrance-doors`
- `/products/elegant-steel-doors`
- `/products/doors-with-lites`
- `/products/steel-core-armored-doors`
- `/door-designs/<slug>` — one page per door design (31 total)
- `/daily`
- `/blog`
- `/blog/pivot-door-vs-hinged-door`

## Notes

The old PHP contact form was converted to a frontend mail client flow with `mailto:`. If you want server-side email delivery in Next.js, connect an email service in an API route.

## Google Tag Manager

Set `NEXT_PUBLIC_GTM_ID` in Vercel to the new Google Tag Manager container ID for the production domain, for example `GTM-XXXXXXX`.

## Meta Pixel

Set `NEXT_PUBLIC_META_PIXEL_ID` in Vercel to the Meta Pixel ID for the production domain. Leave it empty locally if you do not want Meta Pixel to load during development.

## URL keyword rule

Every new page slug must contain `door` plus its truthful type keyword (pivot/aluminum/steel/thermal-break/ventilation/double/arched/armored), model code first: `pz-05-modern-pivot-front-door`. Exceptions: `/`, `/about`, `/products`, `/blog`, `/inquiry`, `/daily`, `/inspiration`, `/guides`, YouTube aliases `/steel` `/aluminum` `/thermal-break`. Renaming a live URL needs a one-hop 308 in `next.config.mjs` and a same-deploy internal-link/canonical/schema/sitemap/llms.txt sweep. Check with `npm run check:urls`.
