import OpenAI from 'openai'
import type { ScoutRequest, ScoutResponse, ScoutedHotel, HotelStory } from '@/types'
import { mockScoutResult } from './mock-fallback'

function buildUserPrompt(
  vibeQuery: string,
  destination: string,
  tasteFilters: string[],
  hotels: ScoutRequest['hotels']
): string {
  const hotelLines = hotels
    .map(
      (h, i) =>
        `${i + 1}. placeId="${h.placeId}" | ${h.name} | category: ${h.category} | ${h.stars}★ stars, ${h.googleRating} Google rating | ${h.description}`
    )
    .join('\n')

  return `A traveler is looking for a hotel in ${destination}.

Their vibe description: "${vibeQuery || 'no specific description given — use taste filters and general quality'}"
Taste filters selected: ${tasteFilters.length > 0 ? tasteFilters.join(', ') : 'none'}

Here are ${hotels.length} candidate hotels:
${hotelLines}

Step 1 — Rank ALL ${hotels.length} hotels from best match to worst match for this traveler's vibe.

Step 2 — For ONLY the top 3 hotels from your ranking, write a scout's "vibe story": the kind of honest, specific insider read a well-traveled friend would give, tied directly to what the traveler described.

Return a JSON object with exactly this shape:
{
  "results": [
    { "placeId": "<must exactly match one of the placeIds above>", "matchScore": <0-100 integer>, "matchReason": "<one concise sentence explaining why this hotel does or doesn't fit>" }
  ],
  "topStories": [
    {
      "placeId": "<must be one of the top 3 placeIds from results>",
      "crowd": "<2-3 sentences on who actually stays here and the atmosphere, specific not generic>",
      "timing": "<1-2 sentences on the best time to visit or book, and why>",
      "warnings": "<1-2 sentences of honest caveats — noise, location quirks, anything to know before booking>",
      "verdict": ["<punchy 2-4 word tag>", "<punchy 2-4 word tag>", "<punchy 2-4 word tag>"]
    }
  ]
}

The "results" array must contain exactly ${hotels.length} entries, one per hotel listed above, sorted best match first. Be discerning — scores should meaningfully differentiate hotels, not cluster near the top. The "topStories" array must contain exactly 3 entries, matching the top 3 placeIds in "results".`
}

function isScoutedHotelArray(obj: unknown, expectedIds: Set<string>): obj is ScoutedHotel[] {
  if (!Array.isArray(obj)) return false
  return obj.every((r) => {
    if (typeof r !== 'object' || r === null) return false
    const rec = r as Record<string, unknown>
    return (
      typeof rec.placeId === 'string' &&
      expectedIds.has(rec.placeId) &&
      typeof rec.matchScore === 'number' &&
      typeof rec.matchReason === 'string'
    )
  })
}

function isHotelStoryArray(obj: unknown, expectedIds: Set<string>): obj is HotelStory[] {
  if (!Array.isArray(obj)) return false
  return obj.every((r) => {
    if (typeof r !== 'object' || r === null) return false
    const rec = r as Record<string, unknown>
    return (
      typeof rec.placeId === 'string' &&
      expectedIds.has(rec.placeId) &&
      typeof rec.crowd === 'string' &&
      typeof rec.timing === 'string' &&
      typeof rec.warnings === 'string' &&
      Array.isArray(rec.verdict) &&
      rec.verdict.length === 3 &&
      rec.verdict.every((v) => typeof v === 'string')
    )
  })
}

export async function rankHotels(
  vibeQuery: string,
  destination: string,
  tasteFilters: string[],
  hotels: ScoutRequest['hotels']
): Promise<ScoutResponse> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey || apiKey === '' || apiKey === 'placeholder') {
    console.warn('[openai-scout] OPENAI_API_KEY not set — using mock scout ranking')
    return mockScoutResult(hotels)
  }

  const expectedIds = new Set(hotels.map((h) => h.placeId))

  try {
    const client = new OpenAI({ apiKey })

    const completion = await client.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a well-traveled, design-literate hotel scout. You rank hotels precisely against a traveler\'s stated vibe, never generically, and write vivid, specific vibe reports for your top picks. Always return valid JSON matching the requested shape exactly.',
        },
        {
          role: 'user',
          content: buildUserPrompt(vibeQuery, destination, tasteFilters, hotels),
        },
      ],
    })

    const raw = completion.choices[0]?.message?.content ?? ''
    const parsed = JSON.parse(raw) as { results?: unknown; topStories?: unknown }

    if (!isScoutedHotelArray(parsed.results, expectedIds)) {
      console.warn('[openai-scout] Response did not match expected shape — using mock ranking')
      return mockScoutResult(hotels)
    }

    const results = [...parsed.results].sort((a, b) => b.matchScore - a.matchScore)
    const topIds = new Set(results.slice(0, 3).map((r) => r.placeId))
    const topStories = isHotelStoryArray(parsed.topStories, topIds) ? parsed.topStories : []

    return { results, topStories }
  } catch (err) {
    console.error('[openai-scout] Error calling OpenAI:', err)
    return mockScoutResult(hotels)
  }
}
