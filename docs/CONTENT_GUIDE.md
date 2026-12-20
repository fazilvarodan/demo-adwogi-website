# Content Guide

## Brand and names

- Write the company name as **`adwogi`**, always lowercase, in visible copy, metadata and accessibility text.
- Preserve third-party company names, campaign names, technical identifiers, URLs, email addresses and file paths.
- Use the existing service and route names: Performance Marketing, Social Media Marketing, Branding & Identity (some page copy says “Brand Identity”), and Video & Motion Graphics.

## Positioning and audience

Current copy describes an integrated digital-marketing agency based in India and serving Dubai/UAE and the wider GCC. Themes recurring in page copy are coordinated strategy, branding, creative production, paid acquisition, measurable results, audience relevance and business growth.

Use existing wording and claims as the baseline. Do not invent client results, endorsements, statistics or service features. Current numerical claims (e.g. campaigns launched, response times and pipeline metrics) are hard-coded page copy and are not backed by a data source in this repository.

## Voice and structure

- Clear, business-oriented, direct and benefit-led.
- Use concise headings followed by explanatory supporting copy.
- Service pages follow a consistent pattern: service hero, value/strategy content, deliverables, process and enquiry CTA.
- Eyebrows and small metadata labels are frequently uppercase by styling; do not uppercase the brand name itself.
- Existing spelling mixes UK and US variants (e.g. “optimisation” and “optimization”). Preserve local page copy unless the task specifically requests an editorial pass.
- Do not add page/article promises or imply a published blog engine: Insights currently contains a small, static set of cards without article detail routes.

## CTA destinations

Preserve the current link behavior unless explicitly instructed:

- Contact CTAs usually link to `/#contact` on the homepage.
- Work CTAs link to `/our-work`.
- Service summaries link to one of the four existing `/services/...` routes.
- Do not point to `/services` as a page; no index route exists.
- Contact cards expose phone, WhatsApp and email details; the meeting action is marked “Coming Soon” in the contact section.

## Copy and data ownership

Page copy, project data, insights cards, service definitions and process content are hard-coded in route component files. There is no CMS or content database. If content must be updated, locate the specific array/JSX in the relevant route and preserve its type/shape and current filters.

Contact values and achievement claims are source literals; verify business approval before changing or treating them as independently validated facts.
