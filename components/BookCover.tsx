'use client'

import { useRef, useState } from 'react'
import { Autocomplete, useJsApiLoader } from '@react-google-maps/api'

const LIBRARIES: ['places'] = ['places']

interface BookCoverProps {
  onSubmit: (city: string) => void
}


const PARTICLES: { symbol: string; top: string; left: string; delay: string; size: number }[] = [
  { symbol: '🌸', top: '8%',  left: '7%',  delay: '0s',    size: 18 },
  { symbol: '🍃', top: '15%', left: '82%', delay: '0.6s',  size: 16 },
  { symbol: '✦',  top: '22%', left: '14%', delay: '1.2s',  size: 14 },
  { symbol: '⭐', top: '5%',  left: '55%', delay: '1.8s',  size: 14 },
  { symbol: '🌿', top: '30%', left: '90%', delay: '0.4s',  size: 16 },
  { symbol: '🍀', top: '68%', left: '5%',  delay: '2.1s',  size: 15 },
  { symbol: '🌸', top: '72%', left: '88%', delay: '0.9s',  size: 18 },
  { symbol: '✦',  top: '80%', left: '20%', delay: '1.5s',  size: 12 },
  { symbol: '🍃', top: '88%', left: '70%', delay: '2.4s',  size: 14 },
  { symbol: '⭐', top: '45%', left: '3%',  delay: '0.3s',  size: 13 },
  { symbol: '🌿', top: '55%', left: '93%', delay: '1.0s',  size: 16 },
  { symbol: '✦',  top: '40%', left: '50%', delay: '2.8s',  size: 11 },
  { symbol: '🌸', top: '92%', left: '40%', delay: '0.7s',  size: 17 },
]

export default function BookCover({ onSubmit }: BookCoverProps) {
  const [city, setCity] = useState('')
  const [hoverBtn, setHoverBtn] = useState(false)
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null)

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? '',
    libraries: LIBRARIES,
  })

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && city.trim()) onSubmit(city.trim())
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        perspective: '2000px',
        position: 'relative',
        background: 'linear-gradient(180deg, #FFD9C8 0%, #FFBFA8 40%, #F5E6C8 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="animate-float"
          style={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            fontSize: p.size,
            opacity: 0.6,
            animationDelay: p.delay,
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
          }}
        >
          {p.symbol}
        </span>
      ))}

      {/* Rolling hills silhouette at bottom */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 120,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M0 80 Q180 20 360 60 Q540 100 720 40 Q900 -20 1080 55 Q1260 110 1440 50 L1440 120 L0 120 Z"
          fill="#2A3F35"
          opacity={0.85}
        />
        <path
          d="M0 100 Q200 60 400 80 Q600 100 800 65 Q1000 30 1200 75 Q1350 100 1440 70 L1440 120 L0 120 Z"
          fill="#1a2e25"
          opacity={0.6}
        />
      </svg>

      {/* Distant landmark row above hills */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 32,
          fontSize: 26,
          opacity: 0.5,
          zIndex: 0,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <span>🏯</span>
        <span>🌸</span>
        <span>⛩</span>
      </div>

      {/* ── Ghibli cartoon figures ── */}

      {/* Totoro-inspired creature — bottom left, sitting on the hills */}
      <svg width="90" height="100" viewBox="0 0 90 100" style={{ position:'absolute', bottom: 95, left: '8%', zIndex: 1, opacity: 0.82, pointerEvents:'none' }} className="animate-sway">
        {/* ears */}
        <ellipse cx="28" cy="18" rx="8" ry="13" fill="#7A8C7A" />
        <ellipse cx="62" cy="18" rx="8" ry="13" fill="#7A8C7A" />
        <ellipse cx="28" cy="20" rx="4" ry="7" fill="#C5B0B0" />
        <ellipse cx="62" cy="20" rx="4" ry="7" fill="#C5B0B0" />
        {/* body */}
        <ellipse cx="45" cy="65" rx="30" ry="32" fill="#8B9B8B" />
        {/* belly */}
        <ellipse cx="45" cy="72" rx="18" ry="20" fill="#E8DDD0" />
        {/* belly stripes */}
        <path d="M37 63 Q45 60 53 63" stroke="#C8B8A8" strokeWidth="1.5" fill="none" />
        <path d="M35 69 Q45 66 55 69" stroke="#C8B8A8" strokeWidth="1.5" fill="none" />
        {/* eyes */}
        <ellipse cx="36" cy="50" rx="6" ry="7" fill="white" />
        <ellipse cx="54" cy="50" rx="6" ry="7" fill="white" />
        <circle cx="37" cy="51" r="4" fill="#1a1a1a" />
        <circle cx="55" cy="51" r="4" fill="#1a1a1a" />
        <circle cx="39" cy="49" r="1.5" fill="white" />
        <circle cx="57" cy="49" r="1.5" fill="white" />
        {/* nose */}
        <ellipse cx="45" cy="58" rx="3" ry="2" fill="#D4A0A0" />
        {/* whiskers */}
        <line x1="20" y1="57" x2="38" y2="59" stroke="#555" strokeWidth="1" />
        <line x1="20" y1="61" x2="38" y2="61" stroke="#555" strokeWidth="1" />
        <line x1="52" y1="59" x2="70" y2="57" stroke="#555" strokeWidth="1" />
        <line x1="52" y1="61" x2="70" y2="61" stroke="#555" strokeWidth="1" />
        {/* smile */}
        <path d="M39 63 Q45 67 51 63" stroke="#8B7B7B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* small paws */}
        <ellipse cx="20" cy="88" rx="9" ry="6" fill="#7A8C7A" />
        <ellipse cx="70" cy="88" rx="9" ry="6" fill="#7A8C7A" />
      </svg>

      {/* Soot sprites — floating around */}
      {[
        { x: '18%', y: '20%', size: 18, delay: '0.3s' },
        { x: '75%', y: '15%', size: 14, delay: '1.1s' },
        { x: '82%', y: '35%', size: 16, delay: '0.7s' },
        { x: '12%', y: '45%', size: 12, delay: '2.0s' },
        { x: '88%', y: '58%', size: 15, delay: '1.5s' },
        { x: '25%', y: '70%', size: 13, delay: '0.9s' },
      ].map((s, i) => (
        <svg key={i} width={s.size} height={s.size} viewBox="0 0 20 20"
          style={{ position:'absolute', left: s.x, top: s.y, zIndex: 1, pointerEvents:'none', animationDelay: s.delay }}
          className="animate-float"
        >
          <circle cx="10" cy="10" r="9" fill="#2A2A2A" />
          {/* fluffy bumps */}
          <circle cx="4"  cy="6"  r="3" fill="#2A2A2A" />
          <circle cx="16" cy="6"  r="3" fill="#2A2A2A" />
          <circle cx="2"  cy="12" r="2.5" fill="#2A2A2A" />
          <circle cx="18" cy="12" r="2.5" fill="#2A2A2A" />
          <circle cx="10" cy="2"  r="2.5" fill="#2A2A2A" />
          {/* eyes */}
          <circle cx="7"  cy="10" r="2.5" fill="white" />
          <circle cx="13" cy="10" r="2.5" fill="white" />
          <circle cx="8"  cy="10" r="1.5" fill="#1a1a1a" />
          <circle cx="14" cy="10" r="1.5" fill="#1a1a1a" />
        </svg>
      ))}

      {/* Small cat silhouette — sitting top right */}
      <svg width="44" height="52" viewBox="0 0 44 52" style={{ position:'absolute', top: '12%', right: '12%', zIndex: 1, opacity: 0.75, pointerEvents:'none' }} className="animate-sway">
        {/* ears */}
        <polygon points="6,18 2,4 14,12" fill="#2A3F35" />
        <polygon points="38,18 42,4 30,12" fill="#2A3F35" />
        <polygon points="7,16 4,7 13,12" fill="#C5B0B0" />
        <polygon points="37,16 40,7 31,12" fill="#C5B0B0" />
        {/* head */}
        <ellipse cx="22" cy="24" rx="16" ry="14" fill="#2A3F35" />
        {/* eyes */}
        <ellipse cx="15" cy="22" rx="4" ry="4.5" fill="#E8C84A" />
        <ellipse cx="29" cy="22" rx="4" ry="4.5" fill="#E8C84A" />
        <ellipse cx="15" cy="22" rx="1.5" ry="4" fill="#1a1a1a" />
        <ellipse cx="29" cy="22" rx="1.5" ry="4" fill="#1a1a1a" />
        {/* nose + mouth */}
        <polygon points="22,26 20,29 24,29" fill="#D4A0A0" />
        <path d="M18 30 Q22 33 26 30" stroke="#555" strokeWidth="1" fill="none" />
        {/* whiskers */}
        <line x1="2"  y1="26" x2="16" y2="27" stroke="#8B8B8B" strokeWidth="0.8" />
        <line x1="2"  y1="29" x2="16" y2="29" stroke="#8B8B8B" strokeWidth="0.8" />
        <line x1="28" y1="27" x2="42" y2="26" stroke="#8B8B8B" strokeWidth="0.8" />
        <line x1="28" y1="29" x2="42" y2="29" stroke="#8B8B8B" strokeWidth="0.8" />
        {/* body */}
        <ellipse cx="22" cy="44" rx="12" ry="8" fill="#2A3F35" />
        {/* tail */}
        <path d="M34 46 Q44 38 40 28" stroke="#2A3F35" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>

      {/* Kodama spirits — tiny white round heads in trees area */}
      {[
        { x: '5%',  y: '62%', size: 16, delay: '0.5s' },
        { x: '92%', y: '48%', size: 14, delay: '1.8s' },
        { x: '78%', y: '70%', size: 12, delay: '1.2s' },
      ].map((k, i) => (
        <svg key={i} width={k.size} height={k.size * 1.3} viewBox="0 0 16 20"
          style={{ position:'absolute', left: k.x, top: k.y, zIndex: 1, opacity: 0.7, pointerEvents:'none', animationDelay: k.delay }}
          className="animate-float"
        >
          {/* head */}
          <circle cx="8" cy="7" r="7" fill="rgba(255,252,245,0.9)" stroke="rgba(200,190,170,0.4)" strokeWidth="0.5" />
          {/* eyes — small dots */}
          <circle cx="5.5" cy="7" r="1.2" fill="#2A3A2A" />
          <circle cx="10.5" cy="7" r="1.2" fill="#2A3A2A" />
          {/* neck */}
          <rect x="6.5" y="13" width="3" height="4" rx="1.5" fill="rgba(255,252,245,0.8)" />
        </svg>
      ))}

      {/* Flying birds (V shape) across the sky */}
      <svg width="80" height="30" viewBox="0 0 80 30" style={{ position:'absolute', top: '8%', left: '30%', zIndex: 1, opacity: 0.4, pointerEvents:'none' }} className="animate-drift">
        <path d="M5 15 Q12 8 20 15" stroke="#2A3F35" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M22 12 Q30 5 38 12" stroke="#2A3F35" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M42 10 Q50 3 58 10" stroke="#2A3F35" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M62 14 Q70 7 78 14" stroke="#2A3F35" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>

      {/* Witch on broom — flying across upper sky */}
      <svg width="80" height="60" viewBox="0 0 80 60"
        style={{ position:'absolute', top:'6%', left:'55%', zIndex:1, opacity:0.7, pointerEvents:'none' }}
        className="animate-drift"
      >
        {/* Broom stick */}
        <line x1="5" y1="45" x2="75" y2="20" stroke="#8B6F47" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Broom bristles */}
        <path d="M5 45 Q0 55 8 52 Q3 58 10 56 Q5 62 12 58" stroke="#C8A870" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        {/* Body */}
        <ellipse cx="45" cy="32" rx="10" ry="7" fill="#2A3F35" transform="rotate(-20 45 32)"/>
        {/* Head */}
        <circle cx="56" cy="24" r="8" fill="#F5D5A0"/>
        {/* Hat */}
        <polygon points="56,24 50,8 62,8" fill="#1a2e25"/>
        <rect x="46" y="18" width="20" height="3" rx="1.5" fill="#1a2e25"/>
        {/* Hair */}
        <path d="M50 28 Q45 35 42 32" stroke="#4A3020" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Cat on back */}
        <circle cx="36" cy="30" r="5" fill="#1a1a1a"/>
        <polygon points="33,26 31,21 35,25" fill="#1a1a1a"/>
        <polygon points="39,26 41,21 37,25" fill="#1a1a1a"/>
        <circle cx="34" cy="30" r="1.2" fill="#E8C84A"/>
        <circle cx="38" cy="30" r="1.2" fill="#E8C84A"/>
      </svg>

      {/* Friendly dragon — serpentine, top left sky */}
      <svg width="120" height="50" viewBox="0 0 120 50"
        style={{ position:'absolute', top:'3%', left:'2%', zIndex:1, opacity:0.55, pointerEvents:'none' }}
        className="animate-float"
      >
        {/* Body segments */}
        <ellipse cx="20" cy="30" rx="12" ry="8" fill="#7EC8C8"/>
        <ellipse cx="40" cy="25" rx="11" ry="7" fill="#7EC8C8"/>
        <ellipse cx="60" cy="22" rx="10" ry="6" fill="#7EC8C8"/>
        <ellipse cx="78" cy="20" rx="9"  ry="6" fill="#7EC8C8"/>
        <ellipse cx="95" cy="18" rx="8"  ry="5" fill="#7EC8C8"/>
        {/* Tail */}
        <path d="M8 32 Q0 40 4 46" stroke="#7EC8C8" strokeWidth="5" fill="none" strokeLinecap="round"/>
        {/* Head */}
        <ellipse cx="110" cy="15" rx="11" ry="8" fill="#7EC8C8"/>
        {/* Eye */}
        <circle cx="114" cy="13" r="3" fill="white"/>
        <circle cx="115" cy="13" r="1.8" fill="#1a1a1a"/>
        <circle cx="116" cy="12" r="0.8" fill="white"/>
        {/* Nostril */}
        <circle cx="118" cy="16" r="1.2" fill="#5AABAB"/>
        {/* Tiny wing */}
        <path d="M78 14 Q88 4 96 10" stroke="#5AABAB" strokeWidth="3" fill="none" strokeLinecap="round"/>
        {/* Spine bumps */}
        {[40,60,78,95].map((x,i) => (
          <ellipse key={i} cx={x} cy={18-i} rx="3" ry="4" fill="#5AABAB"/>
        ))}
      </svg>

      {/* Radish spirits — round white blobs */}
      {[
        { x:'7%',  y:'30%', size:22, delay:'1.3s' },
        { x:'88%', y:'25%', size:18, delay:'0.6s' },
        { x:'15%', y:'78%', size:20, delay:'2.2s' },
      ].map((r,i) => (
        <svg key={i} width={r.size} height={r.size*1.2} viewBox="0 0 24 28"
          style={{ position:'absolute', left:r.x, top:r.y, zIndex:1, opacity:0.65, pointerEvents:'none', animationDelay:r.delay }}
          className="animate-float"
        >
          {/* Body */}
          <ellipse cx="12" cy="14" rx="10" ry="11" fill="rgba(255,252,248,0.95)" stroke="rgba(180,170,155,0.4)" strokeWidth="0.8"/>
          {/* Arms */}
          <path d="M3 12 Q0 9 2 7" stroke="rgba(200,190,175,0.8)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <path d="M21 12 Q24 9 22 7" stroke="rgba(200,190,175,0.8)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          {/* Eyes */}
          <circle cx="9"  cy="13" r="1.8" fill="#2A2A2A"/>
          <circle cx="15" cy="13" r="1.8" fill="#2A2A2A"/>
          <circle cx="9.8" cy="12.3" r="0.7" fill="white"/>
          <circle cx="15.8" cy="12.3" r="0.7" fill="white"/>
          {/* Smile */}
          <path d="M9 17 Q12 19 15 17" stroke="#888" strokeWidth="1" fill="none" strokeLinecap="round"/>
          {/* Tuft on top */}
          <path d="M12 3 Q10 0 12 -1 Q14 0 12 3" fill="#5A8F6A"/>
        </svg>
      ))}

      {/* Moon with face — top right */}
      <svg width="52" height="52" viewBox="0 0 52 52"
        style={{ position:'absolute', top:'4%', right:'6%', zIndex:1, opacity:0.6, pointerEvents:'none' }}
        className="animate-twinkle"
      >
        <circle cx="26" cy="26" r="24" fill="#FFF5C0" stroke="#E8C84A" strokeWidth="1.5"/>
        {/* crescent shadow */}
        <circle cx="34" cy="22" r="18" fill="#FFD9C8" opacity="0.5"/>
        {/* sleepy eyes */}
        <path d="M14 24 Q17 21 20 24" stroke="#8B6F47" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        <path d="M30 22 Q33 19 36 22" stroke="#8B6F47" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        {/* small smile */}
        <path d="M20 30 Q25 34 30 30" stroke="#8B6F47" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        {/* rosy cheeks */}
        <circle cx="16" cy="30" r="4" fill="#FFAA8A" opacity="0.35"/>
        <circle cx="34" cy="28" r="4" fill="#FFAA8A" opacity="0.35"/>
      </svg>

      {/* Fireflies — tiny glowing dots */}
      {[
        { x:'20%', y:'55%', delay:'0s'   },
        { x:'35%', y:'40%', delay:'0.8s' },
        { x:'65%', y:'50%', delay:'1.6s' },
        { x:'80%', y:'42%', delay:'0.4s' },
        { x:'50%', y:'65%', delay:'1.2s' },
        { x:'10%', y:'38%', delay:'2.0s' },
      ].map((f,i) => (
        <div key={i}
          style={{ position:'absolute', left:f.x, top:f.y, width:6, height:6, borderRadius:'50%',
            background:'#E8C84A', boxShadow:'0 0 6px 3px rgba(232,200,74,0.5)',
            zIndex:1, pointerEvents:'none', animationDelay:f.delay }}
          className="animate-twinkle"
        />
      ))}

      {/* Small deer/stag silhouette — right side on hills */}
      <svg width="42" height="50" viewBox="0 0 42 50"
        style={{ position:'absolute', bottom:100, right:'15%', zIndex:1, opacity:0.6, pointerEvents:'none' }}
      >
        {/* Antlers */}
        <path d="M16 8 Q12 2 8 4 Q6 1 4 3" stroke="#2A3F35" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M12 6 Q10 3 8 4" stroke="#2A3F35" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M26 8 Q30 2 34 4 Q36 1 38 3" stroke="#2A3F35" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M30 6 Q32 3 34 4" stroke="#2A3F35" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        {/* Head */}
        <ellipse cx="21" cy="14" rx="8" ry="7" fill="#3D5A40"/>
        {/* Neck + body */}
        <path d="M17 20 Q14 28 12 38 Q18 42 24 42 Q30 38 30 28 Q27 20 25 20Z" fill="#3D5A40"/>
        {/* Legs */}
        <line x1="15" y1="40" x2="13" y2="50" stroke="#2A3F35" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="20" y1="42" x2="19" y2="50" stroke="#2A3F35" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="25" y1="42" x2="26" y2="50" stroke="#2A3F35" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="29" y1="40" x2="31" y2="50" stroke="#2A3F35" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Eye */}
        <circle cx="24" cy="13" r="2" fill="#E8C84A"/>
        <circle cx="24" cy="13" r="1" fill="#1a1a1a"/>
        {/* White spots */}
        <circle cx="18" cy="30" r="2" fill="rgba(255,250,240,0.5)"/>
        <circle cx="23" cy="26" r="1.5" fill="rgba(255,250,240,0.5)"/>
        <circle cx="27" cy="32" r="1.5" fill="rgba(255,250,240,0.5)"/>
      </svg>

      {/* Acorns falling */}
      {[
        { x:'42%', y:'18%', delay:'0.2s', rotate:'15deg' },
        { x:'58%', y:'28%', delay:'1.4s', rotate:'-10deg' },
        { x:'33%', y:'35%', delay:'2.6s', rotate:'25deg' },
      ].map((a,i) => (
        <svg key={i} width="14" height="18" viewBox="0 0 14 18"
          style={{ position:'absolute', left:a.x, top:a.y, zIndex:1, opacity:0.6, pointerEvents:'none',
            transform:`rotate(${a.rotate})`, animationDelay:a.delay }}
          className="animate-float"
        >
          <ellipse cx="7" cy="12" rx="5.5" ry="6" fill="#8B6F47"/>
          <ellipse cx="7" cy="7" rx="6" ry="3" fill="#5A4020"/>
          <line x1="7" y1="4" x2="7" y2="0" stroke="#5A8F6A" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ))}

      {/* Book wrapper */}
      <div
        style={{
          position: 'relative',
          width: 'min(480px, 92vw)',
          height: 'min(660px, 88vh)',
          zIndex: 1,
        }}
      >
        {/* Page stack illusion — strips to the left */}
        <div
          style={{
            position: 'absolute',
            left: -8,
            top: '5%',
            bottom: '5%',
            width: '40%',
            background: '#F5E0D0',
            borderRadius: '12px 0 0 12px',
            border: '1px solid #D4B896',
            zIndex: -2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -4,
            top: '3%',
            bottom: '3%',
            width: '40%',
            background: '#FAE8D8',
            borderRadius: '10px 0 0 10px',
            border: '1px solid #DFC4A8',
            zIndex: -1,
          }}
        />

        {/* Existing page-stack behind — right edge (keeping original feel) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#F0E0D0',
            borderRadius: '4px 18px 18px 4px',
            border: '1px solid #c8a882',
            transform: 'translateX(6px) translateY(3px)',
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#F5E8DE',
            borderRadius: '4px 17px 17px 4px',
            border: '1px solid #d0b090',
            transform: 'translateX(3px) translateY(1.5px)',
            zIndex: 1,
          }}
        />

        {/* Book cover */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            height: '100%',
            background: '#2A3F35',
            borderRadius: '4px 16px 16px 4px',
            boxShadow: '0 30px 80px rgba(42,63,53,0.55), 0 10px 30px rgba(42,63,53,0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 44px 40px 60px',
            overflow: 'hidden',
          }}
        >
          {/* Flower pattern overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cellipse cx='40' cy='28' rx='4' ry='7' fill='%23FFAA8A' opacity='0.08'/%3E%3Cellipse cx='40' cy='52' rx='4' ry='7' fill='%23FFAA8A' opacity='0.08'/%3E%3Cellipse cx='28' cy='40' rx='7' ry='4' fill='%23FFAA8A' opacity='0.08'/%3E%3Cellipse cx='52' cy='40' rx='7' ry='4' fill='%23FFAA8A' opacity='0.08'/%3E%3Cellipse cx='29.5' cy='29.5' rx='4' ry='7' fill='%23FFAA8A' opacity='0.06' transform='rotate(45 29.5 29.5)'/%3E%3Cellipse cx='50.5' cy='50.5' rx='4' ry='7' fill='%23FFAA8A' opacity='0.06' transform='rotate(45 50.5 50.5)'/%3E%3Cellipse cx='50.5' cy='29.5' rx='4' ry='7' fill='%23FFAA8A' opacity='0.06' transform='rotate(-45 50.5 29.5)'/%3E%3Cellipse cx='29.5' cy='50.5' rx='4' ry='7' fill='%23FFAA8A' opacity='0.06' transform='rotate(-45 29.5 50.5)'/%3E%3Ccircle cx='40' cy='40' r='4.5' fill='%23E8C84A' opacity='0.12'/%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px',
              pointerEvents: 'none',
            }}
          />

          {/* Page texture dots */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 12,
              pointerEvents: 'none',
              backgroundImage:
                'radial-gradient(rgba(232,200,74,0.06) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Decorative border — outer */}
          <div
            style={{
              position: 'absolute',
              inset: 10,
              border: '2px solid rgba(232,200,74,0.4)',
              borderRadius: 12,
              pointerEvents: 'none',
            }}
          />
          {/* Decorative border — inner dashed */}
          <div
            style={{
              position: 'absolute',
              inset: 16,
              border: '1px dashed rgba(232,200,74,0.2)',
              borderRadius: 10,
              pointerEvents: 'none',
            }}
          />

          {/* Corner ornaments */}
          {/* Top-left */}
          <svg
            width="40"
            height="40"
            style={{ position: 'absolute', top: 14, left: 32, opacity: 0.5 }}
          >
            <path d="M5 35 Q5 5 35 5" stroke="#E8C84A" strokeWidth="1.5" fill="none" />
            <circle cx="35" cy="5" r="3" fill="#E8C84A" opacity={0.6} />
            <circle cx="5" cy="35" r="3" fill="#E8C84A" opacity={0.6} />
            <circle cx="20" cy="12" r="2" fill="#E8C84A" opacity={0.4} />
          </svg>
          {/* Top-right */}
          <svg
            width="40"
            height="40"
            style={{ position: 'absolute', top: 14, right: 14, opacity: 0.5 }}
          >
            <g transform="scale(-1,1) translate(-40,0)">
              <path d="M5 35 Q5 5 35 5" stroke="#E8C84A" strokeWidth="1.5" fill="none" />
              <circle cx="35" cy="5" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="5" cy="35" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="20" cy="12" r="2" fill="#E8C84A" opacity={0.4} />
            </g>
          </svg>
          {/* Bottom-left */}
          <svg
            width="40"
            height="40"
            style={{ position: 'absolute', bottom: 14, left: 32, opacity: 0.5 }}
          >
            <g transform="scale(1,-1) translate(0,-40)">
              <path d="M5 35 Q5 5 35 5" stroke="#E8C84A" strokeWidth="1.5" fill="none" />
              <circle cx="35" cy="5" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="5" cy="35" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="20" cy="12" r="2" fill="#E8C84A" opacity={0.4} />
            </g>
          </svg>
          {/* Bottom-right */}
          <svg
            width="40"
            height="40"
            style={{ position: 'absolute', bottom: 14, right: 14, opacity: 0.5 }}
          >
            <g transform="scale(-1,-1) translate(-40,-40)">
              <path d="M5 35 Q5 5 35 5" stroke="#E8C84A" strokeWidth="1.5" fill="none" />
              <circle cx="35" cy="5" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="5" cy="35" r="3" fill="#E8C84A" opacity={0.6} />
              <circle cx="20" cy="12" r="2" fill="#E8C84A" opacity={0.4} />
            </g>
          </svg>

          {/* Spine strip on left edge */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 24,
              background: '#1a2e25',
              borderRadius: '4px 0 0 4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset -3px 0 8px rgba(0,0,0,0.3)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontStyle: 'italic',
                fontSize: 10,
                color: 'rgba(232,200,74,0.6)',
                writingMode: 'vertical-rl',
                letterSpacing: 3,
              }}
            >
              THE TRAVEL SCOUT · 2026
            </span>
          </div>

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
            {/* Top ornament */}
            <div style={{ color: '#E8C84A', fontSize: 20, marginBottom: 6, letterSpacing: 6 }}>
              ✦ ✦ ✦
            </div>

            {/* Title */}
            <h1
              style={{
                fontFamily: "'Fraunces', serif",
                fontStyle: 'italic',
                fontSize: 'clamp(28px, 5vw, 38px)',
                fontWeight: 700,
                color: '#E8C84A',
                lineHeight: 1.15,
                marginBottom: 2,
                letterSpacing: '-0.01em',
              }}
            >
              The Travel Scout
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 15,
                color: 'rgba(232,200,74,0.7)',
                letterSpacing: 2,
                marginTop: 4,
                marginBottom: 0,
              }}
            >
              ✦ Your Private Journey Companion ✦
            </p>

            {/* Illustrated vignette — tiny skyline */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: 8,
                marginTop: 16,
                marginBottom: 8,
                opacity: 0.6,
                fontSize: 18,
              }}
            >
              🌲 🏯 🌸 ⛩ 🌿 🌸 🌲
            </div>

            {/* Thin decorative line */}
            <div
              style={{
                height: 1,
                background:
                  'linear-gradient(to right, transparent, rgba(232,200,74,0.4), transparent)',
                marginBottom: 20,
              }}
            />

            {/* Input section */}
            <div style={{ width: '100%' }}>
              <label
                style={{
                  display: 'block',
                  fontFamily: "'Caveat', cursive",
                  fontStyle: 'italic',
                  fontWeight: 700,
                  fontSize: 16,
                  color: 'rgba(232,200,74,0.75)',
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                }}
              >
                Where shall we journey?
              </label>

              {/* Input with pin icon */}
              <div style={{ position: 'relative', marginBottom: 14 }}>
                {isLoaded ? (
                  <Autocomplete
                    onLoad={(ac) => { autocompleteRef.current = ac }}
                    onPlaceChanged={() => {
                      const place = autocompleteRef.current?.getPlace()
                      if (place?.formatted_address || place?.name) {
                        setCity(place.formatted_address ?? place.name ?? city)
                      }
                    }}
                    types={['(cities)']}
                  >
                    <input
                      type="text"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Kyoto, Lisbon, Oaxaca..."
                      style={{
                        width: '100%',
                        padding: '12px 42px 12px 16px',
                        background: '#FFF5F0',
                        border: '1.5px solid rgba(42,63,53,0.5)',
                        borderRadius: 8,
                        fontFamily: "'Nunito', sans-serif",
                        fontSize: 15,
                        color: '#2A3F35',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    />
                  </Autocomplete>
                ) : (
                  <input
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Kyoto, Lisbon, Oaxaca..."
                    style={{
                      width: '100%',
                      padding: '12px 42px 12px 16px',
                      background: '#FFF5F0',
                      border: '1.5px solid rgba(42,63,53,0.5)',
                      borderRadius: 8,
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: 15,
                      color: '#2A3F35',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                )}
                <span
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: 16,
                    pointerEvents: 'none',
                  }}
                >
                  📍
                </span>
              </div>

              <button
                onClick={() => {
                  if (city.trim()) onSubmit(city.trim())
                }}
                disabled={!city.trim()}
                onMouseEnter={() => setHoverBtn(true)}
                onMouseLeave={() => setHoverBtn(false)}
                style={{
                  width: '100%',
                  padding: '13px 24px',
                  background: city.trim() ? '#E8C84A' : 'rgba(232,200,74,0.35)',
                  border: '2px solid',
                  borderColor: city.trim() ? '#2A3F35' : 'rgba(42,63,53,0.3)',
                  borderRadius: 8,
                  fontFamily: "'Fraunces', serif",
                  fontStyle: 'italic',
                  fontWeight: 600,
                  fontSize: 16,
                  color: city.trim() ? '#2A3F35' : 'rgba(42,63,53,0.5)',
                  cursor: city.trim() ? 'pointer' : 'not-allowed',
                  letterSpacing: '0.03em',
                  transition: 'all 0.2s ease',
                  boxShadow:
                    city.trim() && hoverBtn
                      ? '4px 6px 0px #2A3F35'
                      : city.trim()
                        ? '2px 3px 0px rgba(42,63,53,0.5)'
                        : 'none',
                  transform: city.trim() && hoverBtn ? 'translateY(-2px)' : 'none',
                }}
              >
                Open the Book ✦
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
