'use client'

import { motion } from 'framer-motion'

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
  initials: string
  className?: string
}

export function TestimonialCard({
  quote,
  name,
  role,
  initials,
  className = '',
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -3 }}
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 flex flex-col gap-5 ${className}`}
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-3 h-3 rounded-sm bg-amber-500/40" />
        ))}
      </div>

      <p className="text-[14px] text-white/60 leading-relaxed">&ldquo;{quote}&rdquo;</p>

      <div className="flex items-center gap-3 pt-2 border-t border-white/[0.05]">
        <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-[11px] font-semibold text-white/45">
          {initials}
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-white/65">{name}</span>
          <span className="text-[11px] text-white/28">{role}</span>
        </div>
      </div>
    </motion.div>
  )
}
