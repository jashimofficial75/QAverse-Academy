# QAverse Academy

A bilingual (বাংলা + English) SQA engineering learning platform for Bangladeshi learners.

**Status:** Phase A (bilingual lesson structure, language switcher, technical glossary). See [docs/roadmap.md](docs/roadmap.md) for phases A–H and [docs/schema-extension.prisma](docs/schema-extension.prisma) for the full planned data model.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · Prisma 7 · PostgreSQL · Vitest · Playwright

## Run locally

```bash
cp .env.example .env            # set DATABASE_URL to your PostgreSQL database
npm install
npm run db:migrate              # create tables
npm run db:seed                 # 40 glossary terms + 3 pilot lessons
npm run dev                     # http://localhost:3000
```

`npm run build` prerenders lesson pages from the database, so the database must be reachable at build time.

## Tests

```bash
npm test                        # unit tests: locale logic, content parsers, seed integrity
npm run build && npm run test:e2e   # Playwright, desktop + mobile
```

To use an already-installed Chrome instead of Playwright's browser: `CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## How languages work

- URLs are prefixed: `/bn/...` and `/en/...`. Visiting a path without a prefix redirects using the saved choice, then the browser language, then Bangla.
- The navbar switcher keeps you on the same page (and the same search) and remembers your choice in a cookie.
- Every lesson follows the same 10 parts. Parts that exist in both languages show your language first, with the other one a click away.
- Technical terms, code, API names and SQL stay in English; Bangla text explains them.

## Content rules

- Technical terms stay in English; Bangla explanations should read naturally, not like machine translation.
- Resource links must be verified before they are added. YouTube links are never invented. Pricing is shown only when verified.
- Only original, licensed or authorized AI-generated visuals.
- API keys stay on the server.
