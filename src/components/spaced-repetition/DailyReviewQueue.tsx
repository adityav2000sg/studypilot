'use client'

import { useState, useMemo } from 'react'
import type { DailyReviewProps, ConfidenceLevel, SessionSummary } from './types'
import { ReviewCardDisplay } from './ReviewCardDisplay'
import { SessionSummaryCard } from './SessionSummaryCard'

interface DailyReviewQueueInternalProps extends DailyReviewProps {
  summary?: SessionSummary | null
}

function getUniqueCourses(cards: { courseId: string; courseName: string }[]) {
  const seen = new Set<string>()
  return cards.filter((c) => {
    if (seen.has(c.courseId)) return false
    seen.add(c.courseId)
    return true
  })
}

export function DailyReviewQueue({
  session,
  cards,
  onSelectOption,
  onTextAnswer,
  onReveal,
  onConfidence,
  onFinishSession,
  summary,
}: DailyReviewQueueInternalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showSummary, setShowSummary] = useState(false)
  const [selectedCourseId, setSelectedCourseId] = useState<string | 'all'>('all')

  const courses = useMemo(() => getUniqueCourses(cards), [cards])
  const filteredCards = useMemo(
    () => (selectedCourseId === 'all' ? cards : cards.filter((c) => c.courseId === selectedCourseId)),
    [cards, selectedCourseId],
  )
  const displayCards = filteredCards
  const completedTotal = session.completed + currentIndex
  const progressPercent = Math.round((completedTotal / session.totalDue) * 100)

  function handleConfidence(cardId: string, confidence: ConfidenceLevel) {
    onConfidence?.(cardId, confidence)
    if (currentIndex < displayCards.length - 1) {
      setTimeout(() => setCurrentIndex((i) => i + 1), 300)
    } else {
      setTimeout(() => setShowSummary(true), 300)
    }
  }

  return (
    <div className="min-h-full p-4 font-[Inter] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-[600px]">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Daily Review</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {session.totalDue} questions due today — {completedTotal} completed, {session.totalDue - completedTotal} remaining
          </p>

          <div className="mt-3 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-600 to-cyan-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {completedTotal}/{session.totalDue}
            </span>
          </div>

          {completedTotal > 0 && !showSummary && (
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
              <span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">{session.correctCount}</span> correct
              </span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span>
                <span className="font-medium text-red-500 dark:text-red-400">{session.incorrectCount}</span> need practice
              </span>
            </div>
          )}

          {/* Topic / Course filter */}
          {courses.length > 1 && !showSummary && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Topic
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setSelectedCourseId('all')
                    setCurrentIndex(0)
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    selectedCourseId === 'all'
                      ? 'bg-teal-600 text-white dark:bg-teal-500'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  All
                </button>
                {courses.map((c) => (
                  <button
                    key={c.courseId}
                    onClick={() => {
                      setSelectedCourseId(c.courseId)
                      setCurrentIndex(0)
                    }}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      selectedCourseId === c.courseId
                        ? 'bg-teal-600 text-white dark:bg-teal-500'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {c.courseName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {!showSummary ? (
          displayCards[currentIndex] ? (
            <ReviewCardDisplay
              key={displayCards[currentIndex].id}
              card={displayCards[currentIndex]}
              onSelectOption={onSelectOption}
              onTextAnswer={onTextAnswer}
              onReveal={onReveal}
              onConfidence={handleConfidence}
            />
          ) : displayCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No questions due for this topic. Try another filter or &quot;All&quot;.
              </p>
              <button
                onClick={() => setSelectedCourseId('all')}
                className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
              >
                Show All Topics
              </button>
            </div>
          ) : null
        ) : (
          <SessionSummaryCard
            summary={summary ?? {
              questionsReviewed: session.totalDue,
              correctCount: session.correctCount,
              incorrectCount: session.incorrectCount,
              nextReviewCount: 0,
              nextReviewDate: new Date().toISOString(),
            }}
            onFinish={onFinishSession}
          />
        )}

        {!showSummary && displayCards.length > 0 && (
          <div className="mt-6 flex justify-center">
            <div className="flex items-center gap-1.5">
              {displayCards.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentIndex
                      ? 'w-6 bg-teal-500'
                      : i < currentIndex
                        ? 'w-1.5 bg-teal-300 dark:bg-teal-700'
                        : 'w-1.5 bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
