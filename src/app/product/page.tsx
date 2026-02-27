'use client'

import { motion } from 'framer-motion'
import {
  Upload,
  Brain,
  BarChart3,
  Clock,
  ArrowRight,
  Target,
  FileText,
  Zap,
  Activity,
  RefreshCw,
  Layers,
  CheckCircle,
  BookOpen,
  Calendar,
} from 'lucide-react'
import {
  GlassNav,
  SectionHeader,
  AppFrame,
  FeatureGrid,
  PillButton,
  SecondaryButton,
  Footer,
  Badge,
  ProgressPanel,
  InsightCard,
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

const EXAM_GEN_FEATURES = [
  {
    icon: <Upload size={15} />,
    title: 'Any source material',
    description:
      'Notes, PDFs, textbooks, slides, or pasted text. StudyPilot processes everything into a structured knowledge base.',
  },
  {
    icon: <FileText size={15} />,
    title: 'Format-matched questions',
    description:
      'Multiple choice, short answer, case vignettes — generated to match your specific exam format and difficulty curve.',
  },
  {
    icon: <Zap size={15} />,
    title: 'Unlimited generation',
    description:
      'Generate as many exams as you need. Different question sets every time, covering the full scope of your material.',
  },
]

const ANALYTICS_FEATURES = [
  {
    icon: <Target size={15} />,
    title: 'Topic-level diagnosis',
    description:
      'See your score broken down by concept, not just by overall percentage. Know exactly which areas to target.',
  },
  {
    icon: <Activity size={15} />,
    title: 'Score trend tracking',
    description:
      'Session-over-session performance data that shows whether your revision is actually working.',
  },
  {
    icon: <BarChart3 size={15} />,
    title: 'Confidence calibration',
    description:
      'Identifies the gap between your confidence and your accuracy — catching overconfident weak spots before the exam does.',
  },
]

const REVISION_FEATURES = [
  {
    icon: <Calendar size={15} />,
    title: 'Exam-date planning',
    description:
      'Set your exam date and get a full revision backplan — adjusted automatically as your performance changes.',
  },
  {
    icon: <RefreshCw size={15} />,
    title: 'Spaced repetition',
    description:
      'Content you struggle with resurfaces at optimal intervals. No manual scheduling needed.',
  },
  {
    icon: <Brain size={15} />,
    title: 'Concept explanations',
    description:
      'For any topic you miss, get a first-principles explanation that builds genuine understanding.',
  },
  {
    icon: <BookOpen size={15} />,
    title: 'Active recall sessions',
    description:
      'Focused retrieval practice sessions for weak areas — the most effective study technique available.',
  },
]

const TOPIC_MASTERY = [
  { name: 'Cardiac Physiology', score: 84, status: 'strong' as const },
  { name: 'Pharmacokinetics', score: 61, status: 'improving' as const },
  { name: 'Renal Pathology', score: 39, status: 'weak' as const },
  { name: 'Biochemistry', score: 72, status: 'improving' as const },
  { name: 'Microbiology', score: 88, status: 'strong' as const },
]

export default function ProductPage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />

      {/* Page hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/[0.05] blur-[80px]" />
        </div>
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Badge variant="neutral">The Product</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
            className="text-[clamp(2.2rem,5vw,3.5rem)] font-semibold text-white/90 leading-[1.07] tracking-tight max-w-[20ch]"
          >
            A study system engineered for exam performance.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-[15px] sm:text-[16px] text-white/40 leading-relaxed max-w-[48ch]"
          >
            Every feature in StudyPilot is designed around one question: what does this
            student need to score higher on exam day?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.19 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            <PillButton href="#get-started">Get started free</PillButton>
            <SecondaryButton href="/pricing">
              View pricing <ArrowRight size={13} />
            </SecondaryButton>
          </motion.div>
        </div>
      </section>

      {/* Exam generation */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <SectionHeader
            eyebrow="Exam Generation"
            headline="Realistic exams from your own material."
            description="Upload anything. Get a practice exam that genuinely reflects your syllabus, difficulty level, and question format."
            align="left"
          />
          <FeatureGrid features={EXAM_GEN_FEATURES} columns={3} />
          <AppFrame label="StudyPilot — Generate Exam">
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-5">
                <div className="flex-1 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-[10px] text-white/25 uppercase tracking-widest mb-3">
                    Source Material
                  </p>
                  <div className="flex flex-col gap-2">
                    {['Lecture Notes — Weeks 1–8.pdf', 'Textbook Chapter 12–15.pdf', 'Past Paper 2023.pdf'].map((f) => (
                      <div key={f} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.025] border border-white/[0.05]">
                        <FileText size={11} className="text-white/25 shrink-0" />
                        <span className="text-[12px] text-white/50 truncate">{f}</span>
                        <CheckCircle size={11} className="text-emerald-400/60 shrink-0 ml-auto" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="sm:w-52 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 flex flex-col gap-3">
                  <p className="text-[10px] text-white/25 uppercase tracking-widest">
                    Exam Settings
                  </p>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: 'Questions', val: '40' },
                      { label: 'Duration', val: '90 min' },
                      { label: 'Format', val: 'MCQ + Vignette' },
                      { label: 'Difficulty', val: 'Exam realism' },
                    ].map((s) => (
                      <div key={s.label} className="flex justify-between">
                        <span className="text-[11px] text-white/28">{s.label}</span>
                        <span className="text-[11px] text-white/55 font-medium">{s.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors">
                Generate Practice Exam →
              </button>
            </div>
          </AppFrame>
        </div>
      </section>

      {/* Analytics */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <SectionHeader
            eyebrow="Performance Analytics"
            headline="Understand exactly where you stand."
            description="Score breakdowns, trend tracking, and confidence gap analysis — everything you need to study with intention."
            align="left"
          />
          <FeatureGrid features={ANALYTICS_FEATURES} columns={3} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InsightCard label="This Week" value="73" unit="% avg" trend="up" trendLabel="+6 pts" accent="blue" context="Trending upward across 4 sessions. Keep the momentum on Renal and Respiratory." />
              <InsightCard label="Weak Spots" value="3" unit=" flagged" trend="down" trendLabel="down from 6" accent="amber" context="Renal, Respiratory, and Endocrine are still below your target. Two sessions each should close the gap." />
              <InsightCard label="Confidence Gap" value="12" unit=" pts" trend="down" trendLabel="improving" context="You're overconfident in Biochemistry and under-confident in Cardiology. Both need calibration." />
              <InsightCard label="Sessions Logged" value="24" trend="flat" trendLabel="this month" context="Consistent session volume. Quality is improving — average time per question is down by 18 seconds." />
            </div>
            <ProgressPanel title="Topic Mastery" topics={TOPIC_MASTERY} />
          </div>
        </div>
      </section>

      {/* Revision system */}
      <section className="py-20 px-4 sm:px-6 bg-[#050505]">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <SectionHeader
            eyebrow="Revision System"
            headline="Close the loop with targeted revision."
            description="After every session, StudyPilot builds a precise revision plan — focused on the topics that will move your score the most."
            align="left"
          />
          <FeatureGrid features={REVISION_FEATURES} columns={4} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6" id="get-started">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="relative rounded-[32px] border border-white/[0.08] bg-white/[0.025] p-12 sm:p-16 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] to-transparent pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
              <div className="relative z-10 flex flex-col items-center gap-5">
                <h2 className="text-3xl sm:text-[2.5rem] font-semibold text-white/90 leading-[1.07] tracking-tight">
                  Ready to start preparing properly?
                </h2>
                <p className="text-[15px] text-white/38 leading-relaxed max-w-[38ch]">
                  Get access to the full StudyPilot exam engine. Free to start.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                  <PillButton href="/#get-started">Get started free</PillButton>
                  <SecondaryButton href="/pricing">
                    View pricing <ArrowRight size={13} />
                  </SecondaryButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
