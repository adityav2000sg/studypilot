'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import type { HeroContent } from './types'

interface HeroSectionProps {
  content: HeroContent
  onSignUp?: () => void
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

export function HeroSection({ content, onSignUp }: HeroSectionProps) {
  return (
    <section
      className="hero-mesh relative flex min-h-screen flex-col items-center overflow-hidden pt-16"
      style={{ background: 'var(--bg)' }}
    >
      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top center glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: '900px',
          height: '500px',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.14) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Center-aligned hero text ── */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-12 pt-24 text-center lg:pt-32">
        {/* Badge */}
        <motion.div
          custom={0} variants={fadeUp} initial="hidden" animate="show"
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2"
          style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-bg)' }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: 'var(--accent)' }}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
          </span>
          <span
            className="mono-metric text-[10px] font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--accent)' }}
          >
            AI-Powered Study Engine
          </span>
        </motion.div>

        {/* Headline — editorial scale */}
        <motion.h1
          custom={1} variants={fadeUp} initial="hidden" animate="show"
          className="font-display mx-auto max-w-4xl font-extrabold leading-[1.02] tracking-tight"
          style={{
            color: 'var(--fg)',
            fontSize: 'clamp(2.8rem, 7vw, 5.25rem)',
          }}
        >
          Upload your notes.
          <br />
          <span className="wavy" style={{ color: 'var(--fg)' }}>Actually pass.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2} variants={fadeUp} initial="hidden" animate="show"
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl"
          style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}
        >
          {content.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3} variants={fadeUp} initial="hidden" animate="show"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => onSignUp?.()}
            className="btn-primary group inline-flex items-center gap-3 rounded-xl px-8 py-4 text-base font-semibold text-white"
          >
            {content.primaryCta}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <a
            href="#how-it-works"
            className="btn-ghost inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-medium"
          >
            {content.secondaryCta}
          </a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          custom={4} variants={fadeUp} initial="hidden" animate="show"
          className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm"
          style={{ color: 'var(--fg-faint)' }}
        >
          {['Free to start', 'No credit card', 'First exam in 2 min'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              {t}
            </span>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          custom={5} variants={fadeUp} initial="hidden" animate="show"
          className="mx-auto mt-12 flex max-w-lg items-center justify-center divide-x"
          style={{ divideColor: 'var(--border)' } as React.CSSProperties}
        >
          {[
            { value: '2.4M+', label: 'Exams generated' },
            { value: '89%', label: 'Score improvement' },
            { value: '50k+', label: 'Students' },
          ].map((stat, i) => (
            <div key={stat.label} className={i === 0 ? 'pr-8' : i === 2 ? 'pl-8' : 'px-8'}>
              <div
                className="mono-metric text-2xl font-extrabold"
                style={{ color: 'var(--fg)' }}
              >
                {stat.value}
              </div>
              <div className="instrument-label mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Wide browser mockup ── */}
      <motion.div
        initial={{ opacity: 0, y: 56, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.45, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20"
      >
        <HeroBrowserMockup />
      </motion.div>
    </section>
  )
}

function HeroBrowserMockup() {
  return (
    <div className="relative select-none">
      {/* Glow behind */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(6,182,212,0.25) 0%, transparent 65%)',
          filter: 'blur(32px)',
        }}
      />

      {/* Browser frame */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          boxShadow: '0 32px 72px rgba(0,0,0,0.14), 0 8px 20px rgba(0,0,0,0.08)',
        }}
      >
        {/* Browser chrome */}
        <div
          className="flex items-center justify-between border-b px-5 py-2.5"
          style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="h-2 w-2 rounded-full" style={{ background: 'rgba(239,68,68,0.45)' }} />
              <div className="h-2 w-2 rounded-full" style={{ background: 'rgba(234,179,8,0.45)' }} />
              <div className="h-2 w-2 rounded-full" style={{ background: 'rgba(34,197,94,0.45)' }} />
            </div>
            <span
              className="mono-metric rounded border px-2.5 py-0.5 text-[10px]"
              style={{ borderColor: 'var(--border)', color: 'var(--fg-faint)' }}
            >
              app.studypilot.com/exam
            </span>
          </div>
          <span className="mono-metric text-[11px] font-semibold" style={{ color: '#F59E0B' }}>24:37 ·&nbsp;remaining</span>
        </div>

        {/* App body — 3 column layout */}
        <div className="grid md:grid-cols-[200px_1fr_200px]" style={{ minHeight: '360px' }}>
          {/* Sidebar */}
          <div
            className="hidden border-r p-4 md:block"
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          >
            <p className="instrument-label mb-3">Course</p>
            <p className="mb-4 text-xs font-semibold" style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)', letterSpacing: '-0.01em' }}>
              Organic Chemistry
            </p>
            <div className="space-y-1.5">
              {[
                { label: 'Alkanes', done: true },
                { label: 'Alkenes', done: true },
                { label: 'Reaction Mech.', active: true },
                { label: 'Stereochem.', done: false },
                { label: 'Aromatics', done: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px]"
                  style={{
                    background: item.active ? 'var(--accent-bg)' : 'transparent',
                    color: item.active ? 'var(--accent)' : item.done ? 'var(--fg-muted)' : 'var(--fg-faint)',
                    fontWeight: item.active ? 600 : 400,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{
                      background: item.active ? 'var(--accent)' : item.done ? '#16A34A' : 'var(--border-strong)',
                    }}
                  />
                  {item.label}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border p-2.5" style={{ borderColor: 'var(--border)', background: 'var(--bg-subtle)' }}>
              <p className="instrument-label mb-1">Ready Score</p>
              <p className="mono-metric text-2xl font-extrabold leading-none" style={{ color: '#F59E0B' }}>87<span className="text-sm">%</span></p>
              <p className="mono-metric mt-1 text-[9px] font-semibold" style={{ color: 'var(--accent)' }}>↑ +12 this week</p>
            </div>
          </div>

          {/* Main content */}
          <div className="p-6">
            {/* Progress */}
            <div className="mb-5 flex items-center gap-3">
              <span className="mono-metric text-[10px]" style={{ color: 'var(--fg-faint)' }}>07 / 20</span>
              <div className="h-px flex-1 overflow-hidden" style={{ background: 'var(--border)' }}>
                <div className="h-full" style={{ width: '35%', background: 'var(--accent)' }} />
              </div>
              <span
                className="mono-metric rounded border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider"
                style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-bg)', color: 'var(--accent)' }}
              >
                Medium
              </span>
            </div>

            {/* Question */}
            <div className="mb-4">
              <p className="instrument-label mb-1.5">Reaction Mechanisms</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--fg)' }}>
                Which mechanism explains the conversion of a secondary alkyl bromide to an alkene
                using NaOEt in ethanol at 25°C?
              </p>
            </div>

            {/* Answer options */}
            <div className="space-y-2">
              {[
                { l: 'A', t: 'SN1 — ionization then nucleophilic attack' },
                { l: 'B', t: 'SN2 — concerted backside attack' },
                { l: 'C', t: 'E1 — unimolecular β-elimination' },
                { l: 'D', t: 'E2 — bimolecular anti-periplanar elimination', correct: true },
              ].map((o) => (
                <div
                  key={o.l}
                  className="flex items-center gap-3 rounded-xl border px-4 py-2.5 text-xs"
                  style={
                    o.correct
                      ? { borderColor: 'var(--accent-border)', background: 'var(--accent-bg)', color: 'var(--fg)' }
                      : { borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--fg-muted)' }
                  }
                >
                  <span
                    className="w-3.5 shrink-0 font-mono font-bold"
                    style={{ color: o.correct ? 'var(--accent)' : 'var(--fg-faint)' }}
                  >
                    {o.l}
                  </span>
                  <span className="flex-1">{o.t}</span>
                  {o.correct && (
                    <span className="text-[9px] font-bold" style={{ color: 'var(--accent)' }}>✓</span>
                  )}
                </div>
              ))}
            </div>

            {/* AI explanation */}
            <div
              className="mt-4 rounded-lg border p-3"
              style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-bg)' }}
            >
              <p className="instrument-label mb-1.5" style={{ color: 'var(--accent)' }}>
                AI Explanation
              </p>
              <p className="text-[11px] leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                E2 favored: NaOEt is a strong bulky base promoting anti-periplanar geometry,
                driving concerted elimination over substitution at secondary carbon...
              </p>
            </div>
          </div>

          {/* Right stats panel */}
          <div
            className="hidden border-l p-4 md:block"
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          >
            <p className="instrument-label mb-3">Session Stats</p>
            <div className="space-y-3">
              {[
                { label: 'Correct', value: '6/6', color: '#10B981' },
                { label: 'Streak', value: '6×', color: '#F59E0B' },
                { label: 'Avg time', value: '48s', color: 'var(--fg-muted)' },
              ].map((s) => (
                <div key={s.label} className="rounded border px-2 py-1.5" style={{ borderColor: 'var(--border)', background: 'var(--bg-subtle)' }}>
                  <p className="instrument-label">{s.label}</p>
                  <p className="mono-metric mt-0.5 text-base font-extrabold leading-none" style={{ color: s.color }}>
                    {s.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <p className="instrument-label mb-2">Topic Mastery</p>
              <div className="space-y-2">
                {[
                  { topic: 'Alkenes', pct: 92 },
                  { topic: 'Reactions', pct: 74 },
                  { topic: 'Stereo', pct: 55 },
                ].map((t) => (
                  <div key={t.topic}>
                    <div className="mb-1 flex justify-between">
                      <span className="mono-metric text-[9px]" style={{ color: 'var(--fg-muted)' }}>{t.topic}</span>
                      <span className="mono-metric text-[9px] font-semibold" style={{ color: 'var(--fg)' }}>{t.pct}%</span>
                    </div>
                    <div className="h-px overflow-hidden" style={{ background: 'var(--border)' }}>
                      <div
                        className="h-full"
                        style={{
                          width: `${t.pct}%`,
                          background: t.pct > 80 ? '#10B981' : t.pct > 60 ? '#F59E0B' : 'var(--accent)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge — mastery */}
      <motion.div
        initial={{ opacity: 0, x: -16, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="absolute -left-4 top-24 rounded-2xl px-4 py-3 shadow-xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full" style={{ background: '#16A34A' }} />
          <p className="text-[10px] font-semibold" style={{ color: 'var(--fg)' }}>
            Mastery: Alkenes{' '}
            <span style={{ color: '#16A34A' }}>+18%</span>
          </p>
        </div>
      </motion.div>

      {/* Floating badge — streak */}
      <motion.div
        initial={{ opacity: 0, x: 16, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.25, duration: 0.5 }}
        className="absolute -right-4 top-28 rounded-2xl px-4 py-3 shadow-xl"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <p className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: 'var(--fg-faint)' }}>
          Study Streak
        </p>
        <p className="mt-0.5 text-xl font-extrabold" style={{ color: '#F59E0B', fontFamily: 'var(--font-sans)' }}>
          🔥 14 days
        </p>
      </motion.div>
    </div>
  )
}
