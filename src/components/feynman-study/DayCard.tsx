'use client'

import { useState } from 'react'
import { ChevronDown, FileText, RotateCcw, Lightbulb, BookOpen, Check } from 'lucide-react'
import type { WeekDay, PlanActivity, PlanActivityType } from './types'

interface DayCardProps {
  day: WeekDay
  onToggleActivity?: (activityId: string) => void
  onStartActivity?: (activityId: string, type: PlanActivityType) => void
}

const activityConfig: Record<PlanActivityType, { icon: typeof FileText; color: string; bg: string; dot: string }> = {
  exam: { icon: FileText, color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950/30', dot: 'bg-teal-500' },
  review: { icon: RotateCcw, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', dot: 'bg-emerald-500' },
  feynman: { icon: Lightbulb, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', dot: 'bg-amber-500' },
  reading: { icon: BookOpen, color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-50 dark:bg-slate-800/50', dot: 'bg-slate-400' },
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function ActivityRow({
  activity,
  onToggle,
  onStart,
}: {
  activity: PlanActivity
  onToggle?: () => void
  onStart?: () => void
}) {
  const config = activityConfig[activity.type]
  const Icon = config.icon

  return (
    <div className={`flex items-start gap-3 rounded-lg px-3 py-2.5 transition-opacity ${activity.completed ? 'opacity-60' : ''}`}>
      <button
        onClick={onToggle}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
          activity.completed
            ? 'border-emerald-400 bg-emerald-500 text-white'
            : 'border-slate-300 hover:border-teal-400 dark:border-slate-600 dark:hover:border-teal-600'
        }`}
      >
        {activity.completed && <Check className="h-3 w-3" />}
      </button>

      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
        <Icon className={`h-3.5 w-3.5 ${config.color}`} />
      </div>

      <button onClick={onStart} className="min-w-0 flex-1 text-left">
        <p className={`text-sm font-medium ${activity.completed ? 'text-slate-400 line-through dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
          {activity.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400 dark:text-slate-500">{activity.description}</p>
      </button>

      <span className="shrink-0 text-right text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
        {activity.estimatedMinutes} min
      </span>
    </div>
  )
}

export function DayCard({ day, onToggleActivity, onStartActivity }: DayCardProps) {
  const [expanded, setExpanded] = useState(day.isToday)
  const completedCount = day.activities.filter((a) => a.completed).length
  const totalCount = day.activities.length
  const activityDots = day.activities.map((a) => activityConfig[a.type].dot)

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors ${
        day.isToday
          ? 'border-teal-200 bg-white ring-1 ring-teal-100 dark:border-teal-800 dark:bg-slate-900 dark:ring-teal-900'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{day.dayLabel}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">{formatDate(day.date)}</span>
            {day.isToday && (
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-400">
                Today
              </span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">{day.topicFocus}</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-xs tabular-nums text-slate-400 dark:text-slate-500">
              ~{day.totalMinutes} min
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {activityDots.map((dot, i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full ${
                  day.activities[i].completed ? 'bg-emerald-400' : dot
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
            {completedCount}/{totalCount}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 px-2 py-2 dark:border-slate-800">
          {day.activities.map((activity) => (
            <ActivityRow
              key={activity.id}
              activity={activity}
              onToggle={() => onToggleActivity?.(activity.id)}
              onStart={() => onStartActivity?.(activity.id, activity.type)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
