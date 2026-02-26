'use client'

import { motion } from 'framer-motion'
import type { Testimonial } from './types'

const AVATAR_COLORS = [
  { bg: '#FDEEE9', fg: '#E85229' },
  { bg: '#F0FDF4', fg: '#16A34A' },
  { bg: '#EFF6FF', fg: '#2563EB' },
]

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="relative overflow-hidden py-28" style={{ background: 'var(--bg)' }}>
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            Student Results
          </p>
          <h2
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Real students.
            <br />
            <span style={{ color: 'var(--fg-muted)' }}>Real grades.</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border p-7"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {/* Accent top line */}
              <div
                className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: 'var(--accent)' }}
              />

              {/* Stars */}
              <div className="mb-5 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg key={n} className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="#F59E0B">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="flex-1 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: AVATAR_COLORS[i % AVATAR_COLORS.length].bg,
                    color: AVATAR_COLORS[i % AVATAR_COLORS.length].fg,
                  }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}>
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--fg-faint)' }}>{t.context}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
