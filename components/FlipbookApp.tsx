'use client'

import { useState } from 'react'
import BookCover from './BookCover'
import BookOpen from './BookOpen'
import HotelFlipbook from './HotelFlipbook'
import { MockHotel, MOCK_HOTELS } from './mock-data'

export type AppScreen = 'cover' | 'map' | 'map-results' | 'flipbook'

export interface AppState {
  screen: AppScreen
  city: string
  allHotels: MockHotel[]
  vibeQuery: string
  tasteFilters: string[]
  recommendedHotels: MockHotel[]
  currentHotelIndex: number
  selectedHotel: MockHotel | null
  flipbookOrigin: 'map' | 'results'
  isLoading: boolean
}

export default function FlipbookApp() {
  const [state, setState] = useState<AppState>({
    screen: 'cover',
    city: '',
    allHotels: [],
    vibeQuery: '',
    tasteFilters: [],
    recommendedHotels: [],
    currentHotelIndex: -1,
    selectedHotel: null,
    flipbookOrigin: 'map',
    isLoading: false,
  })

  async function handleCitySubmit(city: string) {
    setState(s => ({ ...s, city, screen: 'map', isLoading: true }))
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vibeQuery: '', destination: city, tasteFilters: [] }),
      })
      const data = await res.json()
      // Use real data if we got hotels back, otherwise fall back to mock
      const hotels: MockHotel[] = Array.isArray(data) && data.length > 0 ? data : MOCK_HOTELS
      setState(s => ({ ...s, allHotels: hotels, isLoading: false }))
    } catch {
      setState(s => ({ ...s, allHotels: MOCK_HOTELS, isLoading: false }))
    }
  }

  async function handleScoutSubmit() {
    setState(s => ({ ...s, isLoading: true, screen: 'map-results' }))
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vibeQuery: state.vibeQuery,
          destination: state.city,
          tasteFilters: state.tasteFilters,
        }),
      })
      const data = await res.json()
      const hotels: MockHotel[] = Array.isArray(data) && data.length > 0 ? data : state.allHotels
      const recommended = [...hotels].sort((a, b) => b.stars - a.stars).slice(0, 5)
      setState(s => ({ ...s, allHotels: hotels, recommendedHotels: recommended, isLoading: false }))
    } catch {
      const recommended = [...state.allHotels].sort((a, b) => b.stars - a.stars).slice(0, 5)
      setState(s => ({ ...s, recommendedHotels: recommended, isLoading: false }))
    }
  }

  function handleOpenFlipbook(hotel: MockHotel, origin: 'map' | 'results') {
    setState(s => ({ ...s, selectedHotel: hotel, flipbookOrigin: origin, screen: 'flipbook' }))
  }

  function handleBackFromFlipbook() {
    setState(s => ({
      ...s,
      screen: s.flipbookOrigin === 'results' ? 'map-results' : 'map',
      selectedHotel: null,
    }))
  }

  function handleClearCriteria() {
    setState(s => ({
      ...s,
      screen: 'map',
      recommendedHotels: [],
      vibeQuery: '',
      tasteFilters: [],
    }))
  }

  function handleGoBack() {
    setState(s => {
      if (s.screen === 'map-results') return { ...s, screen: 'map', recommendedHotels: [], vibeQuery: '' }
      return { ...s, screen: 'cover', city: '', allHotels: [], vibeQuery: '' }
    })
  }

  function handlePinClick(hotel: MockHotel, origin: 'map' | 'results') {
    handleOpenFlipbook(hotel, origin)
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {state.screen === 'cover' && (
        <BookCover onSubmit={handleCitySubmit} />
      )}
      {state.screen !== 'cover' && state.screen !== 'flipbook' && (
        <BookOpen
          state={state}
          onScoutSubmit={handleScoutSubmit}
          onVibeQueryChange={(v) => setState(s => ({ ...s, vibeQuery: v }))}
          onToggleFilter={(id) => setState(s => ({
            ...s,
            tasteFilters: s.tasteFilters.includes(id)
              ? s.tasteFilters.filter(f => f !== id)
              : [...s.tasteFilters, id],
          }))}
          onHotelClick={handlePinClick}
          onGoBack={handleGoBack}
          onClearCriteria={handleClearCriteria}
        />
      )}
      {state.screen === 'flipbook' && state.selectedHotel && (
        <HotelFlipbook
          hotel={state.selectedHotel}
          onBack={handleBackFromFlipbook}
        />
      )}
    </div>
  )
}
