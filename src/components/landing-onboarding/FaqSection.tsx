'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { FaqItem } from './types'

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            FAQ
          </p>
          <h2
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Common questions
          </h2>
        </motion.div>

        <div className="space-y-2">
          {items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="overflow-hidden rounded-2xl border transition-all duration-200"
                style={{
                  background: isOpen ? 'var(--accent-bg)' : 'var(--bg-card)',
                  borderColor: isOpen ? 'var(--accent-border)' : 'var(--border)',
                  boxShadow: isOpen ? 'none' : 'var(--shadow-sm)',
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span
                    className="pr-4 text-sm font-semibold"
                    style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                  >
                    {item.question}
                  </span>
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200"
                    style={{
                      background: isOpen ? 'var(--accent)' : 'var(--bg-subtle)',
                      borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                      color: isOpen ? 'white' : 'var(--fg-muted)',
                      transform: isOpen ? 'rotate(45deg)' : 'none',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <p
                        className="px-6 pb-6 text-sm leading-relaxed"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
