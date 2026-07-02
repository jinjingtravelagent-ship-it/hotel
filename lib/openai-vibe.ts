import OpenAI from 'openai'
import type { VibeResult } from '@/types'
import { MOCK_VIBE_RESULT } from './mock-fallback'

function buildUserPrompt(
  hotelName: string,
  destination: string,
  instagramPosts: string[],
  xhsDiaries: string[]
): string {
  const instagramSection =
    instagramPosts.length > 0
      ? `INSTAGRAM POSTS (${instagramPosts.length} total):\n${instagramPosts.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
      : 'INSTAGRAM POSTS: No posts available.'

  const xhsSection =
    xhsDiaries.length > 0
      ? `XHS TRAVEL DIARIES (${xhsDiaries.length} total — translate Chinese content to English naturally):\n${xhsDiaries.map((d, i) => `${i + 1}. ${d}`).join('\n')}`
      : 'XHS TRAVEL DIARIES: No diaries available.'

  return `You are scouting the vibe of "${hotelName}" in ${destination}.

${instagramSection}

${xhsSection}

Based on this real visitor data, produce a JSON object with exactly these fields:
{
  "crowd": "1-2 sentence description of the typical guest profile and crowd density",
  "timing": "1-2 sentence advice on best times to visit or check in",
  "warnings": "1-2 sentence honest warnings about drawbacks, noise, or gotchas",
  "verdict": ["one-sentence observation 1", "one-sentence observation 2", "one-sentence observation 3"],
  "sources": {
    "instagram": ${instagramPosts.length},
    "xhs": ${xhsDiaries.length}
  }
}

Be concise and observational. Never promotional. If data is sparse, synthesize from what you know about ${destination} and acknowledge limited data.`
}

function isVibeResult(obj: unknown): obj is VibeResult {
  if (typeof obj !== 'object' || obj === null) return false
  const r = obj as Record<string, unknown>
  return (
    typeof r.crowd === 'string' &&
    typeof r.timing === 'string' &&
    typeof r.warnings === 'string' &&
    Array.isArray(r.verdict) &&
    r.verdict.length === 3 &&
    r.verdict.every((v) => typeof v === 'string') &&
    typeof r.sources === 'object' &&
    r.sources !== null &&
    typeof (r.sources as Record<string, unknown>).instagram === 'number' &&
    typeof (r.sources as Record<string, unknown>).xhs === 'number'
  )
}

export async function synthesizeVibe(
  hotelName: string,
  destination: string,
  instagramPosts: string[],
  xhsDiaries: string[]
): Promise<VibeResult> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey || apiKey === '' || apiKey === 'placeholder') {
    console.warn('[openai-vibe] OPENAI_API_KEY not set — using mock VibeResult')
    return {
      ...MOCK_VIBE_RESULT,
      sources: {
        instagram: instagramPosts.length,
        xhs: xhsDiaries.length,
      },
    }
  }

  try {
    const client = new OpenAI({ apiKey })

    const completion = await client.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a well-traveled, design-literate local friend who scouts hotels with precision. Write in a concise, observational tone — never promotional. When source data is in Chinese, translate naturally into English first.',
        },
        {
          role: 'user',
          content: buildUserPrompt(hotelName, destination, instagramPosts, xhsDiaries),
        },
      ],
    })

    const raw = completion.choices[0]?.message?.content ?? ''
    const parsed = JSON.parse(raw)

    if (!isVibeResult(parsed)) {
      console.warn('[openai-vibe] Response did not match VibeResult shape — using mock')
      return {
        ...MOCK_VIBE_RESULT,
        sources: { instagram: instagramPosts.length, xhs: xhsDiaries.length },
      }
    }

    return parsed
  } catch (err) {
    console.error('[openai-vibe] Error calling OpenAI:', err)
    return {
      ...MOCK_VIBE_RESULT,
      sources: { instagram: instagramPosts.length, xhs: xhsDiaries.length },
    }
  }
}
