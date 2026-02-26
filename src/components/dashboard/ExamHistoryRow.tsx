import { ChevronRight } from 'lucide-react'
import type { ExamHistoryEntry } from './types'

function scoreColor(score: number) {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 60) return 'text-amber-400'
  return 'text-rose-400'
}

function barColor(score: number) {
  if (score >= 80) return 'bg-emerald-500'
  if (score >= 60) return 'bg-amber-500'
  return 'bg-rose-500'
}

export function ExamHistoryRow({ entry, even, onReview }: { entry: ExamHistoryEntry; even?: boolean; onReview?: () => void }) {
  const formattedDate = new Date(entry.date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <button onClick={() => onReview?.()}
      className="group flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-violet-500/5 sm:flex-row sm:items-center"
      style={{ background: even ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
      <div className="flex items-center gap-4 sm:w-48 sm:shrink-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ background: 'rgba(255,255,255,0.05)' }}>
          <span className={`text-sm font-bold tabular-nums ${scoreColor(entry.score)}`}>{entry.score}%</span>
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-200">{formattedDate}</p>
          <p className="text-xs text-zinc-600">{entry.questionCount} questions · {entry.timeTaken}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1.5">
        {entry.topicPerformances.map((tp) => (
          <div key={tp.topic} className="flex items-center gap-2">
            <span className="w-24 truncate text-[11px] text-zinc-600 sm:w-28">{tp.topic}</span>
            <div className="h-1.5 w-16 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className={`h-full rounded-full ${barColor(tp.score)}`} style={{ width: `${tp.score}%` }} />
            </div>
            <span className={`w-7 text-right text-[10px] font-medium tabular-nums ${scoreColor(tp.score)}`}>{tp.score}</span>
          </div>
        ))}
      </div>

      <ChevronRight className="hidden h-4 w-4 shrink-0 text-zinc-700 transition-colors group-hover:text-violet-400 sm:block" />
    </button>
  )
}
