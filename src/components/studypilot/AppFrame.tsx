'use client'

import { ReactNode } from 'react'
import { motion, cubicBezier } from 'framer-motion'

interface AppFrameProps {
  children: ReactNode
  showDots?: boolean
  label?: string
  className?: string
  innerClassName?: string
  animate?: boolean
}

export function AppFrame({
  children,
  showDots = true,
  label,
  className = '',
  innerClassName = '',
  animate = true,
}: AppFrameProps) {
  const Wrapper = animate ? motion.div : 'div'
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
      }
    : {}

  return (
    <Wrapper
      {...motionProps}
      className={`rounded-[20px] border border-white/[0.09] bg-[#0b0b0b] overflow-hidden shadow-2xl shadow-black/50 ${className}`}
    >
      {/* Window chrome */}
      {(showDots || label) && (
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.015]">
          {showDots && (
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.1]" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.1]" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.1]" />
            </div>
          )}
          {label && (
            <span className="ml-2 text-[11px] text-white/25 font-medium tracking-wide">
              {label}
            </span>
          )}
        </div>
      )}
      <div className={innerClassName}>{children}</div>
    </Wrapper>
  )
}