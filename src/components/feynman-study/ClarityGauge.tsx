'use client'

interface ClarityGaugeProps {
  score: number
  size?: number
}

function scoreColor(score: number) {
  if (score >= 85) return { stroke: '#10b981', text: 'text-emerald-600 dark:text-emerald-400' }
  if (score >= 60) return { stroke: '#f59e0b', text: 'text-amber-600 dark:text-amber-400' }
  return { stroke: '#ef4444', text: 'text-red-600 dark:text-red-400' }
}

function scoreLabel(score: number) {
  if (score >= 85) return 'Excellent'
  if (score >= 70) return 'Good'
  if (score >= 50) return 'Partial'
  return 'Needs work'
}

export function ClarityGauge({ score, size = 140 }: ClarityGaugeProps) {
  const { stroke, text } = scoreColor(score)
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const center = size / 2

  return (
    <div className="relative inline-flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 absolute left-0 top-0">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-100 dark:text-slate-800"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ width: size, height: size }}
      >
        <span className={`text-3xl font-bold tabular-nums ${text}`}>{score}%</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{scoreLabel(score)}</span>
      </div>
    </div>
  )
}
