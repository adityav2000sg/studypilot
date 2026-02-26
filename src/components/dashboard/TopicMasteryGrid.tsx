import React from 'react'
import type { TopicMastery } from './types'

function tileStyle(level: number): React.CSSProperties {
  if (level >= 4) return { background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.2)' }
  if (level === 3) return { background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.2)' }
  return { background: 'rgba(244,63,94,0.08)', borderColor: 'rgba(244,63,94,0.2)' }
}

function dotColor(filled: boolean, level: number): string {
  if (!filled) return 'bg-zinc-800'
  if (level >= 4) return 'bg-emerald-500'
  if (level === 3) return 'bg-amber-500'
  return 'bg-rose-500'
}

function levelLabel(level: number) {
  if (level >= 4) return 'Mastered'
  if (level === 3) return 'Improving'
  return 'Needs work'
}

function labelColor(level: number) {
  if (level >= 4) return 'text-emerald-400'
  if (level === 3) return 'text-amber-400'
  return 'text-rose-400'
}

export function TopicMasteryGrid({ topics }: { topics: TopicMastery[] }) {
  const sorted = [...topics].sort((a, b) => a.masteryLevel - b.masteryLevel)
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sorted.map((topic) => (
        <div key={topic.id} className="rounded-xl border p-4" style={tileStyle(topic.masteryLevel)}>
          <p className="text-sm font-semibold text-white">{topic.name}</p>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`h-2 w-2 rounded-full ${dotColor(i <= topic.masteryLevel, topic.masteryLevel)}`} />
              ))}
              <span className="ml-1.5 text-xs text-zinc-600">L{topic.masteryLevel}</span>
            </div>
            <span className={`text-[11px] font-medium ${labelColor(topic.masteryLevel)}`}>
              {levelLabel(topic.masteryLevel)}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
