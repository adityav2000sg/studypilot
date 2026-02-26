'use client'

import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp, Minus } from 'lucide-react'

interface InsightCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: 'up' | 'down' | 'flat'
  trendLabel?: string
  context?: string
  accent?: 'blue' | 'amber' | 'green' | 'red'
  className?: string
}

const ACCENT_STYLES: Record<string, { value: string }> = {
  blue: { value: 'text-blue-300' },
  amber: { value: 'text-amber-300' },
  green: { value: 'text-emerald-300' },
  red: { value: 'text-red-300' },
}

export function InsightCard({
  label,
  value,
  unit,
  trend,
  trendLabel,
  context,
  accent,
  className = '',
}: InsightCardProps) {
  const accentStyle = accent ? ACCENT_STYLES[accent] : null
  const TrendIcon =
    trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor =
    trend === 'up'
      ? 'text-emerald-400'
      : trend === 'down'
      ? 'text-red-400'
      : 'text-white/25'

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 flex flex-col gap-3 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-white/30 uppercase tracking-widest">
          {label}
        </span>
        {trend && (
          <span className={`flex items-center gap-1 text-[11px] ${trendColor}`}>
            <TrendIcon size={11} />
            {trendLabel}
          </span>
        )}
      </div>

      <div className="flex items-end gap-1">
        <span
          className={`text-3xl font-semibold tracking-tight leading-none ${
            accentStyle?.value ?? 'text-white/88'
          }`}
        >
          {value}
        </span>
        {unit && <span className="text-sm text-white/30 mb-0.5">{unit}</span>}
      </div>

      {context && (
        <p className="text-[11px] text-white/30 leading-relaxed border-t border-white/[0.05] pt-3 mt-1">
          {context}
        </p>
      )}
    </motion.div>
  )
}
