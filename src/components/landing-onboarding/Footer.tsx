export function Footer() {
  const links = [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Support', href: '#' },
  ]

  return (
    <footer
      className="border-t py-12"
      style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-6 w-6 items-center justify-center rounded-md"
              style={{ background: 'var(--accent)' }}
            >
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M7 1L12.5 4.5V10.5L7 13.5L1.5 10.5V4.5L7 1Z" fill="white" fillOpacity="0.95" />
              </svg>
            </div>
            <span
              className="text-sm font-bold tracking-tight"
              style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
            >
              Study<span style={{ color: 'var(--accent)' }}>Pilot</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs transition-colors duration-150"
                style={{ color: 'var(--fg-faint)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--fg-muted)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg-faint)')}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs" style={{ color: 'var(--fg-faint)' }}>
            &copy; {new Date().getFullYear()} StudyPilot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
