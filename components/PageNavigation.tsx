'use client'

interface PageNavigationProps {
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
}

export default function PageNavigation({ current, total, onPrev, onNext }: PageNavigationProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        borderTop: '1px solid rgba(212,184,150,0.4)',
        position: 'relative',
      }}
    >
      <button
        onClick={onPrev}
        disabled={current === 0}
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: 16,
          color: current === 0 ? 'rgba(42,63,53,0.25)' : '#2A3F35',
          background: 'none',
          border: 'none',
          cursor: current === 0 ? 'default' : 'pointer',
          padding: '4px 0',
        }}
      >
        ← Prev
      </button>

      <span
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: 15,
          color: 'rgba(42,63,53,0.55)',
        }}
      >
        {current + 1} / {total}
      </span>

      <button
        onClick={onNext}
        disabled={current === total - 1}
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: 16,
          color: current === total - 1 ? 'rgba(42,63,53,0.25)' : '#2A3F35',
          background: 'none',
          border: 'none',
          cursor: current === total - 1 ? 'default' : 'pointer',
          padding: '4px 0',
        }}
      >
        Next →
      </button>

      {/* Dog-ear effect */}
      <div
        style={{
          position: 'absolute',
          right: -2,
          bottom: -2,
          width: 0,
          height: 0,
          borderStyle: 'solid',
          borderWidth: '0 0 18px 18px',
          borderColor: 'transparent transparent #d4b896 transparent',
          filter: 'drop-shadow(-1px -1px 1px rgba(0,0,0,0.08))',
        }}
      />
    </div>
  )
}
