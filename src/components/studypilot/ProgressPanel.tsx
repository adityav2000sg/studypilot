'use client'

import { motion } from 'framer-motion'

interface TopicProgress {
  name: string
  score: number
  status: 'strong' | 'improving' | 'weak'
}

interface ProgressPanelProps {
  title?: string
  topics: TopicProgress[]
  className?: string
}

const STATUS_CONFIG: Record<string, { bar: string; label: string }> = {
  strong: { bar: 'bg-emerald-500/60', label: 'text-emerald-400' },
  improving: { bar: 'bg-blue-500/60', label: 'text-blue-400' },
  weak: { bar: 'bg-amber-500/55', label: 'text-amber-400' },
}

export function ProgressPanel({ title, topics, className = '' }: ProgressPanelProps) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 ${className}`}
    >
      {title && (
        <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-4">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-3.5">
        {topics.map((topic, i) => (
          <motion.div
            key={topic.name}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            className="flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/55">{topic.name}</span>
              <span
                className={`text-[11px] font-semibold ${STATUS_CONFIG[topic.status].label}`}
              >
                {topic.score}%
              </span>
            </div>
            <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${topic.score}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 + 0.2, duration: 0.55, ease: 'easeOut' }}
                className={`h-full rounded-full ${STATUS_CONFIG[topic.status].bar}`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
