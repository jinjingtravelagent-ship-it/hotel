import { createHmac } from 'crypto'
import { cookies } from 'next/headers'

const COOKIE_NAME = 'vibe_scout_auth'
const THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60

function computeToken(password: string): string {
  return createHmac('sha256', password).update(password).digest('hex')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { password } = body as { password?: string }

    const appPassword = process.env.APP_PASSWORD ?? ''

    if (!password || password !== appPassword) {
      return new Response(JSON.stringify({ error: 'Invalid password' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const token = computeToken(appPassword)
    const cookieStore = await cookies()

    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: THIRTY_DAYS_SECONDS,
      path: '/',
    })

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('[api/auth] Error:', err)
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
