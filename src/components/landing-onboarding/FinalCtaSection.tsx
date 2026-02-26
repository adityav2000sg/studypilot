'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function FinalCtaSection({ onSignUp }: { onSignUp?: () => void }) {
  return (
    <section className="relative overflow-hidden py-36" style={{ background: '#07070F' }}>
      {/* Aurora */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse, #7C3AED 0%, transparent 65%)', filter: 'blur(80px)' }} />
        <div className="absolute left-1/4 top-1/4 h-[300px] w-[300px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>
      {/* Grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '72px 72px' }} />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Stop re-reading.<br />
            <span className="gradient-text">Start knowing.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-zinc-400">
            Upload your materials, generate your first practice exam, and see exactly where you stand — in under two minutes.
          </p>

          <div className="mt-12 flex flex-col items-center gap-5">
            <button onClick={() => onSignUp?.()}
              className="group inline-flex items-center gap-3 rounded-2xl btn-primary px-10 py-5 text-base font-bold text-white">
              Get Started Free
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <p className="text-sm text-zinc-700">No credit card required · 3 free practice exams</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
