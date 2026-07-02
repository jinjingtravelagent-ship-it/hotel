'use client'

import { useState, useCallback, useRef, useMemo, useEffect } from 'react'
import Image from 'next/image'
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api'
import { MockHotel, CATEGORY_CONFIG, SHAPE_CLIP } from './mock-data'
import { CATEGORY_ICONS } from './CategoryIcons'

interface IllustratedMapProps {
  allHotels: MockHotel[]
  recommendedHotels: MockHotel[]
  onPinClick: (hotel: MockHotel, origin: 'map' | 'results') => void
  city: string
  onGoBack?: () => void
}

const GHIBLI_MAP_STYLE: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry',             stylers: [{ color: '#F5E6C8' }] },
  { elementType: 'labels.text.fill',     stylers: [{ color: '#2A3F35' }] },
  { elementType: 'labels.text.stroke',   stylers: [{ color: '#FFF5F0' }] },
  { featureType: 'water',       elementType: 'geometry',         stylers: [{ color: '#B8D4E8' }] },
  { featureType: 'water',       elementType: 'labels.text.fill', stylers: [{ color: '#5A8F6A' }] },
  { featureType: 'road',        elementType: 'geometry',         stylers: [{ color: '#E8D5B0' }] },
  { featureType: 'road',        elementType: 'geometry.stroke',  stylers: [{ color: '#D4C090' }] },
  { featureType: 'road.highway',elementType: 'geometry',         stylers: [{ color: '#E0C898' }] },
  { featureType: 'landscape',   elementType: 'geometry',         stylers: [{ color: '#FAF0DC' }] },
  { featureType: 'poi',         elementType: 'geometry',         stylers: [{ color: '#DDD8C4' }] },
  { featureType: 'poi.park',    elementType: 'geometry',         stylers: [{ color: '#C5DBB0' }] },
  { featureType: 'poi.park',    elementType: 'labels.text.fill', stylers: [{ color: '#5A8F6A' }] },
  { featureType: 'transit',     elementType: 'geometry',         stylers: [{ color: '#E8D5B0' }] },
  { featureType: 'administrative',            elementType: 'geometry.stroke', stylers: [{ color: '#C9B99A' }] },
  { featureType: 'administrative.land_parcel',elementType: 'labels',          stylers: [{ visibility: 'off' }] },
  { featureType: 'poi',                       elementType: 'labels',          stylers: [{ visibility: 'off' }] },
  { featureType: 'road.local',                elementType: 'labels',          stylers: [{ visibility: 'off' }] },
]

// Must be outside component for stable reference — avoids unnecessary re-loads
const LIBRARIES: ['places'] = ['places']

// Category badge — Ghibli SVG icon in a shaped container
function CategoryBadge({ category, isSelected, size }: { category: MockHotel['category'], isSelected: boolean, size: number }) {
  const cfg = CATEGORY_CONFIG[category]
  const clip = SHAPE_CLIP[cfg.shape]
  const isLeaf = cfg.shape === 'leaf'
  const isCircle = cfg.shape === 'circle'
  const IconComponent = CATEGORY_ICONS[category]

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: cfg.bg,
        clipPath: (!isLeaf && !isCircle && clip !== 'none') ? clip : undefined,
        borderRadius: isCircle ? '50%' : isLeaf ? '60% 40% 60% 40% / 40% 60% 40% 60%' : '4px',
        border: `2px solid ${cfg.color}`,
        boxShadow: isSelected
          ? `0 3px 8px ${cfg.color}88`
          : `0 2px 6px ${cfg.color}44`,
        transition: 'all 0.2s',
        marginBottom: 2,
        flexShrink: 0,
        overflow: 'hidden',
      }}
      title={cfg.label}
    >
      {IconComponent && <IconComponent size={size - 10} />}
    </div>
  )
}

export default function IllustratedMap({ allHotels, recommendedHotels, onPinClick, city, onGoBack }: IllustratedMapProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const mapRef = useRef<google.maps.Map | null>(null)

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? '',
    libraries: LIBRARIES,
  })

  // Compute center from hotel coordinates or fall back to city default (Kyoto)
  const center = useMemo(() => {
    const hotelsWithCoords = allHotels.filter(h => h.lat && h.lng)
    if (hotelsWithCoords.length > 0) {
      const avgLat = hotelsWithCoords.reduce((s, h) => s + (h.lat ?? 0), 0) / hotelsWithCoords.length
      const avgLng = hotelsWithCoords.reduce((s, h) => s + (h.lng ?? 0), 0) / hotelsWithCoords.length
      return { lat: avgLat, lng: avgLng }
    }
    return { lat: 35.0116, lng: 135.7681 }
  }, [allHotels])

  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map
  }, [])

  // Re-fit bounds whenever hotels change (new city loaded or scout results update)
  useEffect(() => {
    if (!mapRef.current) return
    const hotelsWithCoords = allHotels.filter(h => h.lat && h.lng)
    if (hotelsWithCoords.length > 0) {
      const bounds = new window.google.maps.LatLngBounds()
      hotelsWithCoords.forEach(h => {
        if (h.lat && h.lng) bounds.extend({ lat: h.lat, lng: h.lng })
      })
      if (!bounds.isEmpty()) mapRef.current.fitBounds(bounds, 60)
    }
  }, [allHotels])

  const mapOptions: google.maps.MapOptions = {
    styles: GHIBLI_MAP_STYLE,
    disableDefaultUI: true,
    zoomControl: false,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    gestureHandling: 'greedy',
    minZoom: 10,
    maxZoom: 18,
  }

  if (!isLoaded) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F5E6C8', borderRadius: 10, border: '1.5px solid #2A3F35' }}>
        <div style={{ fontFamily: "'Caveat', cursive", fontSize: 16, color: '#2A3F35', opacity: 0.6 }}>
          Loading map...
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div style={{ flex: 1, background: '#F5E6C8', borderRadius: 10, border: '1.5px solid #2A3F35', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: "'Caveat', cursive", color: '#2A3F35', opacity: 0.5 }}>Map unavailable</span>
      </div>
    )
  }

  return (
    <div style={{ flex: 1, position: 'relative', borderRadius: 10, overflow: 'hidden', border: '1.5px solid #2A3F35' }}>
      {/* Illustrated paint layer over Google Map */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', borderRadius: 10,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cellipse cx='40' cy='28' rx='4' ry='7' fill='%235A8F6A' opacity='0.04'/%3E%3Cellipse cx='40' cy='52' rx='4' ry='7' fill='%235A8F6A' opacity='0.04'/%3E%3Cellipse cx='28' cy='40' rx='7' ry='4' fill='%235A8F6A' opacity='0.04'/%3E%3Cellipse cx='52' cy='40' rx='7' ry='4' fill='%235A8F6A' opacity='0.04'/%3E%3Ccircle cx='40' cy='40' r='2' fill='%23E8C84A' opacity='0.06'/%3E%3C/svg%3E")`,
        backgroundSize: '80px 80px',
        mixBlendMode: 'multiply',
      }} />
      {/* Watercolor edge vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', borderRadius: 10,
        background: 'radial-gradient(ellipse at center, transparent 60%, rgba(245,230,200,0.35) 100%)',
        mixBlendMode: 'multiply',
      }} />
      {/* Filter wrapper — CSS filter on a div, not on the GoogleMap directly */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 10, overflow: 'hidden',
        filter: 'saturate(1.5) contrast(0.9) sepia(0.15) brightness(1.04)',
      }}>
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={center}
        zoom={14}
        options={mapOptions}
        onLoad={onMapLoad}
      >
        {allHotels.map((hotel, index) => {
          if (!hotel.lat || !hotel.lng) return null
          const recIndex = recommendedHotels.findIndex(r => r.placeId === hotel.placeId)
          const isRecommended = recIndex !== -1
          const ranking = isRecommended ? recIndex + 1 : null
          const isSelected = index === hoveredIndex
          const cfg = CATEGORY_CONFIG[hotel.category]
          const validPrices = hotel.prices.map(p => p.cost).filter(c => c > 0)
          const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : 999
          const pinSize = 36 // all pins same size now

          return (
            <OverlayView
              key={hotel.placeId}
              position={{ lat: hotel.lat, lng: hotel.lng }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <div
                style={{
                  transform: 'translate(-50%, -100%)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: recommendedHotels.length > 0 && !isRecommended ? 0.72 : 1,
                  zIndex: isRecommended ? 20 : 10,
                  position: 'relative',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => onPinClick(hotel, isRecommended ? 'results' : 'map')}
              >
                {/* Hover card — shown for ALL pins on hover */}
                {isSelected && (
                  <div style={{
                    background: cfg.bg,
                    border: `2.5px solid ${cfg.color}`,
                    borderRadius: 12,
                    boxShadow: `4px 4px 0px 0px #FFAA8A`,
                    overflow: 'hidden',
                    minWidth: 130,
                    maxWidth: 150,
                    marginBottom: 4,
                    animation: 'fadeInPin 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}>
                    <div style={{ position: 'relative', width: '100%', height: 70, overflow: 'hidden' }}>
                      <Image
                        src={hotel.coverImage}
                        alt={hotel.name}
                        fill
                        unoptimized
                        sizes="150px"
                        style={{ objectFit: 'cover' }}
                      />
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: cfg.color }} />
                    </div>
                    <div style={{ padding: '5px 8px 6px' }}>
                      <div style={{
                        fontFamily: "'Fraunces', serif",
                        fontStyle: 'italic',
                        fontWeight: 800,
                        fontSize: 11,
                        color: cfg.color,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}>
                        {hotel.name}
                      </div>
                      <div style={{ fontFamily: "'Caveat', cursive", fontSize: 11, color: '#1a1a1a', fontWeight: 700 }}>
                        {minPrice < 999 ? `$${minPrice}/nt` : 'Price TBD'}
                      </div>
                    </div>
                  </div>
                )}

                {/* Badge row: ranking badge + category badge + price badge */}
                <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 2 }}>
                  {/* Ranking badge */}
                  {ranking && (
                    <div style={{
                      position: 'absolute', top: -8, left: -8, zIndex: 6,
                      width: 20, height: 20, borderRadius: '50%',
                      background: '#E8C84A', border: '2px solid #2A3F35',
                      fontFamily: "'Caveat', cursive", fontSize: 11, fontWeight: 700,
                      color: '#2A3F35', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '1px 1px 0px #2A3F35',
                    }}>
                      {ranking}
                    </div>
                  )}

                  <CategoryBadge category={hotel.category} isSelected={index === hoveredIndex} size={pinSize} />

                  {/* Price badge — ALL pins */}
                  <div style={{
                    position: 'absolute', top: -6, right: -14,
                    background: '#FFF5F0',
                    border: `1.5px solid ${cfg.color}`,
                    borderRadius: 20, padding: '1px 5px',
                    fontFamily: "'Caveat', cursive", fontSize: 11, fontWeight: 700,
                    color: '#1a1a1a', whiteSpace: 'nowrap',
                    boxShadow: '1px 1px 0px rgba(0,0,0,0.1)', zIndex: 5,
                  }}>
                    {minPrice > 0 ? `$${minPrice}` : '—'}
                  </div>
                </div>

                {/* Triangle pointer */}
                <div style={{
                  width: 0, height: 0,
                  borderLeft: '7px solid transparent',
                  borderRight: '7px solid transparent',
                  borderTop: `9px solid ${cfg.color}`,
                }} />
              </div>
            </OverlayView>
          )
        })}
      </GoogleMap>
      </div>{/* end filter wrapper */}

      {/* Custom Ghibli zoom controls */}
      <div style={{
        position: 'absolute', bottom: 20, right: 16, zIndex: 30,
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        {([{ label: '+', delta: 1 }, { label: '−', delta: -1 }] as const).map(({ label, delta }) => (
          <button
            key={label}
            onClick={() => {
              const current = mapRef.current?.getZoom() ?? 14
              mapRef.current?.setZoom(current + delta)
            }}
            style={{
              width: 36, height: 36,
              borderRadius: 8,
              background: '#FFF5F0',
              border: '2px solid #2A3F35',
              boxShadow: '3px 3px 0px #2A3F35',
              fontFamily: "'Oswald', sans-serif",
              fontSize: 20, fontWeight: 700,
              color: '#2A3F35',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.1s, box-shadow 0.1s',
              lineHeight: 1,
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLElement).style.transform = 'translate(-1px,-1px)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '4px 4px 0px #2A3F35'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLElement).style.transform = 'none'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '3px 3px 0px #2A3F35'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* fadeInPin keyframe */}
      <style>{`
        @keyframes fadeInPin {
          0%   { opacity: 0; transform: translateY(-8px) scale(0.88); }
          60%  { opacity: 1; transform: translateY(2px) scale(1.03); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  )
}
