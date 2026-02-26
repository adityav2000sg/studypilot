'use client'

import type { MasteryTrendPoint } from './types'

interface MasteryTrendChartProps {
  data: MasteryTrendPoint[]
}

export function MasteryTrendChart({ data }: MasteryTrendChartProps) {
  if (data.length < 2) return null

  const width = 700
  const height = 200
  const paddingX = 40
  const paddingY = 20
  const chartWidth = width - paddingX * 2
  const chartHeight = height - paddingY * 2

  const minVal = Math.min(...data.map((d) => d.percentage))
  const maxVal = Math.max(...data.map((d) => d.percentage))
  const range = Math.max(maxVal - minVal, 10)
  const yMin = Math.max(0, minVal - 5)
  const yMax = Math.min(100, maxVal + 5)
  const yRange = yMax - yMin

  const points = data.map((d, i) => ({
    x: paddingX + (i / (data.length - 1)) * chartWidth,
    y: paddingY + chartHeight - ((d.percentage - yMin) / yRange) * chartHeight,
    ...d,
  }))

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ')

  const areaD = `${pathD} L ${points[points.length - 1].x} ${paddingY + chartHeight} L ${points[0].x} ${paddingY + chartHeight} Z`

  const first = data[0]
  const last = data[data.length - 1]
  const change = last.percentage - first.percentage

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-baseline justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Mastery Trend
          </h2>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Last 30 days</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            {last.percentage}%
          </span>
          <span className="ml-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            +{change}%
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(20, 184, 166)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="rgb(20, 184, 166)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
          const y = paddingY + chartHeight * (1 - pct)
          const val = Math.round(yMin + yRange * pct)
          return (
            <g key={pct}>
              <line
                x1={paddingX}
                y1={y}
                x2={width - paddingX}
                y2={y}
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth={1}
              />
              <text
                x={paddingX - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-600"
                fontSize={10}
              >
                {val}%
              </text>
            </g>
          )
        })}

        <path d={areaD} fill="url(#trendGradient)" />

        <path
          d={pathD}
          fill="none"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-teal-500"
        />

        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r={4}
          className="fill-teal-500"
        />
        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r={8}
          className="fill-teal-500/20"
        />
      </svg>
    </div>
  )
}
