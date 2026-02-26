'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import type { StickyNav } from './types'

interface StickyHeaderProps {
  nav?: StickyNav
  onSignUp?: () => void
}

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <circle cx="7.5" cy="7.5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.5 1v1.5M7.5 12.5V14M1 7.5h1.5M12.5 7.5H14M2.9 2.9l1.06 1.06M11.04 11.04l1.06 1.06M2.9 12.1l1.06-1.06M11.04 3.96l1.06-1.06"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <path d="M12.5 8.5A5.5 5.5 0 0 1 6 2a5.5 5.5 0 1 0 6.5 6.5z"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const DEFAULT_NAV: StickyNav = {
  logo: 'StudyPilot',
  links: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: 'Join Waitlist',
}

export function StickyHeader({ nav = DEFAULT_NAV, onSignUp }: StickyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sp-theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      const isDark = stored ? stored === 'dark' : prefersDark
      setDark(isDark)
    } catch {}
  }, [])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('sp-theme', next ? 'dark' : 'light') } catch {}
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg-card)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105"
            style={{ background: 'var(--accent)', boxShadow: '0 0 0 1px rgba(6,182,212,0.20)' }}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M7 1L12.5 4.5V10.5L7 13.5L1.5 10.5V4.5L7 1Z" fill="white" fillOpacity="0.95" />
              <path d="M7 4.5L10.5 6.5V10.5L7 12L3.5 10.5V6.5L7 4.5Z" fill="white" fillOpacity="0.35" />
            </svg>
          </div>
          <span
            className="text-[15px] font-bold tracking-tight transition-opacity group-hover:opacity-80"
            style={{ fontFamily: 'var(--font-sans)', color: 'var(--fg)' }}
          >
            Study<span style={{ color: 'var(--accent)' }}>Pilot</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-150"
              style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-sans)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--fg)'; e.currentTarget.style.background = 'var(--bg-subtle)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--fg-muted)'; e.currentTarget.style.background = 'transparent' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: theme toggle + CTA */}
        <div className="flex items-center gap-2.5">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-transition flex h-8 w-8 items-center justify-center rounded-lg border transition-all"
            style={{
              background: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
              color: 'var(--fg-muted)',
            }}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* CTA */}
          <button
            onClick={() => onSignUp?.()}
            className="btn-primary hidden rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white md:block"
          >
            {nav.cta}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors md:hidden"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border)', color: 'var(--fg-muted)' }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t px-4 pb-5 pt-3 md:hidden"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="space-y-0.5">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              onClick={() => { onSignUp?.(); setMobileOpen(false) }}
              className="btn-primary mt-4 w-full rounded-xl py-3.5 text-sm font-semibold"
            >
              {nav.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
