'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ChevronDown, ChevronUp } from 'lucide-react'
import type { PricingTier } from './types'

interface PricingSectionProps {
  tiers: PricingTier[]
  onSelectTier?: (tierName: string) => void
  onExpandPricing?: () => void
}

export function PricingSection({ tiers, onSelectTier, onExpandPricing }: PricingSectionProps) {
  const [showTable, setShowTable] = useState(false)

  return (
    <section id="pricing" className="relative overflow-hidden py-28" style={{ background: 'var(--bg-subtle)' }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'var(--border)' }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'var(--border)' }} />

      {/* Subtle dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            Pricing
          </p>
          <h2
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Less than one coffee
            <br />
            <span style={{ color: 'var(--fg-muted)' }}>per week</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base" style={{ color: 'var(--fg-muted)' }}>
            Start free. Upgrade when you&apos;re ready. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <PricingCard tier={tier} onSelect={() => onSelectTier?.(tier.name)} />
            </motion.div>
          ))}
        </div>

        {/* Compare toggle */}
        <div className="mt-10 text-center">
          <button
            onClick={() => { setShowTable((v) => !v); if (!showTable) onExpandPricing?.() }}
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: 'var(--fg-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--fg)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg-muted)')}
          >
            {showTable ? 'Hide comparison' : 'Compare all plans in detail'}
            {showTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {showTable && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="mt-8 overflow-hidden"
            >
              <div
                className="overflow-x-auto rounded-2xl border"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
              >
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
                      <th
                        className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--fg-faint)' }}
                      >
                        Feature
                      </th>
                      {tiers.map((t) => (
                        <th
                          key={t.name}
                          className="px-6 py-4 text-center text-sm font-bold"
                          style={{ color: t.highlighted ? 'var(--accent)' : 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                        >
                          {t.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tiers[0].features.map((f) => (
                      <tr
                        key={f.text}
                        className="border-b transition-colors"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <td className="px-6 py-3.5" style={{ color: 'var(--fg-muted)' }}>{f.text}</td>
                        {tiers.map((t) => {
                          const feat = t.features.find((ff) => ff.text === f.text)
                          return (
                            <td key={t.name} className="px-6 py-3.5 text-center">
                              {feat?.included
                                ? <Check className="mx-auto h-4 w-4" style={{ color: '#16A34A' }} />
                                : <X className="mx-auto h-4 w-4" style={{ color: 'var(--border-strong)' }} />}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function PricingCard({ tier, onSelect }: { tier: PricingTier; onSelect: () => void }) {
  if (tier.highlighted) {
    return (
      <div
        className="relative flex flex-col rounded-2xl p-7 shadow-xl"
        style={{
          background: 'var(--fg)',
          color: 'var(--bg)',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.12), var(--shadow-lg)',
        }}
      >
        <span
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white"
          style={{ background: 'var(--accent)' }}
        >
          Most Popular
        </span>

        <h3 className="text-sm font-semibold opacity-70" style={{ fontFamily: 'var(--font-sans)' }}>{tier.name}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-sans)' }}>
            ${tier.price}
          </span>
          <span className="text-sm opacity-60">/{tier.period}</span>
        </div>
        <p className="mt-1 text-xs opacity-60">{tier.description}</p>

        <button
          onClick={onSelect}
          className="mt-6 w-full rounded-xl py-3.5 text-sm font-bold transition-all hover:opacity-90"
          style={{ background: 'var(--accent)', color: 'white' }}
        >
          {tier.cta}
        </button>

        <ul className="mt-6 flex-1 space-y-3">
          {tier.features.map((f) => (
            <li key={f.text} className="flex items-start gap-3 text-sm">
              {f.included
                ? <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                : <X className="mt-0.5 h-4 w-4 shrink-0 opacity-20" />}
              <span className={f.included ? '' : 'opacity-25'}>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div
      className="group relative flex flex-col rounded-2xl border p-7 transition-all duration-300"
      style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      <h3 className="text-sm font-semibold" style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-sans)' }}>
        {tier.name}
      </h3>
      <div className="mt-2 flex items-baseline gap-1">
        <span
          className="text-4xl font-extrabold tracking-tight"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
        >
          {tier.price === 0 ? 'Free' : `$${tier.price}`}
        </span>
        {tier.price > 0 && (
          <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>/{tier.period}</span>
        )}
      </div>
      <p className="mt-1 text-xs" style={{ color: 'var(--fg-faint)' }}>{tier.description}</p>

      <button
        onClick={onSelect}
        className="btn-ghost mt-6 w-full rounded-xl py-3.5 text-sm font-semibold"
      >
        {tier.cta}
      </button>

      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((f) => (
          <li key={f.text} className="flex items-start gap-3 text-sm">
            {f.included
              ? <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#16A34A' }} />
              : <X className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--border-strong)' }} />}
            <span style={{ color: f.included ? 'var(--fg-muted)' : 'var(--fg-faint)' }}>{f.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
