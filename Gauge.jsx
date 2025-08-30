import React from 'react'

export default function Gauge({ value=0, label='Readiness' }){
  const clamped = Math.max(0, Math.min(100, value))
  const angle = (clamped/100) * 180
  const color = clamped >= 80 ? 'stroke-good' : clamped >= 60 ? 'stroke-accent' : clamped >= 40 ? 'stroke-warn' : 'stroke-bad'
  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="text-sm text-muted mb-2">{label}</div>
      <div className="flex items-center gap-4">
        <svg width="140" height="80" viewBox="0 0 140 80">
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee"/>
              <stop offset="100%" stopColor="#4ade80"/>
            </linearGradient>
          </defs>
          <path d="M10,70 A60,60 0 0,1 130,70" fill="none" stroke="url(#grad)" strokeWidth="12" opacity="0.3"/>
          <g transform="translate(70,70)">
            <line x1="0" y1="0" x2="{Math.cos((-90+angle)*Math.PI/180)*55}" y2="{Math.sin((-90+angle)*Math.PI/180)*55}" className={color} strokeWidth="4" strokeLinecap="round"/>
            <circle cx="0" cy="0" r="4" fill="#fff"/>
          </g>
        </svg>
        <div>
          <div className="text-3xl font-bold text-ink">{clamped}</div>
          <div className="text-xs text-muted">/ 100</div>
        </div>
      </div>
    </div>
  )
}
