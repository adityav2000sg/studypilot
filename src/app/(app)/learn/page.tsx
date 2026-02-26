'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lightbulb, Calendar, Sparkles } from 'lucide-react'
import { FeynmanMode, StudyPlanner } from '@/components/feynman-study'
import {
  feynmanSuggestions,
  getFeynmanPrompt,
  feynmanEvaluation,
  attemptComparison,
  studyPlanHeader,
  weekDays,
} from '@/lib/feynman-study-data'
import type { WeekDay, PlanActivity } from '@/components/feynman-study/types'

type Tab = 'feynman' | 'planner'

export default function LearnPage() {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('feynman')

  // Feynman state
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null)
  const [evaluation, setEvaluation] = useState<typeof feynmanEvaluation | null>(null)
  const [attemptCount, setAttemptCount] = useState(0)

  const prompt = selectedTopicId ? getFeynmanPrompt(selectedTopicId) : null

  // For demo: show evaluation after first submit, comparison after second
  const showEvaluation = evaluation !== null
  const showComparison = attemptCount >= 2 && evaluation

  // Study Planner state - allow toggling activities (demo)
  const [days, setDays] = useState<WeekDay[]>(weekDays)

  const hasSuggestions = feynmanSuggestions.length > 0
  const hasStudyPlan = weekDays.length > 0

  function handleToggleActivity(activityId: string) {
    setDays((prev) =>
      prev.map((day) => ({
        ...day,
        activities: day.activities.map((a) =>
          a.id === activityId ? { ...a, completed: !a.completed } : a,
        ),
      })),
    )
  }

  function handleStartActivity(activityId: string, type: PlanActivity['type']) {
    if (type === 'exam') router.push('/exam')
    else if (type === 'review') router.push('/review')
    else if (type === 'feynman') router.push('/learn?tab=feynman')
    // reading: could open material viewer
  }

  return (
    <div className="min-h-full">
      {/* Tabs */}
      <div className="border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex gap-1">
          <button
            onClick={() => setTab('feynman')}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
              tab === 'feynman'
                ? 'border-teal-500 text-teal-500 dark:text-teal-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            <Lightbulb className="h-4 w-4" />
            Feynman Mode
          </button>
          <button
            onClick={() => setTab('planner')}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
              tab === 'planner'
                ? 'border-teal-500 text-teal-500 dark:text-teal-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Study Planner
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'feynman' && (
        <>
          {!hasSuggestions ? (
            <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                <Lightbulb className="h-10 w-10 text-slate-400 dark:text-slate-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Complete some exams to get personalized suggestions</h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                Feynman Mode suggests concepts based on your weak topics. Take exams first to get AI-powered concept recommendations.
              </p>
              <button
                onClick={() => router.push('/exam')}
                className="mt-6 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Generate Exam
              </button>
            </div>
          ) : (
            <FeynmanMode
              suggestions={feynmanSuggestions}
              prompt={prompt ?? undefined}
              evaluation={showEvaluation ? evaluation ?? undefined : undefined}
              comparison={showComparison ? attemptComparison : undefined}
              onSelectConcept={(topicId) => {
                setSelectedTopicId(topicId)
                setEvaluation(null)
                setAttemptCount(0)
              }}
              onSubmitExplanation={() => {
                setEvaluation(feynmanEvaluation)
                setAttemptCount((c) => c + 1)
              }}
              onTryAgain={() => {
                setEvaluation(null)
                // Next submit will increment attemptCount and show comparison
              }}
              onBack={() => {
                setSelectedTopicId(null)
                setEvaluation(null)
                setAttemptCount(0)
              }}
            />
          )}
        </>
      )}

      {tab === 'planner' && (
        <>
          {!hasStudyPlan ? (
            <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950/50">
                <Sparkles className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Set Up Your Study Plan</h2>
              <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                Add your exam date and daily study hours to get a personalized weekly schedule with practice exams, reviews, and Feynman challenges.
              </p>
              <button
                onClick={() => router.push('/dashboard')}
                className="mt-6 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Set Up Plan
              </button>
            </div>
          ) : (
            <StudyPlanner
              header={studyPlanHeader}
              weekDays={days}
              onToggleActivity={handleToggleActivity}
              onStartActivity={handleStartActivity}
              onSetupPlan={() => router.push('/dashboard')}
            />
          )}
        </>
      )}
    </div>
  )
}
