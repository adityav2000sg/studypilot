'use client'

import { Settings } from 'lucide-react'
import type { StudyPlannerProps } from './types'
import { ReadyScoreCountdown } from './ReadyScoreCountdown'
import { DayCard } from './DayCard'

export function StudyPlanner({
  header,
  weekDays,
  onToggleActivity,
  onStartActivity,
  onSetupPlan,
}: StudyPlannerProps) {
  const totalActivities = weekDays.reduce((sum, d) => sum + d.activities.length, 0)
  const completedActivities = weekDays.reduce(
    (sum, d) => sum + d.activities.filter((a) => a.completed).length,
    0,
  )
  const totalMinutes = weekDays.reduce((sum, d) => sum + d.totalMinutes, 0)
  const totalHours = Math.round(totalMinutes / 60)

  return (
    <div className="min-h-full p-4 font-[Inter] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Study Planner</h1>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Your personalized week — {totalActivities} activities · ~{totalHours}h total
            </p>
          </div>
          <button
            onClick={() => onSetupPlan?.()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <Settings className="h-3.5 w-3.5" />
            Edit Plan
          </button>
        </div>

        <ReadyScoreCountdown header={header} />

        <div className="mt-6 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-400 transition-all duration-500"
              style={{ width: `${totalActivities > 0 ? (completedActivities / totalActivities) * 100 : 0}%` }}
            />
          </div>
          <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {completedActivities}/{totalActivities} done
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {[
            { label: 'Exam', color: 'bg-teal-500' },
            { label: 'Review', color: 'bg-emerald-500' },
            { label: 'Feynman', color: 'bg-amber-500' },
            { label: 'Reading', color: 'bg-slate-400' },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${color}`} />
              <span className="text-[11px] text-slate-500 dark:text-slate-400">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {weekDays.map((day) => (
            <DayCard
              key={day.date}
              day={day}
              onToggleActivity={onToggleActivity}
              onStartActivity={onStartActivity}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
