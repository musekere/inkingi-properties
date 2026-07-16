# Inkingi Properties

A premium real-estate website for Rwanda's property market, built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## What's included in this first build

- Design system: forest green / gold / ivory palette, Fraunces (display) + Manrope (body) + IBM Plex Mono (data), a contour-line signature motif referencing "the land of a thousand hills"
- Home page with hero + search, featured properties, categories, latest listings, featured locations, why-choose-us, testimonials, agents, blog preview, CTA
- Full properties listing page + dynamic property detail page (gallery, virtual tour toggle, map embed, nearby schools/hospitals, agent contact + WhatsApp, mortgage calculator, similar properties)
- About and Contact pages
- SEO: per-page metadata, Open Graph tags, JSON-LD structured data, dynamic `sitemap.xml` and `robots.txt`
- Mock data layer (`src/lib/mock-data.ts`) standing in for a real database

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## What's not built yet (next phases)

This is phase 1 of an 11-phase brief. Still to build:
- Remaining public pages: Buy, Rent, Commercial, Land, New Developments, Agents directory, Blog, FAQ, Privacy Policy, Terms
- Full advanced filter logic (District → Sector → Village cascading, price/bed/bath/land-size filtering actually filtering results)
- User accounts (buyer/seller/agent/admin) with real authentication — needs a Supabase project
- Seller dashboard (add/edit listings, photo/video upload, view tracking, inquiries)
- Admin dashboard (user & listing moderation, agents, blog CMS, analytics, ads, featured properties, reports)
- Smart features: favorites, compare, recently viewed, saved searches + email alerts, currency switch logic, dark mode, real i18n (EN/RW/FR)
- Real Supabase backend (Postgres schema, Auth, Storage) and Google Maps API integration in place of the current embed
