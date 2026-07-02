'use client'

import { useState } from 'react'
import LeftPage from './LeftPage'
import HotelRankingList from './HotelRankingList'
import InputPage from './InputPage'
import { AppState } from './FlipbookApp'
import { MockHotel } from './mock-data'

interface BookOpenProps {
  state: AppState
  onScoutSubmit: () => void
  onVibeQueryChange: (v: string) => void
  onToggleFilter: (id: string) => void
  onHotelClick: (hotel: MockHotel, origin: 'map' | 'results') => void
  onGoBack?: () => void
  onClearCriteria?: () => void
}

export default function BookOpen({
  state,
  onScoutSubmit,
  onVibeQueryChange,
  onToggleFilter,
  onHotelClick,
  onGoBack,
  onClearCriteria,
}: BookOpenProps) {
  const [showInputOverlay, setShowInputOverlay] = useState(false)

  const isMapOnly = state.screen === 'map'
  const isMapResults = state.screen === 'map-results'

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        perspective: '2000px',
        position: 'relative',
        zIndex: 1,
        padding: '16px',
      }}
    >
      {/* Book */}
      <div
        style={{
          display: 'flex',
          width: isMapOnly ? 'min(800px, 90vw)' : 'min(1100px, 95vw)',
          height: 'min(720px, 88vh)',
          boxShadow: '0 30px 80px rgba(196,64,60,0.25), 0 10px 30px rgba(196,64,60,0.15), 0 0 0 3px #C4403C',
          borderRadius: isMapOnly ? '12px' : '4px 16px 16px 4px',
          position: 'relative',
          transition: 'width 0.4s ease',
        }}
      >
        {/* Page stack behind left page */}
        <div style={{ position: 'absolute', left: -6, top: 2, bottom: 2, width: isMapOnly ? '100%' : '50%', background: '#F0E0D0', borderRadius: isMapOnly ? '14px' : '6px 0 0 6px', border: '1px solid #c8a882', zIndex: -2 }} />
        <div style={{ position: 'absolute', left: -3, top: 1, bottom: 1, width: isMapOnly ? '100%' : '50%', background: '#F5E8DE', borderRadius: isMapOnly ? '13px' : '5px 0 0 5px', border: '1px solid #d0b090', zIndex: -1 }} />

        {isMapResults && (
          <>
            {/* Page stack behind right page */}
            <div style={{ position: 'absolute', right: -6, top: 2, bottom: 2, width: '50%', background: '#F0E0D0', borderRadius: '0 18px 18px 0', border: '1px solid #c8a882', zIndex: -2 }} />
            <div style={{ position: 'absolute', right: -3, top: 1, bottom: 1, width: '50%', background: '#F5E8DE', borderRadius: '0 17px 17px 0', border: '1px solid #d0b090', zIndex: -1 }} />
          </>
        )}

        {/* Left page — full width in map-only mode */}
        <LeftPage
          allHotels={state.allHotels}
          recommendedHotels={state.recommendedHotels}
          onPinClick={(hotel, origin) => onHotelClick(hotel, origin)}
          city={state.city}
          onGoBack={onGoBack}
          fullWidth={isMapOnly}
        />

        {/* Spine — only in map-results mode */}
        {isMapResults && (
          <div style={{
            width: 28, flexShrink: 0,
            background: 'linear-gradient(to right, #1a2e25, #2A3F35, #1a2e25)',
            boxShadow: '2px 0 8px rgba(0,0,0,0.3), -2px 0 8px rgba(0,0,0,0.3)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <div style={{ width: 2, height: 60, background: 'linear-gradient(to bottom, transparent, rgba(232,200,74,0.4), transparent)' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(232,200,74,0.35)' }} />
            <div style={{ width: 2, height: 60, background: 'linear-gradient(to bottom, transparent, rgba(232,200,74,0.4), transparent)' }} />
          </div>
        )}

        {/* Right page — only in map-results mode */}
        {isMapResults && (
          <div
            style={{
              flex: 1,
              background: '#FFF5F0',
              borderRadius: '0 16px 16px 0',
              border: '2px solid #d4b896',
              borderLeft: 'none',
              boxShadow: 'inset 8px 0 20px rgba(0,0,0,0.04), 6px 0 20px rgba(0,0,0,0.1)',
              backgroundImage: `
                repeating-linear-gradient(
                  transparent,
                  transparent 27px,
                  rgba(42,63,53,0.05) 28px
                )
              `,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {state.isLoading ? (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  padding: '32px 24px',
                }}
              >
                <style>{`
                  @keyframes shimmer {
                    0% { opacity: 0.4; }
                    50% { opacity: 1; }
                    100% { opacity: 0.4; }
                  }
                `}</style>
                <div style={{ animation: 'shimmer 1.6s ease-in-out infinite', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: 22, color: '#2A3F35', marginBottom: 12 }}>
                    ✦ Scouting {state.city || 'your city'}...
                  </div>
                  <div style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: 15, color: 'rgba(42,63,53,0.5)', letterSpacing: '0.05em' }}>
                    Finding the best stays for your vibe
                  </div>
                </div>
                {[80, 60, 70, 50, 65].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      width: `${w}%`,
                      height: 10,
                      borderRadius: 6,
                      background: 'rgba(212,184,150,0.35)',
                      animation: `shimmer ${1.2 + i * 0.15}s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <HotelRankingList
                hotels={state.recommendedHotels}
                city={state.city}
                onHotelSelect={(hotel) => onHotelClick(hotel, 'results')}
                onClearCriteria={onClearCriteria}
              />
            )}
          </div>
        )}

        {/* Floating 🔍 button — only in map-only mode, when overlay is hidden */}
        {isMapOnly && !showInputOverlay && (
          <button
            onClick={() => setShowInputOverlay(true)}
            style={{
              position: 'absolute',
              bottom: 32,
              right: 32,
              zIndex: 50,
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#E8C84A',
              border: '3px solid #2A3F35',
              boxShadow: '4px 4px 0px #2A3F35',
              cursor: 'pointer',
              fontSize: 26,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '6px 6px 0px #2A3F35'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '4px 4px 0px #2A3F35'
            }}
            title="Scout this city"
          >
            🔍
          </button>
        )}

        {/* Input overlay — centered floating box 75% of map */}
        {isMapOnly && showInputOverlay && (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            background: 'rgba(42,63,53,0.25)',
            backdropFilter: 'blur(2px)',
            borderRadius: 12,
            animation: 'fadeOverlay 0.25s ease',
          }}>
            <div style={{
              width: '75%',
              background: 'rgba(255,245,240,0.98)',
              border: '2.5px solid #2A3F35',
              borderRadius: 16,
              padding: '24px 28px 28px',
              boxShadow: '8px 8px 0px rgba(42,63,53,0.2)',
              position: 'relative',
              animation: 'popIn 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            }}>
            <button
              onClick={() => setShowInputOverlay(false)}
              style={{
                position: 'absolute', top: 12, right: 14,
                fontFamily: "'Oswald', sans-serif", fontSize: 13, fontWeight: 600,
                color: '#2A3F35', background: 'none', border: 'none', cursor: 'pointer',
                opacity: 0.5, letterSpacing: '0.05em',
              }}
            >
              ✕ CLOSE
            </button>
            <InputPage
              city={state.city}
              vibeQuery={state.vibeQuery}
              tasteFilters={state.tasteFilters}
              isLoading={state.isLoading}
              onVibeQueryChange={onVibeQueryChange}
              onToggleFilter={onToggleFilter}
              onScout={() => {
                setShowInputOverlay(false)
                onScoutSubmit()
              }}
            />
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeOverlay {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes popIn {
          from { transform: scale(0.88); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
