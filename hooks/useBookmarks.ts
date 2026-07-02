'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'vibe_scout_bookmarks'

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setBookmarks(JSON.parse(stored))
      }
    } catch {
      // ignore
    }
  }, [])

  const toggle = useCallback((placeId: string) => {
    setBookmarks(prev => {
      const next = prev.includes(placeId)
        ? prev.filter(id => id !== placeId)
        : [...prev, placeId]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }, [])

  const isBookmarked = useCallback(
    (placeId: string) => bookmarks.includes(placeId),
    [bookmarks]
  )

  return { bookmarks, toggle, isBookmarked }
}
