import React from 'react'

export default function Candidates({ list=[] }){
  return (
    <div className="bg-card rounded-2xl p-4 shadow-soft">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-ink">Exercise Candidates</h2>
        <span className="text-xs text-muted">{list.length} items</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {list.map((c,idx)=>(
          <div key={idx} className="border border-neutral-800 rounded-xl p-3">
            <div className="font-semibold">{c.name}</div>
            <div className="text-xs text-muted">Pattern: {c.pattern}</div>
            <div className="text-xs text-muted">Options: {c.options.join(', ')}</div>
            <div className="text-xs text-muted">Default: {c.defaultContraction}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
