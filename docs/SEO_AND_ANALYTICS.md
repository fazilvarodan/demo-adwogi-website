# SEO and Analytics

## Metadata currently implemented

[`src/app/layout.tsx`](../src/app/layout.tsx) exports Next.js `Metadata` with:

- Title: `adwogi — Digital Marketing Agency in Dubai (2026)`
- Description: `adwogi is a Dubai digital marketing agency combining strategy, creativity and performance marketing.`

The homepage inherits these values. Other route pages set `document.title` client-side in `useEffect`; exact titles are listed in [Website Pages](WEBSITE_PAGES.md). No per-route description metadata was found.

No explicit `metadataBase`, Open Graph object, Twitter card metadata, canonical URL, hreflang, JSON-LD/structured data, or sitemap image metadata was found. The root manually adds a viewport meta tag in `<head>`.

## Sitemap

[`src/app/sitemap.ts`](../src/app/sitemap.ts) uses `MetadataRoute.Sitemap` and `https://www.adwogi.com` as its base. Next.js serves it at `/sitemap.xml`. It currently includes exactly eight page URLs: homepage, About, Insights, Our Work and the four service-detail routes. It excludes `/api/contact`; no `/services` index exists. `changeFrequency` and `priority` are static hints; there is no `lastModified` source.

## Robots

No `robots.txt`, `public/robots.txt`, `src/app/robots.ts` or `robots.js` was found. No crawl directives or Sitemap declaration are currently configured separately.

## Google Tag Manager

`src/app/layout.tsx` renders `GoogleTagManager` from `@next/third-parties/google` with container ID **`GTM-W28GDPNW`**. The identifier is a public GTM container ID, not an access credential. The repository shows the container embed, but does not prove that the external GTM container is published, configured correctly, or receiving production events.

No Google Analytics 4 measurement ID, `gtag` integration, explicit `dataLayer.push`, or custom conversion/event tracking was found. Any tags configured in the GTM web console are outside this repository and were not verifiable.

## Current gaps and operational notes

- Route titles set in a client `useEffect` may not be present in the initial server-rendered head for crawlers that do not execute JavaScript. Prefer Next.js route metadata when a metadata improvement is explicitly requested.
- The shared root description is generic and is the only description found.
- Canonical, Open Graph, social-card, structured-data and robots settings are absent.
- `www.adwogi.com` is the sitemap's declared production origin; live DNS, TLS and hosting were not tested.
- The imported GTM package is installed in this workspace but missing from `package.json` and `package-lock.json`; clean-install behavior is a known risk.
