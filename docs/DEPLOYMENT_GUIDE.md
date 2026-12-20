# Deployment Guide

## What is verified

The repository is a Next.js App Router application with scripts `next build` and `next start`. The page routes prerender in the observed production build; `POST /api/contact` is a server route handler, so the site is not configured as a pure static export. The sitemap's production URL origin is `https://www.adwogi.com`.

No Vercel project config, Dockerfile, deployment workflow, hosting manifest, DNS record, TLS configuration or CI pipeline was found. The actual provider and release process cannot be verified from this repository. Do not represent Vercel as the confirmed host.

## Generic Node-capable production procedure

1. Use a Node.js release meeting the installed Next.js requirement (`>=20.9.0`); choose a supported production runtime for the selected host.
2. Obtain the approved source revision and install from the lockfile with `npm ci`.
3. Resolve the undeclared `@next/third-parties` dependency before relying on a fresh install (see [Known Issues](KNOWN_ISSUES.md)).
4. Run `npm run build`.
5. Run `npm start` in a Node-capable environment and route public HTTPS traffic to the Next.js server.
6. Smoke-test `/`, all seven nested public pages, `/sitemap.xml` and `POST /api/contact`.

This is a framework-based procedure, not a claim that it matches a current production deployment.

## Runtime requirements and integrations

- The runtime must support Next.js server rendering/route handlers; the contact API needs outbound HTTPS access to the configured AWS API Gateway URL.
- GTM is embedded in the root layout with ID `GTM-W28GDPNW`. Confirm the external container is published and contains the intended tags separately.
- `next/font/google` uses Inter and IBM Plex Mono; builds may require network access or a valid Next font cache.
- No application environment variable is currently required by the inspected source.
- `www.adwogi.com` is hard-coded into the sitemap. Ensure it matches the canonical production hostname if deployment uses another host; canonical metadata is not otherwise configured.

## Domain, HTTPS and release configuration

The project does not define DNS, certificate management, host redirects, preview domains or release rollback. Configure these in the selected hosting provider. Check that the sitemap's `https://www.adwogi.com/sitemap.xml` resolves after deployment and that `www`/apex behavior matches the intended public host. DNS and ownership were not verified.

## Post-deployment verification checklist

- Visit each public route listed in [Website Pages](WEBSITE_PAGES.md).
- Fetch `/sitemap.xml` and verify absolute production URLs, uniqueness and no localhost host.
- Check the shared navigation, mobile menu, footer and fixed contact link.
- Submit an approved test lead only with permission; verify both the site response and the external lead destination.
- Confirm GTM container loading and any configured tags in the external GTM account.
- Check images/video and browser console/server logs.
- Confirm the deployment's Node version, outbound networking and runtime logs.

## Rollback and operational ownership

Rollback mechanism, monitoring/alerting, log retention and on-call ownership are not specified in the repository. Define them with the deployment provider/team rather than inferring them from `package.json`.
