# Website Pages and Routes

## Route summary

| Public URL | Source | Page title set in the client | Description |
|---|---|---|---|
| `/` | [`src/app/page.tsx`](../src/app/page.tsx) | Root metadata title: `adwogi — Digital Marketing Agency in Dubai (2026)` | Agency overview, portfolio preview, service summaries and contact form |
| `/about-us` | [`src/app/about-us/page.tsx`](../src/app/about-us/page.tsx) | `adwogi — About Us \| Digital Marketing Agency in Dubai` | Agency positioning, story, principles and contact/work CTAs |
| `/insights` | [`src/app/insights/page.tsx`](../src/app/insights/page.tsx) | `adwogi — Insights \| Digital Marketing Agency in Dubai` | Featured article, static article cards and topic filters |
| `/our-work` | [`src/app/our-work/page.tsx`](../src/app/our-work/page.tsx) | `adwogi — Our Work \| Digital Marketing Agency in Dubai` | Filterable campaign portfolio, including images and one video |
| `/services/performance-marketing` | [`src/app/services/performance-marketing/page.tsx`](../src/app/services/performance-marketing/page.tsx) | `adwogi — Performance Marketing \| Digital Marketing Agency in Dubai` | Paid acquisition offering |
| `/services/social-media-marketing` | [`src/app/services/social-media-marketing/page.tsx`](../src/app/services/social-media-marketing/page.tsx) | `adwogi — Social Media Marketing \| Digital Marketing Agency in Dubai` | Social strategy and management offering |
| `/services/branding-identity` | [`src/app/services/branding-identity/page.tsx`](../src/app/services/branding-identity/page.tsx) | `adwogi — Branding & Brand Identity \| Digital Marketing Agency in Dubai` | Brand strategy, identity and guidelines offering |
| `/services/video-motion-graphics` | [`src/app/services/video-motion-graphics/page.tsx`](../src/app/services/video-motion-graphics/page.tsx) | `adwogi — Video & Motion Graphics \| Digital Marketing Agency in Dubai` | Video production and motion design offering |

All page files are client components. The route titles above are assigned using `document.title` in `useEffect`, except the homepage which inherits the root title. The only description metadata currently declared is the root description; see [SEO and Analytics](SEO_AND_ANALYTICS.md).

Shared site navigation and footer are supplied by [`src/app/layout.tsx`](../src/app/layout.tsx). Header navigation links Home, About Us, a Services dropdown, Our Work and Contact (`/#contact`). Footer links Home, About Us, Our Work, four service detail pages, phone and email. The floating contact action links to `/#contact`. There is no `/services` index page.

## Homepage — `/`

Display order:

1. **Hero** — “Digital Marketing Agency for Businesses Across the GCC”; intro copy, “Get Your Free Growth Plan” (`#contact`) and “Explore Our Work” (`#work`); trust/respond-time note.
2. **Trusted by growing brands** — animated marquee with EMAAR, DAMAC, JUMEIRAH, NAKHEEL, DP WORLD, EMIRATES and NOON.
3. **Our Work** — horizontal six-card campaign carousel with previous/next controls and current position.
4. **What we do** — four cards linking to Performance Marketing, Social Media Marketing, Branding & Identity and Video & Motion Graphics. Service card CTAs open the detail page; “Discuss”/quote controls scroll to the contact form and set the service selection.
5. **Why adwogi** — integrated-strategy positioning, three principles and a four-step process; “Let’s Talk” links to `/#contact`.
6. **Contact** — direct call, WhatsApp, email and meeting options plus a “Quick Brief” form. The meeting card is visibly marked “Coming Soon” and rendered disabled here.
7. **Conditional strategy modal** — includes contact options and a link to the form. It is not currently reachable because no code calls `setStrategyOpen(true)`; see [Known Issues](KNOWN_ISSUES.md).

Homepage imagery: `public/images/homepage/projects/project-01.png` through `project-06.png`. Root metadata supplies title and description. No other page-specific metadata is declared. The carousel items are تحوية (Brand & Packaging), Armaz (Editorial & Social), Glain (Paid Acquisition), Armaz (Product Launch), الصفوة (Real Estate Leads), and تحوية (Social & Motion). Cards are 288px wide at the base size, 320px from `sm`, and approximately one-third of the track at `lg`.

## About — `/about-us`

Display order:

1. Hero with “Built for business owners who want clarity and scale.” and a Studio Snapshot panel.
2. Four metric tiles: founders served, campaigns launched, growth pillars and response guarantee.
3. “Our Story” copy and three principle cards: Strategy Before Spend, Creative That Converts, Transparency in Every Step.
4. “Ready to scale?” CTA panel: “Let’s Talk” to `/#contact` and “Explore Our Work” to `/our-work`.

No page-specific image is rendered. The page uses the shared header, footer and floating contact button. At `lg`, the hero/story use 12-column layouts; the metrics are two columns by default and four at `lg`, while the principles form one, then three columns at `md`.

## Insights — `/insights`

Display order:

1. Hero: “Playbooks, trends, and growth ideas.” with static topic-filter controls: All Topics, Marketing, Performance, Social Media.
2. Featured article shown when All Topics is selected; CTA “Discuss this playbook” links to `/#contact`.
3. Three hard-coded article cards, filtered in the client by topic. The cards are “How to Run High-Performing Google Ads Campaigns in the UAE” (Nov 04, 2026), “Social Media Strategies That Actually Build Brand Awareness” (Oct 22, 2026), and “Turning Packaging & Brand Story Into Paid Social Hooks” (Oct 10, 2026). Cards show category, date, title, copy and reading time; they do not link to article-detail routes.
4. “Free Growth Plan” CTA to `/#contact`.

Images: `blog-1.jpg` featured, `blog-2.jpg`, `blog-3.jpg`, and `campaign-3.jpg` in article cards. No CMS or article API is present. The featured story uses a one-column layout on narrow screens and a 12-column split at `lg`; the card grid switches from one to two columns at `md` and three at `lg`.

## Our Work — `/our-work`

Display order:

1. Hero: “Campaigns built to move markets.”
2. Category filters: All Projects, Branding & Packaging, Performance Marketing, Social Media & Content, Video & Motion Graphics.
3. Eight portfolio cards, filtered client-side, with a final “Want your brand in our next showcase?” CTA to `/#contact`.

The first six items use `campaign-1.jpg` to `campaign-6.jpg`; the final two use `works/images/branding/armaz-01.jpg` and `works/video/motion-and-video/armaz-motion-video.mp4`. `ProjectMedia` handles image/video rendering. Video loading is deferred until the card approaches the viewport. The source also contains an inline page-local header, hidden by global CSS; the shared layout header is the visible navigation. Brands shown include تحوية, Armaz, Glain and الصفوة. The grid moves from one to two columns at `sm` and three at `lg`.

## Service detail pages

Each service detail route has a hero with service label, H1, explanatory copy and two CTAs, then its distinct content sections. Internal service navigation is supplied by the shared header. Page-local legacy headers are hidden by global CSS. The shared `AdwogiIcon` is used for page icons. Service and process cards are inline JSX mapped from local arrays, not separate component files. Service content is primarily text and CSS without page-specific imagery.

### Performance Marketing

1. Hero: “Performance Marketing That Turns Ad Spend Into Business Growth.” CTAs: “Request a Media Audit” to `/#contact`, “View Campaign Proof” to `/our-work`.
2. Performance metric band: +247% qualified pipeline, 14d creative-testing sprints, 98% tracking accuracy and weekly founder P&L reporting.
3. “Why adwogi Media” with performance strategy and testing/optimisation cards.
4. “Key Deliverables”: search/intent, paid social, conversion/landing pages, attribution/analytics.
5. “How We Work”: audit/discover, strategy/planning, launch/execute, optimise/scale.
6. Enquiry panel with “Send Project Brief” to `/#contact`.

The former Selected Proof cards are not part of the current route. No service-specific image is rendered in the remaining page.

### Social Media Marketing

1. Hero: “Social presence that builds authority and demand.” CTAs to contact and `/our-work`.
2. Three strategic outcomes: Organic-to-Paid Flywheel, Brand Recall, Inbound Pipeline.
3. “Key Deliverables”: content strategy/calendar, reels/carousels/creative design, community management/growth.
4. “How We Work”: discovery, strategy/planning, content creation/approval, publish/engage/optimise.
5. Enquiry panel with a link to `/our-work`.

No page-specific image is rendered. Outcomes stack on mobile and form three columns from `md`; deliverable cards use one column by default and three at `md`. The workflow uses a stacked sticky-panel/content layout until desktop.

### Branding & Brand Identity

1. Hero: “Build a Distinctive Brand That Stands Out and Stays Memorable.” CTAs to contact and `/our-work`.
2. “Commercial Value”: perceived value and brand consistency cards.
3. “Key Deliverables”: brand strategy/positioning, logo/identity, typography/color system, packaging/print, digital/social templates, guidelines.
4. “Our Branding Process”: discovery/research, strategy/direction, identity design/development, guidelines/handover.
5. Enquiry panel with brand consultation and case-study CTAs.

No page-specific image is rendered. Commercial value cards stack then split at `sm`; deliverable and process grids grow from one column to two and three/four columns at `sm`, `md` and `lg` as coded.

### Video & Motion Graphics

1. Hero: “Motion that stops the scroll and explains the product.” CTAs to contact and `/our-work`.
2. “Key Deliverables”: commercial/brand films, performance ad/UGC video, 2D/3D explainers/UI motion, event recaps/founder stories.
3. “Production Workflow”: pre-production, production, post-production, delivery.
4. “Lights, Camera, ROI” CTA panel with “View Showreel” to `/our-work`.

No page-specific image/video is rendered on this detail page; the portfolio video is on `/our-work`. Deliverable cards use one column on mobile and two at `md`; the process grid progresses from one to two to four columns at `md`/`lg`.

## Responsive behavior

The shared header switches from desktop navigation at `lg` to a hamburger/mobile panel below `lg`. Main section grids use `sm`, `md` and `lg` breakpoints; carousels become horizontally scrollable and snap to cards. Contact cards, forms and service layouts collapse to one column on narrow screens. Exact CSS breakpoints and token values are in [Design System](DESIGN_SYSTEM.md).

## Non-page routes

- `POST /api/contact`: public form proxy, not a content route; details in [Integrations](INTEGRATIONS.md).
- `/sitemap.xml`: generated metadata route.
- No `robots.txt`/`robots.ts` or `/services` landing route exists.
- `reference/` HTML files are archived artifacts, not routes served by this App Router.
