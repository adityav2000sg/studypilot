'use client'

import { motion } from 'framer-motion'
import { Brain, Clock, Layers, Shuffle, MessageCircle, HelpCircle } from 'lucide-react'
import type { LearningScienceMethod } from './types'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: Brain, clock: Clock, layers: Layers, shuffle: Shuffle,
  'message-circle': MessageCircle, 'help-circle': HelpCircle,
}

// Bold stat paired with each science method
const statMap: Record<string, { value: string; label: string }> = {
  'Active Recall':             { value: '2×', label: 'better retention vs re-reading' },
  'Spaced Repetition':         { value: '80%', label: 'less forgetting over time' },
  'Leitner System':            { value: '6 levels', label: 'mastery tracked per topic' },
  'Interleaving':              { value: '43%', label: 'higher transfer on real exams' },
  'Feynman Technique':         { value: '100%', label: 'understanding, not just recall' },
  'Elaborative Interrogation': { value: '3×', label: 'deeper conceptual links built' },
}

interface LearningScienceSectionProps {
  methods: LearningScienceMethod[]
}

export function LearningScienceSection({ methods }: LearningScienceSectionProps) {
  return (
    <section className="relative overflow-hidden py-28" style={{ background: 'var(--bg)' }}>
      {/* Top subtle glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{
          height: '300px',
          background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(232,82,41,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent-success)', fontFamily: 'var(--font-sans)' }}
          >
            Research-backed
          </p>
          <h2
            className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Why StudyPilot works
          </h2>
          <p
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed"
            style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}
          >
            Every feature maps to peer-reviewed cognitive science — not AI hype. Six methods,
            all automated, all active in every session.
          </p>
          <div
            className="mt-7 inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5"
            style={{ borderColor: 'var(--accent-success-border)', background: 'var(--accent-success-bg)' }}
          >
            <div className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: 'var(--accent-success)' }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent-success)' }} />
            </div>
            <span className="text-xs font-semibold" style={{ color: 'var(--accent-success)' }}>
              All 6 methods active in every session
            </span>
          </div>
        </motion.div>

        {/* 6-card grid — 3 columns */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map((method, i) => {
            const Icon = iconMap[method.icon] || Brain
            const stat = statMap[method.name]
            return (
              <motion.div
                key={method.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="card-glow group relative overflow-hidden rounded-2xl p-7"
              >
                {/* Icon */}
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: 'var(--accent-success-bg)',
                    border: '1px solid var(--accent-success-border)',
                    color: 'var(--accent-success)',
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Bold stat */}
                {stat && (
                  <div className="mb-4">
                    <span
                      className="text-3xl font-extrabold leading-none tracking-tight"
                      style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="ml-2 text-xs leading-tight"
                      style={{ color: 'var(--fg-faint)' }}
                    >
                      {stat.label}
                    </span>
                  </div>
                )}

                <h3
                  className="text-base font-bold"
                  style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                >
                  {method.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {method.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
