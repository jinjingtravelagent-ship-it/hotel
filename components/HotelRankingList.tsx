'use client'

import { useState } from 'react'
import { MockHotel, CATEGORY_CONFIG } from './mock-data'

interface HotelRankingListProps {
  hotels: MockHotel[]
  city: string
  onHotelSelect: (hotel: MockHotel) => void
  onClearCriteria?: () => void
}

export default function HotelRankingList({
  hotels,
  city,
  onHotelSelect,
  onClearCriteria,
}: HotelRankingListProps) {
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null)

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 20px 14px',
          borderBottom: '1px dashed rgba(255,170,138,0.3)',
          flexShrink: 0,
        }}
      >
        <div className="ghibli-box" style={{
          display: 'inline-block',
          width: '100%',
          boxSizing: 'border-box' as const,
        }}>
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 18,
              color: '#2A3F35',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            ✦ Scout&apos;s Top Picks for {city || 'Kyoto'}
          </h2>
          <div style={{ height: 10 }} />
        {onClearCriteria && (
          <button
            onClick={onClearCriteria}
            style={{
              fontFamily: "'Caveat', cursive",
              fontWeight: 700,
              fontSize: 15,
              color: '#2A3F35',
              background: '#FFF0E8',
              border: '2px solid #2A3F35',
              borderRadius: 30,
              padding: '5px 16px 5px 12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              boxShadow: '3px 3px 0px #2A3F35',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translate(-2px,-2px)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '5px 5px 0px #2A3F35'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'none'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '3px 3px 0px #2A3F35'
            }}
          >
            🧹 sweep clean
          </button>
        )}
        </div>
      </div>

      {/* Scrollable list */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          scrollbarWidth: 'thin',
          scrollbarColor: '#d4b896 transparent',
        }}
      >
        {hotels.map((hotel, index) => {
          const cfg = CATEGORY_CONFIG[hotel.category]
          const minPrice = Math.min(...hotel.prices.map(p => p.cost))
          const maxPrice = Math.max(...hotel.prices.map(p => p.cost))
          const isHovered = hoveredPlaceId === hotel.placeId

          return (
            <div
              key={hotel.placeId}
              onClick={() => onHotelSelect(hotel)}
              onMouseEnter={() => setHoveredPlaceId(hotel.placeId)}
              onMouseLeave={() => setHoveredPlaceId(null)}
              style={{
                padding: '10px 16px',
                borderBottom: '1px dashed rgba(255,170,138,0.3)',
                borderLeft: `4px solid ${cfg.color}`,
                background: isHovered ? cfg.bg : '#FFF5F0',
                transform: isHovered ? 'scale(1.005)' : 'scale(1)',
                transition: 'background 0.15s ease, transform 0.15s ease, border-left-color 0.15s ease',
                cursor: 'pointer',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              {/* Rank number */}
              <span
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 700,
                  fontSize: 18,
                  color: isHovered ? cfg.color : 'rgba(42,63,53,0.4)',
                  minWidth: 22,
                  lineHeight: 1.2,
                  flexShrink: 0,
                  paddingTop: 1,
                }}
              >
                {index + 1}
              </span>

              {/* Category icon */}
              <span style={{ fontSize: 16, flexShrink: 0, paddingTop: 2 }}>{cfg.icon}</span>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: cfg.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontWeight: 800, fontSize: 14, color: cfg.color }}>
                    {hotel.name}
                  </span>
                </div>

                {/* Triple rating display */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 3, marginBottom: 4 }}>
                  {/* Stars */}
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: 12, color: '#E8C84A', fontWeight: 700 }}>
                    {'★'.repeat(Math.floor(hotel.stars))}{'☆'.repeat(5 - Math.floor(hotel.stars))} {hotel.stars}
                  </span>
                  {/* Google */}
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: 12, color: '#4285F4', fontWeight: 700 }}>
                    🔍 {hotel.googleRating}
                  </span>
                  {/* Booking.com */}
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: 12, color: '#003580', fontWeight: 700 }}>
                    🏨 {hotel.bookingRating}/10
                  </span>
                </div>

                {/* Price range + match score */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: 12, color: 'rgba(42,63,53,0.6)', fontWeight: 700 }}>
                    ${minPrice}–${maxPrice}/nt
                  </span>
                  {typeof hotel.matchScore === 'number' && (
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 10,
                        fontWeight: 700,
                        color: '#2A3F35',
                        background: cfg.bg,
                        border: `1px solid ${cfg.color}`,
                        borderRadius: 20,
                        padding: '1px 8px',
                      }}
                    >
                      {hotel.matchScore}% match
                    </span>
                  )}
                </div>

                {/* GPT match reason, falls back to static description */}
                <p
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: 11,
                    color: 'rgba(42,63,53,0.6)',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {hotel.matchReason || hotel.description}
                </p>

                {/* Read Story button */}
                <button
                  onClick={e => {
                    e.stopPropagation()
                    onHotelSelect(hotel)
                  }}
                  style={{
                    marginTop: 5,
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    fontFamily: "'Caveat', cursive",
                    fontWeight: 700,
                    fontSize: 11,
                    color: '#5A8F6A',
                    cursor: 'pointer',
                    letterSpacing: '0.02em',
                    textDecoration: 'underline',
                    textUnderlineOffset: 2,
                  }}
                >
                  Read Story →
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
