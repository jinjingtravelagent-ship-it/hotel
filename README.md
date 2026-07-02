# Vibe & Deal Travel Scout

A single-user, local-first travel intelligence tool. You enter a city, explore hotels on a hand-illustrated Ghibli-style map, describe your ideal stay in plain English, and get AI-ranked recommendations enriched with Instagram + Xiaohongshu (小红书) "vibe" signals. Each pick opens as a full-screen editorial flipbook with annotated callouts, connector lines, and three spreads of detail.

> Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, and pnpm. Designed to run entirely on `localhost` — no deployment, no multi-tenant backend.

For the full architectural deep dive (component tree, screen state machine, API contracts, font system, color tokens, Phase 2 spec), see [`ENGINEERING_DESIGN.md`](./ENGINEERING_DESIGN.md). For current shipping status and what's next, see [`PLAN.md`](./PLAN.md).

---

## What it does

- **Cover → Map → Results → Flipbook** — the whole app is a "book" you flip through.
- **Illustrated map** with Ghibli-style SVG pins, category icons (ryokan, boutique, wellness, …), and ranking badges (①②③) on the top picks.
- **Vibe search** — describe your ideal stay ("quiet courtyard, vinyl records, walkable to Gion"), pick taste filters, and let GPT-4o rank Google Places results down to a top 3.
- **Vibe enrichment** — each hotel pulls Instagram captions (HikerAPI) and XHS diary entries (Apify) and synthesizes a *crowd / timing / warnings / verdict* summary.
- **Editorial flipbook detail page** — 3 spreads with hero photo, callouts, SVG connector lines, 3D page-flip animation, and price/facility/social grids.
- **Bookmarks** persisted in `localStorage`.
- **Graceful mock fallback** — every external API has a built-in mock so the app runs end-to-end with zero keys configured.

---

## Tech stack at a glance

| Layer | Choice |
|---|---|
| Framework | Next.js **16.2** (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS v4 + inline styles |
| Maps | `@react-google-maps/api` (real) / CSS illustrated map (mock) |
| LLM | OpenAI GPT-4o via `openai` SDK |
| Instagram | HikerAPI REST |
| XHS (小红书) | `apify-client` |
| Storage | Browser `localStorage` (bookmarks); `better-sqlite3` planned for M1 price tracking |
| Cron | `node-cron` planned for M1 |
| Runtime | Node 20 LTS, `pnpm` 10 |

> **Heads up:** this is **Next.js 16**, which has breaking changes vs. the Next 13/14 patterns you may be used to. When editing routing, server components, or `app/`-layer code, consult `node_modules/next/dist/docs/` (see [`AGENTS.md`](./AGENTS.md)).

---

## Quickstart

### Prerequisites
- **Node 20 LTS** (a `.nvmrc` is included — run `nvm use` if you have nvm)
- **pnpm 10** — install with `corepack enable && corepack prepare pnpm@10 --activate` (the `packageManager` field in `package.json` will auto-activate it)

### From a fresh clone *or* from `hotel.gz`

If you're starting from the archive:
```bash
mkdir vibe-scout && tar -xzf hotel.gz -C vibe-scout && cd vibe-scout
```

Then in the project root:
```bash
nvm use                          # optional, picks up .nvmrc
pnpm install                     # installs from pnpm-lock.yaml (deterministic)
cp .env.local.example .env.local # optional — fill in any keys you have
pnpm dev                         # starts http://localhost:3000
```

The app runs **without any API keys** — every external call falls back to bundled mock data (10 hotels in `components/mock-data.ts`). You can click through the entire flow (cover → map → results → flipbook) with `.env.local` completely blank, or never created at all.

To unlock the full experience (real Google Maps, real hotels, real Instagram + XHS vibe synthesis), see [Environment variables](#environment-variables) below.

### Other commands
```bash
pnpm build              # TypeScript + production build
pnpm start              # serve the built app on :3000
pnpm lint               # eslint (via eslint-config-next)
pnpm exec tsc --noEmit  # standalone type-check
```

> **No automated test suite is wired up yet.** Testing today is the four manual loops in [How to test](#how-to-test-manual-loops). A unit/integration setup (Vitest + Playwright) is on the backlog — see [`PLAN.md`](./PLAN.md).

---

## How to test (manual loops)

Until automated tests land, exercise these flows after any meaningful change:

1. **Mock loop (no keys)** — delete or rename `.env.local`, run `pnpm dev`, walk through: enter "Kyoto" on the cover → submit a vibe query → click pins → click ranked rows → open the flipbook → flip all 3 spreads → bookmark a hotel → refresh and confirm the bookmark persists.
2. **Live search loop** — set `GOOGLE_PLACES_KEY` + `NEXT_PUBLIC_GOOGLE_MAPS_KEY`, confirm the map renders the real city and `/api/search` returns ~20 real hotels.
3. **Vibe SSE loop** — set `HIKER_API_KEY`, `APIFY_TOKEN`, `APIFY_XHS_ACTOR_ID`, `OPENAI_API_KEY`, open a hotel and watch the SSE stream progress through `instagram_fetching → instagram_ready → xhs_fetching → xhs_ready → llm_synthesizing → vibe_complete → done` in the network tab.
4. **Auth gate loop** — set `NODE_ENV=production` and `APP_PASSWORD`, hit `/`, get redirected to `/login`, submit the password, confirm the `vibe_scout_auth` cookie is set and you can reach the app. (Dev mode bypasses this gate.)

---

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in only the keys you have. **Every key is optional** — the app falls back to bundled mock data for any service whose key is missing or empty.

```bash
cp .env.local.example .env.local
```

| Variable | What it unlocks | Without it | Where to get it |
|---|---|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Real Google Map (Ghibli-styled) + city Autocomplete on the cover | A CSS illustrated mock map renders; manual city input | [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/credentials) → enable **Maps JavaScript API** + **Places API (New)** + HTTP referrer restriction |
| `GOOGLE_PLACES_KEY` | `POST /api/search` returns ~20 real hotels for the city (real photos, addresses, ratings, price levels) | Returns 10 mock hotels from `components/mock-data.ts` | Same Google Cloud project; enable **Places API (New)** |
| `HIKER_API_KEY` | `/api/vibe` pulls real Instagram captions tagged at the hotel's location | A small mock-captions set from `lib/mock-fallback.ts` is used | [HikerAPI](https://hikerapi.com) (paid, per-request) |
| `APIFY_TOKEN` | `/api/vibe` pulls top 10 Xiaohongshu (小红书) diary entries (auto-translated by GPT-4o) | A small mock-diaries set is used | [Apify](https://apify.com) (free tier available) |
| `APIFY_XHS_ACTOR_ID` | Tells Apify which scraper actor to run for XHS | Same fallback as above | Apify Store → search for an XHS / 小红书 actor → copy its ID |
| `OPENAI_API_KEY` | GPT-4o synthesis of vibe report `{crowd, timing, warnings, verdict}` from social data; also powers the upcoming `/api/scout` ranking + inline XHS translation | A static `MOCK_VIBE_RESULT` is returned for every hotel | [OpenAI Platform](https://platform.openai.com/api-keys) |
| `APP_PASSWORD` | Shared password for the `/login` gate (and `/api/auth` cookie) | Gate is bypassed when `NODE_ENV=development`; in prod, blank password = login impossible | Pick any string |

> **Security notes**
> - Never commit `.env.local`. It's in `.gitignore` and excluded from `hotel.gz`.
> - Only `NEXT_PUBLIC_*` variables are exposed to the browser; everything else stays server-only inside API routes.
> - Restrict the two Google keys to your domain (HTTP referrer) or IP range to avoid billing surprises.

### Recommended order to flip on the full experience
1. `OPENAI_API_KEY` — biggest UX upgrade (real vibe synthesis); cheap to try.
2. `NEXT_PUBLIC_GOOGLE_MAPS_KEY` + `GOOGLE_PLACES_KEY` — real map + real hotels.
3. `HIKER_API_KEY` — real Instagram signal in the vibe report.
4. `APIFY_TOKEN` + `APIFY_XHS_ACTOR_ID` — adds Chinese-traveler XHS perspective.
5. `APP_PASSWORD` — only if you're deploying past localhost.

---

## Project layout

```
app/
  page.tsx                 → renders <FlipbookApp />
  layout.tsx               → root layout, fonts, global CSS
  login/                   → password gate UI
  api/
    search/route.ts        → POST: Google Places Text Search → HotelPlace[]
    vibe/route.ts          → GET (SSE): HikerAPI + Apify + GPT-4o pipeline
    auth/route.ts          → POST: password → vibe_scout_auth cookie
components/
  FlipbookApp.tsx          → top-level state machine (screen, hotels, selection)
  BookCover.tsx            → "cover" screen (city entry)
  BookOpen.tsx             → "map" / "map-results" book layout
  IllustratedMap.tsx       → CSS illustrated map + pins
  HotelRankingList.tsx     → right-page ranked list
  HotelFlipbook.tsx        → full-screen editorial flipbook (3 spreads)
  HotelDetailPage.tsx      → alt detail view (legacy/back-compat)
  CategoryIcons.tsx        → SVG icons per hotel category
  BookmarkButton.tsx       → localStorage bookmark toggle
  PriceTrendBars.tsx       → mini price chart
  mock-data.ts             → 10 fallback hotels
hooks/
  useBookmarks.ts          → localStorage bookmark hook
lib/
  hiker-api.ts             → Instagram client
  apify-xhs.ts             → XHS client
  openai-vibe.ts           → GPT-4o vibe synthesis
  mock-fallback.ts         → mock data shims
data/                      → reserved for M1 SQLite price store
public/                    → fonts, illustrations, icons
```

---

## Working on this codebase

- Read [`AGENTS.md`](./AGENTS.md) before touching `app/`-layer or routing code — Next.js 16 has real breaking changes.
- Read [`ENGINEERING_DESIGN.md`](./ENGINEERING_DESIGN.md) for the screen state machine, API contracts, and Phase 2 (`/api/scout`) spec.
- Update [`PLAN.md`](./PLAN.md) when you ship a milestone or change scope.
- Don't introduce a test framework or CI piecemeal — coordinate via `PLAN.md` so the choice is consistent.
