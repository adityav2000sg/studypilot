'use client'

import { motion } from 'framer-motion'
import type { Feature } from './types'

/* ─── Product UI Visuals ─── */

function ExamGridVisual() {
  const exams = [
    { name: 'Organic Chem #1', score: 82, topics: 12 },
    { name: 'Mechanisms Focus', score: 71, topics: 8 },
    { name: 'Stereochemistry', score: 65, topics: 6 },
    { name: 'Orgo — Reactions', score: 78, topics: 10 },
    { name: 'Mechanisms Deep Dive', score: 88, topics: 9 },
    { name: 'Full Mock Exam', score: 84, topics: 20 },
  ]
  return (
    <div className="overflow-hidden rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}>
      <div className="flex items-center justify-between border-b px-4 py-3.5" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <span className="text-xs font-semibold" style={{ color: 'var(--fg)' }}>Exam History</span>
        <button className="rounded-lg px-3 py-1 text-[10px] font-semibold text-white" style={{ background: 'var(--accent)' }}>+ New Exam</button>
      </div>
      <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
        {exams.map((exam) => (
          <div key={exam.name} className="flex items-center justify-between px-4 py-3 transition-colors" style={{ borderColor: 'var(--border)' }}>
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--fg)' }}>{exam.name}</p>
              <p className="text-[10px]" style={{ color: 'var(--fg-faint)' }}>{exam.topics} topics</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-1 w-16 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
                <div className="h-full rounded-full" style={{ width: `${exam.score}%`, background: exam.score >= 80 ? '#16A34A' : exam.score >= 70 ? '#D97706' : '#DC2626' }} />
              </div>
              <span
                className="text-xs font-bold tabular-nums"
                style={{ color: exam.score >= 80 ? '#16A34A' : exam.score >= 70 ? '#D97706' : '#DC2626' }}
              >
                {exam.score}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DifficultyVisual() {
  const points = [30, 38, 42, 50, 55, 58, 65, 70, 72, 78, 82]
  const w = 320; const h = 140; const pad = 20
  const iW = w - pad * 2; const iH = h - pad * 2; const max = 100
  const line = points.map((v, i) => `${pad + (i / (points.length - 1)) * iW},${pad + iH * (1 - v / max)}`).join(' ')
  return (
    <div className="rounded-2xl border p-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold" style={{ color: 'var(--fg)' }}>Difficulty Progression</span>
        <span className="text-[10px] font-semibold" style={{ color: '#16A34A' }}>↑ Improving</span>
      </div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
        <defs>
          <linearGradient id="dg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.25} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        {[25, 50, 75].map((v) => (
          <line key={v} x1={pad} y1={pad + iH * (1 - v / max)} x2={w - pad} y2={pad + iH * (1 - v / max)} stroke="var(--border)" strokeWidth={1} />
        ))}
        <path
          d={[`M ${pad} ${pad + iH}`, ...points.map((v, i) => `L ${pad + (i / (points.length - 1)) * iW} ${pad + iH * (1 - v / max)}`), `L ${w - pad} ${pad + iH}`, 'Z'].join(' ')}
          fill="url(#dg2)"
        />
        <polyline points={line} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={w - pad} cy={pad + iH * (1 - points[points.length - 1] / max)} r={5} fill="var(--accent)" stroke="var(--bg-card)" strokeWidth={2} />
      </svg>
      <div className="mt-2 flex justify-between text-[10px]" style={{ color: 'var(--fg-faint)' }}>
        <span>Exam 1</span><span>Current</span>
      </div>
    </div>
  )
}

function MistakeVisual() {
  const patterns = [
    { topic: 'E2 vs E1 distinction', rate: 78, type: 'Conceptual', color: '#DC2626' },
    { topic: 'Stereochemistry rules', rate: 62, type: 'Conceptual', color: '#DC2626' },
    { topic: 'Calculation arithmetic', rate: 30, type: 'Careless', color: '#D97706' },
    { topic: 'Nomenclature recall', rate: 22, type: 'Memory', color: 'var(--accent)' },
  ]
  return (
    <div className="space-y-4 rounded-2xl border p-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold" style={{ color: 'var(--fg)' }}>Recurring Mistake Patterns</span>
        <span className="text-[10px]" style={{ color: 'var(--fg-faint)' }}>Last 10 exams</span>
      </div>
      {patterns.map((p) => (
        <div key={p.topic}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px]" style={{ color: 'var(--fg)' }}>{p.topic}</span>
            <div className="flex items-center gap-2">
              <span
                className="rounded-md px-2 py-0.5 text-[9px] font-semibold"
                style={{ background: `${p.color}18`, color: p.color }}
              >
                {p.type}
              </span>
              <span className="text-xs font-bold" style={{ color: 'var(--fg-muted)' }}>{p.rate}%</span>
            </div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${p.rate}%`, background: p.color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function ReadyScoreVisual() {
  const score = 78; const r = 52
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <div className="rounded-2xl border p-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}>
      <div className="flex items-center gap-6">
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" width="112" height="112" viewBox="0 0 112 112">
            <defs>
              <linearGradient id="sg2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <circle cx="56" cy="56" r={r} fill="none" stroke="var(--border)" strokeWidth="8" />
            <circle cx="56" cy="56" r={r} fill="none" stroke="url(#sg2)" strokeWidth="8"
              strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
          </svg>
          <div className="text-center">
            <p className="text-2xl font-extrabold" style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}>{score}</p>
            <p className="text-[10px]" style={{ color: 'var(--fg-faint)' }}>/ 100</p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--fg-faint)' }}>Ready Score</p>
            <p className="text-sm font-bold" style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}>Organic Chemistry</p>
          </div>
          {[
            { color: '#16A34A', text: '↑ +12 points this week' },
            { color: '#D97706', text: 'Exam in 5 days' },
            { color: 'var(--accent)', text: '3 weak topics remaining' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full" style={{ background: item.color }} />
              <span className="text-xs" style={{ color: 'var(--fg-muted)' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const visuals: Record<string, React.ReactNode> = {
  'exam-grid': <ExamGridVisual />,
  'difficulty-curve': <DifficultyVisual />,
  'pattern-analysis': <MistakeVisual />,
  'ready-score-gauge': <ReadyScoreVisual />,
}

export function FeaturesSection({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="relative overflow-hidden py-28" style={{ background: 'var(--bg-subtle)' }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'var(--border)' }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'var(--border)' }} />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            Features
          </p>
          <h2
            className="mt-4 max-w-lg text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Everything you need
            <br />
            <span style={{ color: 'var(--fg-muted)' }}>to actually pass</span>
          </h2>
        </motion.div>

        <div className="space-y-28">
          {features.map((feature, i) => {
            const isReversed = i % 2 === 1
            return (
              <div
                key={feature.title}
                className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${isReversed ? 'lg:[&>*:first-child]:order-last' : ''}`}
              >
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? 24 : -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div
                    className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span className="h-px w-8" style={{ background: 'var(--accent)', opacity: 0.5 }} />
                    Feature {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3
                    className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                    style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {feature.description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isReversed ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {visuals[feature.visual] ?? (
                    <div
                      className="aspect-[4/3] rounded-2xl border"
                      style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                    />
                  )}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
