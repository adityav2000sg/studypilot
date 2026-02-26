import { AlertTriangle } from 'lucide-react'

export function SubmitModal({ open, unansweredCount, flaggedCount, onClose, onReviewFlagged, onSubmit }: {
  open: boolean
  unansweredCount: number
  flaggedCount: number
  onClose?: () => void
  onReviewFlagged?: () => void
  onSubmit?: () => void
}) {
  if (!open) return null
  const hasIssues = unansweredCount > 0 || flaggedCount > 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }} onClick={() => onClose?.()} />
      <div className="relative w-full max-w-sm rounded-2xl p-6"
        style={{ background: '#0D0D1A', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}>
        {/* Top gradient line */}
        <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl"
          style={{ background: 'linear-gradient(90deg, transparent, #14b8a6, transparent)' }} />

        {hasIssues ? (
          <>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <AlertTriangle className="h-6 w-6 text-amber-400" />
            </div>
            <h3 className="mt-4 text-center text-lg font-semibold text-white">Submit exam?</h3>
            <div className="mt-3 space-y-1 text-center text-sm text-zinc-500">
              {unansweredCount > 0 && (
                <p>You have <span className="font-semibold text-rose-400">{unansweredCount} unanswered</span> question{unansweredCount !== 1 ? 's' : ''}.</p>
              )}
              {flaggedCount > 0 && (
                <p>You have <span className="font-semibold text-amber-400">{flaggedCount} flagged</span> question{flaggedCount !== 1 ? 's' : ''} to review.</p>
              )}
            </div>
          </>
        ) : (
          <>
            <h3 className="text-center text-lg font-semibold text-white">Ready to submit?</h3>
            <p className="mt-2 text-center text-sm text-zinc-500">All questions answered. Submit for grading.</p>
          </>
        )}

        <div className="mt-6 flex flex-col gap-2">
          <button onClick={() => onSubmit?.()}
            className="w-full rounded-xl btn-primary py-2.5 text-sm font-semibold text-white">
            {hasIssues ? 'Submit Anyway' : 'Submit Exam'}
          </button>
          {flaggedCount > 0 && (
            <button onClick={() => onReviewFlagged?.()}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-amber-400 transition-colors hover:bg-amber-400/10"
              style={{ border: '1px solid rgba(245,158,11,0.2)' }}>
              Review Flagged
            </button>
          )}
          <button onClick={() => onClose?.()}
            className="w-full rounded-xl py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-white/4">
            Keep Working
          </button>
        </div>
      </div>
    </div>
  )
}
