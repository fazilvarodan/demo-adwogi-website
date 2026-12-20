# Development Guide

## Requirements

- Node.js `>=20.9.0`, matching the installed Next.js package's `engines.node` requirement.
- npm. The repository does not pin an npm version or declare a `packageManager`.
- The audited local environment was Node.js `v26.14.0`, npm `11.21.3`; these are observations, not repository pins.

The Next.js App Router documentation bundled with the installed version is under `node_modules/next/dist/docs/`. For Next.js-specific work, consult the relevant local guide before editing.

## Install and run

From the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. To run the production server locally:

```bash
npm run build
npm start
```

The scripts are declared in `package.json`:

| Script | Command | Purpose |
|---|---|---|
| `dev` | `next dev` | Local development server |
| `build` | `next build` | Optimized production build |
| `start` | `next start` | Serve the production build |
| `lint` | `eslint` | Run ESLint |

On Windows PowerShell, invoke `npm.cmd` instead of `npm` if policy blocks the `npm.ps1` shim.

## Dependencies and clean-install caveat

The root layout imports `@next/third-parties/google`, but `@next/third-parties` is absent from both `package.json` and `package-lock.json`; it is present in the current `node_modules` as version `16.5.3`. A previous build in this workspace succeeded with the existing install, but this does not verify `npm ci` from a clean checkout. Resolve this dependency-manifest mismatch in an explicitly scoped dependency change before relying on a clean environment. Do not silently change dependency versions as part of unrelated work.

Core declared dependencies: Next `16.5.1`, React/React DOM `19.3.1`, Tailwind `4.3.3`, `@tailwindcss/turbopack` `4.3.3`, and `lucide-react` `^1.91.0`. See [Known Issues](KNOWN_ISSUES.md).

## Environment configuration

No application environment variables are read by source and no `.env*` files were found. The lead-service URL and GTM container ID are literals in source. `.gitignore` ignores `.env*`; do not add credentials to tracked files.

## Code map

- Pages: `src/app/page.tsx`, `src/app/about-us/page.tsx`, `src/app/insights/page.tsx`, `src/app/our-work/page.tsx`, and `src/app/services/*/page.tsx`.
- Shared shell: `src/app/layout.tsx` and `src/app/components/`.
- Global styles/tokens: `src/app/globals.css`.
- Backend: `src/app/api/contact/route.ts`.
- Sitemap: `src/app/sitemap.ts`.
- Assets: `public/`.
- Project-specific instructions: `AGENTS.md`; broader references are in `docs/`.

## Useful troubleshooting

- **PowerShell says script execution is disabled for `npm.ps1`:** use `npm.cmd run dev`, `npm.cmd run build` or `npm.cmd run lint`.
- **Missing `@next/third-parties/google` after a clean install:** the dependency is not in the manifest/lockfile; see the caveat above.
- **Remote image host rejected by Next Image:** `next.config.ts` currently allows only `lh3.googleusercontent.com`; use local assets or scope any new host change to explicit approval.
- **Lead form returns 502:** inspect the same-origin `/api/contact` response and external service availability. The external lead service is outside this codebase.
- **Google Fonts fail during build:** `next/font/google` loads Inter and IBM Plex Mono; check build-time network access.
- **Lint exits nonzero:** the current baseline has known errors. Review [Known Issues](KNOWN_ISSUES.md), and distinguish existing failures from any changed lines.

## Tests and checks

No test script or test directory is defined in `package.json` or the audited project tree. Use the production build for TypeScript/route compilation and ESLint for static checks. Verify interactive flows in a browser when changing them. Do not claim production integrations work solely because they compile.

## Current validation record

The Next.js 16.5.1 production build previously completed and reported the eight public pages plus `/sitemap.xml` as prerendered, with `/api/contact` as dynamic. `npm.cmd run lint` reported 22 errors and one warning across the existing application (raw page links, unescaped apostrophes, and one unused `Image` import). This is a baseline observation, not a clean lint result.
