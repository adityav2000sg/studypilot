'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import {
  GlassNav,
  SectionHeader,
  PillButton,
  SecondaryButton,
  Footer,
  Badge,
} from '@/components/studypilot'

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const VALUES = [
  {
    title: 'Evidence, not trend',
    body: "We build features grounded in cognitive science and learning research — not whatever is popular in edtech. Spaced repetition, retrieval practice, and diagnostic feedback because they work — and the data shows it.",
  },
  {
    title: 'Honest analytics',
    body: "Most study tools tell you what you want to hear. StudyPilot tells you what you need to hear. If your performance is stagnating, you should see that clearly — not have it obscured by motivational framing.",
  },
  {
    title: 'Focus over features',
    body: "Our goal is not to be the most feature-rich study tool. It is to be the most effective one. We do fewer things, and we do them properly. Every feature must pass the test: does this genuinely help students score higher?",
  },
  {
    title: 'Respect for your time',
    body: "Exam preparation is high-stakes and time-constrained. We design every interaction to deliver maximum value in minimum time. No artificial friction, no engagement loops, no dark patterns.",
  },
]

export default function AboutPage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/[0.04] blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-5 relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Badge variant="neutral">About</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
            className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold text-white/90 leading-[1.07] tracking-tight max-w-[22ch]"
          >
            Built by students who were tired of guessing.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-[15px] text-white/40 leading-relaxed max-w-[50ch]"
          >
            StudyPilot started as a frustration. The study tools available were either too
            generic, too gamified, or too divorced from the reality of exam preparation.
            We decided to build what we actually needed.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="rounded-[28px] border border-white/[0.07] bg-white/[0.025] p-10 sm:p-14">
              <p className="text-[11px] font-semibold text-white/25 uppercase tracking-widest mb-5">
                Our mission
              </p>
              <blockquote className="text-xl sm:text-2xl font-medium text-white/75 leading-relaxed">
                To give every student a precise, honest picture of where they stand — and
                the tools to close the gap before exam day.
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 text-[15px] text-white/48 leading-relaxed">
          <Reveal>
            <p>
              The original idea came out of a clinical rotations year. Hours of revision,
              endless past papers, and still not knowing which topics were actually holding
              the score back. The analytics available were minimal — a raw score, perhaps
              a rough topic breakdown. Not enough to act on with any precision.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              We built the first version of StudyPilot to solve one problem: after a
              practice exam, show exactly where the marks were lost and why — at the
              concept level, not just the question level. Everything else grew from there.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p>
              The study planner, the spaced repetition system, the Feynman-style
              explanations — each feature was added because it addressed a real gap in how
              students prepare. Not because it was trendy, or because it looked good on a
              landing page.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <SectionHeader
            eyebrow="How we work"
            headline="What we believe."
            align="left"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.07}>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 h-full">
                  <h3 className="text-sm font-semibold text-white/78 mb-3">{value.title}</h3>
                  <p className="text-[13px] text-white/40 leading-relaxed">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-4 sm:px-6 bg-[#F7F6F7]">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div className="flex flex-col gap-3">
                <SectionHeader
                  eyebrow="Get in touch"
                  headline="We reply to every message."
                  align="left"
                  variant="light"
                  className="gap-2"
                />
                <p className="text-[13px] text-black/40 leading-relaxed max-w-[44ch]">
                  Whether you have a question about the product, want to report a bug,
                  or are interested in the Institution plan — reach out directly.
                </p>
                <a
                  href="mailto:hello@studypilot.app"
                  className="flex items-center gap-2 text-[14px] text-black/55 hover:text-black/75 transition-colors mt-1"
                >
                  <Mail size={14} />
                  hello@studypilot.app
                </a>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                <PillButton href="mailto:hello@studypilot.app">
                  Send us a message
                </PillButton>
                <SecondaryButton href="/pricing">
                  View pricing <ArrowRight size={13} />
                </SecondaryButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
