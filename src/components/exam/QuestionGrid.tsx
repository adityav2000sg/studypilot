import type { ExamQuestion } from './types'

function tileStyle(q: ExamQuestion, isCurrent: boolean): React.CSSProperties {
  if (isCurrent) return { background: 'linear-gradient(135deg, #14b8a6, #0d9488)', color: 'white', boxShadow: '0 0 12px rgba(20,184,166,0.4)' }
  if (q.flagged && q.status !== 'answered') return { background: 'rgba(245,158,11,0.12)', color: '#FCD34D', border: '1px solid rgba(245,158,11,0.3)' }
  if (q.flagged && q.status === 'answered') return { background: 'rgba(245,158,11,0.08)', color: '#FDE68A' }
  if (q.status === 'answered') return { background: 'rgba(16,185,129,0.12)', color: '#6EE7B7' }
  return { background: 'rgba(255,255,255,0.04)', color: '#71717A' }
}

import React from 'react'

export function QuestionGrid({ questions, currentIndex, onNavigate }: {
  questions: ExamQuestion[]
  currentIndex: number
  onNavigate?: (index: number) => void
}) {
  const answered = questions.filter((q) => q.status === 'answered').length
  const flagged = questions.filter((q) => q.flagged).length

  return (
    <div>
      <div className="mb-4 space-y-1.5">
        <div className="flex items-center justify-between text-xs text-zinc-600">
          <span>{answered}/{questions.length} answered</span>
          {flagged > 0 && <span className="text-amber-400">{flagged} flagged</span>}
        </div>
        <div className="h-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${(answered / questions.length) * 100}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {questions.map((q) => (
          <button key={q.id} onClick={() => onNavigate?.(q.index)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={tileStyle(q, q.index === currentIndex)}>
            {q.index + 1}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-1.5 text-[10px] text-zinc-600">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded" style={{ background: 'rgba(16,185,129,0.2)' }} />
          Answered
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded" style={{ background: 'rgba(245,158,11,0.2)' }} />
          Flagged
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded" style={{ background: 'rgba(255,255,255,0.05)' }} />
          Unanswered
        </div>
      </div>
    </div>
  )
}
