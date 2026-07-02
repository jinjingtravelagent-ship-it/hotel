'use client'

const TASTE_CHIPS = [
  { id: 'design-forward', label: '🌿 Design-Forward' },
  { id: 'low-crowd', label: '🤫 Low Crowd' },
  { id: 'local-culture', label: '🏮 Local Culture' },
  { id: 'nature', label: '🌱 Nature' },
]

interface InputPageProps {
  city: string
  vibeQuery: string
  tasteFilters: string[]
  isLoading: boolean
  onVibeQueryChange: (v: string) => void
  onToggleFilter: (id: string) => void
  onScout: () => void
}

export default function InputPage({
  city,
  vibeQuery,
  tasteFilters,
  isLoading,
  onVibeQueryChange,
  onToggleFilter,
  onScout,
}: InputPageProps) {
  if (isLoading) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 28px',
          gap: 20,
        }}
      >
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            fontSize: 18,
            color: '#5A8F6A',
            textAlign: 'center',
            marginBottom: 8,
          }}
        >
          ✦ Consulting the spirits of travel... ✦
        </p>

        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="ghibli-shimmer"
            style={{
              width: '100%',
              height: 72,
              borderRadius: 10,
              border: '1px solid rgba(212,184,150,0.5)',
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 24px 20px',
        overflow: 'auto',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 18 }}>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            fontSize: 20,
            color: '#1a1a1a',
            marginBottom: 6,
          }}
        >
          Describe your ideal stay
        </p>
        <div
          style={{
            width: 40,
            height: 1,
            background: 'linear-gradient(to right, #E8C84A, transparent)',
          }}
        />
      </div>

      {/* Textarea */}
      <textarea
        value={vibeQuery}
        onChange={e => onVibeQueryChange(e.target.value)}
        placeholder="A quiet inn hidden in bamboo forests, with a private onsen and handwritten menus..."
        rows={4}
        style={{
          width: '100%',
          padding: '12px 14px',
          background: '#FFF5F0',
          border: '1.5px solid #d4b896',
          borderRadius: 10,
          fontFamily: "'Nunito', sans-serif",
          fontSize: 13,
          color: '#2A3F35',
          lineHeight: 1.6,
          resize: 'none',
          outline: 'none',
          boxSizing: 'border-box',
          marginBottom: 18,
        }}
      />

      {/* Taste filter chips */}
      <div style={{ marginBottom: 20 }}>
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontWeight: 700,
            fontSize: 14,
            color: 'rgba(42,63,53,0.5)',
            marginBottom: 8,
          }}
        >
          Refine by vibe:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {TASTE_CHIPS.map(chip => {
            const active = tasteFilters.includes(chip.id)
            return (
              <button
                key={chip.id}
                onClick={() => onToggleFilter(chip.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 20,
                  border: `1.5px solid ${active ? '#5A8F6A' : '#d4b896'}`,
                  background: active ? '#5A8F6A' : 'transparent',
                  color: active ? '#FFF5F0' : '#2A3F35',
                  fontFamily: "'Caveat', cursive",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {chip.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Destination display */}
      <p
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: 15,
          color: 'rgba(42,63,53,0.5)',
          marginBottom: 16,
        }}
      >
        Scouting: <span style={{ color: '#2A3F35', fontWeight: 700 }}>{city}</span>
      </p>

      {/* Scout button */}
      <button
        onClick={onScout}
        style={{
          width: '100%',
          padding: '13px 20px',
          background: '#5A8F6A',
          border: '2px solid rgba(232,200,74,0.5)',
          borderRadius: 10,
          fontFamily: "'Fraunces', serif",
          fontWeight: 600,
          fontSize: 15,
          color: '#FFF5F0',
          cursor: 'pointer',
          letterSpacing: '0.03em',
          boxShadow: '0 4px 16px rgba(232,200,74,0.2)',
          transition: 'all 0.2s ease',
          marginTop: 'auto',
        }}
      >
        Scout this City ✦
      </button>
    </div>
  )
}
