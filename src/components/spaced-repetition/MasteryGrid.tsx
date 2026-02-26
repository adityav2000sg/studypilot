'use client'

import { useState } from 'react'
import { ChevronDown, ArrowUpDown } from 'lucide-react'
import type { CourseTopicGroup, TopicTile } from './types'

interface MasteryGridProps {
  topicGroups: Record<string, CourseTopicGroup>
  onTopicClick?: (topicId: string) => void
}

function tileColor(level: number) {
  if (level >= 4) return 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/50'
  if (level === 3) return 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/50'
  return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/50'
}

function dotColor(filled: boolean, level: number) {
  if (!filled) return 'bg-slate-200 dark:bg-slate-700'
  if (level >= 4) return 'bg-emerald-500'
  if (level === 3) return 'bg-amber-500'
  return 'bg-red-500'
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const now = new Date()
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff}d ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function TopicTileCard({ topic, onClick }: { topic: TopicTile; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col rounded-xl border p-4 text-left transition-all hover:shadow-md hover:shadow-slate-900/5 active:scale-[0.98] dark:hover:shadow-black/20 ${tileColor(topic.masteryLevel)}`}
    >
      <p className="text-sm font-semibold text-slate-900 dark:text-white">{topic.name}</p>
      <div className="mt-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${dotColor(i <= topic.masteryLevel, topic.masteryLevel)}`}
          />
        ))}
        <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">L{topic.masteryLevel}</span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {formatDate(topic.lastReviewed)}
        </span>
        <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {topic.accuracy}%
        </span>
      </div>
    </button>
  )
}

export function MasteryGrid({ topicGroups, onTopicClick }: MasteryGridProps) {
  const courseIds = Object.keys(topicGroups)
  const [selectedCourse, setSelectedCourse] = useState<string>('all')
  const [sortOrder, setSortOrder] = useState<'weakest' | 'strongest'>('weakest')

  const filteredGroups = selectedCourse === 'all'
    ? courseIds
    : [selectedCourse]

  const sortTopics = (topics: TopicTile[]) => {
    return [...topics].sort((a, b) =>
      sortOrder === 'weakest'
        ? a.masteryLevel - b.masteryLevel || a.accuracy - b.accuracy
        : b.masteryLevel - a.masteryLevel || b.accuracy - a.accuracy
    )
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Mastery Grid
        </h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <option value="all">All Courses</option>
              {courseIds.map((id) => (
                <option key={id} value={id}>
                  {topicGroups[id].courseName}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>

          <button
            onClick={() => setSortOrder(sortOrder === 'weakest' ? 'strongest' : 'weakest')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sortOrder === 'weakest' ? 'Weakest first' : 'Strongest first'}
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-8">
        {filteredGroups.map((courseId) => {
          const group = topicGroups[courseId]
          if (!group) return null
          return (
            <div key={courseId}>
              <h3 className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {group.courseName}
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sortTopics(group.topics).map((topic) => (
                  <TopicTileCard
                    key={topic.id}
                    topic={topic}
                    onClick={() => onTopicClick?.(topic.id)}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
