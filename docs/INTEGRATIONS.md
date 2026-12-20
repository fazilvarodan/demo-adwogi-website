# Integrations and Backend

## API endpoint

| Method and path | Source | Purpose |
|---|---|---|
| `POST /api/contact` | [`src/app/api/contact/route.ts`](../src/app/api/contact/route.ts) | Validates basic lead fields and forwards a lead to the configured external lead service |

No `GET`, `PUT` or `DELETE` handler is exported.

### Request

The homepage form (`src/app/page.tsx`) posts JSON to the same-origin route with:

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "service": "string",
  "message": "string",
  "url": "string"
}
```

`url` is the current browser URL. The form requires name, work email, phone and service in HTML; project details are optional. Browser-native email validation applies before submit.

### Route processing and response

The route reads JSON, trims stringified values, and requires nonempty `name` and `email`. It forwards all six fields as JSON to:

`https://52leri2rq1.execute-api.ap-south-1.amazonaws.com/default/forward_lead`

The endpoint is hard-coded in `API_URL`; it is not read from an environment variable. The request uses `POST`, `Content-Type: application/json` and `cache: "no-store"`.

| Condition | Status | JSON body |
|---|---:|---|
| Request body is not parseable JSON | 400 | `{ "error": "Invalid JSON payload." }` |
| Name or email is empty after trimming | 400 | `{ "error": "Name and email are required." }` |
| External service returns non-2xx | 502 | `{ "error": "The lead service could not accept the request." }` |
| Fetch/network exception | 502 | `{ "error": "Unable to reach the lead service." }` |
| External service returns 2xx | 200 | `{ "success": true, "data": ... }` |

On success, nonempty downstream text is JSON-decoded when possible; if parsing fails it is returned as a string. Empty text yields `data: null`. The public response does not otherwise validate downstream shape.

### Frontend workflow

`submitEnquiry` prevents native submit, posts form values, displays a sending status, resets the form after success and shows a returned or fallback error on failure. Status text is rendered with `role="status"`. There is no client-side retry or persistence.

## Other external services

- **Google Tag Manager** — loaded by the root layout through `GoogleTagManager` from `@next/third-parties/google`, ID `GTM-W28GDPNW`. GTM container contents are external and unverified. No GA4 measurement ID or custom analytics event code was found.
- **Telephone** — `tel:+971500000000`, displayed as `+971 50 000 0000`.
- **WhatsApp** — `https://wa.me/971500000000`.
- **Email** — `connect@adwogi.com`.
- **Cal.com** — a meeting URL is present in the homepage's conditional modal code. The contact section's meeting tile is disabled as “Coming Soon”; the modal currently has no opening call site, so the calendar link is not reachable through that modal.
- **Google-hosted images** — `next.config.ts` permits `lh3.googleusercontent.com` for Next Image, but the inspected application pages reference local media.

Displayed contact values are code literals; the repository does not verify that their destinations are monitored or operational.

## Environment and secrets

No `process.env`, `NEXT_PUBLIC_*`, or other environment-variable references were found in application source. No root `.env*` file was present during the audit. `.gitignore` excludes `.env*` and `*.pem`. There are no current environment variable names to configure.

Do not treat the public endpoint URL or GTM container ID as a credential. Never add keys, passwords, bearer tokens or private lead data to documentation.

## Validation and security boundaries

Validation is minimal: JSON parsing and nonempty name/email checks. The route does not validate the JSON root as a plain object before accessing properties, does not verify email format, enforce field lengths, rate-limit, require a challenge, authenticate callers or set an outbound timeout. A valid JSON `null` body can cause a property-access exception after parsing. These are implementation facts, not claims that the endpoint has been exploited.

The browser calls the same-origin Next.js route; the route then makes a server-side request to the fixed external URL. The external service's implementation, data retention, authentication and operational status are not present in this repository.
