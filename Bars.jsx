import React from 'react'

export default function Bars({ data=[], label='Training Load' }){
  const w=240, h=80, pad=8
  const max = Math.max(...data, 1)
  const bw = (w-2*pad)/data.length - 4
  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="text-sm text-muted mb-2">{label}</div>
      <svg width={w} height={h}>
        {data.map((v,i)=>{
          const x = pad + i*((w-2*pad)/data.length)
          const hh = ((v/max)*(h-2*pad))
          return <rect key={i} x={x} y={h-pad-hh} width={bw} height={hh} fill="#a78bfa" rx="3" />
        })}
      </svg>
      <div className="text-xs text-muted mt-1">7-day avg: <span className="text-ink">{(data.reduce((a,b)=>a+b,0)/Math.max(1,data.length)).toFixed(1)}</span></div>
    </div>
  )
}
