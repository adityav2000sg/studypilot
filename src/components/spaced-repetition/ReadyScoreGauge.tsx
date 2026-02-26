'use client'

import type { ReadyScore } from './types'

interface ReadyScoreGaugeProps {
  readyScore: ReadyScore
}

function gaugeColors(level: string) {
  switch (level) {
    case 'ready':
      return { ring: 'stroke-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' }
    case 'looking-good':
      return { ring: 'stroke-emerald-400', text: 'text-emerald-600 dark:text-emerald-400', badge: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400' }
    case 'getting-there':
      return { ring: 'stroke-amber-500', text: 'text-amber-600 dark:text-amber-400', badge: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400' }
    default:
      return { ring: 'stroke-red-500', text: 'text-red-600 dark:text-red-400', badge: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400' }
  }
}

export function ReadyScoreGauge({ readyScore }: ReadyScoreGaugeProps) {
  const size = 120
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (readyScore.score / 100) * circumference
  const colors = gaugeColors(readyScore.level)

  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="relative">
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-slate-800"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${colors.ring} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-extrabold tabular-nums ${colors.text}`}>
            {readyScore.score}%
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
        {readyScore.courseName}
      </h3>
      <span className={`mt-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${colors.badge}`}>
        {readyScore.message}
      </span>
      <span className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
        {readyScore.trend}
      </span>
    </div>
  )
}
