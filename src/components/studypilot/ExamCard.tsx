'use client'

import { motion } from 'framer-motion'
import { Clock, FileText, BarChart2, ArrowRight } from 'lucide-react'
import { Badge } from './Badge'

interface ExamCardProps {
  title: string
  subject: string
  duration: string
  questions: number
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced' | 'Exam Realism'
  lastScore?: number
  onStart?: () => void
  className?: string
}

const DIFFICULTY_VARIANT: Record<string, 'blue' | 'amber' | 'green' | 'neutral'> = {
  Foundation: 'green',
  Intermediate: 'blue',
  Advanced: 'amber',
  'Exam Realism': 'amber',
}

export function ExamCard({
  title,
  subject,
  duration,
  questions,
  difficulty,
  lastScore,
  onStart,
  className = '',
}: ExamCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3, backgroundColor: 'rgba(255,255,255,0.04)' }}
      transition={{ duration: 0.15 }}
      className={`group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 flex flex-col gap-4 cursor-pointer ${className}`}
      onClick={onStart}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-[10px] text-white/30 font-medium uppercase tracking-widest truncate">
            {subject}
          </p>
          <h3 className="text-sm font-semibold text-white/85 leading-snug">{title}</h3>
        </div>
        <Badge variant={DIFFICULTY_VARIANT[difficulty] ?? 'neutral'} className="shrink-0">
          {difficulty}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-1.5 text-[12px] text-white/35">
          <Clock size={11} />
          {duration}
        </span>
        <span className="flex items-center gap-1.5 text-[12px] text-white/35">
          <FileText size={11} />
          {questions} questions
        </span>
        {lastScore !== undefined && (
          <span className="flex items-center gap-1.5 text-[12px] text-white/35">
            <BarChart2 size={11} />
            Last: {lastScore}%
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-white/[0.05]">
        <span className="text-[11px] text-white/25">Practice exam</span>
        <button className="flex items-center gap-1 text-[12px] text-white/40 group-hover:text-white/75 transition-colors">
          Start <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  )
}
