'use client'

import { Zap, ThumbsUp, Brain, HelpCircle } from 'lucide-react'
import type { ConfidenceLevel } from './types'

interface ConfidenceSelectorProps {
  onSelect?: (level: ConfidenceLevel) => void
}

const levels: { level: ConfidenceLevel; label: string; sublabel: string; icon: typeof Zap; colors: string }[] = [
  {
    level: 'easy',
    label: 'Easy',
    sublabel: 'Review in 2 weeks',
    icon: Zap,
    colors:
      'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-950/60',
  },
  {
    level: 'good',
    label: 'Good',
    sublabel: 'Review in 3 days',
    icon: ThumbsUp,
    colors:
      'border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 hover:border-teal-300 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-400 dark:hover:bg-teal-950/60',
  },
  {
    level: 'hard',
    label: 'Hard',
    sublabel: 'Review tomorrow',
    icon: Brain,
    colors:
      'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:border-amber-300 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-400 dark:hover:bg-amber-950/60',
  },
  {
    level: 'guessed',
    label: 'Guessed',
    sublabel: 'Review tomorrow',
    icon: HelpCircle,
    colors:
      'border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:border-red-300 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-950/60',
  },
]

export function ConfidenceSelector({ onSelect }: ConfidenceSelectorProps) {
  return (
    <div>
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        How confident were you?
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {levels.map(({ level, label, sublabel, icon: Icon, colors }) => (
          <button
            key={level}
            onClick={() => onSelect?.(level)}
            className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-3 transition-all active:scale-[0.97] ${colors}`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-sm font-semibold">{label}</span>
            <span className="text-[10px] opacity-70">{sublabel}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
