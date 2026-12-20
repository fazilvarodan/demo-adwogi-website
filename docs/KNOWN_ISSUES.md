# Known Issues and Unverified Areas

This list records observations from the audited source and the current development environment. It does not imply a production outage or vulnerability.

## Dependency and build reproducibility

1. **Undeclared GTM package.** `src/app/layout.tsx` imports `@next/third-parties/google`; the package is installed locally as `16.5.3` but absent from `package.json` and `package-lock.json`. The build succeeded with the current `node_modules`; clean install behavior is not verified and may fail resolving this import.
2. **No pinned Node/npm toolchain.** `package.json` has no `engines` or `packageManager`. The installed Next package requires Node `>=20.9.0`; local audit runtime was Node 26.14.0 / npm 11.21.3.
3. **Lint baseline fails.** The most recent full `npm.cmd run lint` reported 22 errors and one warning across the existing pages. Reported categories include unescaped apostrophes in JSX, raw `<a>` links to internal routes, and an unused `Image` import in About. Build/type compilation succeeded separately. Do not silently bundle unrelated lint cleanup into a feature change.
4. **No automated test suite.** No test script or test files were found.

## SEO and measurement gaps

- Only root metadata declares a description; other pages set titles in client `useEffect`.
- No explicit Open Graph, Twitter, canonical, hreflang, JSON-LD or robots configuration is present.
- The sitemap hostname is hard-coded and has not been checked against live DNS or deployment.
- GTM container code is present, but its external tags, publication and production behavior are unverified. No GA4 measurement ID or custom event/conversion tracking appears in the repository.

## UI and content implementation observations

- The homepage declares `strategyOpen`, renders a conditional strategy modal and contains a keyboard-close handler, but no `setStrategyOpen(true)` call was found. The modal is unreachable through current code. The homepage's `mobileOpen` state is also never set to true.
- About and Insights have page-local mobile-menu state/effects without corresponding page-local header markup. The homepage also declares `mobileOpen` and its scroll-lock effect without any setter to open it. The root shared `Header` is the visible navigation.
- Our Work and service pages contain legacy local headers, but global CSS hides direct headers under `.internal-page`. Their local menu state is therefore not the visible navigation behavior.
- Homepage “Book a Meeting” is rendered disabled as “Coming Soon”; a Cal.com link exists only inside the unreachable modal code.
- The Insights list and portfolio/service data are hard-coded; no CMS or article detail routes exist.
- Contact values and numeric marketing claims are source literals and have not been independently verified.
- The page component for About imports `Image` but does not render an image, contributing the unused-import lint warning.

## Backend limitations observed

- `/api/contact` validates only JSON parsing and nonempty name/email; it does not validate the payload root shape, enforce field length/email syntax, rate-limit, require a challenge, authenticate, or set a fetch timeout.
- A JSON `null` body can pass JSON parsing and then fail when properties are read.
- The external AWS lead-forwarding service implementation and its retention/availability are not in this repository.

## Missing configuration or facts

- No `.env*` file, environment-variable access, database, email provider, robots file, deployment configuration, CI workflow or hosting provider was found.
- No live production deployment, domain/DNS, HTTPS certificate, GTM account configuration or API service behavior was tested.
- `public/images/hero-1.jpg`, `logo-2.png` through `logo-5.png`, and starter SVGs are present; no usage in App Router source was found during the audit. They may be retained for legacy/reference purposes.

## Maintenance guidance

Address each item only in an explicitly scoped task, especially dependency-manifest, API validation, analytics, SEO or shared navigation changes. Preserve current layout/content when fixing technical issues.
