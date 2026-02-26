'use client'

import { useRouter, usePathname } from 'next/navigation'
import { LayoutDashboard, BookOpen, RotateCcw, Brain, Settings } from 'lucide-react'
import { AppShell, type NavigationItem } from '@/components/shell'

const NAV_ITEMS: Omit<NavigationItem, 'isActive'>[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Exam Engine', href: '/exam', icon: BookOpen },
  { label: 'Spaced Repetition', href: '/review', icon: RotateCcw },
  { label: 'Feynman Mode', href: '/learn', icon: Brain },
  { label: 'Settings', href: '/settings', icon: Settings },
]

const MOCK_USER = {
  name: 'Alex Johnson',
  avatarUrl: undefined,
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const navigationItems: NavigationItem[] = NAV_ITEMS.map((item) => ({
    ...item,
    isActive: pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href)),
  }))

  return (
    <AppShell
      navigationItems={navigationItems}
      user={MOCK_USER}
      onNavigate={(href) => router.push(href)}
      onLogout={() => console.log('logout')}
    >
      {children}
    </AppShell>
  )
}
