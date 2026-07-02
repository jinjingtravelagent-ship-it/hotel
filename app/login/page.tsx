'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.push('/')
      } else {
        setError('Wrong password')
      }
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-[2.5rem] border-4 border-[#2C3E35] bg-white p-10 shadow-sm">
        <h1 className="text-2xl font-semibold text-[#2C3E35] mb-2 text-center">
          Vibe &amp; Deal Travel Scout
        </h1>
        <p className="text-sm text-[#2C3E35]/60 text-center mb-8">
          Enter your access password to continue
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-full border-2 border-[#2C3E35]/30 bg-[#FDFBF7] text-[#2C3E35] placeholder:text-[#2C3E35]/40 focus:outline-none focus:border-[#2C3E35] transition"
            required
            autoFocus
          />

          {error && (
            <p className="text-rose-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Checking…' : 'Enter the Scout →'}
          </button>
        </form>
      </div>
    </div>
  )
}
