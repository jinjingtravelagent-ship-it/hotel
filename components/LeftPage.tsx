'use client'

import IllustratedMap from './IllustratedMap'
import { MockHotel } from './mock-data'

interface LeftPageProps {
  allHotels: MockHotel[]
  recommendedHotels: MockHotel[]
  onPinClick: (hotel: MockHotel, origin: 'map' | 'results') => void
  city: string
  onGoBack?: () => void
  fullWidth?: boolean
}

export default function LeftPage({ allHotels, recommendedHotels, onPinClick, city, onGoBack, fullWidth }: LeftPageProps) {
  return (
    <div
      style={{
        flex: 1,
        background: '#FFF5F0',
        borderRadius: fullWidth ? '12px' : '4px 0 0 4px',
        border: '2px solid #d4b896',
        borderRight: fullWidth ? '2px solid #d4b896' : 'none',
        boxShadow: 'inset -8px 0 20px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Header strip */}
      <div style={{ padding: '10px 16px 8px', borderBottom: '1px dashed rgba(255,170,138,0.3)', flexShrink: 0 }}>
        <h2 style={{
          fontFamily: "'Fraunces', serif",
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 18,
          color: '#2A3F35',
          lineHeight: 1.2,
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          🧭 Scouting: {city || 'Kyoto, Japan'}
        </h2>
      </div>

      {/* Map area */}
      <div
        style={{
          flex: 1,
          margin: 12,
          marginTop: 8,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Go Back button — floats top-right of the map */}
        {onGoBack && (
          <button
            onClick={onGoBack}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              zIndex: 40,
              fontFamily: "'Caveat', cursive",
              fontSize: 15,
              fontWeight: 700,
              color: '#FFF5F0',
              background: '#C4403C',
              border: '2.5px solid #2A3F35',
              borderRadius: 20,
              padding: '5px 14px',
              cursor: 'pointer',
              boxShadow: '3px 3px 0px #2A3F35',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translate(-2px, -2px)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '5px 5px 0px #2A3F35'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'none'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '3px 3px 0px #2A3F35'
            }}
          >
            🏠 Go Back
          </button>
        )}

        {/* City label top-left */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            zIndex: 30,
            background: '#2A3F35',
            color: '#FFF5F0',
            fontSize: 13,
            paddingLeft: 12,
            paddingRight: 12,
            paddingTop: 4,
            paddingBottom: 4,
            borderRadius: 9999,
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            pointerEvents: 'none',
          }}
        >
          📍 {city || 'Kyoto, Japan'}
        </div>

        <IllustratedMap
          allHotels={allHotels}
          recommendedHotels={recommendedHotels}
          onPinClick={onPinClick}
          city={city}
          onGoBack={onGoBack}
        />
      </div>

      {/* Bottom note */}
      <p
        style={{
          textAlign: 'center',
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: 13,
          color: 'rgba(42,63,53,0.4)',
          paddingBottom: 10,
          flexShrink: 0,
        }}
      >
        ✦ Location Map ✦
      </p>
    </div>
  )
}
