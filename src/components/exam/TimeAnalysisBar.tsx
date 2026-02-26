import type { TopicScore } from './types'

export function TimeAnalysisBar({ topicScore, maxAvgTime }: { topicScore: TopicScore; maxAvgTime: number }) {
  const pct = maxAvgTime > 0 ? (topicScore.avgTimeSeconds / maxAvgTime) * 100 : 0
  const isSlow = topicScore.avgTimeSeconds >= maxAvgTime * 0.8

  return (
    <div className="flex items-center gap-4">
      <div className="w-36 shrink-0 text-right">
        <p className="text-sm font-medium text-zinc-300">{topicScore.topic}</p>
      </div>
      <div className="flex flex-1 items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className={`h-full rounded-full transition-all duration-700 ease-out ${isSlow ? 'bg-amber-500' : 'bg-violet-500'}`}
            style={{ width: `${pct}%` }} />
        </div>
        <span className={`w-14 text-right text-sm tabular-nums ${isSlow ? 'font-semibold text-amber-400' : 'text-zinc-500'}`}>
          {Math.round(topicScore.avgTimeSeconds)}s
        </span>
      </div>
    </div>
  )
}
