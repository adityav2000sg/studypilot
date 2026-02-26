'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Cpu } from 'lucide-react'
import { Badge } from './Badge'
import { PillButton } from './PillButton'
import { SecondaryButton } from './SecondaryButton'

// ─── Easing ───────────────────────────────────────────────────────────────────

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

// ─── Laptop frame ─────────────────────────────────────────────────────────────

function LaptopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full select-none">
      {/* Screen */}
      <div className="relative w-full bg-[#080808] border border-white/[0.12] rounded-t-[18px] rounded-b-[3px] overflow-hidden h-[280px] sm:h-[360px]">
        {/* Camera */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/[0.14] z-10" />
        {/* Inner edge highlight */}
        <div
          className="absolute inset-0 rounded-t-[17px] pointer-events-none"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)' }}
        />
        {/* Content area */}
        <div className="absolute inset-0 mt-6 overflow-hidden">
          {children}
        </div>
      </div>
      {/* Hinge strip */}
      <div className="h-[6px] bg-gradient-to-b from-[#1E1E20] to-[#2A2A2C]" />
      {/* Keyboard base */}
      <div
        className="relative h-7 bg-gradient-to-b from-[#2A2A2C] via-[#242428] to-[#1A1A1E] rounded-b-[14px]"
        style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.55)' }}
      >
        {/* Trackpad notch */}
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-14 h-3 rounded bg-white/[0.04] border border-white/[0.04]" />
      </div>
    </div>
  )
}

// ─── Exam preview (inside laptop) ────────────────────────────────────────────

const TOPICS = [
  { name: 'Cellular Biology', score: 82, weak: false },
  { name: 'Pharmacology', score: 61, weak: false },
  { name: 'Biochemistry', score: 38, weak: true },
  { name: 'Pathology', score: 76, weak: false },
  { name: 'Microbiology', score: 31, weak: true },
]

const OPTIONS = [
  { label: 'A', text: 'Competitive inhibition at active site', selected: false },
  { label: 'B', text: 'Non-competitive allosteric modulation', selected: true },
  { label: 'C', text: 'Irreversible covalent bond formation', selected: false },
  { label: 'D', text: 'Receptor downregulation cascade', selected: false },
]

function ExamPreview() {
  return (
    <div className="flex flex-col h-full select-none overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.01] shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-semibold text-white/30 uppercase tracking-wider hidden sm:block">
            Advanced Biology
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/[0.1] text-amber-400 text-[10px] font-medium border border-amber-500/[0.18]">
            Exam Mode
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] text-white/30 font-mono">Q 14 / 40</span>
          <span className="text-[10px] text-amber-400 font-mono">⏱ 48:23</span>
        </div>
      </div>

      <div className="flex gap-0 flex-1 min-h-0 overflow-hidden">
        <div className="hidden sm:flex w-36 border-r border-white/[0.05] flex-col shrink-0 p-3 overflow-hidden">
          <p className="text-[9px] text-white/20 uppercase tracking-wider mb-2">Topic Mastery</p>
          {TOPICS.map((t) => (
            <div key={t.name} className="flex flex-col gap-1 mb-2">
              <div className="flex items-center justify-between">
                <span className={`text-[9px] leading-tight ${t.weak ? 'text-amber-400/70' : 'text-white/38'}`}>{t.name}</span>
                <span className={`text-[9px] font-mono ml-1 ${t.weak ? 'text-amber-400' : 'text-white/35'}`}>{t.score}%</span>
              </div>
              <div className="h-[2px] rounded bg-white/[0.06]">
                <div className={`h-full rounded ${t.weak ? 'bg-amber-500/55' : 'bg-emerald-500/45'}`} style={{ width: `${t.score}%` }} />
              </div>
            </div>
          ))}
          <div className="mt-auto pt-2 border-t border-white/[0.05]">
            <div className="flex justify-between mb-1">
              <span className="text-[9px] text-white/22">Score</span>
              <span className="text-[9px] font-mono text-white/50">73%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[9px] text-white/22">Correct</span>
              <span className="text-[9px] font-mono text-white/50">14/19</span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col p-3 sm:p-4 gap-3 min-w-0 overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-white/22 shrink-0">Question 14</span>
            <div className="flex-1 h-[2px] rounded bg-white/[0.05]">
              <div className="h-full w-[35%] rounded bg-blue-500/40" />
            </div>
            <span className="text-[9px] text-white/22 shrink-0">35%</span>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-3 sm:p-4 flex flex-col gap-3 flex-1">
            <p className="text-[11px] sm:text-xs text-white/65 leading-relaxed">
              Which mechanism best explains the observed enzyme kinetics when a modulator
              binds at a site distinct from the substrate-binding region?
            </p>
            <div className="flex flex-col gap-1.5">
              {OPTIONS.map((opt) => (
                <div
                  key={opt.label}
                  className={`flex items-start gap-2 px-2.5 py-1.5 rounded-lg border ${
                    opt.selected ? 'border-blue-500/30 bg-blue-500/[0.07]' : 'border-white/[0.05] bg-white/[0.01]'
                  }`}
                >
                  <span className={`text-[9px] sm:text-[10px] font-mono mt-0.5 shrink-0 w-3 ${opt.selected ? 'text-blue-400' : 'text-white/22'}`}>
                    {opt.label}
                  </span>
                  <span className={`text-[10px] sm:text-[11px] leading-relaxed ${opt.selected ? 'text-white/78' : 'text-white/38'}`}>
                    {opt.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between shrink-0">
            <button className="text-[10px] text-white/22 hover:text-white/40 transition-colors">← Previous</button>
            <button className="px-3 py-1.5 rounded-lg bg-blue-500/[0.12] border border-blue-500/[0.2] text-[10px] text-blue-400 hover:bg-blue-500/[0.18] transition-colors">
              Next Question →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-24 px-4 sm:px-6 overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* ── Dramatic radial glow (Cassis-style) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 90% 65% at 50% -5%, rgba(37,99,235,0.52) 0%, rgba(99,102,241,0.18) 45%, transparent 70%)',
        }}
      />
      {/* Secondary soft indigo halo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 38% at 50% 0%, rgba(139,92,246,0.14) 0%, transparent 60%)',
        }}
      />
      {/* Bottom fade-out so content below merges cleanly */}
      <div
        className="absolute bottom-0 inset-x-0 h-64 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }}
      />
      {/* Subtle scattered star-dots */}
      {[
        { cx: '12%', cy: '18%', r: 1.2, o: 0.35 },
        { cx: '88%', cy: '12%', r: 1.5, o: 0.28 },
        { cx: '22%', cy: '55%', r: 1, o: 0.22 },
        { cx: '78%', cy: '42%', r: 1.2, o: 0.3 },
        { cx: '6%',  cy: '72%', r: 1, o: 0.2 },
        { cx: '94%', cy: '68%', r: 1, o: 0.2 },
        { cx: '45%', cy: '8%',  r: 1.5, o: 0.3 },
        { cx: '60%', cy: '20%', r: 1, o: 0.25 },
        { cx: '35%', cy: '30%', r: 0.8, o: 0.18 },
        { cx: '72%', cy: '28%', r: 0.8, o: 0.2 },
      ].map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: s.cx, top: s.cy, width: s.r * 2, height: s.r * 2, opacity: s.o }}
        />
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto w-full">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.5 }}
          className="mb-7"
        >
          <Badge variant="blue">
            <Cpu size={10} />
            AI Study Engine
          </Badge>
        </motion.div>

        {/* Headline — Instrument Serif italic, line-reveal animation */}
        <h1
          className="text-[clamp(2.8rem,6.5vw,4.6rem)] leading-[1.04] tracking-tight mb-6 italic"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {/* Line 1 */}
          <span className="block overflow-hidden">
            <motion.span
              className="block text-white/95"
              initial={{ y: '108%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.78, delay: 0.12, ease: EASE_OUT_EXPO }}
            >
              The smarter way
            </motion.span>
          </span>

          {/* Line 2 — with wavy underline on "to study." */}
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '108%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.78, delay: 0.26, ease: EASE_OUT_EXPO }}
            >
              <span className="relative inline-block text-white/90">
                to study.
                {/* Wavy amber SVG underline */}
                <motion.svg
                  aria-hidden
                  className="absolute -bottom-2 left-0 w-full overflow-visible"
                  height="10"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
                >
                  <motion.path
                    d="M0,6 Q12,1 25,6 Q38,11 50,6 Q62,1 75,6 Q88,11 100,6"
                    stroke="#F59E0B"
                    strokeWidth="2.8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
                  />
                </motion.svg>
              </span>
            </motion.span>
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52, ease: EASE_OUT_EXPO }}
          className="text-[15px] sm:text-[17px] text-white/42 leading-relaxed max-w-[46ch] mb-9"
        >
          Upload your materials. Generate realistic practice exams. Diagnose weak areas
          and build systematic mastery — topic by topic, exam by exam.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.64, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          <PillButton href="#get-started">Get started free</PillButton>
          <SecondaryButton href="/how-it-works">
            See how it works <ArrowRight size={13} />
          </SecondaryButton>
        </motion.div>

        {/* Laptop frame */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.75, ease: EASE_OUT_EXPO }}
          className="w-full max-w-[900px] relative"
        >
          {/* Blue glow below the screen */}
          <div
            className="absolute -inset-8 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(37,99,235,0.18), transparent 70%)',
            }}
          />
          {/* Student illustration */}
          <motion.div
            className="absolute -left-[150px] bottom-0 w-[200px] hidden xl:block z-20 pointer-events-none"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Lime glow behind figure */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background: 'radial-gradient(ellipse 60% 50% at 50% 70%, rgba(224,255,130,0.08) 0%, transparent 70%)',
              }}
            />
            <img src="/student.svg" alt="" className="w-full h-auto" />
          </motion.div>
          <LaptopFrame>
            <ExamPreview />
          </LaptopFrame>
        </motion.div>
      </div>
    </section>
  )
}
