# Design System

This guide records values from `src/app/globals.css` and actual app utility classes. Do not assume a token or component exists when it is not listed here.

## Fonts

`src/app/layout.tsx` loads:

- **Inter** via `next/font/google`, variable `--font-inter`, Latin subset, `display: "swap"`. It is used for display, headline, title, body and label text.
- **IBM Plex Mono** via `next/font/google`, variable `--font-ibm-plex-mono`, weights 400 and 500, Latin subset, `display: "swap"`. It is used for metadata, eyebrows, dates, badges and numeric labels.

The CSS aliases are `--font-sans: var(--font-inter)` and `--font-mono: var(--font-ibm-plex-mono)`.

## Color palette

Colors are defined in the Tailwind v4 `@theme inline` block in `globals.css`.

| Token | Value | Role |
|---|---|---|
| `background` / `surface` | `#f7f6f2` | Warm page background |
| `foreground` / `on-surface` / `primary` / `navy` | `#0f1d3d` | Main text and deep navy surfaces |
| `surface-container-lowest` | `#ffffff` | White cards |
| `surface-container-low` / `paper` | `#efece6` | Soft neutral panels |
| `surface-container` | `#e6e2d8` | Mid neutral |
| `surface-container-high` | `#dbd6ca` | Higher neutral |
| `on-surface-variant` / `on-paper-variant` | `#49546e` | Secondary text |
| `accent` | `#d8ff3d` | Lime CTAs, markers and highlights |
| `on-accent` | `#0f1d3d` | Text/icon on accent |
| `navy-container` | `#162954` | Darker-card variation |
| `on-navy-variant` | `#c2cce0` | Secondary text on navy |
| `outline` | `#667085` | Outline |
| `outline-variant` | `#d5d0c5` | Default light borders |
| `success` | `#059669` | Contact button / success accent |
| `error` | `#dc2626` | Error token |

Service-card styling:

| Service | Card fill | Top border | Badge |
|---|---|---|---|
| Performance | `#f4ffd1` | `4px solid #84cc16` | `#d8ff3d` with navy text |
| Social | `#eef4ff` | `4px solid #2563eb` | `#2563eb` with white text |
| Branding | `#fff6e6` | `4px solid #d97706` | `#fcd34d` with navy text |
| Video | `#fff0f3` | `4px solid #e11d48` | `#e11d48` with white text |

## Type scale

The CSS classes in `globals.css` use these declared sizes. `md` corresponds to Tailwind's 768px default breakpoint.

| Utility class | Base/mobile | At `md` and above | Notes |
|---|---:|---:|---|
| `.type-display-xl` | 32px / 34px line | 88px / 84px line | Weight 500; letter spacing -1.1px mobile, -3.2px desktop |
| `.type-display-lg` | 30px / 34px | 64px / 66px | Weight 500; -0.9px mobile, -2.2px desktop |
| `.type-display-md` | 28px / 34px | 48px / 56px | Weight 500; -0.9px mobile, -1.5px desktop |
| `.type-headline-lg` | 26px / 34px | 40px / 48px | Weight 400 |
| `.type-headline-md` | 28px / 34px | 28px / 34px | Weight 400 |
| `.type-title-lg` | 20px / 28px | 20px / 28px | Weight 400 |
| `.type-title-md` | 16px / 24px | 16px / 24px | Weight 400 |
| `.type-body-lg` | 18px / 1.5 | same | Weight 400; `text-wrap: pretty` |
| `.type-body-md` | 15px / 1.5 | same | Weight 400; `text-wrap: pretty` |
| `.type-label-lg` | 14px / 1.5 | same | Weight 400 |
| `.type-label-md` | 12px / 18px | same | Weight 400 |
| `.type-mono-sm` / eyebrow | 12px / 18px | same | Mono, weight 400 |
| `.type-mono-xs` / metadata | 11px / 16px | same | Mono, weight 400 |

Several homepage headings use responsive Tailwind display utilities directly, including explicit mobile and desktop sizes and tracking. Prefer existing `.type-*` utilities where the page already uses them.

## Spacing and containers

`@theme` spacing:

- `gutter-xs` 4px; `gutter-sm` 8px; `gutter-md` 16px; `gutter-lg` 24px; `gutter-xl` 32px.
- `section-sm` 64px; `section-lg` 112px; `page-margin` 24px.

`.mx-auto.max-w-7xl` is globally capped at **1360px** and receives 16px horizontal padding by default, 24px at `min-width: 768px`, and 40px at `min-width: 1280px`. Pages commonly compose this with `px-gutter-lg md:px-gutter-xl`; the global selector also applies, so do not infer a single effective padding from utility classes alone.

Layout uses Tailwind flex/grid utilities, commonly 12-column editorial grids, one-column mobile grids, two/three/four-column cards at larger sizes and the shared `max-w-7xl` container.

## Borders, radii and shadows

- Thin borders use `border`/`border-b` with `border-outline-variant`; highlighted actions use `border-primary`, `border-accent` or service-specific border colors.
- Common radius utilities: `rounded`, `rounded-md`, `rounded-lg`, `rounded-full`. Values are Tailwind defaults; no custom radius tokens are declared in `globals.css`.
- Shadows use Tailwind `shadow-sm`, `shadow-md` or `shadow-lg`; the mobile navigation has an explicit `0 16px 32px rgba(15, 29, 61, 0.12)` shadow.
- Cards generally use neutral fill, outline border and `p-gutter-lg`; hero/contact panels often use navy backgrounds and `rounded-lg`.

## Buttons and interaction states

Primary CTAs are typically `rounded-full`, lime `bg-accent`, navy text, with padding such as `px-gutter-xl py-gutter-md`. Hover states often invert to navy background and white text. Secondary buttons use a light surface with outline border, or transparent navy-surface outlines.

Transitions typically use `transition-colors duration-150` (some legacy pages use `duration-state-change`). Cards may translate upward or scale images on hover. Focus styles on form inputs use a navy border and ring. Navigation marks the current route with a bottom accent border; dropdowns use a white/low-surface panel.

## Breakpoints and responsive rules

Tailwind defaults are used by responsive classes: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. Additional CSS rules include:

- `max-width: 639px`: header height 72px, full-width stacked CTAs, smaller floating action offsets.
- `min-width: 768px`: container and header padding changes.
- `min-width: 1280px`: container padding 40px.
- `max-width: 1023px`: mobile header/nav stacking and fixed viewport menu.
- `min-width: 768px` to `max-width: 1366px` with aspect ratio at most 3:2: adjust homepage top-section spacing.

The mobile nav is fixed beneath the 72px header, fills the remaining viewport, scrolls independently and prevents body scrolling while open. On desktop it is replaced by inline navigation.

## Motion

Defined animations in `globals.css`:

- `heroGridDrift`: 18s linear; moves the dot grid 40px.
- `orbFloatA/B/C`: 14s/17s/19s ease-in-out decorative orb movement.
- `heroBgSlide1/2/3`: 18s ease-in-out opacity/scale slide cycle; classes are defined globally.
- `pulseBeacon`: 2.2s beacon pulse.
- `trustedBrandsMarquee`: 32s linear continuous marquee, paused on hover.

`@media (prefers-reduced-motion: reduce)` disables all animation and transitions and disables smooth scrolling; the brand marquee becomes static and its duplicated sequence is hidden.

## Forms and media

Form fields use neutral surface backgrounds, outline borders, gutter padding and a navy focus border/ring. Images use `next/image` and aspect-ratio wrappers; the portfolio grid is 3:4. The video element is contained within its card. The global CSS constrains overflowing page media and CTA rows.
