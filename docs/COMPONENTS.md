# Components

## Shared components

| Component | File | Props | Purpose / behavior | Dependencies and usage |
|---|---|---|---|---|
| `Header` | [`src/app/components/Header.tsx`](../src/app/components/Header.tsx) | None | Shared sticky site navigation. Desktop links, Services dropdown, current-route indicator and responsive mobile menu. Menu closes on route change or Escape; opening locks body scrolling. | `next/link`, `next/navigation` `usePathname`, `next/image`, React state/effects, `lucide-react` `ArrowUpRight`. Rendered once by root layout on every route. |
| `Footer` | [`src/app/components/Footer.tsx`](../src/app/components/Footer.tsx) | None | Navy footer with brand, navigation, four service links, phone and email. | `next/link`; rendered by root layout on every route. |
| `FloatingContactButton` | [`src/app/components/FloatingContactButton.tsx`](../src/app/components/FloatingContactButton.tsx) | None | Fixed circular contact link to `/#contact`, with accessible label. | `next/link`, `AdwogiIcon`; rendered by root layout on every route. |
| `AdwogiIcon` | [`src/app/components/AdwogiIcon.tsx`](../src/app/components/AdwogiIcon.tsx) | `children: string`, optional `className: string` | Adapts the project's material-symbol-like string names to Lucide icons; returns `CircleDot` for an unmapped name. Sets size from selected class-name substrings and hides the SVG from assistive technology. | `lucide-react`; used by pages, the floating button and selected navigation/actions. |

The root [`RootLayout`](../src/app/layout.tsx) is also a React component/layout; it takes the generated Next.js `LayoutProps<"/">` children shape and owns global metadata, fonts, CSS and shared shell.

## Page and route components

Each page component is defined in its route file and marked `"use client"`:

| Component | File | Local behavior |
|---|---|---|
| `Home` | [`src/app/page.tsx`](../src/app/page.tsx) | No explicit props. Carousel scrolling/index, service prefill, contact form submission/status, keyboard listener and conditional strategy modal markup. |
| `AboutUs` | [`src/app/about-us/page.tsx`](../src/app/about-us/page.tsx) | No explicit props. Client-set page title; includes state/effect for a page-local mobile menu whose header markup is absent from this page. |
| `Insights` | [`src/app/insights/page.tsx`](../src/app/insights/page.tsx) | No explicit props. Client-side topic filter and title assignment; also contains mobile-menu state/effect without a page-local menu control. |
| `OurWork` | [`src/app/our-work/page.tsx`](../src/app/our-work/page.tsx) | No explicit props. Client-side project filter and title assignment; contains hidden legacy header markup. |
| `ProjectMedia` | [`src/app/our-work/page.tsx`](../src/app/our-work/page.tsx) | Local component accepting optional `media`, required `image` and `alt`, and optional `poster`; renders an image or native video. For video, observes visibility with `IntersectionObserver` and then loads the source. |
| `PerformanceMarketing` | [`src/app/services/performance-marketing/page.tsx`](../src/app/services/performance-marketing/page.tsx) | No explicit props. Client-set title and hidden legacy navigation state; remaining page content is static. |
| `SocialMediaMarketing` | [`src/app/services/social-media-marketing/page.tsx`](../src/app/services/social-media-marketing/page.tsx) | No explicit props. Client-set title and hidden legacy navigation state; remaining page content is static. |
| `BrandingIdentity` | [`src/app/services/branding-identity/page.tsx`](../src/app/services/branding-identity/page.tsx) | No explicit props. Client-set title and hidden legacy navigation state; remaining page content is static. |
| `VideoMotionGraphics` | [`src/app/services/video-motion-graphics/page.tsx`](../src/app/services/video-motion-graphics/page.tsx) | No explicit props. Client-set title and hidden legacy navigation state; remaining page content is static. |

Count: four shared UI components, one page-local reusable media component, eight route page components, and one root layout component (14 React component/layout units documented). No context provider, global store or form library was found.

## Layout and styling conventions

The root layout wraps every page with `Header`, route children, `Footer` and `FloatingContactButton`. Page sections use the shared design tokens/classes from `globals.css`; see [Design System](DESIGN_SYSTEM.md). Some route files still contain local header markup, but the global `.internal-page > header` rule hides it.
