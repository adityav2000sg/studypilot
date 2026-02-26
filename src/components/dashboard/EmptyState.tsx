import { Sparkles, ArrowRight } from 'lucide-react'

export function EmptyState({ onCreateCourse }: { onCreateCourse?: () => void }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
          <Sparkles className="h-8 w-8 text-violet-400" />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-white">Welcome to StudyPilot</h2>
        <p className="mt-3 text-base text-zinc-500">
          Create your first course and generate a practice exam in 2 minutes.
          Upload your materials, and we'll handle the rest.
        </p>
        <button onClick={() => onCreateCourse?.()}
          className="group mt-8 inline-flex items-center gap-2 rounded-xl btn-primary px-6 py-3.5 text-sm font-semibold text-white">
          Create Your First Course
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  )
}
