'use client'

import { motion } from 'framer-motion'
import { Upload, FileText, Clock, Target, TrendingUp, Repeat, ArrowRight } from 'lucide-react'
import {
  GlassNav,
  SectionHeader,
  AppFrame,
  PillButton,
  SecondaryButton,
  Footer,
  Badge,
} from '@/components/studypilot'

const STEPS = [
  {
    number: '01',
    icon: <Upload size={18} />,
    title: 'Upload your materials',
    description:
      'Import your notes, lecture slides, textbooks, or past papers. StudyPilot processes the content and builds a structured knowledge map of your subject.',
    detail:
      'Accepts PDF, DOCX, plain text, and pasted content. Works across any subject or qualification level.',
  },
  {
    number: '02',
    icon: <FileText size={18} />,
    title: 'Generate a practice exam',
    description:
      'Choose your format, question count, duration, and difficulty. StudyPilot generates a realistic exam drawn directly from your uploaded material.',
    detail:
      'Supports MCQ, short answer, extended response, and clinical vignette formats. Each generation produces a unique question set.',
  },
  {
    number: '03',
    icon: <Clock size={18} />,
    title: 'Simulate the exam',
    description:
      'Work through the exam in timed, exam-conditions mode. No notes, no shortcuts — just you and the questions, exactly as it will be on the day.',
    detail:
      'Full timer, question flagging, progress tracking, and navigation controls. Designed to build the psychological familiarity that reduces exam anxiety.',
  },
  {
    number: '04',
    icon: <Target size={18} />,
    title: 'Diagnose your weak areas',
    description:
      'After submission, see a complete breakdown of your performance by topic. Understand not just your score, but exactly where and why you lost marks.',
    detail:
      'Topic-level scoring, confidence gap detection, time-per-question analysis, and explanation review for every wrong answer.',
  },
  {
    number: '05',
    icon: <TrendingUp size={18} />,
    title: 'Revise with precision',
    description:
      "StudyPilot builds a targeted revision plan based on your diagnostic results. You study what matters — not what feels comfortable.",
    detail:
      'Spaced repetition scheduling, concept explanations, active recall sessions, and Feynman-style breakdowns for complex topics.',
  },
  {
    number: '06',
    icon: <Repeat size={18} />,
    title: 'Repeat until mastery',
    description:
      'Each exam session feeds into your performance trajectory. As your weaknesses resolve, new ones are surfaced. The loop continues until your scores reflect true mastery.',
    detail:
      'Session history, score trend charts, mastery milestones, and exam-date countdown ensure nothing falls through the cracks.',
  },
]

export default function HowItWorksPage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/[0.05] blur-[80px]" />
        </div>
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-5 relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Badge variant="neutral">How It Works</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
            className="text-[clamp(2.2rem,5vw,3.5rem)] font-semibold text-white/90 leading-[1.07] tracking-tight max-w-[22ch]"
          >
            Upload. Examine. Diagnose. Improve.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-[15px] sm:text-[16px] text-white/40 leading-relaxed max-w-[46ch]"
          >
            StudyPilot is a closed loop — every session makes the next one more focused. Here
            is exactly how the system works.
          </motion.p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col gap-0">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 py-14 border-t border-white/[0.05] first:border-t-0"
              >
                {/* Left — step info */}
                <div className={`flex flex-col gap-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/45 shrink-0">
                      {step.icon}
                    </div>
                    <span className="text-[2.5rem] font-bold text-white/[0.06] leading-none mt-1 select-none">
                      {step.number}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-white/85 leading-tight">
                    {step.title}
                  </h2>
                  <p className="text-[14px] sm:text-[15px] text-white/45 leading-relaxed">
                    {step.description}
                  </p>
                  <p className="text-[13px] text-white/28 leading-relaxed border-l-2 border-white/[0.08] pl-4">
                    {step.detail}
                  </p>
                </div>

                {/* Right — visual panel */}
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <AppFrame showDots label={`Step ${step.number} — ${step.title}`} className="h-48 sm:h-52">
                    <div className="h-full flex items-center justify-center p-6">
                      <div className="flex flex-col items-center gap-3 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-white/30">
                          {step.icon}
                        </div>
                        <div>
                          <p className="text-[11px] text-white/20 uppercase tracking-widest mb-1">
                            Step {step.number}
                          </p>
                          <p className="text-sm text-white/40 font-medium">{step.title}</p>
                        </div>
                      </div>
                    </div>
                  </AppFrame>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative rounded-[32px] border border-white/[0.08] bg-white/[0.025] p-12 sm:p-14 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] to-transparent pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
              <div className="relative z-10 flex flex-col items-center gap-5">
                <h2 className="text-3xl sm:text-[2.4rem] font-semibold text-white/90 leading-[1.07] tracking-tight">
                  Ready to run your first exam?
                </h2>
                <p className="text-[15px] text-white/38 leading-relaxed max-w-[38ch]">
                  Upload your materials and generate a practice exam in under two minutes.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                  <PillButton href="/#get-started">Get started free</PillButton>
                  <SecondaryButton href="/product">
                    Explore the product <ArrowRight size={13} />
                  </SecondaryButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
