'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  eyebrow?: string
  headline: string
  description?: string
  align?: 'left' | 'center'
  variant?: 'dark' | 'light'
  className?: string
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = 'center',
  variant = 'dark',
  className = '',
}: SectionHeaderProps) {
  const alignClass =
    align === 'center' ? 'text-center items-center' : 'text-left items-start'

  const isLight = variant === 'light'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`flex flex-col gap-3 ${alignClass} ${className}`}
    >
      {eyebrow && (
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
            isLight ? 'text-blue-600/70' : 'text-blue-400/80'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-[2.25rem] lg:text-[2.6rem] font-semibold leading-[1.08] tracking-tight ${
          isLight ? 'text-black/78' : 'text-white/90'
        }`}
      >
        {headline}
      </h2>
      {description && (
        <p
          className={`text-[15px] leading-relaxed max-w-[52ch] ${
            isLight ? 'text-black/45' : 'text-white/45'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
