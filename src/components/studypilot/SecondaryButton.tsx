'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SecondaryButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
}

export function SecondaryButton({
  children,
  onClick,
  href,
  className = '',
}: SecondaryButtonProps) {
  const inner = (
    <motion.span
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.975 }}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] text-white/70 border border-white/[0.1] text-sm font-medium hover:bg-white/[0.09] hover:text-white/90 transition-all duration-150 cursor-pointer ${className}`}
    >
      {children}
    </motion.span>
  )

  if (href) return <a href={href} className="inline-flex">{inner}</a>

  return (
    <button onClick={onClick} className="inline-flex">
      {inner}
    </button>
  )
}
