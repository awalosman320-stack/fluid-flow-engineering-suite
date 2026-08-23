# Janet Stores - Phase 1 UI scaffold

This repository contains the Phase 1 UI scaffold for the Janet Stores local commerce platform (mobile-first Next.js + Tailwind).

This branch: fea/phase-1-ui

What's included:
- Next.js (App Router) TypeScript scaffold (apps/web)
- Tailwind CSS configured to green/white theme
- Reusable UI components (Navbar, Hero, CategoryCard)
- Public placeholder custom logo (public/logo.svg) — replace with your supplied logo by uploading to apps/web/public/logo.svg
- Demo seed data (apps/web/scripts/seed-demo.json)
- .env.example describing environment variables (NEXT_PUBLIC_BRAND_NAME set to Janet Stores)

Run locally (node 18+):

cd apps/web
npm install
npm run dev

Notes:
- This is Phase 1: UI + navigation + demo data. Back-end, DB models, and payment integrations come in later phases.
- Demo data is clearly marked — do not treat as production data.
