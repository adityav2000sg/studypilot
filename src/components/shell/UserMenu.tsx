'use client'

import { LogOut, ChevronUp } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface UserMenuProps {
  user: { name: string; avatarUrl?: string }
  onLogout?: () => void
  collapsed?: boolean
}

export function UserMenu({ user, onLogout, collapsed = false }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div ref={menuRef} className="relative px-2">
      <button
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-150 ${collapsed ? 'justify-center' : ''}`}
        style={{ color: 'var(--fg-muted)' }}
      >
        {user.avatarUrl
          ? <img src={user.avatarUrl} alt={user.name} className="h-7 w-7 shrink-0 rounded-full object-cover" />
          : (
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
              style={{
                background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
                color: '#ffffff',
              }}
            >
              {initials}
            </div>
          )
        }
        {!collapsed && (
          <>
            <span
              className="flex-1 truncate text-left text-[13px] font-medium"
              style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
            >
              {user.name}
            </span>
            <ChevronUp
              className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? '' : 'rotate-180'}`}
              style={{ color: 'var(--fg-faint)' } as React.CSSProperties}
            />
          </>
        )}
      </button>

      {open && (
        <div
          className="absolute bottom-full left-2 right-2 mb-1.5 overflow-hidden rounded-xl border py-1 shadow-2xl"
          style={{
            background: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <button
            onClick={() => { onLogout?.(); setOpen(false) }}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-[13px] transition-colors"
            style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-sans)' }}
          >
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
