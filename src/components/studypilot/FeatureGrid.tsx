'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface FeatureItem {
  icon: ReactNode
  title: string
  description: string
}

interface FeatureGridProps {
  features: FeatureItem[]
  columns?: 2 | 3 | 4
  variant?: 'dark' | 'light'
  className?: string
}

const COL_CLASS: Record<number, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

export function FeatureGrid({ features, columns = 3, variant = 'dark', className = '' }: FeatureGridProps) {
  const isLight = variant === 'light'
  return (
    <div className={`grid ${COL_CLASS[columns]} gap-4 ${className}`}>
      {features.map((feature, i) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.07, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          whileHover={{ y: -3 }}
          className={`rounded-2xl border p-5 flex flex-col gap-4 ${
            isLight
              ? 'border-black/[0.07] bg-white shadow-sm'
              : 'border-white/[0.07] bg-white/[0.02]'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
              isLight
                ? 'bg-black/[0.04] border-black/[0.07] text-black/40'
                : 'bg-white/[0.04] border-white/[0.07] text-white/50'
            }`}
          >
            {feature.icon}
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className={`text-sm font-semibold ${isLight ? 'text-black/72' : 'text-white/82'}`}>
              {feature.title}
            </h3>
            <p className={`text-[13px] leading-relaxed ${isLight ? 'text-black/42' : 'text-white/40'}`}>
              {feature.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
