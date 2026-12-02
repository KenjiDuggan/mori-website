# Mori Technologies — Implementation Plan

Last updated: 2 December 2026. Reflects the **Revised Website Direction** brief.

## 1. What we are building

The site is two separate products that share one brand:

| | Corporate website | The Mori Experience |
|---|---|---|
| Route | `/` (and `/fr`) | `/experience` (and `/fr/experience`) |
| Purpose | Generate business, establish trust | Show what Mori can build, inspire curiosity |
| Tech | Next.js server components, Tailwind CSS, no WebGL | Three.js, React Three Fiber, Drei (route-isolated) |
| Status | Phase 1 (this build) | Phase 3 and 4 |

The interactive forest is never the homepage, a homepage background, or the primary navigation. The corporate website must launch and work on its own.

## 2. Architecture

- **Framework:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- **Locales:** English (`en`, default, unprefixed URLs) and Canadian French (`fr`, served at `/fr/...`, `lang="fr-CA"`).
  - `src/proxy.ts` rewrites unprefixed paths to `/en/...` internally, redirects `/en/...` to the clean URL, and leaves `/fr/...` alone.
  - Dictionaries are typed TypeScript objects in `src/i18n/dictionaries/`. The French dictionary must satisfy the English dictionary's type, so a missing translation fails the type check.
  - `hreflang` alternates and canonical URLs are generated per page.
- **Rendering:** every marketing page is statically prerendered for both locales (`generateStaticParams`). Only the contact form and locale switcher ship client JavaScript.
- **Feature flags:** `src/config/site.ts` → `features.experience`. While `false`, the homepage promo section, the secondary nav link and the footer link are all hidden, and `/experience` returns 404.

```
src/
  proxy.ts                    locale routing
  app/
    [locale]/
      layout.tsx              root layout (html lang, fonts, header, footer)
      page.tsx                homepage, sections in brief order
      services/ work/ about/ contact/
      experience/             Phase 3, does not exist yet
    api/contact/route.ts      inquiry endpoint
    sitemap.ts  robots.ts
  components/
    layout/                   header, footer, locale switcher
    ui/                       buttons, section shells, eyebrow, motifs
    marketing/                one folder per homepage section
    experience/               Phase 3+, the only place Three.js may be imported
  config/site.ts              site URL, contact email, feature flags
  content/                    services, work, products, process (locale-aware)
  i18n/                       locale config, dictionaries, href helper
  lib/analytics.ts            event names and tracking helper
```

### Isolation rules for the Experience (enforced from Phase 3)

1. `three`, `@react-three/fiber` and `@react-three/drei` may only be imported under `src/components/experience/**`.
2. The experience route loads its scene via `next/dynamic` with `ssr: false`.
3. An ESLint `no-restricted-imports` rule blocks those packages everywhere else (added with the dependencies in Phase 3).
4. The homepage promo uses a static, optimized image only (`next/image`, AVIF/WebP).
5. A bundle check in CI confirms no `three` chunk is referenced by `/` or `/fr`.

## 3. Homepage section order

1. Navigation: Services, Our Work, Products, About, Contact, EN / FR, **Start a Project**
2. Hero and value proposition (copy fixed by the brief, no canvas, no intro animation)
3. Engineering expertise and credibility
4. Services
5. Featured software products and case studies
6. Development process
7. Engagement models
8. The Mori Experience promo (flagged off)
9. About Mori
10. Agency partnerships
11. Contact and project inquiry
12. Footer

## 4. Visual identity

- **Palette:** charcoal `#121412`, deep forest green `#1E3A2F`, moss `#5F7A5A`, warm ivory `#F3EEE3`, stone `#D9D2C3`, a sparing vermilion accent `#B5482E` (hanko seal) for focus states and small marks.
- **Type:** Fraunces (display serif, optical sizes) and Inter (text). Generous leading, wide tracking on eyebrows.
- **Motifs:** thin hairline borders, enso-like circle strokes, kanji-free seal mark, asymmetric editorial grid, numbered sections. No literal forest imagery outside the Experience promo.
- **Motion:** short fade/translate on scroll-in only, disabled under `prefers-reduced-motion`. No scroll hijacking, no loading screens.

## 5. Analytics plan

Provider-agnostic helper in `src/lib/analytics.ts` (`track(event, props)`), wired to Plausible or Vercel Analytics in Phase 2. No personal data in event properties.

| Corporate | Experience (Phase 3+) |
|---|---|
| `project_inquiry_click` (with `location`) | `experience_enter` |
| `contact_form_submit` | `experience_clearing_interact` (with `clearing`) |
| `service_page_view` | `experience_complete` |
| `portfolio_engage` (with `item`) | `experience_return_to_site` |
| | `experience_project_inquiry_click` |

## 6. Phases

### Phase 1 — Corporate website (this build)
- [x] Next.js scaffold, Tailwind tokens, fonts
- [x] EN / FR-CA routing, dictionaries, locale switcher
- [x] Header, footer, homepage with all sections in order
- [x] Services, Work, About, Contact pages
- [x] Contact form with validation and `/api/contact` endpoint (logs in dev, sends via Resend when `RESEND_API_KEY` is set)
- [x] Experience promo section built and hidden behind `features.experience`
- [x] Sitemap, robots, per-page metadata, hreflang
- [ ] **Content review by Kenji:** product names, case studies and partner copy are placeholders (marked in `src/content/`)

### Phase 2 — Production readiness
- Professional French-Canadian translation review
- Contact email delivery verified end to end, spam protection (honeypot is in; add Turnstile if needed)
- Case study detail pages (`/work/[slug]`)
- Analytics provider wired, consent notice if required (Québec Law 25)
- Accessibility audit (axe + manual keyboard and screen reader pass), Lighthouse ≥ 95 on all categories
- Open Graph images, structured data (`Organization`, `ProfessionalService`)
- Deploy to Vercel with domain, preview deployments per PR

### Phase 3 — Experience prototype
- Add `three`, `@react-three/fiber`, `@react-three/drei` and the import restriction
- `/experience` route with `loading.tsx`, non-WebGL fallback, reduced-motion fallback
- Basic forest, winding path, fog, guided camera spline, one clearing (Web development)
- Overlay UI: progress, skip, exit (always visible), localized

### Phase 4 — Full experience
- All five clearings plus the Mori Studio pavilion finale
- Procedural trees, moss rocks, particles, architectural elements
- Desktop and touch controls, optional free exploration
- Performance budget: under 1.5 MB initial 3D payload, 60 fps on mid-range laptops, 30 fps on mid-range phones
- Turn on `features.experience`; promo section goes live

## 7. Open questions for Kenji
1. Real product names and descriptions for the products section.
2. Case studies that can be named publicly, or should they stay anonymized?
3. Contact delivery: which inbox, and is Resend acceptable?
4. ~~Production domain~~ Confirmed: `moritechnologies.com`, contact `hello@moritechnologies.com`.
5. Agency partnership terms to publish (white-label, subcontracting, rates).
