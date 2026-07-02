import type { SearchRequest } from '@/types'
import { MockHotel, HotelCategory, MOCK_HOTELS } from '@/components/mock-data'

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=60',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=60',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=60',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&q=60',
]

interface PlacesApiPhoto {
  name: string
}

interface PlacesApiPlace {
  id?: string
  displayName?: { text?: string }
  formattedAddress?: string
  location?: { latitude?: number; longitude?: number }
  photos?: PlacesApiPhoto[]
  rating?: number
  userRatingCount?: number
  types?: string[]
  editorialSummary?: { text?: string }
  priceLevel?: string
}

interface PlacesApiResponse {
  places?: PlacesApiPlace[]
}

function inferCategory(types: string[], name: string, priceLevel?: string): HotelCategory {
  const n = name.toLowerCase()
  const t = types.join(' ')

  // Budget / hostel
  if (n.includes('hostel') || n.includes('backpack') || n.includes('pod') || n.includes('capsule') || t.includes('hostel')) return 'budget'

  // Ryokan / traditional
  if (n.includes('ryokan') || n.includes('onsen') || n.includes('machiya') || n.includes('minshuku') ||
      n.includes('onyado') || n.includes('kanaya') || n.includes('nishiyama') || t.includes('japanese_inn')) return 'ryokan'

  // Wellness / spa / resort
  if (n.includes('spa') || n.includes('wellness') || n.includes('resort') || n.includes('retreat') ||
      n.includes('thermal') || t.includes('spa')) return 'wellness'

  // Luxury brands
  if (n.includes('ritz') || n.includes('four seasons') || n.includes('aman') || n.includes('peninsula') ||
      n.includes('mandarin') || n.includes('bulgari') || n.includes('fairmont') || n.includes('raffles') ||
      n.includes('belmond') || n.includes('waldorf') || n.includes('st. regis') || n.includes('st regis') ||
      n.includes('luxury') || n.includes('palace') || n.includes('grand') || n.includes('imperial') ||
      priceLevel === 'PRICE_LEVEL_VERY_EXPENSIVE') return 'luxury'

  // Modern / large chain
  if (n.includes('marriott') || n.includes('hilton') || n.includes('hyatt') || n.includes('westin') ||
      n.includes('sheraton') || n.includes('intercontinental') || n.includes('crowne') || n.includes('novotel') ||
      n.includes('ibis') || n.includes('holiday inn') || n.includes('courtyard') || n.includes('hampton') ||
      n.includes('tower') || n.includes('plaza') || n.includes('centre') || n.includes('center') ||
      n.includes('regency') || n.includes('radisson')) return 'modern'

  // Design / art / boutique-design
  if (n.includes('boutique') || n.includes('design') || n.includes('art') || n.includes('ace hotel') ||
      n.includes('edition') || n.includes('kimpton') || n.includes('soho') || n.includes('w hotel') ||
      n.includes('proper') || n.includes('luma') || n.includes('moxy') || n.includes('autograph')) return 'design'

  // Default — treat smaller/local hotels as boutique
  return 'boutique'
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SearchRequest>
    const { vibeQuery = '', destination = '', tasteFilters = [] } = body
    const city = destination

    const apiKey = process.env.GOOGLE_PLACES_KEY

    if (!apiKey || apiKey === '' || apiKey === 'placeholder') {
      console.warn('[api/search] GOOGLE_PLACES_KEY not set — returning mock hotels')
      return Response.json(MOCK_HOTELS)
    }

    // For initial city load (no vibe query), just search for all hotels in the city
    // For filtered search (with vibe query), include the vibe terms
    const baseQuery = vibeQuery && vibeQuery !== 'hotel'
      ? `${vibeQuery} ${tasteFilters.join(' ')} hotel in ${city}`.trim()
      : `hotels in ${city}`

    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'places.id,places.displayName,places.formattedAddress,places.location,places.photos,places.rating,places.userRatingCount,places.types,places.editorialSummary,places.priceLevel',
      },
      body: JSON.stringify({
        textQuery: baseQuery,
        maxResultCount: 20,
        languageCode: 'en',
      }),
    })

    if (!res.ok) {
      console.error('[api/search] Google Places API error:', res.status, await res.text())
      return Response.json(MOCK_HOTELS)
    }

    const data: PlacesApiResponse = await res.json()
    const rawPlaces = data.places ?? []

    if (rawPlaces.length === 0) {
      return Response.json(MOCK_HOTELS)
    }

    const hotels: MockHotel[] = rawPlaces.map((result) => {
      const stars = result.rating ?? 4.2
      const googleRating = result.rating ?? 4.2
      const bookingRating = result.rating ? Math.min(10, result.rating * 2) : 8.4

      const photoRef = result.photos?.[0]?.name
      const coverImage = photoRef
        ? `https://places.googleapis.com/v1/${photoRef}/media?maxWidthPx=600&key=${apiKey}`
        : 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=60'

      const images = Array.from({ length: 4 }, (_, i) => {
        const ref = result.photos?.[i]?.name
        return ref
          ? `https://places.googleapis.com/v1/${ref}/media?maxWidthPx=500&key=${apiKey}`
          : FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]
      }) as [string, string, string, string]

      const name = result.displayName?.text ?? 'Unknown Hotel'
      const priceLevel = result.priceLevel
      const category = inferCategory(result.types ?? [], name, priceLevel)

      // Map Google priceLevel to estimated nightly price ranges
      const priceLevelMap: Record<string, number> = {
        'PRICE_LEVEL_INEXPENSIVE': 80,
        'PRICE_LEVEL_MODERATE': 180,
        'PRICE_LEVEL_EXPENSIVE': 350,
        'PRICE_LEVEL_VERY_EXPENSIVE': 600,
      }
      const estimatedPrice = priceLevelMap[priceLevel ?? ''] ?? Math.round((result.rating ?? 4) * 60)

      const hotel: MockHotel = {
        placeId: result.id ?? crypto.randomUUID(),
        name,
        location: result.formattedAddress ?? city,
        category,
        lat: result.location?.latitude,
        lng: result.location?.longitude,
        stars,
        googleRating,
        bookingRating,
        coverImage,
        matchReason: result.editorialSummary?.text ?? `A highly-rated hotel in ${city}.`,
        experience: result.editorialSummary?.text ?? `Experience the best of ${city}.`,
        description: `${result.editorialSummary?.text ?? 'A wonderful stay in the heart of the city'}. Rated ${stars}/5 by ${result.userRatingCount ?? 'many'} guests. A perfect base for exploring ${city}.`,
        images,
        vibe: {
          crowd: 'Social data coming soon — scout this hotel to get the full vibe report.',
          timing: 'Best times and atmosphere details available after scouting.',
          warnings: 'Full guest insights available after running the vibe scout.',
          verdict: ['Awaiting', 'Scout', 'Data'] as [string, string, string],
        },
        prices: [
          { season: '🌸 Spring', cost: Math.round(estimatedPrice * 1.15), peak: true  },
          { season: '🌿 Summer', cost: Math.round(estimatedPrice * 0.85), peak: false },
          { season: '🍁 Autumn', cost: Math.round(estimatedPrice * 1.10), peak: true  },
          { season: '❄️ Winter', cost: Math.round(estimatedPrice * 0.80), peak: false },
        ],
      }

      return hotel
    })

    return Response.json(hotels)
  } catch (err) {
    console.error('[api/search] Unexpected error:', err)
    return Response.json(MOCK_HOTELS)
  }
}
