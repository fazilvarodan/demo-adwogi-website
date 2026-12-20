# Project Context

## Purpose

This repository contains the adwogi marketing website. Its copy positions adwogi as an integrated digital-marketing agency based in India and serving businesses across Dubai, the UAE and the wider GCC. The current pages present four service areas, selected work, insights and ways to contact the team.

## Technology

| Area | Verified implementation |
|---|---|
| Framework | Next.js `16.5.1`, App Router |
| UI runtime | React and React DOM `19.3.1` |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS `4.3.3`, CSS-first configuration in `src/app/globals.css` |
| Icons | `lucide-react` `^1.91.0`, wrapped by `AdwogiIcon` for most page icons |
| Fonts | `next/font/google`: Inter and IBM Plex Mono |
| Bundler CSS integration | `@tailwindcss/turbopack` `4.3.3`, configured in `next.config.ts` |
| Lint | ESLint `10`, Next Core Web Vitals and TypeScript presets |

`@next/third-parties/google` is imported by the root layout and installed locally as `16.5.3`, but it is absent from both dependency manifests. This is a clean-install risk; see [Known Issues](KNOWN_ISSUES.md).

## Repository map

```text
.
├── AGENTS.md
├── README.md
├── docs/
├── next.config.ts
├── package.json
├── package-lock.json
├── public/
│   ├── images/
│   └── works/
├── reference/                 # Archived HTML references, not app routes
└── src/
    └── app/
        ├── about-us/page.tsx
        ├── api/contact/route.ts
        ├── components/
        ├── globals.css
        ├── insights/page.tsx
        ├── layout.tsx
        ├── our-work/page.tsx
        ├── page.tsx
        ├── services/
        │   ├── branding-identity/page.tsx
        │   ├── performance-marketing/page.tsx
        │   ├── social-media-marketing/page.tsx
        │   └── video-motion-graphics/page.tsx
        └── sitemap.ts
```

Other root files include `.gitignore`, `eslint.config.mjs`, `next-env.d.ts` and `tsconfig.json`. `next-env.d.ts` and build output are generated artifacts. `tsconfig.tsbuildinfo` is ignored.

The shared component files are `src/app/components/Header.tsx`, `Footer.tsx`, `FloatingContactButton.tsx` and `AdwogiIcon.tsx`. The 28 public assets comprise five starter SVGs, six campaign JPGs, three insights JPGs, one additional `hero-1.jpg`, five logo PNGs, six homepage project PNGs, one portfolio branding JPG, and one MP4. `reference/` contains nine HTML files: the homepage, About, Insights, Our Work, four service pages, and a free-growth-plan modal reference.

## Route inventory

There are eight public page routes: `/`, `/about-us`, `/insights`, `/our-work`, and four `/services/...` detail pages. The only API route is `POST /api/contact`; it is not a public content page and is excluded from the sitemap. No `/services` index page, dynamic content route, `robots.txt` or `robots.ts` exists. Next.js also generates its own not-found route.

See [Website Pages](WEBSITE_PAGES.md) for the page-by-page audit and [Architecture](ARCHITECTURE.md) for rendering and data flow.

## Runtime behavior at a glance

- The root layout supplies a shared header, footer and floating contact link to every page.
- Each route page is a client component. Page content and article/project/service data are hard-coded in TypeScript arrays and JSX.
- The route pages are statically prerendered in the production build observed during this audit; `/api/contact` is a server route handler.
- The homepage is the only page with a form. It submits JSON to `/api/contact`, which forwards it to a hard-coded AWS API Gateway endpoint.
- Google Tag Manager is embedded in the root layout with container ID `GTM-W28GDPNW`. No GA4 measurement ID or event implementation was found.
- `src/app/sitemap.ts` returns eight absolute production URLs using `https://www.adwogi.com`.

## Boundaries and verification

Confirmed facts come from the repository and installed package metadata. The repository does not establish a production hosting provider, DNS configuration, email delivery provider, GA4 property, or runtime environment-variable configuration. `www.adwogi.com` appears in the sitemap but domain ownership and deployment are not verified.

`reference/` contains nine static HTML artifacts representing page concepts. They are not under `public/` and are not App Router routes. Production behavior should be reproduced from `src/app/`, not assumed from those archive files.

## Documentation map

- [Architecture](ARCHITECTURE.md)
- [Pages and routes](WEBSITE_PAGES.md)
- [Design system](DESIGN_SYSTEM.md)
- [Components](COMPONENTS.md)
- [Content guidance](CONTENT_GUIDE.md)
- [SEO and analytics](SEO_AND_ANALYTICS.md)
- [Integrations](INTEGRATIONS.md)
- [Development](DEVELOPMENT_GUIDE.md)
- [Deployment](DEPLOYMENT_GUIDE.md)
- [Known issues](KNOWN_ISSUES.md)
- [Reproduction](REPRODUCTION_GUIDE.md)
