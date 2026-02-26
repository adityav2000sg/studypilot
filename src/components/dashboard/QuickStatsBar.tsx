import { FileText, Flame, Gauge } from 'lucide-react'
import type { QuickStats } from './types'

export function QuickStatsBar({ stats }: { stats: QuickStats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {/* Exams Taken — cyan */}
      <div
        className="card flex items-center gap-4 rounded-2xl border px-5 py-4"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)', color: 'var(--accent)' }}
        >
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="mono-metric text-2xl font-bold" style={{ color: 'var(--fg)' }}>
            {stats.totalExams}
          </p>
          <p className="text-xs font-medium" style={{ color: 'var(--fg-muted)' }}>Exams Taken</p>
        </div>
      </div>

      {/* Streak — amber (semantic) */}
      <div
        className="card flex items-center gap-4 rounded-2xl border px-5 py-4"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.22)' }}
        >
          <Flame className="h-5 w-5 text-amber-500" />
        </div>
        <div>
          <p className="mono-metric text-2xl font-bold" style={{ color: 'var(--fg)' }}>
            {stats.currentStreak}
            <span className="ml-1 text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>days</span>
          </p>
          <p className="text-xs font-medium" style={{ color: 'var(--fg-muted)' }}>Current Streak</p>
        </div>
      </div>

      {/* Ready Score — emerald (semantic) */}
      <div
        className="card flex items-center gap-4 rounded-2xl border px-5 py-4"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: 'var(--accent-success-bg)', border: '1px solid var(--accent-success-border)', color: 'var(--accent-success)' }}
        >
          <Gauge className="h-5 w-5" />
        </div>
        <div>
          {stats.overallReadyScore !== null ? (
            <p className="mono-metric text-2xl font-bold" style={{ color: 'var(--fg)' }}>
              {stats.overallReadyScore}%
            </p>
          ) : (
            <p className="text-sm font-medium" style={{ color: 'var(--fg-faint)' }}>Coming soon</p>
          )}
          <p className="text-xs font-medium" style={{ color: 'var(--fg-muted)' }}>Ready Score</p>
        </div>
      </div>
    </div>
  )
}
