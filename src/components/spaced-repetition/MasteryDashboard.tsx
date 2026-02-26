'use client'

import { useState } from 'react'
import type { MasteryDashboardProps, TopicDrilldown } from './types'
import { ReadyScoreGauge } from './ReadyScoreGauge'
import { MasteryTrendChart } from './MasteryTrendChart'
import { MasteryGrid } from './MasteryGrid'
import { TopicDrilldownPanel } from './TopicDrilldownPanel'

interface MasteryDashboardInternalProps extends MasteryDashboardProps {
  drilldown?: TopicDrilldown | null
}

export function MasteryDashboard({
  readyScores,
  masteryTrend,
  topicGroups,
  onTopicClick,
  onPracticeTopic,
  onDrilldownClose,
  drilldown,
}: MasteryDashboardInternalProps) {
  const [showDrilldown, setShowDrilldown] = useState(false)

  return (
    <div className="min-h-full p-4 font-[Inter] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Mastery</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track your progress across every topic and course.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {readyScores.map((rs) => (
            <ReadyScoreGauge key={rs.courseId} readyScore={rs} />
          ))}
        </div>

        <div className="mt-8">
          <MasteryTrendChart data={masteryTrend} />
        </div>

        <div className="mt-8">
          <MasteryGrid
            topicGroups={topicGroups}
            onTopicClick={(topicId) => {
              onTopicClick?.(topicId)
              setShowDrilldown(true)
            }}
          />
        </div>
      </div>

      {showDrilldown && drilldown && (
        <TopicDrilldownPanel
          drilldown={drilldown}
          onClose={() => {
            setShowDrilldown(false)
            onDrilldownClose?.()
          }}
          onPracticeTopic={() => {
            onPracticeTopic?.(drilldown.topicId)
            setShowDrilldown(false)
          }}
        />
      )}
    </div>
  )
}
