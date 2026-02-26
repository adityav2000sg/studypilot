import { Plus } from 'lucide-react'

export function CreateCourseCard({ onCreateCourse }: { onCreateCourse?: () => void }) {
  return (
    <button onClick={() => onCreateCourse?.()}
      className="group flex min-h-[180px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 transition-all duration-200"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-subtle)' }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.40)'; (e.currentTarget as HTMLElement).style.background = 'rgba(6,182,212,0.05)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-subtle)' }}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed transition-colors"
        style={{ borderColor: 'var(--border-strong)' }}>
        <Plus className="h-5 w-5 transition-colors" style={{ color: 'var(--fg-faint)' }} />
      </div>
      <p className="mt-3 text-sm font-medium transition-colors" style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-sans)' }}>
        Create New Course
      </p>
    </button>
  )
}
