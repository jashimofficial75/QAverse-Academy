# QAverse Academy: Bilingual Multimedia Roadmap (Draft v0.1)

Drafted 16 Dec 2026, 22:00 (Asia/Dhaka). **Status: the existing QAverse code was not found yet, so this has not been checked against the real architecture.** Sections marked *[verify]* change once I've read the code.

Companion file: `schema-extension.prisma` (16 required models + `LessonContent` and `LessonGlossaryTerm` join tables; passes `prisma validate` against stub `User`/`Lesson` models).

---

## 1. Guiding rules (apply to every phase)

- **Additive only.** New tables, new routes, new components. Existing columns, routes and APIs keep their current shape. Any new column on an existing table has a default.
- **Feature flags per phase** (`FEATURE_BILINGUAL`, `FEATURE_RESOURCES`, …) so a phase can ship dark and be switched off without a revert.
- **Regression gate before each phase ships:** existing test suite + smoke run of current lesson, quiz and progress flows. *[verify what tests exist]*
- **Content honesty:**
  - Resource URLs are checked (HTTP status + final URL) before they're saved as `VERIFIED`.
  - YouTube IDs come only from a human-confirmed link; checked through YouTube oEmbed; never generated.
  - `pricing` defaults to `UNKNOWN`; FREE/PAID only with `pricingVerifiedAt`.
  - Third-party items show provider + "Third-party" label + original link.
  - AI Studio status never reaches `VIDEO_ATTACHED` without a real file or authorized URL.
- **Secrets server-side only.** Provider keys live in env vars read by API routes; the browser never sees them.
- **Visual licensing:** every `VisualAsset` requires `origin` + `license`. Only original, licensed, or authorized AI assets.

## 2. Assumed target architecture *[verify]*

| Layer | Assumption | Why it matters |
|---|---|---|
| Frontend | React / Next.js App Router | i18n routing, server components for SEO |
| i18n | `next-intl` (or the app's current lib), locales `bn` + `en`, URL prefix `/bn/…`, `/en/…` | bilingual SEO with `hreflang` |
| DB/ORM | PostgreSQL + Prisma | schema draft written in Prisma syntax |
| Storage | private object storage (S3/R2/Blob) with signed URLs | protected uploads |
| Jobs | scheduled link checker | resource verification |
| Diagrams | Mermaid (lazy-loaded) + hand-written SVG components | infographics |

If the app uses something else (Vue, Laravel, MongoDB …), the phase plan stays the same; only the implementation layer changes.

## 3. UI language model

Two independent things, kept separate:

1. **Interface language** (nav, buttons, labels): switcher in the navbar, stored in cookie + `User.preferredLanguage`, default `bn`.
2. **Lesson content:** always bilingual by design. Every lesson renders the fixed 10-part structure; the interface language only decides which half leads and which half is collapsed.

Terminology rule (enforced in content review checklist): technical terms, code, API names, SQL and identifiers stay in English; Bangla text explains them naturally ("Software-এ নতুন Feature…").

## 4. Navigation (new items, added beside existing ones)

Multimedia Lessons · Video Learning · AI Video Studio · Visual Learning · Infographic Library · Resource Library · Technical Glossary · Saved Resources

Grouped under a "Learn" and "Studio" menu on mobile to avoid an overloaded navbar.

## 5. Phase plan

Each phase ends with: tests written and passing, manual QA pass, report (works / bugs by severity / not tested).

### Phase A: Bilingual lesson structure
- `LearningLanguage`, `LessonContent`, `GlossaryTerm`, `LessonGlossaryTerm` tables; `User.preferredLanguage`.
- Navbar language switcher (বাংলা / English), persisted, keyboard accessible, `lang` attribute updated.
- `BilingualLesson` component rendering the 10 parts in order; fallback notice when a part is missing (never machine-translates silently).
- Technical Glossary page: search (English + Bangla), A–Z, category filter, term detail; inline glossary tooltips in lessons.
- Seed: glossary of ~40 core SQA terms; 3 pilot lessons (Regression Testing, Bug Life Cycle, Severity vs Priority).
- Bilingual SEO metadata + `hreflang`.
- **Tests:** switcher persistence, 10-section render, glossary search in both scripts, missing-content fallback, existing lesson pages unchanged.

### Phase B: Resource Library
- `ResourceCategory` (18 categories), `Resource`, `LessonResource`, `ResourceVerification`.
- Library page: search, filters (category, type, language, difficulty), official docs ranked first, third-party badge.
- Server-side URL validator (https only, block private IPs, HEAD→GET fallback, record final URL).
- Lesson "10 automatic sections" (Learn in Bangla … Related Topics) filled from `LessonResource.section`; empty sections hidden, not padded with unrelated links.
- Seed only links I've verified on the day; each with `lastVerifiedAt`.
- **Tests:** filters combine correctly, broken URL rejected, unknown pricing shown as "Not verified".

### Phase C: YouTube video integration
- `VideoLesson`, `Subtitle`.
- Player: `youtube-nocookie.com` embed via IFrame API, lazy-loaded behind a thumbnail click; speed control; captions; language selection.
- oEmbed check on save; if embedding is blocked → "Watch on YouTube" fallback button.
- Admin: add YouTube URL (ID extracted and validated), description, thumbnail, subtitle upload (WebVTT).
- **Tests:** blocked embed fallback, invalid URL rejection, keyboard-operable controls.

### Phase D: Mermaid & SVG infographics
- `Infographic`, `VisualAsset`.
- Renderer: Mermaid (dynamic import), SVG components, HTML/CSS cards; zoom, fullscreen, export PNG/SVG.
- 22 visuals listed in the brief (SDLC, STLC, Bug Life Cycle … Quiz and Result Processing), each with title, short explanation, Bangla description, English terms, alt text.
- Validation: Mermaid parse in CI + manual review before `validatedAt` is set.
- **Tests:** every diagram parses, alt text present, export works, mobile layout.

### Phase E: AI Video Lesson Studio (script + storyboard)
- `AIContentProject`, `VideoStoryboard`, `VideoScene`.
- Form: topic, audience, language (BN / EN / mixed), duration, objective, video type (8 types).
- Server route calls an LLM to run steps 1–8 (script → scenes → visuals → video prompts → narration → BN/EN subtitles → thumbnail prompts → checklist). Output is editable.
- Step 9: attach an uploaded video or an authorized URL; only then status = `VIDEO_ATTACHED`.
- Export package (Markdown/JSON + SRT/VTT).
- **Tests:** status cannot skip to VIDEO_ATTACHED, no key in client bundle, works with LLM offline (clear error state).

### Phase F: Optional AI image/video providers
- Provider interface (`generateImage`, `generateVideo`, `getJob`) with a `none` default; adapters added only when a key is configured server-side.
- Generated assets stored as `VisualAsset` with `origin = AI_GENERATED` and provider recorded.
- **Tests:** no provider configured → package-only path; provider failure → `FAILED` with message.

### Phase G: Bookmarks, video progress, resource tracking, recommendations
- `Bookmark`, `VideoProgress`, `UserResourceProgress`.
- Resume from last position (save every ~10 s and on pause/unload, debounced), mark complete, notes, favorites, recently viewed, history, Saved Resources page.
- Recommender v1 (rules, no ML): weak topics from existing quiz results *[verify]* + current module + level + language → candidates from `LessonResource`/`Resource`, excluding completed, official first.
- **Tests:** resume accuracy, no duplicate completed recommendations, multi-tab writes.

### Phase H: End-to-end test of the multimedia experience
- Playwright suite across acceptance criteria (section 14 of the brief), mobile + desktop, `bn` + `en`.
- Accessibility (axe), Lighthouse performance, link-checker run, broken-video handling.
- Final report: works / bugs by severity / not tested.

## 6. Cross-cutting quality

| Requirement | How |
|---|---|
| Lazy-load media | thumbnail-first video embeds, `loading="lazy"`, dynamic import for Mermaid |
| Image formats | WebP/AVIF for raster, SVG for diagrams |
| Caching | resource metadata cached server-side, revalidated on admin edit |
| Unavailable videos | oEmbed check + fallback thumbnail + open-original button |
| Uploads | private bucket, signed URLs, MIME + size checks, admin-only |
| URL validation | https only, SSRF guard, length limits |
| Loading / error states | skeletons for lists, inline retry for failed fetches |

## 7. Open questions for the person

1. Where is the existing code (repo or folder)? Stack? Existing test suite?
2. Is there an admin role already, or does Phase B/C need one?
3. Which LLM provider should Phase E use (server-side key)?
4. Which object storage is available for authorized video/PDF uploads?
5. Do quiz results already exist (needed for "weak topics" in recommendations)?
