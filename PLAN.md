# PLAN — Vibe & Deal Travel Scout

> Living status doc. Update when milestones ship, scope changes, or new work is queued. Pair with [`ENGINEERING_DESIGN.md`](./ENGINEERING_DESIGN.md) (the *what & why*) and [`README.md`](./README.md) (the *how to run*).

**Last updated:** 2026-06-27
**Current phase:** Phase 1 (UI + Google Maps) complete · Phase 2 (AI Scout Pipeline) specced, implementation pending

---

## Milestones

| # | Milestone | Status | Notes |
|---|---|---|---|
| **P1** | UI shell: cover → map → results → flipbook | ✅ Shipped | All 4 screens + origin-aware back nav |
| **P1** | Google Maps + Places integration | ✅ Shipped | Real map renders with Ghibli watercolor style |
| **P1** | `/api/search` (Google Places, 20 hotels) | ✅ Shipped | Mock fallback when key missing |
| **P1** | `/api/vibe` SSE (HikerAPI + Apify + GPT-4o) | ✅ Shipped | Built; needs keys for live data |
| **P1** | `/api/auth` password gate | ✅ Shipped | Bypassed in `NODE_ENV=development` |
| **P1** | Bookmarks (localStorage) | ✅ Shipped | `useBookmarks` hook + button |
| **P2** | `/api/scout` — single-call AI ranking + story | 📋 Next | Spec in `ENGINEERING_DESIGN.md` §13 |
| **P2** | Lazy Instagram photo load on flipbook open | 📋 Next | HikerAPI: name + lat/lng → 12 photos |
| **P2** | XHS on-demand tab in flipbook | 📋 Next | Apify only fires on tab click |
| **P2** | Compare 2–3 hotels (select + GPT-4o report) | 📋 Next | Side-by-side overlay |
| **M1** | Price tracking (RapidAPI OTA aggregation) | 📋 Future | |
| **M1** | Trip registry in SQLite (`better-sqlite3`) | 📋 Future | `data/` dir reserved |
| **M1** | Daily cron price check (`node-cron`) | 📋 Future | |
| **M1** | Telegram push on price drop | 📋 Future | |

Legend: ✅ Shipped · 🟡 In progress · 📋 Queued · ⏸ Blocked · ❌ Dropped

---

## In progress

_None right now — pick the next P2 item below._

---

## Up next — Phase 2 (AI Scout Pipeline)

Reference: [`ENGINEERING_DESIGN.md`](./ENGINEERING_DESIGN.md) §13.

1. **`POST /api/scout`** — single GPT-4o call. Input: 20 Google hotels + vibe query + taste filters. Output (SSE): top 3 with `matchScore`, `matchReason`, `crowd`, `timing`, `warnings`, `verdict`.
2. **Wire results to UI** — ranking badges on map pins, ranked rows in `HotelRankingList`.
3. **In-memory story cache** — `useRef<Map<string, HotelStory>>` in `FlipbookApp`. 1-hour TTL. Re-clicks are instant.
4. **Lazy Instagram photos** — fire HikerAPI when the flipbook opens, replace Spread 3 grid shimmer with real photos. Cache per `placeId` in session.
5. **XHS on-demand tab** — only call Apify when the user clicks the "小红书 XHS Posts" tab. Translate inline with GPT-4o.
6. **Compare feature** — select 2–3 hotels (checkbox / long-press), "Compare →" button, GPT-4o produces structured side-by-side (crowd / timing / value / vibe match).

### Keys still needed before Phase 2 goes live
- `OPENAI_API_KEY` — `/api/scout` + story generation + XHS translation
- `HIKER_API_KEY` — Instagram lazy photo grid
- `APIFY_TOKEN` + `APIFY_XHS_ACTOR_ID` — XHS on-demand tab

---

## Phase M1 — Price tracking (future)

- Pick an OTA aggregator on RapidAPI; confirm rate limits.
- Define `trips` + `price_history` schema in `better-sqlite3`; place DB under `data/`.
- Daily `node-cron` job: for each saved trip, fetch latest price, write to `price_history`, diff against last entry.
- Telegram bot: on threshold drop, push a notification with the new price + link.
- UI surface: a "Watched" tab on the cover or a banner on the flipbook with price-trend bars (`PriceTrendBars.tsx` is already in place — wire it to real data).

---

## Engineering health backlog

These aren't milestones but matter for sustainable iteration. Pull them in opportunistically.

- [ ] **Automated tests.** No framework yet. Proposed: Vitest for `lib/*` and SSE handlers, Playwright for the cover → flipbook smoke flow. Decide once before adding.
- [ ] **CI.** GitHub Actions running `pnpm install`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` on PRs.
- [ ] **Type coverage for API routes.** Shared `types/` between `app/api/**` and components (some `HotelPlace` / `MockHotel` drift to clean up).
- [ ] **Error boundaries.** The SSE pipeline can partially fail (XHS times out, Instagram returns 0); the UI should always render *something* useful.
- [ ] **Loading state polish.** `ghibli-shimmer` is in place but not used consistently across all async surfaces.
- [ ] **Accessibility pass.** Inline-style heavy components need keyboard focus states and ARIA on pins/buttons.
- [ ] **Image caching.** Currently `unoptimized` everywhere — fine for mock + dev, revisit if we ever deploy.
- [ ] **Mock data parity.** Make sure `mock-data.ts` carries every field a future `HotelStory` needs so the no-key dev loop covers Phase 2 too.

---

## Decisions log

Append-only. Capture *why* we picked something so the next contributor (or future-you) doesn't relitigate.

- **2026-06-20** — Local-first, single-user. No auth beyond a password gate; no multi-tenant backend.
- **2026-06-20** — `pnpm` over npm/yarn for lockfile determinism and workspace headroom.
- **2026-06-20** — Tailwind v4 + inline styles. Tailwind for layout primitives; inline styles for the heavily-themed editorial components where reusability is low and visual fidelity is high.
- **2026-06-20** — Mock fallback at every API boundary. Non-negotiable: `pnpm dev` must work with zero keys.
- **2026-06-20** — Phase 2 uses a **single** GPT-4o call to rank 20 → 3 *and* generate story content. Avoids N+1 calls; trades some per-hotel depth for latency + cost.
- **2026-06-20** — Instagram + XHS are **lazy-loaded** in the flipbook, not during ranking. Keeps scout latency bounded and avoids paying for posts users never look at.

---

## How to update this doc

- Move items between sections (Up next → In progress → Shipped) as work moves.
- When you ship a row in the milestone table, flip the status and add a short note (PR link, date, gotchas).
- When scope changes, add a row to **Decisions log** with a date and one-sentence rationale.
- Bump **Last updated** at the top whenever you edit.
