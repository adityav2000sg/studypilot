const FOOTER_LINKS: Record<string, string[]> = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Legal: ['Privacy', 'Terms', 'Security'],
  Support: ['Docs', 'Contact', 'Status'],
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-10 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <span className="text-sm font-semibold text-white/75 tracking-tight">
              StudyPilot
            </span>
            <p className="text-[12px] text-white/28 leading-relaxed max-w-[22ch]">
              The AI exam engine for serious students. Study with purpose.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-3">
              <p className="text-[10px] font-semibold text-white/25 uppercase tracking-widest">
                {category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13px] text-white/35 hover:text-white/65 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-8 border-t border-white/[0.05]">
          <span className="text-[11px] text-white/18">
            © 2025 StudyPilot. All rights reserved.
          </span>
          <span className="text-[11px] text-white/15">Built for ambitious students.</span>
        </div>
      </div>
    </footer>
  )
}
