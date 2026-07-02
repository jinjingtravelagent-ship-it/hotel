import type { NextRequest } from 'next/server'
import type { VibeStreamEvent } from '@/types'
import { fetchInstagramPosts } from '@/lib/hiker-api'
import { fetchXHSDiaries } from '@/lib/apify-xhs'
import { synthesizeVibe } from '@/lib/openai-vibe'

const encoder = new TextEncoder()

function formatSSE(event: VibeStreamEvent): string {
  return `event: ${event.event}\ndata: ${JSON.stringify(event.data)}\n\n`
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const placeId = searchParams.get('placeId') ?? ''
  const name = searchParams.get('name') ?? 'Unknown Hotel'
  const lat = parseFloat(searchParams.get('lat') ?? '0')
  const lng = parseFloat(searchParams.get('lng') ?? '0')
  const destination = searchParams.get('destination') ?? ''

  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: VibeStreamEvent) => {
        try {
          controller.enqueue(encoder.encode(formatSSE(event)))
        } catch {
          // Controller may already be closed; ignore
        }
      }

      try {
        // 1. Signal that we are fetching Instagram
        send({ event: 'status', data: { phase: 'instagram_fetching' } })

        // 2. Fire Instagram and XHS in parallel
        const instagramPromise = fetchInstagramPosts(name, lat, lng)
        const xhsPromise = fetchXHSDiaries(name)

        const results = await Promise.allSettled([instagramPromise, xhsPromise])

        const instagramResult = results[0]
        const xhsResult = results[1]

        // 3. Send instagram_ready
        let instagramPosts: string[] = []
        let locationId = ''

        if (instagramResult.status === 'fulfilled') {
          instagramPosts = instagramResult.value.posts
          locationId = instagramResult.value.locationId
        } else {
          console.error('[api/vibe] Instagram fetch failed:', instagramResult.reason)
        }

        send({
          event: 'instagram_ready',
          data: { posts: instagramPosts, locationId },
        })

        // 4. Send xhs_ready (or skip if failed)
        let xhsDiaries: string[] = []

        if (xhsResult.status === 'fulfilled') {
          xhsDiaries = xhsResult.value
          send({ event: 'xhs_ready', data: { diaries: xhsDiaries } })
        } else {
          console.error('[api/vibe] XHS fetch failed:', xhsResult.reason)
          // Skip sending xhs_ready if it truly failed (timeout already returns [])
        }

        // 5. Signal LLM synthesis
        send({ event: 'status', data: { phase: 'llm_synthesizing' } })

        // 6. Call GPT-4o
        const vibeResult = await synthesizeVibe(
          name,
          destination || name,
          instagramPosts,
          xhsDiaries
        )

        send({ event: 'vibe_complete', data: vibeResult })

        // 7. Signal done
        send({ event: 'done', data: {} as Record<string, never> })
      } catch (err) {
        console.error('[api/vibe] Stream pipeline error:', err)
        const message = err instanceof Error ? err.message : 'Unknown error'
        send({ event: 'error', data: { message } })
      } finally {
        try {
          controller.close()
        } catch {
          // Already closed
        }
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      // Suppress buffering in nginx/proxies
      'X-Accel-Buffering': 'no',
    },
  })
}
