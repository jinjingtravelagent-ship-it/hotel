import { MOCK_INSTAGRAM_POSTS } from './mock-fallback'

export interface HikerApiResult {
  posts: string[]
  locationId: string
}

export async function fetchInstagramPosts(
  name: string,
  lat: number,
  lng: number
): Promise<HikerApiResult> {
  const apiKey = process.env.HIKER_API_KEY

  if (!apiKey || apiKey === '' || apiKey === 'placeholder') {
    console.warn('[hiker-api] HIKER_API_KEY not set — using mock Instagram posts')
    return { posts: MOCK_INSTAGRAM_POSTS, locationId: 'mock-location-id' }
  }

  try {
    // Step 1: search for location
    const searchUrl = `https://api.hikerapi.com/v2/location/search?lat=${lat}&lng=${lng}&name=${encodeURIComponent(name)}`
    const searchRes = await fetch(searchUrl, {
      headers: { 'x-access-key': apiKey },
    })

    if (!searchRes.ok) {
      console.warn('[hiker-api] Location search failed:', searchRes.status)
      return { posts: [], locationId: '' }
    }

    const searchData = await searchRes.json()
    const locationId: string =
      searchData?.location_id ??
      searchData?.data?.location_id ??
      searchData?.[0]?.location_id ??
      ''

    if (!locationId) {
      console.warn('[hiker-api] No location_id found in response')
      return { posts: [], locationId: '' }
    }

    // Step 2: fetch recent media
    const mediaUrl = `https://api.hikerapi.com/v2/location/medias/recent?location_id=${locationId}&count=20`
    const mediaRes = await fetch(mediaUrl, {
      headers: { 'x-access-key': apiKey },
    })

    if (!mediaRes.ok) {
      console.warn('[hiker-api] Media fetch failed:', mediaRes.status)
      return { posts: [], locationId }
    }

    const mediaData = await mediaRes.json()
    const items: unknown[] = mediaData?.items ?? mediaData?.data ?? []

    const posts: string[] = items
      .map((item: unknown) => {
        if (typeof item !== 'object' || item === null) return null
        const record = item as Record<string, unknown>
        return (
          (record.caption as string) ??
          (record.text as string) ??
          null
        )
      })
      .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)

    return { posts, locationId }
  } catch (err) {
    console.error('[hiker-api] Unexpected error:', err)
    return { posts: [], locationId: '' }
  }
}
