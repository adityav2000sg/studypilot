'use client'

import { CheckCircle2, XCircle, Calendar, Sparkles } from 'lucide-react'
import type { SessionSummary } from './types'

interface SessionSummaryCardProps {
  summary: SessionSummary
  onFinish?: () => void
}

export function SessionSummaryCard({ summary, onFinish }: SessionSummaryCardProps) {
  const accuracy = Math.round((summary.correctCount / summary.questionsReviewed) * 100)
  const nextDate = new Date(summary.nextReviewDate).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="mx-auto w-full max-w-[600px]">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-950/50">
          <Sparkles className="h-8 w-8 text-teal-600 dark:text-teal-400" />
        </div>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Session Complete</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Great work! Here&apos;s how you did today.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="rounded-xl bg-slate-50 px-3 py-4 dark:bg-slate-800/50">
            <p className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {summary.questionsReviewed}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">Reviewed</p>
          </div>
          <div className="rounded-xl bg-emerald-50 px-3 py-4 dark:bg-emerald-950/30">
            <div className="flex items-center justify-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <p className="text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {summary.correctCount}
              </p>
            </div>
            <p className="mt-0.5 text-[11px] text-emerald-600 dark:text-emerald-500">Correct</p>
          </div>
          <div className="rounded-xl bg-red-50 px-3 py-4 dark:bg-red-950/30">
            <div className="flex items-center justify-center gap-1">
              <XCircle className="h-4 w-4 text-red-500" />
              <p className="text-2xl font-bold tabular-nums text-red-700 dark:text-red-400">
                {summary.incorrectCount}
              </p>
            </div>
            <p className="mt-0.5 text-[11px] text-red-600 dark:text-red-500">Need Practice</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Accuracy</span>
            <span className="text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
              {accuracy}%
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 dark:border-teal-900 dark:bg-teal-950/30">
          <Calendar className="h-4 w-4 text-teal-500 dark:text-teal-400" />
          <p className="text-sm text-teal-700 dark:text-teal-300">
            <span className="font-semibold">{summary.nextReviewCount} questions</span> due {nextDate}
          </p>
        </div>

        <button
          onClick={() => onFinish?.()}
          className="mt-6 w-full rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500 active:scale-[0.98]"
        >
          Done
        </button>
      </div>
    </div>
  )
}
