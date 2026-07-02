# Engineering Design Document
## Vibe & Deal Travel Scout
**Version:** 2.1 — MVP As-Built + Phase 2 Scout Pipeline Spec
**Date:** June 20, 2026
**Status:** Phase 1 UI + Google Maps Integration Complete. Phase 2 (AI Scout Pipeline) Specced — Implementation Pending

---

## 1. Product Summary

A single-user, local-first travel intelligence tool. The user enters a city, explores hotels on a cute illustrated Ghibli-style map, describes their ideal stay, and receives AI-ranked recommendations with social media vibe analysis. Each hotel opens as a full-screen editorial infographic (Flipbook-app style) with connector lines, annotated callout boxes, and 3 spreads of detail.

---

## 2. Current Architecture (As-Built)

```
Browser (React / Next.js 16, App Router)
        │  localhost:3000
        ▼
Next.js API Routes (server-side, secrets in .env.local)
   ├── /api/search    Google Places Text Search → HotelPlace[]
   ├── /api/vibe      SSE stream: HikerAPI + Apify + GPT-4o
   └── /api/auth      Password gate cookie (NFR-3)

External Services (keys needed in .env.local):
   ├── Google Places API        GOOGLE_PLACES_KEY
   ├── HikerAPI (Instagram)     HIKER_API_KEY
   ├── Apify Cloud (XHS)        APIFY_TOKEN + APIFY_XHS_ACTOR_ID
   └── OpenAI GPT-4o            OPENAI_API_KEY

Local fallback: MOCK_HOTELS (10 hotels) used when keys not set
```

---

## 3. Tech Stack (As-Built)

| Layer | Choice | Status |
|---|---|---|
| Framework | Next.js 16.2 (App Router, Turbopack) | ✅ Running |
| Styling | Tailwind CSS v4 + inline styles | ✅ |
| Package manager | pnpm 10 | ✅ |
| Runtime | Node 20 LTS, localhost:3000 | ✅ |
| Map | CSS illustrated map (placeholder) | ✅ Mock |
| Map (real) | `@react-google-maps/api` | ⏳ Needs key |
| LLM | OpenAI GPT-4o (`openai` SDK) | ⏳ Needs key |
| Instagram | HikerAPI REST | ⏳ Needs key |
| XHS | Apify JS Client (`apify-client`) | ⏳ Needs key |
| Bookmarks | Browser `localStorage` | ✅ |
| M1 storage | `better-sqlite3` (SQLite) | 📋 Not started |
| M1 cron | `node-cron` | 📋 Not started |

---

## 4. Font System

| Font | Usage | Feel |
|---|---|---|
| **Playfair Display** (Black 900) | Hotel names, page titles, section headers | Editorial, heavy serif — "Carcassonne" style |
| **Fraunces** (italic, serif) | Book cover title, ranking list headers, map header | Storybook, elegant |
| **Oswald** (Bold) | Callout labels, button text, UI labels | Condensed bold sans |
| **Nunito** (rounded) | Body text, descriptions, paragraphs | Friendly, soft |
| **Caveat** (handwritten) | Small labels, metadata, "sweep clean", taste filters | Journal, Ghibli |
| **Space Mono** (monospace) | Prices, ratings, counters, page numbers | Editorial print |

---

## 5. Design System

### Color Tokens
```css
--base:   #FFF5F0   warm parchment
--ink:    #2A3F35   deep forest green
--rose:   #FFAA8A   peach-pink accent
--sage:   #5A8F6A   leaf green
--gold:   #E8C84A   Ghibli golden
--sky:    #FFD9C8   warm sky
--bark:   #D4845A   terracotta
```

### Reusable CSS Classes
```css
.ghibli-box     — cream bg, 2px solid #1a1a1a, 14px radius, 4px offset shadow
.ghibli-shimmer — animated peach gradient (loading state)
.animate-float  — gentle 4s float animation
.animate-twinkle — sparkle pulse
.font-oswald    — Oswald sans
.font-mono      — Space Mono
.font-hand      — Caveat cursive
```

### Hotel Category System
| Category | Icon | Color | SVG Shape |
|---|---|---|---|
| Design | Custom SVG palette | `#9B7EC8` purple | Diamond |
| Ryokan | Custom SVG torii gate | `#C4403C` vermillion | Pentagon |
| Boutique | Custom SVG cottage | `#D4845A` terracotta | Hexagon |
| Modern | Custom SVG tower | `#5A8F6A` sage | Shield |
| Wellness | Custom SVG onsen | `#2A8B60` deep green | Leaf |
| Luxury | Custom SVG crown | `#C4A000` gold | Star |
| Budget | Custom SVG backpack | `#6B8FBF` blue | Circle |

---

## 6. App State Machine

```typescript
type AppScreen = 'cover' | 'map' | 'map-results' | 'flipbook'

interface AppState {
  screen: AppScreen
  city: string
  allHotels: MockHotel[]          // Google Places results (all hotels)
  vibeQuery: string
  tasteFilters: string[]
  recommendedHotels: MockHotel[]  // Top 5 after AI filtering
  currentHotelIndex: number
  selectedHotel: MockHotel | null
  flipbookOrigin: 'map' | 'results'  // where "← Back" returns to
  isLoading: boolean
}
```

### Screen Transitions
```
cover ──[enter city]──→ map
  map ──[click 🔍 → submit]──→ map-results
  map ──[🏠 Go Back]──→ cover
  map-results ──[click pin or list row]──→ flipbook (origin: results)
  map ──[click faded pin]──→ flipbook (origin: map)
  flipbook ──[← Back]──→ map OR map-results (based on origin)
  map-results ──[🏠 Go Back]──→ map
  map-results ──[🧹 sweep clean]──→ map
```

---

## 7. Component Tree

```
app/page.tsx
└── FlipbookApp          ← state machine, all handlers

    ├── BookCover        ← city entry (screen: cover)
    │   └── Fraunces italic title, city input, "Open the Book ✦"

    ├── BookOpen         ← open book layout (screen: map | map-results)
    │   ├── LeftPage     ← always the map side
    │   │   ├── 🧭 Scouting header (ghibli style)
    │   │   ├── 🏠 Go Back button (top-right, red)
    │   │   └── IllustratedMap
    │   │       ├── CSS illustrated city (cream, roads, parks, water)
    │   │       ├── Category legend (bottom-left)
    │   │       └── Hotel pins
    │   │           ├── All hotels: faded 40%, small, click → flipbook(map)
    │   │           └── Recommended: full opacity, rank badge ①②③, hover card
    │   │
    │   ├── Spine (forest green, gold accent, map-results only)
    │   │
    │   ├── RightPage (map-results only)
    │   │   ├── Loading shimmer state
    │   │   └── HotelRankingList
    │   │       ├── ghibli-box: "✦ Scout's Top Picks for {city}"
    │   │       ├── 🧹 sweep clean button
    │   │       └── 10 ranked rows (color-coded left border)
    │   │           rank + SVG icon + name + ★ Google Booking ratings
    │   │           3-sentence emoji description
    │   │           "Read Story →" button
    │   │
    │   └── Floating 🔍 button (map-only mode, bottom-right)
    │       └── Input overlay (75% width floating box, centered)
    │           ├── Vibe textarea
    │           ├── Taste filter chips
    │           └── "Scout this City ✦" button

    └── HotelFlipbook    ← full-screen overlay (screen: flipbook)
        ├── Flipbook-app editorial style
        ├── Photo: saturate(0.25) sketch treatment
        ├── SVG connector lines (animated draw-in, dark solid)
        ├── Callout boxes (ghibli-box, Oswald labels, Space Mono body)
        ├── 3 spreads:
        │   ├── Spread 1: Hero photo + What's Special / Crowd / Timing / Verdict
        │   ├── Spread 2: Vibe photo + Warnings / Location / Ratings / Category
        │   └── Spread 3: Detail photo + 2×2 gallery + Price / Facilities / Actions
        ├── 3D rotateY page-flip animation between spreads
        └── ← Back button (returns to origin screen)
```

---

## 8. API Routes

### `POST /api/search`
Google Places Text Search → returns `HotelPlace[]`
- Falls back to `MOCK_HOTELS` when `GOOGLE_PLACES_KEY` not set
- Query: `{vibeQuery} {tasteFilters} hotel in {destination}`

### `GET /api/vibe?placeId&name&lat&lng`
SSE stream — progressive render pipeline:
```
1. status: instagram_fetching
2. instagram_ready  ← HikerAPI: geo → location ID → 20 captions
3. status: xhs_fetching
4. xhs_ready        ← Apify: hotel name → 10 XHS diaries (25s timeout)
5. status: llm_synthesizing
6. vibe_complete    ← GPT-4o: translate + synthesize → {crowd, timing, warnings, verdict}
7. done
```
XHS fallback: if Apify fails/times out → continue with Instagram only (no-block)
All keys missing → returns mock VibeResult

### `POST /api/auth`
Password gate. Sets `vibe_scout_auth` httpOnly cookie (30 days).
Bypassed in `NODE_ENV=development`.

---

## 9. Mock Data (Current State)

10 hotels in `components/mock-data.ts`:
- All fields: `placeId, name, location, category, stars, googleRating, bookingRating, coverImage, matchReason, experience, description (3 sentences), images[4], vibe{crowd,timing,warnings,verdict}, prices[4]`
- Categories: design, ryokan, boutique, modern, wellness, luxury, budget
- Used as fallback when API keys not configured

---

## 10. Environment Variables

```bash
# .env.local
NEXT_PUBLIC_GOOGLE_MAPS_KEY=   # Maps JS SDK (browser-safe, domain-restricted)
GOOGLE_PLACES_KEY=             # Places API (server-side only)
HIKER_API_KEY=                 # Instagram scraping
APIFY_TOKEN=                   # XHS scraping
APIFY_XHS_ACTOR_ID=            # Specific Apify actor ID
OPENAI_API_KEY=                # GPT-4o synthesis
APP_PASSWORD=                  # Access gate (dev mode bypasses this)
```

---

## 11. Local Development

```bash
cd ~/repo
pnpm dev        # starts at localhost:3000
pnpm build      # TypeScript + production build check
```

No API keys needed to run — all external calls fall back gracefully to mock data.

---

## 12. Build Status

| Component | Status |
|---|---|
| Book cover (city entry) | ✅ Complete |
| Full-width illustrated map | ✅ Complete |
| Hotel pins with Ghibli SVG category icons | ✅ Complete |
| Hover card with photo | ✅ Complete |
| Ranking badges on recommended pins | ✅ Complete |
| 🔍 floating search button + input overlay | ✅ Complete |
| Map + ranking list split view | ✅ Complete |
| Hotel ranking list with ratings | ✅ Complete |
| Flipbook-app editorial hotel story (3 spreads) | ✅ Complete |
| SVG connector lines with draw animation | ✅ Complete |
| 3D page-flip between spreads | ✅ Complete |
| Origin-aware ← Back navigation | ✅ Complete |
| `/api/search` route (Google Places) | ✅ Built, needs key |
| `/api/vibe` SSE stream (HikerAPI + Apify + GPT-4o) | ✅ Built, needs keys |
| `/api/auth` password gate | ✅ Built |
| Real Google Maps (styled) | ⏳ Needs `NEXT_PUBLIC_GOOGLE_MAPS_KEY` |
| Real hotel data from Places API | ⏳ Needs `GOOGLE_PLACES_KEY` |
| Instagram vibe data | ⏳ Needs `HIKER_API_KEY` |
| XHS diary data | ⏳ Needs `APIFY_TOKEN` + actor ID |
| GPT-4o synthesis | ⏳ Needs `OPENAI_API_KEY` |
| M1: Price tracking + cron | 📋 Not started |
| M1: Telegram notifications | 📋 Not started |

---

## 13. Phase 2 — AI Scout Pipeline (Specced, Implementation Tomorrow)

### Overview
When the user clicks 🔍 and submits a vibe description, a single AI agent call ranks the 20 Google hotels down to the **top 3 recommendations** with AI-generated story content for each. Instagram photos and XHS posts are loaded **on demand** — not during the filtering phase.

---

### New API Route: `POST /api/scout`

**Input:**
```typescript
{
  vibeQuery: string        // user's description ("quiet garden boutique hotel with vinyl records")
  city: string             // "Kyoto, Japan"
  hotels: MockHotel[]      // the 20 hotels already on the map
  tasteFilters: string[]   // active taste chips
}
```

**Processing (single GPT-4o call):**
1. Build a prompt with all 20 hotel names + descriptions + ratings
2. Include the user's vibe description and taste filters
3. Ask GPT-4o to:
   - Rank the top 3 that best match
   - Return a match score (0–100) for each
   - Generate story content for each using the standard template

**Output (streamed via SSE):**
```typescript
{
  rank: 1 | 2 | 3
  placeId: string
  matchScore: number        // 0–100, shown on ranking list
  matchReason: string       // "Vinyl turntables + quiet courtyard = exactly your vibe"
  crowd: string
  timing: string
  warnings: string
  verdict: [string, string, string]
}
```

**Stored in-memory** (React `useRef<Map<string, HotelStory>>`) keyed by `placeId`.
Second click on same hotel = instant load from cache, no API call.

---

### Story Page — Lazy Social Loading

#### Instagram Photos (on story open)
- Triggered **when user opens the hotel story page** (not during scout)
- Calls HikerAPI: hotel name + lat/lng → Instagram Location ID → top 12 photos
- Photos replace placeholder shimmer in Spread 3 photo grid
- Cached per `placeId` in session

#### XHS Posts (on demand tab)
- Story page has a **"小红书 XHS Posts"** tab/section
- Only triggers Apify when the user **clicks that tab**
- Calls Apify XHS actor with `"{hotel name} {city}"` as query
- Returns top 10 diary entries (Chinese text + translated by GPT-4o inline)
- Cached per `placeId` in session

---

### Comparison Feature (on demand)

- User can select 2–3 hotels from the ranked list (checkbox or long-press)
- A **"Compare →"** button appears
- Triggers a GPT-4o call: given the stories for the selected hotels, generate a structured comparison
- Output format: side-by-side table (crowd / timing / value / vibe match)
- Displayed as an overlay or new story spread

---

### In-Memory Cache Structure

```typescript
// Lives in FlipbookApp as a useRef (survives re-renders, cleared on page refresh)
interface HotelStory {
  matchScore: number
  matchReason: string
  crowd: string
  timing: string
  warnings: string
  verdict: [string, string, string]
  instagramPhotos?: string[]      // loaded lazily on story open
  xhsPosts?: XHSPost[]           // loaded lazily on XHS tab click
  generatedAt: number             // timestamp for cache TTL (1 hour)
}

const storyCache = useRef<Map<string, HotelStory>>(new Map())
```

---

### Updated Build Status

| Component | Status |
|---|---|
| Book cover with Ghibli illustrations | ✅ Complete |
| Google Maps Autocomplete (city input) | ✅ Complete |
| Real Google Maps (Ghibli watercolor style) | ✅ Complete — key configured |
| Real hotel data from Places API (20 hotels) | ✅ Complete — key configured |
| Hotel pins with Ghibli SVG category icons | ✅ Complete |
| Hover card (photo + name + price) | ✅ Complete |
| Ranking badges ①②③ on recommended pins | ✅ Complete |
| 🔍 floating search → input overlay (75% map) | ✅ Complete |
| Map + ranking list split view | ✅ Complete |
| Flipbook-app editorial hotel story (3 spreads) | ✅ Complete |
| SVG connector lines with draw animation | ✅ Complete |
| Origin-aware ← Back navigation | ✅ Complete |
| `/api/search` (Google Places, 20 hotels) | ✅ Live |
| `/api/auth` password gate | ✅ Complete |
| **`/api/scout`** — AI ranking + story generation | 📋 Tomorrow |
| **Instagram lazy-load on story open** | 📋 Tomorrow |
| **XHS on-demand tab in story** | 📋 Tomorrow |
| **Comparison feature (select 2–3 + compare)** | 📋 Tomorrow |
| M1: Price tracking + cron + Telegram | 📋 Future |

---

## 14. Next Steps

### Tomorrow — Phase 2 Implementation
1. Build `/api/scout` — single GPT-4o call, ranks 20→3, generates story content
2. Wire scout results to map pins (rankings) + right panel (ranked list)
3. Story page: lazy-load Instagram photos on open
4. Story page: XHS tab that triggers Apify on click
5. Comparison: select mode + GPT-4o comparison report

### Keys Still Needed
- `OPENAI_API_KEY` → `/api/scout` + story generation
- `HIKER_API_KEY` → Instagram lazy photos
- `APIFY_TOKEN` + `APIFY_XHS_ACTOR_ID` → XHS on-demand tab

### Phase M1 (Price Tracking)
- OTA price aggregation via RapidAPI
- Trip registry (SQLite via `better-sqlite3`)
- Daily cron price check (`node-cron`)
- Telegram push notifications when price drops
