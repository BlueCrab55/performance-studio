import React from 'react'
import Gauge from './components/Gauge.jsx'
import Sparkline from './components/Sparkline.jsx'
import Bars from './components/Bars.jsx'
import SessionPlan from './components/SessionPlan.jsx'
import Candidates from './components/Candidates.jsx'
import { mock } from './data/mock.js'

export default function App(){
  const { readiness, hrv, sleepHours, trainingLoad, strain, recovery, sessionsThisWeek, adherenceStreak, plannedSession, candidates } = mock
  return (
    <div className="min-h-screen text-ink">
      <div className="max-w-7xl mx-auto p-6 md:p-10 grid gap-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Performance Studio</h1>
            <p className="text-sm text-muted">Garmin / Whoop / TrainHeroic-inspired demo</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-card rounded-xl px-4 py-2 shadow-soft text-sm">Strain: <b>{strain}</b></div>
            <div className="bg-card rounded-xl px-4 py-2 shadow-soft text-sm">Recovery: <b>{recovery}%</b></div>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Gauge value={readiness} label="Readiness" />
          </div>
          <div className="grid gap-4">
            <div className="bg-card rounded-2xl p-4 shadow-soft">
              <div className="text-sm text-muted">Sessions (7d)</div>
              <div className="text-2xl font-bold">{sessionsThisWeek}</div>
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-soft">
              <div className="text-sm text-muted">Adherence Streak</div>
              <div className="text-2xl font-bold">{adherenceStreak} days</div>
            </div>
          </div>
          <div className="grid gap-4">
            <Sparkline data={hrv} label="HRV (ms)" />
            <Bars data={trainingLoad} label="Training Load" />
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-6">
          <SessionPlan session={plannedSession} />
          <Candidates list={candidates} />
        </section>

        <footer className="text-xs text-muted text-center py-6">
          Demo only — drop this on Vercel/Netlify for a shareable link.
        </footer>
      </div>
    </div>
  )
}
