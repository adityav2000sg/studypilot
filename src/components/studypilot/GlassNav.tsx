'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Product', href: '/product' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('sp-theme', next ? 'dark' : 'light')
  }

  return (
    <button
      onClick={toggle}
      className="p-1.5 rounded-lg text-white/40 hover:text-white/75 hover:bg-white/[0.06] transition-all"
      aria-label="Toggle theme"
    >
      {dark
        ? <Sun size={14} strokeWidth={1.8} />
        : <Moon size={14} strokeWidth={1.8} />
      }
    </button>
  )
}

export function GlassNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`grid grid-cols-3 items-center rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled
              ? 'bg-black/65 backdrop-blur-[14px] border border-white/[0.07] shadow-xl shadow-black/30'
              : 'bg-transparent'
          }`}
        >
          {/* Wordmark — left */}
          <a
            href="/"
            className="text-sm font-semibold text-white/85 tracking-tight hover:text-white transition-colors"
          >
            StudyPilot
          </a>

          {/* Desktop nav — center */}
          <nav className="hidden md:flex items-center justify-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-[13px] text-white/50 hover:text-white/85 transition-colors duration-150 rounded-lg hover:bg-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs — right */}
          <div className="hidden md:flex items-center justify-end gap-2">
            <ThemeToggle />
            <a
              href="/about"
              className="text-[13px] text-white/45 hover:text-white/75 transition-colors px-2"
            >
              About
            </a>
            <a
              href="/#get-started"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black text-[13px] font-semibold hover:bg-white/90 transition-colors"
            >
              Get started
            </a>
          </div>

          {/* Mobile toggle — right */}
          <div className="md:hidden flex justify-end items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.05] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="mt-2 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-[14px] border border-white/[0.08] p-3 shadow-2xl shadow-black/40"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-[14px] text-white/60 hover:text-white hover:bg-white/[0.04] rounded-xl transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 pt-2 border-t border-white/[0.06] flex flex-col gap-2">
                <a
                  href="/about"
                  className="block px-4 py-3 text-[14px] text-white/50 hover:text-white rounded-xl transition-colors"
                >
                  About
                </a>
                <a
                  href="/#get-started"
                  className="block px-4 py-3 text-[14px] font-semibold bg-white text-black rounded-xl text-center hover:bg-white/90 transition-colors"
                >
                  Get started
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
