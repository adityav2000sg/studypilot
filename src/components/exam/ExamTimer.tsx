import { Clock } from 'lucide-react'

export function ExamTimer({ timeRemainingSeconds }: { timeRemainingSeconds: number }) {
  const minutes = Math.floor(timeRemainingSeconds / 60)
  const seconds = timeRemainingSeconds % 60
  const isLow = minutes < 5
  const isCritical = minutes < 1
  const formatted = `${minutes}:${seconds.toString().padStart(2, '0')}`

  return (
    <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-mono font-semibold tabular-nums transition-colors ${isCritical ? 'animate-pulse' : ''}`}
      style={isCritical
        ? { background: 'rgba(244,63,94,0.15)', color: '#FB7185', border: '1px solid rgba(244,63,94,0.25)' }
        : isLow
        ? { background: 'rgba(244,63,94,0.08)', color: '#FDA4AF', border: '1px solid rgba(244,63,94,0.15)' }
        : { background: 'rgba(255,255,255,0.05)', color: '#D1D5DB', border: '1px solid rgba(255,255,255,0.08)' }}>
      <Clock className={`h-4 w-4 ${isLow ? 'text-rose-400' : 'text-zinc-500'}`} />
      {formatted}
    </div>
  )
}
