'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { MockHotel } from './mock-data'
import BookmarkButton from './BookmarkButton'
import PageNavigation from './PageNavigation'

interface HotelSummaryPageProps {
  hotel: MockHotel
  currentIndex: number
  total: number
  onPrev: () => void
  onNext: () => void
  onReadMore: (hotel: MockHotel) => void
}

export default function HotelSummaryPage({
  hotel,
  currentIndex,
  total,
  onPrev,
  onNext,
  onReadMore,
}: HotelSummaryPageProps) {
  const [flipping, setFlipping] = useState(false)
  const [displayedHotel, setDisplayedHotel] = useState(hotel)

  useEffect(() => {
    setFlipping(true)
    const timer = setTimeout(() => {
      setDisplayedHotel(hotel)
      setFlipping(false)
    }, 180)
    return () => clearTimeout(timer)
  }, [hotel])

  const h = displayedHotel
  const minPrice = Math.min(...h.prices.map(p => p.cost))
  const maxPrice = Math.max(...h.prices.map(p => p.cost))

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '0 0 16px',
        overflow: 'hidden',
        opacity: flipping ? 0 : 1,
        transform: flipping ? 'rotateY(-12deg) scale(0.97)' : 'rotateY(0deg) scale(1)',
        transition: 'opacity 0.18s ease, transform 0.18s ease',
        transformOrigin: 'left center',
      }}
    >
      {/* Cover photo */}
      <div
        style={{
          height: '42%',
          flexShrink: 0,
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '0 16px 0 0',
        }}
      >
        <Image
          src={h.coverImage}
          alt={h.name}
          fill
          unoptimized
          style={{ objectFit: 'cover' }}
          sizes="600px"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 50%, rgba(42,63,53,0.4) 100%)',
          }}
        />
        {/* Bookmark */}
        <div style={{ position: 'absolute', top: 10, right: 14 }}>
          <BookmarkButton placeId={h.placeId} />
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '14px 20px 0', display: 'flex', flexDirection: 'column' }}>
        {/* Hotel name */}
        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 700,
            fontSize: 20,
            color: '#2A3F35',
            lineHeight: 1.2,
            marginBottom: 8,
          }}
        >
          {h.name}
        </h2>

        {/* Verdict pills */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          {h.vibe.verdict.map(v => (
            <span
              key={v}
              style={{
                padding: '3px 10px',
                background: 'rgba(90,143,106,0.12)',
                border: '1px solid rgba(90,143,106,0.3)',
                borderRadius: 12,
                fontFamily: "'Fraunces', serif",
                fontStyle: 'italic',
                fontSize: 11,
                color: '#5A8F6A',
              }}
            >
              ✦ {v}
            </span>
          ))}
        </div>

        {/* Location + price */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 14,
            color: 'rgba(42,63,53,0.6)',
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          <span>📍 {h.location}</span>
          <span>•</span>
          <span>💰 ${minPrice}–${maxPrice}</span>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: 'linear-gradient(to right, rgba(212,184,150,0.6), transparent)',
            marginBottom: 10,
          }}
        />

        {/* Match reason */}
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            fontSize: 14,
            color: 'rgba(42,63,53,0.55)',
            marginBottom: 2,
          }}
        >
          🔍 Why it fits:
        </p>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 12,
            color: 'rgba(42,63,53,0.7)',
            lineHeight: 1.6,
            flex: 1,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {h.matchReason}
        </p>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12, marginBottom: 12 }}>
          <BookmarkButton placeId={h.placeId} />

          <button
            onClick={() => onReadMore(h)}
            style={{
              flex: 1,
              padding: '9px 14px',
              background: '#2A3F35',
              border: 'none',
              borderRadius: 8,
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 13,
              color: '#E8C84A',
              cursor: 'pointer',
              letterSpacing: '0.02em',
              transition: 'background 0.15s ease',
            }}
          >
            Read Full Story →
          </button>
        </div>

        {/* Navigation */}
        <PageNavigation
          current={currentIndex}
          total={total}
          onPrev={onPrev}
          onNext={onNext}
        />
      </div>
    </div>
  )
}
