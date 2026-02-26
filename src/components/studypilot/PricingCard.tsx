'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface PricingCardProps {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  cta: string
  featured?: boolean
  onSelect?: () => void
  className?: string
}

export function PricingCard({
  name,
  price,
  period = '/mo',
  description,
  features,
  cta,
  featured = false,
  onSelect,
  className = '',
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={`relative rounded-2xl p-6 flex flex-col gap-6 transition-all duration-200 ${
        featured
          ? 'bg-white/[0.05] border border-white/[0.16]'
          : 'bg-white/[0.02] border border-white/[0.07]'
      } ${className}`}
    >
      {/* Top highlight line for featured */}
      {featured && (
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-t-2xl" />
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white/30 uppercase tracking-widest">
            {name}
          </span>
          {featured && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/[0.12] text-[10px] text-white/50 font-medium">
              Most popular
            </span>
          )}
        </div>
        <div className="flex items-end gap-1.5 mt-1">
          <span className="text-[2.2rem] font-bold text-white/90 tracking-tight leading-none">
            {price}
          </span>
          {period && (
            <span className="text-sm text-white/30 mb-1">{period}</span>
          )}
        </div>
        <p className="text-[13px] text-white/38 leading-relaxed">{description}</p>
      </div>

      <ul className="flex flex-col gap-2.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              size={13}
              className={`mt-0.5 shrink-0 ${featured ? 'text-white/55' : 'text-white/30'}`}
            />
            <span className="text-[13px] text-white/50 leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onSelect}
        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
          featured
            ? 'bg-white text-black hover:bg-white/90'
            : 'bg-white/[0.05] text-white/65 border border-white/[0.09] hover:bg-white/[0.09] hover:text-white/85'
        }`}
      >
        {cta}
      </button>
    </motion.div>
  )
}
