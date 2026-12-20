# Architecture

## Application shape

The site uses Next.js App Router conventions rooted at `src/app`. Route segments are folders with `page.tsx`; the root `layout.tsx` wraps them. There are no route groups, dynamic route segments, nested route layouts, middleware/proxy files or custom error/loading templates in the inspected source.

```text
Browser
  └─ Next.js App Router
       ├─ RootLayout (server component)
       │    ├─ Header (client component)
       │    ├─ Route page (client component)
       │    ├─ Footer
       │    └─ FloatingContactButton
       ├─ /api/contact (POST route handler)
       │    └─ AWS API Gateway lead-forwarding endpoint
       └─ /sitemap.xml (metadata route generated from sitemap.ts)
```

## Routes and rendering

The eight page modules are `/`, `/about-us`, `/insights`, `/our-work`, and the four service detail routes. The home, about, insights, work and service modules all begin with `"use client"`. They rely on client state/effects for filters, mobile interactions, carousel controls or document-title assignment. The root layout is not marked `"use client"` and is the shared server layout. The contact handler exports only `POST`.

The build route report observed these content routes as static and `/api/contact` as dynamic/server-handled. Next.js still hydrates client components on those prerendered pages. The sitemap uses the `src/app/sitemap.ts` metadata-file convention and is emitted as `/sitemap.xml`.

## Shared shell

`src/app/layout.tsx` imports global CSS and Google fonts, declares the root title/description and renders the shared `Header`, page children, `Footer`, `FloatingContactButton` and `GoogleTagManager`. Legacy page-local headers in some client pages are hidden by `.internal-page > header { display: none; }` in global CSS; the visible navigation comes from the root layout.

## Data and state

There is no database, CMS, server-side content API or application-wide state store. Campaigns, services, insights cards and process steps are literals in their page components. React `useState`, `useRef` and `useEffect` are used locally:

- Home: contact form status, carousel index/scrolling, service prefill and dormant modal/mobile state.
- Insights: topic filter.
- Our Work: category filter and lazy video state in `ProjectMedia`.
- Header: mobile menu and services dropdown.
- Service pages: legacy page-local navigation state; the local headers are hidden by CSS.

## Contact data flow

1. The homepage browser form validates required fields through HTML attributes and `type="email"`.
2. Its `submitEnquiry` handler serializes name, email, phone, service, message and the current page URL.
3. It posts JSON to the same-origin `POST /api/contact`.
4. The route checks parseability and requires nonempty name and email, then forwards the normalized fields to a fixed AWS API Gateway URL with `cache: "no-store"`.
5. A downstream non-2xx response or network exception becomes an HTTP 502 response; malformed JSON or missing name/email yields 400.
6. On success, the API responds with `{ success: true, data }`; the homepage resets the form and updates its status message.

No email-sending code, database write, authentication, rate limiting, CAPTCHA, or environment-based endpoint configuration was found. Full payload and response details are in [Integrations](INTEGRATIONS.md).

## Assets and rendering

Local media is stored under `public/`; code references use root-relative URLs. Pages use `next/image` for raster images. `next.config.ts` permits remote Next Image sources from `lh3.googleusercontent.com`, although app route image references found in this audit are local. The portfolio video uses a native `<video>` element and an `IntersectionObserver` to defer setting its source until near the viewport.

The root layout loads Inter and IBM Plex Mono through `next/font/google`. Tailwind CSS v4 is imported through `globals.css`; the custom `@theme inline` block and component CSS live there rather than in a `tailwind.config` file.

## External integrations and deployment facts

- Google Tag Manager: `@next/third-parties/google` in the root layout, container `GTM-W28GDPNW`.
- Lead forwarding: fixed AWS API Gateway URL in `src/app/api/contact/route.ts`.
- No GA4 ID, email provider, database, OAuth, or environment variable access was found.
- `next.config.ts` contains `allowedDevOrigins` for ngrok domains and remote image configuration.
- No hosting-provider or CI deployment configuration was found. See [Deployment Guide](DEPLOYMENT_GUIDE.md).
