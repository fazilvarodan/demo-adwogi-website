# adwogi Website

The adwogi website is a Next.js App Router site presenting the agency's services, work, insights and contact options for businesses across Dubai and the GCC.

## Quick start

Requirements: Node.js `>=20.9.0` (the minimum declared by the installed Next.js package) and npm. The repository does not pin a Node.js or npm version. At the time of this audit, the local environment was Node.js `v26.14.0` and npm `11.21.3`.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. To build and serve production output:

```bash
npm run build
npm start
```

On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`. See [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) for verified caveats, including a currently undeclared imported package.

## Application map

- `src/app/` — App Router routes, root layout, global CSS, contact API and sitemap.
- `src/app/components/` — shared header, footer, floating contact link and icon adapter.
- `public/` — local images, SVGs and the portfolio video.
- `reference/` — nine archived static HTML references; these are not App Router routes.
- `docs/` — project, page, design, architecture, integration, SEO, development and reproduction documentation.

Public pages are `/`, `/about-us`, `/insights`, `/our-work`, and the four detail routes under `/services/`. The public contact endpoint is `POST /api/contact`. The sitemap is generated at `/sitemap.xml`. There is no `/services` landing page.

## Documentation

Start with [PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md), then consult:

- [Architecture](docs/ARCHITECTURE.md)
- [Page audit and routes](docs/WEBSITE_PAGES.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Components](docs/COMPONENTS.md)
- [Content guidelines](docs/CONTENT_GUIDE.md)
- [SEO and analytics](docs/SEO_AND_ANALYTICS.md)
- [Integrations and API](docs/INTEGRATIONS.md)
- [Development](docs/DEVELOPMENT_GUIDE.md)
- [Deployment](docs/DEPLOYMENT_GUIDE.md)
- [Known issues](docs/KNOWN_ISSUES.md)
- [Reproduction guide](docs/REPRODUCTION_GUIDE.md)

For AI coding-agent instructions, see [AGENTS.md](AGENTS.md). Documentation records observed implementation, not unverified production behavior.
