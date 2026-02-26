import type { TopicScore } from './types'

function barColor(score: number): string {
  if (score >= 80) return 'bg-emerald-500'
  if (score >= 60) return 'bg-amber-500'
  return 'bg-rose-500'
}

function textColor(score: number): string {
  if (score >= 80) return 'text-emerald-400'
  if (score >= 60) return 'text-amber-400'
  return 'text-rose-400'
}

export function TopicScoreBar({ topicScore }: { topicScore: TopicScore }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-36 shrink-0 text-right">
        <p className="text-sm font-medium text-zinc-300">{topicScore.topic}</p>
        <p className="text-xs text-zinc-600">{topicScore.questionCount}q</p>
      </div>
      <div className="flex flex-1 items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className={`h-full rounded-full ${barColor(topicScore.score)} transition-all duration-700 ease-out`}
            style={{ width: `${topicScore.score}%` }} />
        </div>
        <span className={`w-10 text-right text-sm font-semibold tabular-nums ${textColor(topicScore.score)}`}>
          {topicScore.score}%
        </span>
      </div>
    </div>
  )
}
