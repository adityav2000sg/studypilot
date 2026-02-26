'use client'

import { motion } from 'framer-motion'
import { Upload, Sparkles, Target } from 'lucide-react'
import type { HowItWorksStep } from './types'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  upload: Upload, sparkles: Sparkles, target: Target,
}

interface HowItWorksSectionProps {
  steps: HowItWorksStep[]
}

const metrics = [
  { value: '< 2 min', label: 'Upload to first exam' },
  { value: '20–60', label: 'AI questions generated' },
  { value: '97%', label: 'User satisfaction' },
  { value: '0', label: 'Manual work required' },
]

export function HowItWorksSection({ steps }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-28" style={{ background: 'var(--bg-subtle)' }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'var(--border)' }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'var(--border)' }} />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            Simple by design
          </p>
          <h2
            className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            From upload to exam
            <br />
            <span style={{ color: 'var(--fg-muted)' }}>in under two minutes</span>
          </h2>
        </motion.div>

        {/* Step cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = iconMap[step.icon] || Upload
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.13, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="card-glow group relative overflow-hidden rounded-2xl p-8"
              >
                {/* Ghost watermark number */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-2 select-none text-[7rem] font-extrabold leading-none tabular-nums"
                  style={{
                    color: 'var(--border)',
                    fontFamily: 'var(--font-sans)',
                    lineHeight: 1,
                  }}
                >
                  0{step.step}
                </span>

                {/* Icon */}
                <div
                  className="relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--accent-border)',
                    boxShadow: '0 4px 16px rgba(232,82,41,0.12)',
                    color: 'var(--accent)',
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  className="relative text-xl font-bold"
                  style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                >
                  {step.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {step.description}
                </p>

                {/* Connector arrow */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full border"
                      style={{
                        background: 'var(--bg-card)',
                        borderColor: 'var(--border)',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path
                          d="M1 5h8M5 1l4 4-4 4"
                          stroke="var(--accent)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Metrics bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border md:grid-cols-4"
          style={{ borderColor: 'var(--border)', background: 'var(--border)' }}
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-col items-center justify-center px-6 py-6 text-center"
              style={{ background: 'var(--bg-card)' }}
            >
              <span
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
              >
                {m.value}
              </span>
              <span className="mt-1 text-xs" style={{ color: 'var(--fg-faint)' }}>{m.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
