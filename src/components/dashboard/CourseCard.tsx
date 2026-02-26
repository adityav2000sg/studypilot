import { BookOpen, Clock } from 'lucide-react'
import type { Course } from './types'
import { MasteryBar } from './MasteryBar'

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function scoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 60) return 'text-amber-400'
  return 'text-rose-400'
}

export function CourseCard({ course, onView }: { course: Course; onView?: () => void }) {
  return (
    <button
      onClick={() => onView?.()}
      className="group card flex flex-col rounded-2xl border p-5 text-left transition-all duration-200 hover:scale-[1.02]"
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.32)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(6,182,212,0.12), var(--shadow-md)'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)'
      }}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl"
          style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)', color: 'var(--accent)' }}
        >
          <BookOpen className="h-4 w-4" />
        </div>
        <span className={`mono-metric text-xl font-bold ${scoreColor(course.latestScore)}`}>
          {course.latestScore}%
        </span>
      </div>

      <h3
        className="mt-3 text-base font-semibold transition-colors"
        style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
      >
        {course.name}
      </h3>

      <div className="mt-1 flex items-center gap-3 text-xs" style={{ color: 'var(--fg-muted)' }}>
        <span>{course.examsCount} exams</span>
        <span style={{ color: 'var(--border-strong)' }}>·</span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {formatDate(course.lastStudied)}
        </span>
      </div>

      <div className="mt-4">
        <MasteryBar breakdown={course.masteryBreakdown} />
        <div
          className="mt-1.5 flex justify-between text-[10px] font-medium mono-metric"
          style={{ color: 'var(--fg-faint)' }}
        >
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {Math.round(course.masteryBreakdown.mastered * 100)}%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            {Math.round(course.masteryBreakdown.improving * 100)}%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            {Math.round(course.masteryBreakdown.weak * 100)}%
          </span>
        </div>
      </div>
    </button>
  )
}
