'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function WaitlistSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="get-started" className="relative py-24 px-4 sm:px-6 overflow-hidden" style={{ background: 'var(--mkt-bg)' }}>
      {/* Top separator line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />

      {/* Subtle radial accent — differentiates this section from hero */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(99,102,241,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/[0.25] bg-violet-500/[0.08] text-[12px] font-medium text-violet-300/80"
        >
          <Sparkles size={11} />
          Early access — limited spots
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[clamp(2rem,4.5vw,3rem)] font-semibold text-white/92 leading-[1.07] tracking-tight"
        >
          Good things come to those{' '}
          <span
            className="italic text-white/70"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            who prepare.
          </span>
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[15px] text-white/38 leading-relaxed max-w-[40ch]"
        >
          Join the waitlist. Be first to access the full StudyPilot exam engine
          when we launch.
        </motion.p>

        {/* Email form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full max-w-md"
        >
          {submitted ? (
            <div className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07]">
              <span className="text-emerald-400 text-[15px] font-medium">
                You&apos;re on the list. We&apos;ll be in touch.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-4 py-3 rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/80 text-sm placeholder:text-white/25 focus:outline-none focus:border-white/[0.16] focus:bg-white/[0.06] transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors shrink-0"
              >
                Get notified <ArrowRight size={14} />
              </button>
            </form>
          )}
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="text-[12px] text-white/22"
        >
          2,400+ students already on the waitlist. No spam, ever.
        </motion.p>
      </div>

      {/* Bottom separator line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  )
}
