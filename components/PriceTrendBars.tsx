'use client'

import { MockHotelPrice } from './mock-data'

interface PriceTrendBarsProps {
  prices: MockHotelPrice[]
}

export default function PriceTrendBars({ prices }: PriceTrendBarsProps) {
  const maxCost = Math.max(...prices.map(p => p.cost))

  return (
    <div className="space-y-2">
      <p style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: 14, color: '#768C76', marginBottom: 12 }}>Seasonal Price Index</p>
      {prices.map(p => (
        <div key={p.season} className="flex items-center gap-3">
          <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: 14 }} className="w-24 shrink-0 text-[#2C3E35]">{p.season}</span>
          <div className="flex-1 h-5 bg-[#2C3E35]/5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2 ${
                p.peak ? 'bg-[#DDA7A5]' : 'bg-[#768C76]/60'
              }`}
              style={{ width: `${(p.cost / maxCost) * 100}%` }}
            />
          </div>
          <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: 14 }} className="text-[#2C3E35] w-16 text-right">${p.cost}/night</span>
        </div>
      ))}
    </div>
  )
}
