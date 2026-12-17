# QAverse Academy

A bilingual (বাংলা + English) SQA engineering learning platform for Bangladeshi learners.

**Status:** Phase A (bilingual lessons, language switcher, glossary) and Phase B (Resource Library) are done. See [docs/roadmap.md](docs/roadmap.md) for phases A–H and [docs/schema-extension.prisma](docs/schema-extension.prisma) for the full planned data model.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · Prisma 7 · PostgreSQL · Vitest · Playwright

## Run locally

```bash
cp .env.example .env            # set DATABASE_URL to your PostgreSQL database
npm install
npm run db:migrate              # create tables
npm run db:seed                 # glossary, pilot lessons, resource library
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

## Resource Library (Phase B)

- `/bn/resources` and `/en/resources`: search plus category, type, language and level filters. Only `VERIFIED` resources are shown, official documentation first.
- Every lesson ends with "Keep learning": the 10 resource sections (Learn in Bangla … Related Topics). A section is shown only when it has something relevant.
- Seed resources live in `prisma/seed/resources.ts`. Each records the date its page was fetched and checked. Pricing stays "not verified" unless the page itself states it, and the wording is stored as evidence.
- `npm run links:check` re-checks every resource URL (HEAD, then GET), records a `ResourceVerification` row and sets the status to `VERIFIED`, `NEEDS_REVIEW` or `BROKEN_LINK`. Redirects are re-validated on every hop and private network addresses are refused. Run it on a schedule where the server has internet access.
