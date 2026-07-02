// Shared types used by both UI and Backend

export interface HotelPlace {
  placeId: string
  name: string
  address: string
  lat: number
  lng: number
  coverPhotoUrl: string | null
  matchReason: string
}

export interface SearchRequest {
  vibeQuery: string
  destination: string
  tasteFilters: string[]
}

export interface VibeResult {
  crowd: string
  timing: string
  warnings: string
  verdict: [string, string, string]
  sources: {
    instagram: number
    xhs: number
  }
}

// SSE stream event shapes
export type VibeStreamEvent =
  | { event: 'status'; data: { phase: VibePhase } }
  | { event: 'instagram_ready'; data: { posts: string[]; locationId: string } }
  | { event: 'xhs_ready'; data: { diaries: string[] } }
  | { event: 'vibe_complete'; data: VibeResult }
  | { event: 'done'; data: Record<string, never> }
  | { event: 'error'; data: { message: string } }

export type VibePhase =
  | 'idle'
  | 'instagram_fetching'
  | 'instagram_ready'
  | 'xhs_fetching'
  | 'xhs_ready'
  | 'llm_synthesizing'
  | 'complete'
  | 'error'

export interface ScoutedHotel {
  placeId: string
  matchScore: number      // 0–100
  matchReason: string     // 1-sentence "why this matches"
}

export interface HotelStory {
  placeId: string
  crowd: string
  timing: string
  warnings: string
  verdict: [string, string, string]
}

export interface ScoutResponse {
  results: ScoutedHotel[]
  topStories: HotelStory[]  // full story template, generated for the top 3 matches only
}

export interface ScoutRequest {
  vibeQuery: string
  destination: string
  tasteFilters: string[]
  hotels: { placeId: string; name: string; description: string; category: string; stars: number; googleRating: number }[]
}

export interface Bookmark {
  placeId: string
  name: string
  lat: number
  lng: number
  savedAt: string
}

// M1 types
export interface TrackedTrip {
  id: string
  placeId: string
  hotelName: string
  checkIn: string
  checkOut: string
  pricePaid: number
  refundable: boolean
  createdAt: string
}

export const TASTE_FILTERS = [
  { id: 'design-forward', label: 'Design-Forward', query: 'design-forward architectural boutique' },
  { id: 'low-crowd', label: 'Low Crowd', query: 'quiet secluded intimate' },
  { id: 'local-culture', label: 'Local Culture', query: 'locally curated authentic neighborhood' },
  { id: 'nature', label: 'Nature & Green', query: 'garden courtyard biophilic nature' },
] as const

export type TasteFilterId = typeof TASTE_FILTERS[number]['id']
