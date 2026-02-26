'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Calendar, BarChart3, Sparkles } from 'lucide-react'
import {
  DailyReviewQueue,
  MasteryDashboard,
} from '@/components/spaced-repetition'
import {
  reviewSession,
  reviewCards,
  sessionSummary,
  readyScores,
  masteryTrend,
  topicGroups,
  getTopicDrilldown,
} from '@/lib/spaced-repetition-data'

type Tab = 'daily' | 'mastery'

export default function ReviewPage() {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('daily')
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null)

  const drilldown = selectedTopicId ? getTopicDrilldown(selectedTopicId) : null

  // Empty state: no reviews due today
  const noReviewsDue = reviewSession.totalDue === 0

  // Empty state: no mastery data
  const noMasteryData = readyScores.length === 0 && Object.keys(topicGroups).length === 0

  return (
    <div className="min-h-full">
      {/* Tabs */}
      <div className="border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex gap-1">
          <button
            onClick={() => setTab('daily')}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
              tab === 'daily'
                ? 'border-teal-500 text-teal-500 dark:text-teal-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Daily Review
          </button>
          <button
            onClick={() => setTab('mastery')}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
              tab === 'mastery'
                ? 'border-teal-500 text-teal-500 dark:text-teal-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            Mastery
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'daily' && (
        <>
          {noReviewsDue ? (
            <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
                <Sparkles className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">All caught up!</h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                6 questions due tomorrow. Take a break or jump into a practice exam.
              </p>
              <button
                onClick={() => router.push('/exam')}
                className="mt-6 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Generate Exam
              </button>
            </div>
          ) : (
            <DailyReviewQueue
              session={reviewSession}
              cards={reviewCards}
              summary={sessionSummary}
              onConfidence={(cardId, confidence) => {
                // Wire to backend: Leitner scheduling
                console.log('Confidence:', cardId, confidence)
              }}
              onFinishSession={() => {
                // Redirect or show summary
                router.push('/dashboard')
              }}
            />
          )}
        </>
      )}

      {tab === 'mastery' && (
        <>
          {noMasteryData ? (
            <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                <BarChart3 className="h-10 w-10 text-slate-400 dark:text-slate-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Complete some exams to see your mastery</h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                Your mastery dashboard will show topic levels, Ready Scores, and trend charts after you take exams.
              </p>
              <button
                onClick={() => router.push('/exam')}
                className="mt-6 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Generate Exam
              </button>
            </div>
          ) : (
            <MasteryDashboard
              readyScores={readyScores}
              masteryTrend={masteryTrend}
              topicGroups={topicGroups}
              drilldown={drilldown}
              onTopicClick={(topicId) => setSelectedTopicId(topicId)}
              onDrilldownClose={() => setSelectedTopicId(null)}
              onPracticeTopic={(topicId) => {
                setSelectedTopicId(null)
                router.push(`/exam?topic=${topicId}`)
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
