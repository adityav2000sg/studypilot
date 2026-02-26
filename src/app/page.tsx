'use client'

import { motion } from 'framer-motion'
import {
  Upload,
  Brain,
  BarChart3,
  Clock,
  ArrowRight,
  Target,
  CheckCircle,
  FileText,
  Zap,
  Activity,
  RefreshCw,
  Layers,
} from 'lucide-react'
import {
  GlassNav,
  HeroSection,
  WaitlistSection,
  SectionHeader,
  AppFrame,
  InsightCard,
  ProgressPanel,
  FeatureGrid,
  TestimonialCard,
  PricingCard,
  PillButton,
  SecondaryButton,
  Footer,
  Badge,
} from '@/components/studypilot'

// ─── Reveal wrapper ───────────────────────────────────────────────────────────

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
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}


// ─── Core features ────────────────────────────────────────────────────────────

const CORE_FEATURES = [
  {
    icon: <Upload size={15} />,
    title: 'Upload your materials',
    description:
      'Import notes, textbooks, lecture slides, or past papers. StudyPilot reads and indexes everything.',
  },
  {
    icon: <FileText size={15} />,
    title: 'Generate realistic exams',
    description:
      'Get practice tests that mirror the format, difficulty, and question style of your actual exam.',
  },
  {
    icon: <Target size={15} />,
    title: 'Diagnose weak topics',
    description:
      'After each session, see exactly which topics are dragging your score down and why.',
  },
  {
    icon: <Brain size={15} />,
    title: 'Learn by understanding',
    description:
      'For every wrong answer, get a clear explanation that builds lasting comprehension, not just recall.',
  },
  {
    icon: <Activity size={15} />,
    title: 'Track your trajectory',
    description:
      'Monitor score trends, mastery levels, and session quality over time with clear, honest analytics.',
  },
  {
    icon: <Layers size={15} />,
    title: 'Build revision plans',
    description:
      'Auto-generate focused study schedules that prioritise the areas where improvement matters most.',
  },
]

function CoreFeaturesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <SectionHeader
          eyebrow="The full system"
          headline="Everything you need to master any exam."
          description="From uploading your first set of notes to walking into the exam with confidence — StudyPilot covers the full study cycle."
        />
        <FeatureGrid features={CORE_FEATURES} columns={3} />
      </div>
    </section>
  )
}

// ─── Exam simulator section ───────────────────────────────────────────────────

const EXAM_OPTIONS = [
  { label: 'A', text: 'Decreased afterload causing reduced ejection fraction', sel: false },
  { label: 'B', text: 'Impaired ventricular compliance with preserved systolic function', sel: true },
  { label: 'C', text: 'Excess preload from chronic hypervolemia', sel: false },
  { label: 'D', text: 'Systemic vasodilation due to excess nitric oxide', sel: false },
]

const SECTION_BREAKDOWN = [
  { name: 'Cardiology', score: 78 },
  { name: 'Renal', score: 44 },
  { name: 'Respiratory', score: 63 },
]

function ExamSimulatorSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Exam Simulation"
            headline="Train under real exam conditions."
            description="Timed, structured, and high-fidelity — designed to replicate the pressure and format of the actual test."
            align="left"
          />
          <SecondaryButton href="/product">
            Explore all features <ArrowRight size={13} />
          </SecondaryButton>
        </div>

        <AppFrame label="StudyPilot — Exam Mode">
          <div className="p-4 sm:p-6 flex flex-col gap-5">
            {/* Exam header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[10px] text-white/25 uppercase tracking-widest mb-1">
                  Anatomy &amp; Physiology — Board Simulation
                </p>
                <p className="text-sm font-semibold text-white/68">
                  Clinical Sciences Practice Exam
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-[11px] text-white/28 font-mono">Q 22 / 60</span>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/[0.08] border border-amber-500/[0.15]">
                  <Clock size={11} className="text-amber-400" />
                  <span className="text-[12px] font-mono text-amber-400">47:23</span>
                </div>
              </div>
            </div>

            {/* Question card */}
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] text-white/22">Question 22</span>
                <div className="flex-1 h-[2px] rounded bg-white/[0.05]">
                  <div className="h-full w-[37%] rounded bg-blue-500/35" />
                </div>
                <span className="text-[10px] text-white/22">37%</span>
              </div>

              <p className="text-[13px] sm:text-sm text-white/62 leading-relaxed mb-5">
                A 58-year-old male presents with bilateral lower extremity oedema,
                elevated jugular venous pressure, and a prominent third heart sound on
                auscultation. Which of the following best describes the underlying
                pathophysiology of his presentation?
              </p>

              <div className="flex flex-col gap-2">
                {EXAM_OPTIONS.map((opt) => (
                  <div
                    key={opt.label}
                    className={`flex items-start gap-3 px-3 py-2.5 rounded-xl border transition-all ${
                      opt.sel
                        ? 'border-blue-500/28 bg-blue-500/[0.07]'
                        : 'border-white/[0.05] bg-white/[0.01]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-mono mt-0.5 shrink-0 w-4 ${
                        opt.sel ? 'text-blue-400' : 'text-white/18'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span
                      className={`text-[12px] sm:text-[13px] leading-relaxed ${
                        opt.sel ? 'text-white/80' : 'text-white/36'
                      }`}
                    >
                      {opt.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.05]">
                <button className="text-[11px] text-white/22 hover:text-white/42 transition-colors">
                  ← Previous
                </button>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-[11px] text-white/30 hover:text-white/50 transition-colors rounded-lg hover:bg-white/[0.03]">
                    Flag question
                  </button>
                  <button className="px-4 py-1.5 rounded-lg bg-blue-500/[0.12] border border-blue-500/[0.2] text-[11px] text-blue-400 hover:bg-blue-500/[0.18] transition-colors">
                    Next Question →
                  </button>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                <p className="text-[10px] text-white/22 uppercase tracking-widest mb-2">
                  Session Score
                </p>
                <p className="text-2xl font-semibold text-white/80 tracking-tight">73%</p>
                <p className="text-[11px] text-emerald-400/65 mt-1">↑ 16 of 22 correct</p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                <p className="text-[10px] text-white/22 uppercase tracking-widest mb-2">
                  Progress
                </p>
                <p className="text-2xl font-semibold text-white/80 tracking-tight">22/60</p>
                <div className="mt-2 h-1.5 rounded bg-white/[0.06]">
                  <div className="h-full w-[37%] rounded bg-blue-500/45" />
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
                <p className="text-[10px] text-white/22 uppercase tracking-widest mb-2">
                  Topic Breakdown
                </p>
                <div className="flex flex-col gap-1.5 mt-1">
                  {SECTION_BREAKDOWN.map((sec) => (
                    <div key={sec.name} className="flex items-center gap-2">
                      <span className="text-[10px] text-white/30 w-20 shrink-0">{sec.name}</span>
                      <div className="flex-1 h-[2px] rounded bg-white/[0.05]">
                        <div
                          className={`h-full rounded ${
                            sec.score >= 65 ? 'bg-emerald-500/40' : 'bg-amber-500/45'
                          }`}
                          style={{ width: `${sec.score}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-white/30 w-7 text-right">
                        {sec.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AppFrame>
      </div>
    </section>
  )
}

// ─── Weakness analysis section ────────────────────────────────────────────────

const WEAK_TOPICS = [
  { name: 'Renal Pathophysiology', score: 38, status: 'weak' as const },
  { name: 'Cardiac Pharmacology', score: 51, status: 'improving' as const },
  { name: 'Respiratory Mechanics', score: 44, status: 'weak' as const },
  { name: 'Endocrine Disorders', score: 62, status: 'improving' as const },
  { name: 'Neuroanatomy', score: 79, status: 'strong' as const },
]

function WeaknessAnalysisSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <SectionHeader
          eyebrow="Diagnostic Intelligence"
          headline="Know exactly where you're losing marks."
          description="StudyPilot maps your knowledge gaps with precision so revision time is never wasted on topics you already know."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InsightCard
              label="Overall Score"
              value="73"
              unit="%"
              trend="up"
              trendLabel="+8 pts this week"
              context="Consistent improvement across 6 sessions. Cardiology and Biochemistry showing the strongest gains."
              accent="blue"
            />
            <InsightCard
              label="Weak Topics Detected"
              value="4"
              unit=" topics"
              trend="down"
              trendLabel="down from 7"
              context="Renal and Respiratory still flagged. Prioritise these in your next three sessions."
              accent="amber"
            />
            <InsightCard
              label="Avg Accuracy"
              value="71"
              unit="%"
              trend="up"
              trendLabel="+5 pts"
              context="Strongest on Cardiology (82%) and Pathology (76%). Weakest on Renal Pathophysiology (38%)."
              accent="green"
            />
            <InsightCard
              label="Study Streak"
              value="9"
              unit=" days"
              trend="flat"
              trendLabel="on track"
              context="You have completed at least one exam session every day for 9 consecutive days."
            />
          </div>
          <ProgressPanel title="Topic Mastery" topics={WEAK_TOPICS} className="lg:col-span-1" />
        </div>
      </div>
    </section>
  )
}

// ─── Study planner (light contrast section) ───────────────────────────────────

const PLAN_DAYS = [
  { day: 'Mon', topic: 'Renal Pathophysiology', sessions: 2, complete: true },
  { day: 'Tue', topic: 'Cardiac Pharmacology', sessions: 2, complete: true },
  { day: 'Wed', topic: 'Respiratory Mechanics', sessions: 3, complete: false },
  { day: 'Thu', topic: 'Endocrine Review', sessions: 2, complete: false },
  { day: 'Fri', topic: 'Full Mock Exam', sessions: 1, complete: false },
]

function StudyPlannerSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row items-start gap-6 justify-between">
          <SectionHeader
            eyebrow="Study Planner"
            headline="Not just tests. A complete study system."
            description="StudyPilot builds your revision plan around your weak areas, available time, and exam date — then adjusts as you improve."
            align="left"
          />
          <div className="shrink-0">
            <PillButton href="/product">Explore the planner</PillButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm font-semibold text-white/68">
                  This Week&apos;s Revision Plan
                </p>
                <Badge variant="blue" size="sm">Auto-generated</Badge>
              </div>
              <div className="flex flex-col gap-2">
                {PLAN_DAYS.map((day) => (
                  <div
                    key={day.day}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border ${
                      day.complete
                        ? 'border-emerald-500/20 bg-emerald-500/[0.04]'
                        : 'border-white/[0.06] bg-white/[0.015]'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-white/28 w-8 shrink-0">
                      {day.day}
                    </span>
                    <span
                      className={`flex-1 text-[13px] ${
                        day.complete ? 'text-white/35 line-through' : 'text-white/62'
                      }`}
                    >
                      {day.topic}
                    </span>
                    <span className="text-[10px] text-white/28">
                      {day.sessions}× session{day.sessions > 1 ? 's' : ''}
                    </span>
                    {day.complete && (
                      <CheckCircle size={13} className="text-emerald-400 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            {[
              {
                icon: <Zap size={14} />,
                title: 'Active recall, not passive review',
                body: 'Every session uses evidence-backed recall techniques. You retrieve, not re-read — the only approach that builds exam-ready memory.',
              },
              {
                icon: <Brain size={14} />,
                title: 'Feynman-style explanations',
                body: 'For any concept you struggle with, get a first-principles explanation that cuts through the jargon and builds real understanding.',
              },
              {
                icon: <RefreshCw size={14} />,
                title: 'Spaced repetition built in',
                body: 'Topics reappear at optimal review intervals automatically. Efficient revision without manual scheduling or flashcard decks.',
              },
              {
                icon: <BarChart3 size={14} />,
                title: 'Exam-date countdown mode',
                body: 'Set your exam date and StudyPilot builds a full revision backplan — adjusting in real time as your strengths and weaknesses evolve.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-white/40 shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/72 mb-1">{item.title}</p>
                    <p className="text-[13px] text-white/40 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

const PRICING_TIERS = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    description: 'Get started and explore the core exam engine at no cost.',
    features: [
      '5 practice exams per month',
      'Basic topic analytics',
      'Single subject',
      'Standard explanations',
      'Community support',
    ],
    cta: 'Start for free',
    featured: false,
  },
  {
    name: 'Plus',
    price: '14.99',
    period: '/mo',
    description: 'The full StudyPilot experience for dedicated exam preparation.',
    features: [
      '15 practice exams',
      'Full diagnostic analytics',
      'All subjects and formats',
      'Study planner and revision schedules',
      'Priority support',
    ],
    cta: 'Start Plus',
    featured: true,
  },
  {
    name: 'Pro',
    price: '$29.99',
    period: '/mo',
    description: 'For the students who want to ace every exam quickly.',
    features: [
      'Everything in Pro',
      'Instructor analytics dashboard',
      'Spaced repitition review',
      'Feynman style exam explanations',
      'Shared subject libraries',
      'Dedicated onboarding',
    ],
    cta: 'Contact us',
    featured: false,
  },
]

function PricingSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]" id="pricing">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <SectionHeader
          eyebrow="Pricing"
          headline="Simple, transparent pricing."
          description="No hidden fees. No feature bloat. Just the tools you need to prepare properly."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING_TIERS.map((tier) => (
            <PricingCard key={tier.name} {...tier} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote:
      "I had been revising for months but couldn't understand why I kept failing. StudyPilot showed me I was spending 80% of my time on topics I already knew. Fixed that, passed on the next attempt.",
    name: 'Sarah M.',
    role: 'Medical Student, Year 4',
    initials: 'SM',
  },
  {
    quote:
      'The exam simulation is the most realistic I have encountered. Walking into the bar exam felt familiar because I had already been through that pressure dozens of times in practice.',
    name: 'Sunita M.',
    role: 'Applied Finance, Masters Student',
    initials: 'SM',
  },
  {
    quote:
      'What sets it apart is the analytics. I can see not just my score but why I got things wrong — and exactly what to do about it. It turned studying from guesswork into a repeatable system.',
    name: 'Pearl S.',
    role: 'Applied Finance, Masters Student',
    initials: 'PS',
  },
]

function TestimonialsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <SectionHeader
          eyebrow="Student results"
          headline="Built for students who mean it."
          description="Used by students preparing for board exams, bar exams, professional qualifications, and high-stakes academic assessments."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#050505]" id="get-started">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="relative rounded-[32px] border border-white/[0.08] bg-white/[0.025] p-12 sm:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/[0.04] to-transparent pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <Badge variant="blue">Get early access</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-white/90 leading-[1.07] tracking-tight max-w-[22ch]">
                Stop guessing. Start mastering.
              </h2>
              <p className="text-[15px] text-white/38 leading-relaxed max-w-[40ch]">
                Join thousands of students using StudyPilot to prepare smarter, diagnose
                faster, and perform better when it counts.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <PillButton href="#">Get started — it&apos;s free</PillButton>
                <SecondaryButton href="/how-it-works">
                  Learn more <ArrowRight size={13} />
                </SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <GlassNav />
      <HeroSection />
      <WaitlistSection />
      <CoreFeaturesSection />
      <ExamSimulatorSection />
      <WeaknessAnalysisSection />
      <StudyPlannerSection />
      <PricingSection />
      <TestimonialsSection />
      <FinalCTA />
      <Footer />
    </div>
  )
}
