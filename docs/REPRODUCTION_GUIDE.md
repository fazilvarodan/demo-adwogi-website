# Reproduction Guide

This guide is for recreating the existing adwogi website, not redesigning it. Use [Website Pages](WEBSITE_PAGES.md), [Design System](DESIGN_SYSTEM.md), [Components](COMPONENTS.md) and [Integrations](INTEGRATIONS.md) as the implementation references.

## 1. Recreate the project structure

Use the Next.js App Router with the existing route layout:

```text
src/app/
  layout.tsx
  globals.css
  page.tsx
  about-us/page.tsx
  insights/page.tsx
  our-work/page.tsx
  services/
    performance-marketing/page.tsx
    social-media-marketing/page.tsx
    branding-identity/page.tsx
    video-motion-graphics/page.tsx
  api/contact/route.ts
  sitemap.ts
  components/
    Header.tsx
    Footer.tsx
    FloatingContactButton.tsx
    AdwogiIcon.tsx
```

Do not add `/services`, article detail routes or dynamic portfolio routes; none exists in the audited application.

## 2. Install and configure dependencies

Match the declared versions in `package.json`: Next 16.5.1, React/React DOM 19.3.1, Tailwind 4.3.3, the Tailwind Turbopack adapter, TypeScript and Lucide. Use `tsconfig.json`'s strict mode and `@/*` alias. Configure the CSS loader and image host as in `next.config.ts`.

The current source imports `@next/third-parties/google` while the package is absent from the manifests. Resolve that reproducibility gap in a dependency-scoped change before claiming a clean install; do not silently invent a version.

## 3. Rebuild the design system

Implement `src/app/globals.css` first:

1. Import Tailwind CSS v4.
2. Recreate the `@theme inline` colors, spacing, typography and font aliases documented in [Design System](DESIGN_SYSTEM.md).
3. Add global body and box-sizing styles, content container sizing, responsive mobile-nav behavior, and typography classes.
4. Add service card/badge variants and the observed hero grid, orb, marquee and beacon animations.
5. Preserve reduced-motion handling.

Load Inter and IBM Plex Mono in the root layout using `next/font/google`. Prefer the established utility names (`bg-surface`, `text-on-surface`, `gap-gutter-*`, `py-section-*`, `.type-*`) rather than creating a parallel token system.

## 4. Build the shared shell

Create `Header`, `Footer`, `FloatingContactButton` and `AdwogiIcon` before page content:

- Header: sticky desktop nav, service dropdown, active-route treatment, mobile menu, Escape and scroll-lock handling.
- Footer: brand, route links and contact literals.
- Floating action: fixed contact link to `/#contact`.
- Icon adapter: map string keys to Lucide icons with the current fallback/size behavior.

Wrap the route children in the root layout and include global CSS, shared shell, font variables, metadata and the GTM component as documented. Keep all user-facing brand spelling `adwogi`.

## 5. Recreate pages in their existing section order

Use [Website Pages](WEBSITE_PAGES.md) for all copy headings, CTA destinations, assets and route titles. Build the route bodies as follows:

1. **Home** — hero, trusted-brand marquee, six-item horizontal work carousel, service cards, integrated strategy/process section, contact options and brief form.
2. **About** — hero/studio snapshot, metrics, story/principles and final contact/work CTA.
3. **Insights** — hero/topic filters, featured article, three static article cards and growth-plan CTA.
4. **Our Work** — portfolio hero/filter set, eight project cards and CTA. Use the local images/video and `ProjectMedia` behavior.
5. **Performance Marketing** — hero, metric band, conversion strategy, four deliverables, four-step process, enquiry CTA. Do not add a Selected Proof section.
6. **Social Media Marketing** — hero, three outcomes, three deliverables, four-step monthly content workflow, enquiry CTA.
7. **Branding & Identity** — hero, commercial value, six deliverables, four-stage branding process, enquiry CTA.
8. **Video & Motion Graphics** — hero, four deliverables, four-stage production workflow, showreel CTA.

Map files in `public/` to the same cards shown in the source; do not substitute unrelated imagery or invent campaign entries.

## 6. Recreate responsive behavior

Follow Tailwind defaults at `sm` (640px), `md` (768px) and `lg` (1024px), plus the additional CSS media rules in the existing stylesheet. Keep containers at the current 1360px cap and responsive horizontal padding. Collapse grids, stack CTAs/forms, use the fixed mobile menu and keep the work carousel horizontally scrollable with snapping.

## 7. Recreate interactions

- Header dropdown and mobile menu; route-change/keyboard closing and body scroll lock.
- Home carousel previous/next buttons, scroll-position indicator and service-to-form prefill.
- Home form: native required fields, status feedback, POST to `/api/contact`.
- Insights topic filter and Our Work category filter.
- Portfolio video: native controls, muted/inline/preload-none with IntersectionObserver deferred source.
- Preserve reduced-motion preferences and hover/focus states.

Do not claim the strategy modal is active; current source renders it conditionally but has no open call site. See [Known Issues](KNOWN_ISSUES.md).

## 8. Configure integrations

Reproduce the contact route's JSON forwarding flow and known field/status behavior from [Integrations](INTEGRATIONS.md). Use only approved endpoint configuration; never put credentials in the client or docs. Configure GTM container tags in the external GTM account, since those definitions are not in the repository. No GA4 configuration or event tracking is verified.

## 9. Implement SEO

Use the root title/description and per-route title strings from [SEO and Analytics](SEO_AND_ANALYTICS.md). Keep the generated `MetadataRoute.Sitemap` at `/sitemap.xml` with only the eight known public page URLs. No robots, canonical, OG, Twitter or schema implementation is present; do not claim these features exist unless separately implemented and verified.

## 10. Test and deploy

Run the TypeScript-aware Next production build and ESLint. The current lint baseline is not clean; record whether any errors are pre-existing. Smoke-test all eight page URLs, mobile navigation, filters, carousel, form response states and `/sitemap.xml`. Test the external lead service only with approval. Deploy to a Node-capable Next.js host using the verified provider's documented process; the repository itself does not identify a production host.
