import React from 'react'

export default function SessionPlan({ session }){
  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-ink">Today’s Plan</h2>
        <span className="text-xs text-muted">{session.date}</span>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {session.blocks.map((b,idx)=>(
          <div key={idx} className="border border-neutral-800 rounded-xl p-3">
            <div className="text-sm font-semibold mb-2">{b.name}</div>
            <ul className="text-sm text-ink/90 list-disc pl-5 space-y-1">
              {b.items.map((it,i)=>(<li key={i}>{it}</li>))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
