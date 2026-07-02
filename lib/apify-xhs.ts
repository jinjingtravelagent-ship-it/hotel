import { ApifyClient } from 'apify-client'
import { MOCK_XHS_DIARIES } from './mock-fallback'

const XHS_TIMEOUT_MS = 25_000

export async function fetchXHSDiaries(hotelName: string): Promise<string[]> {
  const token = process.env.APIFY_TOKEN
  const actorId = process.env.APIFY_XHS_ACTOR_ID

  if (!token || token === '' || token === 'placeholder') {
    console.warn('[apify-xhs] APIFY_TOKEN not set — using mock XHS diaries')
    return MOCK_XHS_DIARIES
  }

  if (!actorId || actorId === '' || actorId === 'placeholder') {
    console.warn('[apify-xhs] APIFY_XHS_ACTOR_ID not set — using mock XHS diaries')
    return MOCK_XHS_DIARIES
  }

  const run = async (): Promise<string[]> => {
    try {
      const client = new ApifyClient({ token })
      const runResult = await client.actor(actorId).call({
        searchQuery: hotelName,
        maxItems: 10,
      })

      const { items } = await client
        .dataset(runResult.defaultDatasetId)
        .listItems()

      const diaries: string[] = items
        .map((item: unknown) => {
          if (typeof item !== 'object' || item === null) return null
          const record = item as Record<string, unknown>
          return (
            (record.text as string) ??
            (record.content as string) ??
            null
          )
        })
        .filter(
          (d): d is string => typeof d === 'string' && d.trim().length > 0
        )

      return diaries
    } catch (err) {
      console.error('[apify-xhs] Error fetching XHS diaries:', err)
      return []
    }
  }

  const timeout = new Promise<string[]>((resolve) => {
    setTimeout(() => {
      console.warn('[apify-xhs] Timed out after 25s — returning empty array')
      resolve([])
    }, XHS_TIMEOUT_MS)
  })

  return Promise.race([run(), timeout])
}
