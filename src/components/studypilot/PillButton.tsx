'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface PillButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  variant?: 'dark' | 'light'
  className?: string
}

export function PillButton({
  children,
  onClick,
  href,
  type = 'button',
  disabled = false,
  variant = 'dark',
  className = '',
}: PillButtonProps) {
  const variantClass =
    variant === 'light'
      ? 'bg-black/[0.82] text-white hover:bg-black/70'
      : 'bg-white text-black hover:bg-white/90'

  const inner = (
    <motion.span
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.975 }}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-colors duration-150 ${variantClass} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {children}
    </motion.span>
  )

  if (href) return <a href={href} className="inline-flex">{inner}</a>

  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex">
      {inner}
    </button>
  )
}
