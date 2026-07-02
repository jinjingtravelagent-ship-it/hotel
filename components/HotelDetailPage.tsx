'use client'

import Image from 'next/image'
import { MockHotel } from './mock-data'
import BookmarkButton from './BookmarkButton'
import PriceTrendBars from './PriceTrendBars'

interface HotelDetailPageProps {
  hotel: MockHotel
  onBack: () => void
}

const SECTION_STYLE: React.CSSProperties = {
  marginBottom: 18,
}

const SECTION_HEADER_STYLE: React.CSSProperties = {
  fontFamily: "'Caveat', cursive",
  fontSize: 16,
  fontWeight: 700,
  color: '#2A3F35',
  letterSpacing: '0.04em',
  marginBottom: 8,
  display: 'flex',
  alignItems: 'center',
  gap: 6,
}

const DIVIDER_STYLE: React.CSSProperties = {
  flex: 1,
  height: 1,
  background: 'rgba(212,184,150,0.5)',
}

export default function HotelDetailPage({ hotel, onBack }: HotelDetailPageProps) {
  const h = hotel

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Scrollable content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 20px',
          scrollbarWidth: 'thin',
          scrollbarColor: '#d4b896 transparent',
        }}
      >
        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            fontSize: 16,
            color: '#5A8F6A',
            cursor: 'pointer',
            padding: '0 0 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          ← Back to all hotels
        </button>

        {/* Hero image */}
        <div
          style={{
            width: '100%',
            height: 180,
            borderRadius: 12,
            overflow: 'hidden',
            position: 'relative',
            marginBottom: 16,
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
        </div>

        {/* Hotel name */}
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 700,
            fontSize: 24,
            color: '#2A3F35',
            lineHeight: 1.15,
            marginBottom: 8,
          }}
        >
          {h.name}
        </h1>

        {/* Verdict pills */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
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

        {/* What makes it special */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>What makes it special</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: 13,
              color: 'rgba(42,63,53,0.8)',
              lineHeight: 1.65,
            }}
          >
            {h.matchReason}
          </p>
        </div>

        {/* The Vibe */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>The Vibe</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <VibeRow icon="👥" label="The Crowd" text={h.vibe.crowd} />
            <VibeRow icon="⏰" label="Best Time" text={h.vibe.timing} />
            <VibeRow icon="⚠️" label="Heads Up" text={h.vibe.warnings} />
          </div>
        </div>

        {/* Location */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>Location</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontWeight: 700,
              fontSize: 15,
              color: 'rgba(42,63,53,0.75)',
              marginBottom: 6,
            }}
          >
            📍 {h.location}
          </p>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontWeight: 700,
              fontSize: 14,
              color: 'rgba(42,63,53,0.5)',
            }}
          >
            Nearby: Gion District • Nishiki Market
          </p>
        </div>

        {/* Facilities */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>Facilities</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['🏊 Pool', '📶 WiFi', '🍳 Breakfast', '🅿️ Parking'].map(f => (
              <span
                key={f}
                style={{
                  padding: '5px 10px',
                  background: 'rgba(42,63,53,0.06)',
                  borderRadius: 8,
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 700,
                  fontSize: 14,
                  color: '#2A3F35',
                  border: '1px solid rgba(212,184,150,0.4)',
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>Price Range</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <PriceTrendBars prices={h.prices} />
        </div>

        {/* Seen on Social — 2x2 photo grid */}
        <div style={SECTION_STYLE}>
          <div style={SECTION_HEADER_STYLE}>
            <span>Seen on Social</span>
            <div style={DIVIDER_STYLE} />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 6,
              borderRadius: 10,
              overflow: 'hidden',
            }}
          >
            {h.images.map((src, i) => (
              <div key={i} style={{ position: 'relative', aspectRatio: '1', borderRadius: 8, overflow: 'hidden' }}>
                <Image
                  src={src}
                  alt={`${h.name} photo ${i + 1}`}
                  fill
                  unoptimized
                  style={{ objectFit: 'cover' }}
                  sizes="200px"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 8, paddingTop: 8, paddingBottom: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <BookmarkButton placeId={h.placeId} />
          </div>
          <button
            style={{
              flex: 1,
              padding: '10px 14px',
              background: '#2A3F35',
              border: 'none',
              borderRadius: 8,
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 13,
              color: '#E8C84A',
              cursor: 'pointer',
            }}
          >
            🔖 Save to Journal
          </button>
          <button
            style={{
              flex: 1,
              padding: '10px 14px',
              background: 'rgba(90,143,106,0.12)',
              border: '1.5px solid #5A8F6A',
              borderRadius: 8,
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 13,
              color: '#5A8F6A',
              cursor: 'pointer',
            }}
          >
            🗺 Open in Maps ↗
          </button>
        </div>
      </div>
    </div>
  )
}

function VibeRow({ icon, label, text }: { icon: string; label: string; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
      <span style={{ fontSize: 13, flexShrink: 0, marginTop: 2 }}>{icon}</span>
      <div>
        <span
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 15,
            fontWeight: 700,
            color: '#2A3F35',
            marginRight: 6,
          }}
        >
          {label}:
        </span>
        <span
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 12,
            color: 'rgba(42,63,53,0.7)',
            lineHeight: 1.5,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  )
}
