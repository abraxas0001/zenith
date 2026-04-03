## Zenith Farmsteads Website

Premium, conversion-focused real-estate experience for Zenith land opportunities in Buchenalli and Hallikhed.

### Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Framer Motion (cinematic section transitions)
- Zod-validated lead API
- Vercel Analytics + optional GA + optional Hotjar
- SEO: Open Graph, Twitter cards, JSON-LD, sitemap, robots

### Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Set these in `.env.local` (and in your deployment provider):

- `LEADS_WEBHOOK_URL` - CRM/webhook endpoint for lead capture.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` - Google Analytics measurement ID (optional).
- `NEXT_PUBLIC_HOTJAR_ID` - Hotjar site ID (optional).
- `NEXT_PUBLIC_HOTJAR_SV` - Hotjar script version (optional, default `6`).

### Lead form backend

- Endpoint: `POST /api/leads`
- Validation: `src/lib/leadSchema.ts`
- Rate-limiting: lightweight in-memory bucket in API route
- Forwarding: validated payload is sent to `LEADS_WEBHOOK_URL`

Example payload:

```json
{
  "name": "Shubham Lal",
  "phone": "+91 9999999999",
  "interest": "both",
  "preferredVisitDay": "Saturday"
}
```

### SEO and social

- Metadata configured in `src/app/layout.tsx`
- Dynamic OG/Twitter images:
  - `src/app/opengraph-image.tsx`
  - `src/app/twitter-image.tsx`
- JSON-LD organization schema in `src/app/page.tsx`
- Search crawler support:
  - `src/app/sitemap.ts`
  - `src/app/robots.ts`

### Deployment setup

#### Vercel (recommended)
1. Import this repo into Vercel.
2. Add all variables from `.env.example`.
3. Deploy on the default Next.js settings.
4. Confirm lead submission + analytics script loading on production.

`vercel.json` includes security headers and region preference.

### Quality checks

```bash
npm run lint
npm run build
```
