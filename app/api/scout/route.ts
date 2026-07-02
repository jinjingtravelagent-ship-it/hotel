import type { ScoutRequest } from '@/types'
import { rankHotels } from '@/lib/openai-scout'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ScoutRequest>
    const { vibeQuery = '', destination = '', tasteFilters = [], hotels = [] } = body

    if (hotels.length === 0) {
      return Response.json({ results: [], topStories: [] })
    }

    const scouted = await rankHotels(vibeQuery, destination, tasteFilters, hotels)
    return Response.json(scouted)
  } catch (err) {
    console.error('[api/scout] Unexpected error:', err)
    return Response.json({ results: [], topStories: [] }, { status: 200 })
  }
}
