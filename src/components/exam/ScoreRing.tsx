function scoreColors(score: number) {
  if (score >= 80) return { ring: 'stroke-emerald-500', text: 'text-emerald-400' }
  if (score >= 60) return { ring: 'stroke-amber-500', text: 'text-amber-400' }
  return { ring: 'stroke-rose-500', text: 'text-rose-400' }
}

export function ScoreRing({ score, size = 160, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const colors = scoreColors(score)

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth}
          stroke="rgba(255,255,255,0.06)" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          className={`${colors.ring} transition-all duration-1000 ease-out`} />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-4xl font-extrabold tabular-nums ${colors.text}`}>{score}%</span>
      </div>
    </div>
  )
}
