'use client'

import { Calendar, TrendingUp } from 'lucide-react'
import type { StudyPlanHeader } from './types'

interface ReadyScoreCountdownProps {
  header: StudyPlanHeader
}

export function ReadyScoreCountdown({ header }: ReadyScoreCountdownProps) {
  const examDate = new Date(header.examDate).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-teal-50/50 p-6 dark:border-teal-900 dark:from-teal-950/40 dark:via-slate-900 dark:to-teal-950/20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-teal-500 dark:text-teal-400" />
            <p className="text-sm font-medium text-teal-700 dark:text-teal-300">{header.courseName}</p>
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Exam in <span className="text-teal-600 dark:text-teal-400">{header.daysRemaining} days</span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{examDate}</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">Current</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-slate-800 dark:text-slate-200">
              {header.currentReadyScore}%
            </p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            <div className="h-px w-8 bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Projected</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {header.projectedScore}%
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">
        Follow the plan to reach your projected score. Updated {new Date(header.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}.
      </p>
    </div>
  )
}
