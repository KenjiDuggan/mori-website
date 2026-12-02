# Mori Technologies — website

Corporate website for Mori Technologies Inc., an independent software engineering studio in Montréal.

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4
- **Locales:** English at `/`, Canadian French at `/fr`
- **Plan:** see [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (default `https://moritechnologies.com`) |
| `NEXT_PUBLIC_FEATURE_EXPERIENCE` | `true` shows the Mori Experience promo and links (keep off until Phase 3) |
| `RESEND_API_KEY` | Enables email delivery of contact inquiries. Without it, inquiries are logged server-side |
| `CONTACT_TO` / `CONTACT_FROM` | Override inquiry recipient and sender |

## Where things live

- Copy (both languages): `src/i18n/dictionaries/en.ts`, `fr.ts`. French is type-checked against English.
- Homepage section order: `src/app/[locale]/page.tsx`
- Sections: `src/components/marketing/*`
- Brand tokens (colours, type): `src/app/globals.css`
- Feature flags and contact email: `src/config/site.ts`

Content marked `PLACEHOLDER` in the dictionaries (product names, case studies) must be replaced before launch.

The immersive `/experience` route (Three.js) is a separate later milestone. Three.js must never be imported outside `src/components/experience/`.
