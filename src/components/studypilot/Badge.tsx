import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'blue' | 'amber' | 'green' | 'red' | 'neutral'
  size?: 'sm' | 'md'
  className?: string
}

const VARIANT_STYLES: Record<string, string> = {
  blue: 'bg-blue-500/[0.08] text-blue-400 border-blue-500/[0.18]',
  amber: 'bg-amber-500/[0.08] text-amber-400 border-amber-500/[0.18]',
  green: 'bg-emerald-500/[0.08] text-emerald-400 border-emerald-500/[0.18]',
  red: 'bg-red-500/[0.08] text-red-400 border-red-500/[0.18]',
  neutral: 'bg-white/[0.05] text-white/50 border-white/[0.09]',
}

const SIZE_STYLES: Record<string, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-[11px]',
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
    >
      {children}
    </span>
  )
}
