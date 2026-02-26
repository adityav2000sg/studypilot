'use client'

import { type LucideIcon } from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  icon: LucideIcon
  isActive?: boolean
}

interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
  collapsed?: boolean
}

export function MainNav({ items, onNavigate, collapsed = false }: MainNavProps) {
  return (
    <nav className="flex flex-col gap-0.5 px-2">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${collapsed ? 'justify-center px-2.5' : ''}`}
            style={
              item.isActive
                ? {
                    background: 'var(--accent-bg)',
                    color: 'var(--accent)',
                    boxShadow: 'inset 0 0 0 1px var(--accent-border)',
                    fontFamily: 'var(--font-sans)',
                  }
                : { color: 'var(--fg-muted)', fontFamily: 'var(--font-sans)' }
            }
            title={collapsed ? item.label : undefined}
          >
            <Icon
              className="h-4 w-4 shrink-0 transition-colors"
              style={{ color: item.isActive ? 'var(--accent)' : undefined } as React.CSSProperties}
            />
            {!collapsed && <span>{item.label}</span>}
          </button>
        )
      })}
    </nav>
  )
}
