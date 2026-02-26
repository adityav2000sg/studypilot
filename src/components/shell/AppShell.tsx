'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { MainNav, type NavigationItem } from './MainNav'
import { UserMenu } from './UserMenu'

interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: { name: string; avatarUrl?: string }
  onNavigate?: (href: string) => void
  onLogout?: () => void
}

export function AppShell({ children, navigationItems, user, onNavigate, onLogout }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <>
      <div className="flex h-14 items-center gap-2.5 px-5">
        <div
          className="flex h-6 w-6 items-center justify-center rounded-lg"
          style={{
            background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
            boxShadow: '0 0 12px rgba(6,182,212,0.35)',
          }}
        >
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L12.5 4.5V10.5L7 13.5L1.5 10.5V4.5L7 1Z" fill="white" fillOpacity="0.95"/>
          </svg>
        </div>
        <span
          className="text-sm font-bold tracking-tight"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
        >
          Study<span style={{ color: 'var(--accent)' }}>Pilot</span>
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-3">
        <MainNav items={navigationItems} onNavigate={onNavigate} />
      </div>
      {user && (
        <div className="border-t py-3" style={{ borderColor: 'var(--border)' }}>
          <UserMenu user={user} onLogout={onLogout} />
        </div>
      )}
    </>
  )

  return (
    <div className="flex h-screen" style={{ background: 'var(--bg)' }}>
      {/* Desktop sidebar */}
      <aside
        className="hidden w-56 shrink-0 flex-col border-r lg:flex"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile top bar */}
      <div
        className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b px-4 lg:hidden glass"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
          style={{ color: 'var(--fg-muted)' }}
        >
          <Menu className="h-5 w-5" />
        </button>
        <span
          className="text-sm font-bold tracking-tight"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
        >
          Study<span style={{ color: 'var(--accent)' }}>Pilot</span>
        </span>
        <div className="w-9" />
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r lg:hidden"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex h-14 items-center justify-between px-5">
                <span
                  className="text-sm font-bold tracking-tight"
                  style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
                >
                  Study<span style={{ color: 'var(--accent)' }}>Pilot</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                  style={{ color: 'var(--fg-faint)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-3">
                <MainNav
                  items={navigationItems}
                  onNavigate={href => { onNavigate?.(href); setMobileOpen(false) }}
                />
              </div>
              {user && (
                <div className="border-t py-3" style={{ borderColor: 'var(--border)' }}>
                  <UserMenu user={user} onLogout={onLogout} />
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 overflow-y-auto pt-14 lg:pt-0" style={{ background: 'var(--bg)' }}>
        {children}
      </main>
    </div>
  )
}
