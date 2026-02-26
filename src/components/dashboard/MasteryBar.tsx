import type { MasteryBreakdown } from './types'

interface MasteryBarProps {
  breakdown: MasteryBreakdown
  height?: string
}

export function MasteryBar({ breakdown, height = 'h-2' }: MasteryBarProps) {
  return (
    <div
      className={`flex w-full overflow-hidden rounded-full ${height}`}
      style={{ background: 'var(--border)' }}
    >
      {breakdown.mastered > 0 && (
        <div
          className={`mastery-mastered transition-all duration-500 ${height}`}
          style={{ width: `${breakdown.mastered * 100}%`, background: 'var(--accent-success)' }}
        />
      )}
      {breakdown.improving > 0 && (
        <div
          className={`mastery-improving transition-all duration-500 ${height}`}
          style={{ width: `${breakdown.improving * 100}%`, background: '#F59E0B' }}
        />
      )}
      {breakdown.weak > 0 && (
        <div
          className={`mastery-weak transition-all duration-500 ${height}`}
          style={{ width: `${breakdown.weak * 100}%`, background: '#F43F5E' }}
        />
      )}
    </div>
  )
}
