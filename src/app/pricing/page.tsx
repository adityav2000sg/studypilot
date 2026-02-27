'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import {
  GlassNav,
  SectionHeader,
  PricingCard,
  PillButton,
  SecondaryButton,
  Footer,
  Badge,
} from '@/components/studypilot'

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    description: 'Explore the exam engine with no commitment.',
    features: [
      '5 practice exams per month',
      'Basic topic analytics',
      'Single subject',
      'Standard question types',
      'Community support',
    ],
    cta: 'Start for free',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$14.99',
    period: '/mo',
    description: 'Everything you need for exam season.',
    features: [
      '15 practice exams',
      'Full diagnostic analytics',
      'All subjects and question formats',
      'Study planner and revision schedules',
      'Score trend tracking',
    ],
    cta: 'Start Pro',
    featured: true,
  },
  {
    name: 'Institution',
    price: '$29.99',
    period: '/mo',
    description: 'For the serious students.',
    features: [
      'Everything in Pro',
      'Spaced repetition review',
      'Feynman-style explanations',
      'Instructor analytics dashboard',
      'Priority support',
    ],
    cta: 'Contact us',
    featured: false,
  },
]

const FAQS = [
  {
    q: 'Can I change plans later?',
    a: 'Yes. You can upgrade, downgrade, or cancel at any time from your account settings. Changes take effect at the start of the next billing period.',
  },
  {
    q: 'What file formats are supported?',
    a: 'StudyPilot accepts PDF, DOCX, TXT, and pasted text. Most standard note and document formats are supported.',
  },
  {
    q: 'Is there a student discount?',
    a: 'Yes. Verified students receive 30% off the Pro plan. Apply via your account settings with a valid institution email.',
  },
  {
    q: 'How does the Institution plan work?',
    a: 'The Institution plan gives the account holder up to 10 sub-accounts for individual students, plus an instructor dashboard to monitor group performance.',
  },
  {
    q: 'What is the refund policy?',
    a: 'We offer a full refund within 14 days of any paid subscription. No questions asked.',
  },
]

export default function PricingPage() {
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
            <Badge variant="neutral">Pricing</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
            className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold text-white/90 leading-[1.07] tracking-tight"
          >
            Simple pricing. Serious results.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.13 }}
            className="text-[15px] text-white/40 leading-relaxed max-w-[42ch]"
          >
            No hidden fees. No artificial limits on the things that matter. Pay for what
            genuinely helps you prepare.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANS.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
          <p className="text-center text-[12px] text-white/22 mt-6">
            All plans include a 14-day money-back guarantee. Prices shown in USD.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            eyebrow="Compare plans"
            headline="Everything included, clearly laid out."
            className="mb-10"
          />

          <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-4 bg-white/[0.025] border-b border-white/[0.06]">
              <div className="p-4 col-span-1" />
              {['Free', 'Pro', 'Institution'].map((p) => (
                <div key={p} className="p-4 text-center">
                  <span className="text-[11px] font-semibold text-white/40 uppercase tracking-widest">
                    {p}
                  </span>
                </div>
              ))}
            </div>

            {[
              { feature: 'Practice exams', free: '5 / month', pro: 'Unlimited', inst: 'Unlimited' },
              { feature: 'Subjects', free: '1', pro: 'All', inst: 'All' },
              { feature: 'Diagnostic analytics', free: 'Basic', pro: 'Full', inst: 'Full' },
              { feature: 'Study planner', free: false, pro: true, inst: true },
              { feature: 'Spaced repetition', free: false, pro: true, inst: true },
              { feature: 'Feynman explanations', free: false, pro: true, inst: true },
              { feature: 'Student seats', free: '1', pro: '1', inst: 'Up to 10' },
              { feature: 'Instructor dashboard', free: false, pro: false, inst: true },
              { feature: 'Custom templates', free: false, pro: false, inst: true },
            ].map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-4 border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.015] transition-colors"
              >
                <div className="p-4 col-span-1">
                  <span className="text-[13px] text-white/45">{row.feature}</span>
                </div>
                {[row.free, row.pro, row.inst].map((val, i) => (
                  <div key={i} className="p-4 flex items-center justify-center">
                    {typeof val === 'boolean' ? (
                      val ? (
                        <Check size={14} className="text-emerald-400/70" />
                      ) : (
                        <span className="w-3 h-px bg-white/[0.1] block" />
                      )
                    ) : (
                      <span className="text-[12px] text-white/40 text-center">{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="FAQ" headline="Common questions." className="mb-10" />
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <p className="text-sm font-semibold text-white/72 mb-2">{faq.q}</p>
                <p className="text-[13px] text-white/40 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white/88 tracking-tight">
            Questions? Talk to us.
          </h2>
          <p className="text-[14px] text-white/38 max-w-[36ch] leading-relaxed">
            If you are not sure which plan fits your situation, reach out and we will help
            you figure it out.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <PillButton href="/#get-started">Start for free</PillButton>
            <SecondaryButton href="/about">
              Contact us <ArrowRight size={13} />
            </SecondaryButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
