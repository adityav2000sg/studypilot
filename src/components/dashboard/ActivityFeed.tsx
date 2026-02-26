import { Clock, ArrowRight, Bell } from 'lucide-react'
import type { RecentExam, UnfinishedExam } from './types'

function scoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 60) return 'text-amber-400'
  return 'text-rose-400'
}

function scoreBg(score: number): { background: string } {
  if (score >= 80) return { background: 'rgba(16,185,129,0.1)' }
  if (score >= 60) return { background: 'rgba(245,158,11,0.1)' }
  return { background: 'rgba(244,63,94,0.1)' }
}

export function ActivityFeed({
  recentExams, unfinishedExam, reviewDueCount, onReviewExam, onContinueExam,
}: {
  recentExams: RecentExam[]
  unfinishedExam: UnfinishedExam | null
  reviewDueCount: number
  onReviewExam?: (examId: string) => void
  onContinueExam?: (examId: string) => void
}) {
  return (
    <div className="space-y-4">
      {/* Unfinished Exam */}
      {unfinishedExam && (
        <div className="rounded-2xl border p-4"
          style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-border)' }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}>
            Continue where you left off
          </p>
          <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--fg)' }}>{unfinishedExam.courseName}</p>
          <div className="mt-1 flex items-center gap-2 text-xs" style={{ color: 'var(--fg-muted)' }}>
            <span>{unfinishedExam.questionsAnswered}/{unfinishedExam.totalQuestions} questions</span>
            <span style={{ color: 'var(--border-strong)' }}>·</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {unfinishedExam.timeRemaining} left
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full"
            style={{ background: 'var(--accent-bg)' }}>
            <div className="h-full rounded-full transition-all"
              style={{ width: `${(unfinishedExam.questionsAnswered / unfinishedExam.totalQuestions) * 100}%`, background: 'var(--accent)' }} />
          </div>
          <button onClick={() => onContinueExam?.(unfinishedExam.id)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: 'var(--accent)' }}>
            Resume Exam
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Spaced Repetition Due */}
      <div className="rounded-2xl border p-4"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl"
            style={{ background: 'var(--bg-subtle)' }}>
            <Bell className="h-4 w-4" style={{ color: 'var(--fg-faint)' }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium" style={{ color: 'var(--fg)' }}>{reviewDueCount} questions due for review</p>
            <p className="text-xs" style={{ color: 'var(--fg-faint)' }}>Spaced repetition</p>
          </div>
          <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{ background: 'var(--bg-subtle)', color: 'var(--fg-faint)' }}>
            Soon
          </span>
        </div>
      </div>

      {/* Recent Exams */}
      <div>
        <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em]"
          style={{ color: 'var(--fg-faint)', fontFamily: 'var(--font-sans)' }}>Recent Exams</h3>
        <div className="space-y-2">
          {recentExams.map((exam) => (
            <button key={exam.id} onClick={() => onReviewExam?.(exam.id)}
              className="flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.30)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={scoreBg(exam.score)}>
                <span className={`mono-metric text-sm font-bold ${scoreColor(exam.score)}`}>{exam.score}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium" style={{ color: 'var(--fg)' }}>{exam.courseName}</p>
                <p className="text-xs" style={{ color: 'var(--fg-faint)' }}>
                  {exam.questionCount}q · {exam.timeTaken} · {new Date(exam.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--fg-faint)' }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
