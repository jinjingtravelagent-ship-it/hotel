// Ghibli-style hand-drawn SVG icons for each hotel category

interface IconProps {
  size?: number
}

// 🏠 Boutique — cozy storybook cottage
export function BoutiqueIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Roof */}
      <path d="M4 16 L16 5 L28 16" fill="#D4845A" stroke="#2A3F35" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Chimney */}
      <rect x="20" y="7" width="4" height="7" rx="1" fill="#C26840" stroke="#2A3F35" strokeWidth="1.5" />
      {/* Smoke curls */}
      <path d="M22 6 Q21 4 22 2.5 Q23 1 22 0" stroke="#B8A090" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M24 6.5 Q23.2 4.5 24 3 Q24.8 1.5 24 0.5" stroke="#B8A090" strokeWidth="1" strokeLinecap="round" fill="none" />
      {/* House body */}
      <rect x="7" y="16" width="18" height="13" rx="1.5" fill="#FFF5F0" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Door */}
      <rect x="13" y="22" width="6" height="7" rx="3" fill="#D4845A" stroke="#2A3F35" strokeWidth="1.5" />
      {/* Door knob */}
      <circle cx="18" cy="26" r="0.8" fill="#2A3F35" />
      {/* Left window */}
      <rect x="9" y="19" width="4" height="4" rx="1" fill="#C8E8F5" stroke="#2A3F35" strokeWidth="1.3" />
      <line x1="11" y1="19" x2="11" y2="23" stroke="#2A3F35" strokeWidth="0.8" />
      <line x1="9" y1="21" x2="13" y2="21" stroke="#2A3F35" strokeWidth="0.8" />
      {/* Right window */}
      <rect x="19" y="19" width="4" height="4" rx="1" fill="#C8E8F5" stroke="#2A3F35" strokeWidth="1.3" />
      <line x1="21" y1="19" x2="21" y2="23" stroke="#2A3F35" strokeWidth="0.8" />
      <line x1="19" y1="21" x2="23" y2="21" stroke="#2A3F35" strokeWidth="0.8" />
      {/* Flower by door */}
      <circle cx="10" cy="29" r="1.5" fill="#FFAA8A" stroke="#2A3F35" strokeWidth="1" />
      <line x1="10" y1="27.5" x2="10" y2="31" stroke="#5A8F6A" strokeWidth="1" />
    </svg>
  )
}

// 🏢 Modern — sleek tower with soft Ghibli touch
export function ModernIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main tower */}
      <rect x="9" y="6" width="14" height="23" rx="2" fill="#E8F4E8" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Tower top antenna */}
      <line x1="16" y1="6" x2="16" y2="2" stroke="#2A3F35" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="1.5" r="1" fill="#E8C84A" stroke="#2A3F35" strokeWidth="1" />
      {/* Window grid */}
      {[8, 11, 14, 17, 20, 23].map((y, i) => (
        <g key={i}>
          <rect x="11" y={y} width="3" height="2.5" rx="0.5" fill="#B8D4E8" stroke="#2A3F35" strokeWidth="0.8" />
          <rect x="18" y={y} width="3" height="2.5" rx="0.5" fill="#B8D4E8" stroke="#2A3F35" strokeWidth="0.8" />
        </g>
      ))}
      {/* Lit window (warm yellow) */}
      <rect x="11" y="17" width="3" height="2.5" rx="0.5" fill="#E8C84A" stroke="#2A3F35" strokeWidth="0.8" />
      {/* Ground */}
      <rect x="6" y="29" width="20" height="2.5" rx="1.2" fill="#5A8F6A" stroke="#2A3F35" strokeWidth="1.5" />
      {/* Small tree */}
      <circle cx="6" cy="27" r="2.5" fill="#5A8F6A" stroke="#2A3F35" strokeWidth="1.2" />
      <line x1="6" y1="29" x2="6" y2="31" stroke="#2A3F35" strokeWidth="1" />
      <circle cx="26" cy="27" r="2" fill="#5A8F6A" stroke="#2A3F35" strokeWidth="1.2" />
      <line x1="26" y1="29" x2="26" y2="31" stroke="#2A3F35" strokeWidth="1" />
    </svg>
  )
}

// 🎨 Design — artist palette with paintbrush
export function DesignIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Palette body */}
      <path d="M6 18 C4 12 7 5 14 4 C21 3 27 8 26 15 C25 20 21 23 17 22 C15 21.5 14 20 14 20 C13 18 11 18 10 19 C8 20.5 7 21 6 18Z" fill="#FFF5F0" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Thumb hole */}
      <ellipse cx="10.5" cy="20" rx="2" ry="1.5" fill="#F5E6C8" stroke="#2A3F35" strokeWidth="1.3" />
      {/* Paint dots */}
      <circle cx="13" cy="8"  r="2.2" fill="#FF8C72"  stroke="#2A3F35" strokeWidth="1.2" />
      <circle cx="18" cy="6"  r="2.2" fill="#E8C84A"  stroke="#2A3F35" strokeWidth="1.2" />
      <circle cx="22" cy="9"  r="2.2" fill="#9B7EC8"  stroke="#2A3F35" strokeWidth="1.2" />
      <circle cx="24" cy="14" r="2.2" fill="#5A8F6A"  stroke="#2A3F35" strokeWidth="1.2" />
      <circle cx="22" cy="19" r="2.2" fill="#B8D4E8"  stroke="#2A3F35" strokeWidth="1.2" />
      {/* Paintbrush */}
      <rect x="22" y="20" width="3" height="10" rx="1.5" transform="rotate(-40 22 20)" fill="#D4845A" stroke="#2A3F35" strokeWidth="1.3" />
      <path d="M27.5 24 Q29 26 28 28 Q26.5 29.5 25 28Z" fill="#9B7EC8" stroke="#2A3F35" strokeWidth="1" />
    </svg>
  )
}

// ⛩ Ryokan — torii gate with cherry blossoms
export function RyokanIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top crossbar (curved) */}
      <path d="M3 10 Q16 6 29 10" stroke="#C4403C" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Second crossbar */}
      <line x1="6" y1="14" x2="26" y2="14" stroke="#C4403C" strokeWidth="2" strokeLinecap="round" />
      {/* Left pillar */}
      <line x1="8" y1="11" x2="8" y2="29" stroke="#C4403C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Right pillar */}
      <line x1="24" y1="11" x2="24" y2="29" stroke="#C4403C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Pillar feet */}
      <rect x="5.5" y="27" width="5" height="3" rx="1" fill="#C4403C" stroke="#2A3F35" strokeWidth="1" />
      <rect x="21.5" y="27" width="5" height="3" rx="1" fill="#C4403C" stroke="#2A3F35" strokeWidth="1" />
      {/* Cherry blossoms left */}
      <circle cx="4"  cy="7"  r="1.5" fill="#F4A8B8" />
      <circle cx="6"  cy="5"  r="1.2" fill="#F4A8B8" />
      <circle cx="8"  cy="7.5" r="1.3" fill="#F4A8B8" />
      {/* Cherry blossoms right */}
      <circle cx="24" cy="6"  r="1.5" fill="#F4A8B8" />
      <circle cx="26" cy="4"  r="1.2" fill="#F4A8B8" />
      <circle cx="28" cy="7"  r="1.3" fill="#F4A8B8" />
      {/* Center small blossom */}
      <circle cx="16" cy="4"  r="1.2" fill="#F4A8B8" />
      {/* Blossom centers */}
      <circle cx="4"  cy="7"  r="0.5" fill="#E8C84A" />
      <circle cx="24" cy="6"  r="0.5" fill="#E8C84A" />
      <circle cx="16" cy="4"  r="0.4" fill="#E8C84A" />
    </svg>
  )
}

// 🌿 Wellness — onsen hot spring with steam
export function WellnessIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Steam curls */}
      <path d="M10 13 Q9 10 10 8 Q11 6 10 4" stroke="#B8D4E8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M16 12 Q15 9  16 7 Q17 5 16 3" stroke="#B8D4E8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M22 13 Q21 10 22 8 Q23 6 22 4" stroke="#B8D4E8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Pool / tub body */}
      <path d="M4 18 Q4 28 16 29 Q28 28 28 18 L28 17 Q16 14 4 17Z" fill="#B8D4E8" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Water surface shimmer */}
      <path d="M7 20 Q11 18.5 16 20 Q21 21.5 25 20" stroke="#FFF5F0" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* Tub rim */}
      <path d="M3 17 Q16 13.5 29 17" stroke="#2A3F35" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Tub base */}
      <rect x="5" y="28" width="22" height="3" rx="1.5" fill="#5A8F6A" stroke="#2A3F35" strokeWidth="1.5" />
      {/* Bamboo decoration */}
      <rect x="27" y="14" width="2.5" height="10" rx="1" fill="#5A8F6A" stroke="#2A3F35" strokeWidth="1" />
      <line x1="27" y1="17" x2="29.5" y2="17" stroke="#2A3F35" strokeWidth="0.8" />
      <line x1="27" y1="20" x2="29.5" y2="20" stroke="#2A3F35" strokeWidth="0.8" />
      {/* Water bubble */}
      <circle cx="12" cy="22" r="1" fill="#FFF5F0" opacity="0.7" />
      <circle cx="19" cy="23" r="0.8" fill="#FFF5F0" opacity="0.7" />
    </svg>
  )
}

// 👑 Luxury — ornate crown with gems
export function LuxuryIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crown base band */}
      <rect x="4" y="20" width="24" height="7" rx="2" fill="#E8C84A" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Crown body */}
      <path d="M4 20 L4 10 L10 16 L16 6 L22 16 L28 10 L28 20Z" fill="#E8C84A" stroke="#2A3F35" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Center gem (ruby) */}
      <path d="M14 22 L16 19.5 L18 22 L16 24.5Z" fill="#C4403C" stroke="#2A3F35" strokeWidth="1" />
      {/* Left gem */}
      <circle cx="9" cy="22.5" r="1.8" fill="#9B7EC8" stroke="#2A3F35" strokeWidth="1" />
      {/* Right gem */}
      <circle cx="23" cy="22.5" r="1.8" fill="#B8D4E8" stroke="#2A3F35" strokeWidth="1" />
      {/* Crown top pearls */}
      <circle cx="16" cy="5.5" r="2"   fill="#FFF5F0" stroke="#2A3F35" strokeWidth="1.3" />
      <circle cx="16" cy="5.5" r="0.8" fill="#E8C84A" />
      <circle cx="10" cy="15.5" r="1.5" fill="#FFF5F0" stroke="#2A3F35" strokeWidth="1.2" />
      <circle cx="22" cy="15.5" r="1.5" fill="#FFF5F0" stroke="#2A3F35" strokeWidth="1.2" />
      {/* Sparkles */}
      <path d="M26 7 L26.5 5.5 L27 7 L28.5 7.5 L27 8 L26.5 9.5 L26 8 L24.5 7.5Z" fill="#E8C84A" stroke="#2A3F35" strokeWidth="0.5" />
      <path d="M5 8 L5.3 7 L5.6 8 L6.6 8.3 L5.6 8.6 L5.3 9.6 L5 8.6 L4 8.3Z" fill="#E8C84A" stroke="#2A3F35" strokeWidth="0.5" />
    </svg>
  )
}

// 🎒 Budget — cute travel backpack
export function BudgetIcon({ size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Backpack body */}
      <rect x="7" y="10" width="18" height="18" rx="4" fill="#B8D4E8" stroke="#2A3F35" strokeWidth="1.8" />
      {/* Top flap */}
      <rect x="7" y="10" width="18" height="7" rx="4" fill="#6B8FBF" stroke="#2A3F35" strokeWidth="1.8" />
      <line x1="7" y1="15" x2="25" y2="15" stroke="#2A3F35" strokeWidth="1.2" />
      {/* Front pocket */}
      <rect x="10" y="20" width="12" height="6" rx="2.5" fill="#6B8FBF" stroke="#2A3F35" strokeWidth="1.5" />
      {/* Pocket zipper */}
      <line x1="12" y1="22" x2="20" y2="22" stroke="#2A3F35" strokeWidth="1" strokeLinecap="round" />
      <circle cx="20" cy="22" r="1" fill="#E8C84A" stroke="#2A3F35" strokeWidth="0.8" />
      {/* Shoulder straps */}
      <path d="M10 10 Q8 6 10 4 Q12 2 12 4 L12 10" fill="none" stroke="#2A3F35" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 10 Q24 6 22 4 Q20 2 20 4 L20 10" fill="none" stroke="#2A3F35" strokeWidth="1.8" strokeLinecap="round" />
      {/* Top handle */}
      <path d="M13 10 Q16 7 19 10" fill="none" stroke="#2A3F35" strokeWidth="1.8" strokeLinecap="round" />
      {/* Compass pin decoration */}
      <circle cx="16" cy="15" r="2" fill="#E8C84A" stroke="#2A3F35" strokeWidth="1" />
      <line x1="16" y1="13.5" x2="16" y2="14" stroke="#2A3F35" strokeWidth="0.8" />
      <line x1="16" y1="16" x2="16" y2="16.5" stroke="#2A3F35" strokeWidth="0.8" />
    </svg>
  )
}

// Map category key → icon component
export const CATEGORY_ICONS: Record<string, React.FC<IconProps>> = {
  boutique:  BoutiqueIcon,
  modern:    ModernIcon,
  design:    DesignIcon,
  ryokan:    RyokanIcon,
  wellness:  WellnessIcon,
  luxury:    LuxuryIcon,
  budget:    BudgetIcon,
}
