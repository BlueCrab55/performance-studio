import React from 'react'

export default function Sparkline({ data=[], label='HRV (ms)' }){
  const w=240, h=64, pad=6
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const d = data.map((v,i)=>{
    const x = pad + (i*(w-2*pad)/(data.length-1||1))
    const y = h - pad - ((v-min)/(max-min||1))*(h-2*pad)
    return [x,y]
  })
  const path = d.map((p,i)=> (i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')
  const last = data[data.length-1]
  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="text-sm text-muted mb-2">{label}</div>
      <svg width={w} height={h}>
        <path d={path} fill="none" stroke="#22d3ee" strokeWidth="2"/>
      </svg>
      <div className="text-xs text-muted mt-1">Last: <span className="text-ink">{last}</span></div>
    </div>
  )
}
