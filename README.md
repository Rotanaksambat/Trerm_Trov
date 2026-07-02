# Trov (ត្រូវ) — AI Product Comparison Platform

**Trov** (Khmer: ត្រូវ, "the right one") is a bilingual (Khmer/English) e-commerce
comparison platform. A shopper drops in two products — either from Trov's own
catalog or by pasting links from other websites — and the AI engine extracts
specs, scores them against each other, and hands back a plain-language verdict
on which one to buy and why.

This repo is a full-stack scaffold built for a practicum / thesis defense. It's
intentionally structured so every architectural decision can be defended on
its own: the AI reasoning is explainable (scored criteria, not just a vibe),
the schema is normalized, and the frontend design has a real point of view
instead of a generic template.

## Why this approach (literature grounding)

Recent systematic reviews of recommender systems (2022–2024) show two things
relevant to this project:

1. Generative-AI-based recommenders now outperform classic collaborative
   filtering, especially where you don't have years of user rating history —
   which describes a new platform like this one. That's why Trov leans on an
   LLM + embeddings hybrid instead of pure collaborative filtering.
2. Consumer research (Electronic Commerce Research, 2025) found people trust
   AI recommendations *more* than human experts specifically for "search
   products" — things you research by comparing specs (electronics,
   appliances, phones) — which is exactly Trov's use case. That's the
   citation to open your literature review with.

## Architecture

```
khmer-compare/
├── backend/     NestJS API — auth, products, comparisons, AI orchestration
├── frontend/    Next.js 14 (App Router) — bilingual UI, KM/EN
└── docker-compose.yml   Postgres + Redis + both services, one command up
```

### Data flow for a comparison

1. User submits Product A + Product B (catalog IDs and/or external URLs).
2. `ScraperService` fetches any external URLs (Playwright/cheerio), strips
   the page down to readable text.
3. `AiService` sends the raw text to the LLM with a structured-extraction
   prompt → normalized `ProductSpec` JSON (price, brand, key specs, rating).
4. Specs are embedded and stored so future comparisons and "similar product"
   search reuse them (`comparisons` and `product_specs` tables, `pgvector`).
5. A weighted scoring pass compares both specs on price, feature coverage,
   and review sentiment → a numeric score per product.
6. The LLM is called a second time with the scored breakdown to write the
   natural-language verdict, in the user's chosen language.
7. Frontend renders a side-by-side table + the verdict inside the "AI Verdict
   Seal" component.

Splitting "scoring" (deterministic, auditable) from "verdict writing"
(LLM, explainable) is deliberate — in a defense, you can point at the score
breakdown and say the recommendation isn't a black box.

## Tech stack

| Layer      | Choice                                   | Why |
|------------|-------------------------------------------|-----|
| Frontend   | Next.js 14, TypeScript, Tailwind, next-intl | SSR for SEO, first-class i18n routing |
| Backend    | NestJS, TypeORM, PostgreSQL              | Modular, testable, matches thesis-defense expectations of "enterprise" structure |
| AI         | Claude API (swap-able), pgvector         | Explainable scoring + generative verdict |
| Cache      | Redis                                    | Avoid re-scraping/re-calling the LLM for the same URL |
| Auth       | JWT (passport-jwt)                       | Stateless, simple to demo |

## Getting started

```bash
cp .env.example .env        # fill in DB creds + AI API key
docker compose up --build   # postgres, redis, backend:4000, frontend:3000
```

Backend seed data (a handful of demo products in both languages):

```bash
cd backend && npm run seed
```

## What's scaffolded vs. what you should build next

**Scaffolded and working end-to-end:**
- Auth (register/login/JWT)
- Product catalog CRUD + bilingual fields
- Comparison flow: catalog-vs-catalog and catalog-vs-external-URL
- AI service structure with prompt templates and scoring logic
- Full bilingual UI: landing, product listing, product detail, compare arena
- Design system (see `frontend/src/styles/globals.css` for the token list)

**Left for you to extend (good thesis "future work" section):**
- Real production scraper hardening (rate limits, JS-heavy sites, CAPTCHAs)
- User reviews/ratings module feeding into the sentiment score
- Admin dashboard for catalog management
- Payment/checkout if you want to go past "compare" into "buy"
- Automated tests (a `*.spec.ts` per service is stubbed but empty)
