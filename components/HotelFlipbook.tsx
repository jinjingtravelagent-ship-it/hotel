'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MockHotel, CATEGORY_CONFIG } from './mock-data'
import { CATEGORY_ICONS } from './CategoryIcons'

interface HotelFlipbookProps {
  hotel: MockHotel
  onBack: () => void
}

interface Callout {
  label: string
  body: React.ReactNode
  box: { top?: string; bottom?: string; left?: string; right?: string }
  point: { x: string; y: string }
  boxCenter: { x: string; y: string }
}

const calloutBoxStyle: React.CSSProperties = {
  position: 'absolute' as const,
  background: 'rgba(252, 249, 244, 0.97)',
  border: '2px solid #1a1a1a',
  borderRadius: 4,
  padding: '8px 12px',
  boxShadow: '3px 3px 0px rgba(0,0,0,0.2)',
  maxWidth: 210,
  zIndex: 10,
}

function truncate(str: string, max: number): string {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

export default function HotelFlipbook({ hotel, onBack }: HotelFlipbookProps) {
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [animState, setAnimState] = useState<'idle' | 'out' | 'in'>('idle')

  const h = hotel
  const cfg = CATEGORY_CONFIG[h.category]
  const CategoryIcon = CATEGORY_ICONS[h.category]

  function goTo(next: number) {
    if (next < 0 || next > 2 || animState !== 'idle') return
    setAnimState('out')
    setTimeout(() => {
      setSpreadIndex(next)
      setAnimState('in')
      setTimeout(() => {
        setAnimState('idle')
      }, 300)
    }, 300)
  }

  // ── Spread 1 ─────────────────────────────────────────────────────────────
  const verdictPills = (
    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
      {h.vibe.verdict.map((v) => (
        <span
          key={v}
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: '#1a1a1a',
            border: '1.5px solid #1a1a1a',
            borderRadius: 3,
            padding: '2px 8px',
            background: 'rgba(252,249,244,0.9)',
            marginRight: 4,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.05em',
          }}
        >
          {v}
        </span>
      ))}
    </div>
  )

  const spread1Callouts: Callout[] = [
    {
      label: '✨ What Makes It Special',
      body: h.matchReason,
      box: { top: '8%', right: '3%' },
      boxCenter: { x: '78%', y: '18%' },
      point: { x: '58%', y: '35%' },
    },
    {
      label: '👥 The Crowd',
      body: truncate(h.vibe.crowd, 90),
      box: { top: '44%', left: '3%' },
      boxCenter: { x: '16%', y: '54%' },
      point: { x: '35%', y: '52%' },
    },
    {
      label: '⏰ Best Time',
      body: truncate(h.vibe.timing, 90),
      box: { bottom: '8%', left: '3%' },
      boxCenter: { x: '14%', y: '82%' },
      point: { x: '38%', y: '72%' },
    },
    {
      label: '✦ Vibe Verdict',
      body: verdictPills,
      box: { bottom: '8%', right: '3%' },
      boxCenter: { x: '80%', y: '82%' },
      point: { x: '62%', y: '68%' },
    },
  ]

  // ── Spread 2 ─────────────────────────────────────────────────────────────
  const ratingsBody = (
    <div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#1a1a1a', lineHeight: 1.55 }}>
        {'★'.repeat(Math.floor(h.stars))}{'☆'.repeat(5 - Math.floor(h.stars))} {h.stars}/5
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#1a1a1a', lineHeight: 1.55 }}>
        Google: {h.googleRating}
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#1a1a1a', lineHeight: 1.55 }}>
        Booking: {h.bookingRating}/10
      </div>
    </div>
  )

  const spread2Callouts: Callout[] = [
    {
      label: '⚠️ Heads Up',
      body: h.vibe.warnings,
      box: { top: '8%', right: '3%' },
      boxCenter: { x: '78%', y: '18%' },
      point: { x: '55%', y: '32%' },
    },
    {
      label: '📍 Location',
      body: h.location,
      box: { top: '42%', right: '3%' },
      boxCenter: { x: '82%', y: '52%' },
      point: { x: '60%', y: '55%' },
    },
    {
      label: '⭐ Ratings',
      body: ratingsBody,
      box: { bottom: '8%', left: '3%' },
      boxCenter: { x: '15%', y: '82%' },
      point: { x: '38%', y: '70%' },
    },
    {
      label: cfg.label,
      body: h.description.split('. ')[0] + '.',
      box: { top: '38%', left: '3%' },
      boxCenter: { x: '15%', y: '48%' },
      point: { x: '36%', y: '45%' },
    },
  ]

  // ── Spread 3 ─────────────────────────────────────────────────────────────
  const priceBody = (
    <div>
      {h.prices.map((p) => (
        <div key={p.season} style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#2a2a2a', lineHeight: 1.55 }}>
          {p.season}: ${p.cost}
        </div>
      ))}
    </div>
  )

  const actionBody = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <button style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 13, color: '#1a1a1a', background: 'rgba(252,249,244,0.9)', border: '2px solid #1a1a1a', borderRadius: 4, padding: '5px 14px', cursor: 'pointer', boxShadow: '2px 2px 0px #1a1a1a', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        Save to Journal
      </button>
      <button style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 13, color: '#fcf9f4', background: '#1a1a1a', border: '2px solid #1a1a1a', borderRadius: 4, padding: '5px 14px', cursor: 'pointer', boxShadow: '2px 2px 0px rgba(0,0,0,0.3)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        View on Maps ↗
      </button>
    </div>
  )

  const spread3Callouts: Callout[] = [
    {
      label: '💰 Price by Season',
      body: priceBody,
      box: { top: '8%', right: '3%' },
      boxCenter: { x: '80%', y: '16%' },
      point: { x: '62%', y: '30%' },
    },
    {
      label: '🏨 Facilities',
      body: 'Pool  WiFi  Breakfast  Parking  Garden',
      box: { bottom: '8%', left: '3%' },
      boxCenter: { x: '16%', y: '84%' },
      point: { x: '35%', y: '72%' },
    },
    {
      label: 'Actions',
      body: actionBody,
      box: { bottom: '8%', right: '3%' },
      boxCenter: { x: '82%', y: '84%' },
      point: { x: '64%', y: '70%' },
    },
  ]

  function renderCallouts(callouts: Callout[]) {
    return (
      <>
        {/* SVG connector lines + dots */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          <defs>
            {callouts.map((_, i) => (
              <style key={i}>{`
                .line-${spreadIndex}-${i} {
                  stroke-dasharray: 220;
                  stroke-dashoffset: 220;
                  animation: drawLine${spreadIndex}${i} 0.9s cubic-bezier(0.4,0,0.2,1) ${i * 0.15}s forwards;
                }
                @keyframes drawLine${spreadIndex}${i} {
                  to { stroke-dashoffset: 0; }
                }
                .dot-${spreadIndex}-${i} {
                  opacity: 0;
                  animation: dotPop${spreadIndex}${i} 0.3s ease ${i * 0.15 + 0.75}s forwards;
                }
                @keyframes dotPop${spreadIndex}${i} {
                  0%   { opacity: 0; transform: scale(0); }
                  70%  { opacity: 1; transform: scale(1.4); }
                  100% { opacity: 1; transform: scale(1); }
                }
              `}</style>
            ))}
          </defs>
          {callouts.map((c, i) => (
            <g key={i}>
              {/* Background line (slight halo) */}
              <line
                x1={c.boxCenter.x} y1={c.boxCenter.y}
                x2={c.point.x} y2={c.point.y}
                stroke="rgba(245,240,232,0.6)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Main dark line — animated draw */}
              <line
                x1={c.boxCenter.x} y1={c.boxCenter.y}
                x2={c.point.x} y2={c.point.y}
                stroke="#1a1a1a"
                strokeWidth="1.5"
                strokeLinecap="round"
                className={`line-${spreadIndex}-${i}`}
              />
              {/* Animated endpoint dot */}
              <g className={`dot-${spreadIndex}-${i}`} style={{ transformOrigin: `${c.point.x} ${c.point.y}` }}>
                <circle cx={c.point.x} cy={c.point.y} r="6" fill="rgba(26,26,26,0.1)" />
                <circle cx={c.point.x} cy={c.point.y} r="4" fill="#1a1a1a" stroke="rgba(252,249,244,0.9)" strokeWidth="1.5" />
              </g>
            </g>
          ))}
        </svg>

        {/* Callout boxes */}
        {callouts.map((c, i) => (
          <div
            key={i}
            style={{
              ...calloutBoxStyle,
              ...c.box,
            }}
          >
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: '#1a1a1a',
                marginBottom: 4,
              }}
            >
              {c.label}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: '#2a2a2a',
                lineHeight: 1.55,
              }}
            >
              {c.body}
            </div>
          </div>
        ))}
      </>
    )
  }

  // ── Spread renders ────────────────────────────────────────────────────────
  function Spread1() {
    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* Full-bleed background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src={h.images[0]}
            alt={h.name}
            fill
            unoptimized
            sizes="100vw"
            style={{
              objectFit: 'cover',
              filter: 'saturate(0.25) contrast(1.15) brightness(1.08) sepia(0.15)',
            }}
          />
          {/* Very light warm overlay — almost transparent */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(245,240,232,0.15) 0%, rgba(245,240,232,0.05) 50%, rgba(245,240,232,0.2) 100%)',
            zIndex: 1,
          }} />
        </div>

        {/* Editorial title block — top-left */}
        <div
          style={{
            position: 'absolute',
            top: '6%',
            left: '4%',
            zIndex: 10,
            maxWidth: 340,
          }}
        >
          {/* Category chip */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            {CategoryIcon && (
              <div style={{ width: 32, height: 32, flexShrink: 0 }}>
                <CategoryIcon size={32} />
              </div>
            )}
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                fontSize: 12,
                color: '#1a1a1a',
                background: 'rgba(252,249,244,0.9)',
                padding: '2px 10px',
                borderRadius: 3,
                border: '1.5px solid #1a1a1a',
                letterSpacing: '0.05em',
                textTransform: 'uppercase' as const,
              }}
            >
              {cfg.label}
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 'clamp(38px, 5.5vw, 64px)',
              color: '#1a1a1a',
              letterSpacing: '-0.01em',
              lineHeight: 1.1,
              margin: 0,
              textShadow: '2px 2px 0px rgba(245,240,232,0.8)',
            }}
          >
            {h.name}
          </h1>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              color: '#2a2a2a',
              marginTop: 6,
              opacity: 0.75,
            }}
          >
            📍 {h.location}
          </p>
        </div>

        {renderCallouts(spread1Callouts)}
      </div>
    )
  }

  function Spread2() {
    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* Full-bleed background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src={h.images[1]}
            alt={h.name}
            fill
            unoptimized
            sizes="100vw"
            style={{
              objectFit: 'cover',
              filter: 'saturate(0.25) contrast(1.15) brightness(1.08) sepia(0.15)',
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(245,240,232,0.15) 0%, rgba(245,240,232,0.05) 50%, rgba(245,240,232,0.2) 100%)',
            zIndex: 1,
          }} />
        </div>

        {/* Editorial title block — top-left */}
        <div
          style={{
            position: 'absolute',
            top: '6%',
            left: '4%',
            zIndex: 10,
            maxWidth: 340,
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              color: '#1a1a1a',
              margin: 0,
              lineHeight: 1.1,
              textShadow: '2px 2px 0px rgba(245,240,232,0.8)',
            }}
          >
            THE VIBE REPORT
          </h2>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              color: '#2a2a2a',
              marginTop: 4,
              opacity: 0.75,
            }}
          >
            {h.name}
          </div>
        </div>

        {renderCallouts(spread2Callouts)}
      </div>
    )
  }

  function Spread3() {
    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* Full-bleed background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src={h.images[2]}
            alt={h.name}
            fill
            unoptimized
            sizes="100vw"
            style={{
              objectFit: 'cover',
              filter: 'saturate(0.25) contrast(1.15) brightness(1.08) sepia(0.15)',
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(245,240,232,0.15) 0%, rgba(245,240,232,0.05) 50%, rgba(245,240,232,0.2) 100%)',
            zIndex: 1,
          }} />
        </div>

        {/* Editorial title block — top-left */}
        <div
          style={{
            position: 'absolute',
            top: '6%',
            left: '4%',
            zIndex: 10,
            maxWidth: 340,
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              color: '#1a1a1a',
              margin: 0,
              lineHeight: 1.1,
              textShadow: '2px 2px 0px rgba(245,240,232,0.8)',
            }}
          >
            DETAILS & MEMORIES
          </h2>
        </div>

        {/* Center 2×2 photo grid */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 6,
            padding: 10,
            background: 'rgba(252,249,244,0.96)',
            border: '2px solid #1a1a1a',
            borderRadius: 4,
            boxShadow: '4px 4px 0px rgba(0,0,0,0.25)',
          }}
        >
          {h.images.map((img, i) => (
            <div
              key={i}
              style={{
                width: 140,
                height: 100,
                position: 'relative',
                borderRadius: 2,
                overflow: 'hidden',
                border: '1.5px solid #1a1a1a',
              }}
            >
              <Image
                src={img}
                alt=""
                fill
                unoptimized
                sizes="140px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>

        {renderCallouts(spread3Callouts)}
      </div>
    )
  }

  const spreads = [<Spread1 key={0} />, <Spread2 key={1} />, <Spread3 key={2} />]

  return (
    <>
      <style>{`
        @keyframes pageFlipOut {
          0%   { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
          100% { transform: perspective(1400px) rotateY(-90deg); opacity: 0; }
        }
        @keyframes pageFlipIn {
          0%   { transform: perspective(1400px) rotateY(90deg); opacity: 0; }
          100% { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
        }
        .hotel-flip-out {
          animation: pageFlipOut 300ms ease-in forwards;
        }
        .hotel-flip-in {
          animation: pageFlipIn 300ms ease-out forwards;
        }
      `}</style>

      {/* Full-screen fixed container */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          overflow: 'hidden',
          background: '#F5F0E8',
        }}
      >
        {/* Spread (animated page) */}
        <div
          className={
            animState === 'out'
              ? 'hotel-flip-out'
              : animState === 'in'
              ? 'hotel-flip-in'
              : ''
          }
          style={{ position: 'absolute', inset: 0 }}
        >
          {spreads[spreadIndex]}
        </div>

        {/* Back button — fixed top-left */}
        <button
          onClick={onBack}
          style={{
            position: 'fixed',
            top: 20,
            left: 20,
            zIndex: 20,
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: '#1a1a1a',
            background: 'rgba(252,249,244,0.95)',
            border: '2px solid #1a1a1a',
            borderRadius: 4,
            padding: '6px 14px',
            cursor: 'pointer',
            boxShadow: '2px 2px 0px #1a1a1a',
            letterSpacing: '0.05em',
            textTransform: 'uppercase' as const,
          }}
        >
          ← BACK
        </button>

        {/* Prev arrow — fixed center-left */}
        <button
          onClick={() => goTo(spreadIndex - 1)}
          disabled={spreadIndex === 0 || animState !== 'idle'}
          aria-label="Previous spread"
          style={{
            position: 'fixed',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            background: 'rgba(252,249,244,0.92)',
            border: '2px solid #1a1a1a',
            borderRadius: 4,
            width: 48,
            height: 48,
            fontSize: 22,
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            color: '#1a1a1a',
            cursor: spreadIndex === 0 ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: spreadIndex === 0 ? 0.3 : 1,
            transition: 'opacity 0.15s',
            boxShadow: '2px 2px 0px #1a1a1a',
          }}
        >
          ‹
        </button>

        {/* Next arrow — fixed center-right */}
        <button
          onClick={() => goTo(spreadIndex + 1)}
          disabled={spreadIndex === 2 || animState !== 'idle'}
          aria-label="Next spread"
          style={{
            position: 'fixed',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            background: 'rgba(252,249,244,0.92)',
            border: '2px solid #1a1a1a',
            borderRadius: 4,
            width: 48,
            height: 48,
            fontSize: 22,
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            color: '#1a1a1a',
            cursor: spreadIndex === 2 ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: spreadIndex === 2 ? 0.3 : 1,
            transition: 'opacity 0.15s',
            boxShadow: '2px 2px 0px #1a1a1a',
          }}
        >
          ›
        </button>

        {/* Page counter — fixed bottom center */}
        <div
          style={{
            position: 'fixed',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            fontFamily: "'Space Mono', monospace",
            fontSize: 13,
            fontWeight: 400,
            color: '#1a1a1a',
            background: 'rgba(252,249,244,0.9)',
            border: '1.5px solid #1a1a1a',
            borderRadius: 3,
            padding: '4px 12px',
            boxShadow: '2px 2px 0px #1a1a1a',
          }}
        >
          {spreadIndex + 1} / 3
        </div>
      </div>
    </>
  )
}
