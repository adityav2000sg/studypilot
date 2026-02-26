'use client'

import { X, Check, XCircle, Zap } from 'lucide-react'
import type { TopicDrilldownProps } from './types'

function dotColor(level: number) {
  if (level >= 4) return 'bg-emerald-500'
  if (level === 3) return 'bg-amber-500'
  return 'bg-red-500'
}

export function TopicDrilldownPanel({ drilldown, onClose, onPracticeTopic }: TopicDrilldownProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/30" onClick={() => onClose?.()} aria-hidden="true" />
      <div className="relative w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{drilldown.courseName}</p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {drilldown.topicName}
              </h2>
            </div>
            <button
              onClick={() => onClose?.()}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 dark:text-slate-400">Level</span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`h-2 w-2 rounded-full ${
                      i <= drilldown.masteryLevel
                        ? dotColor(drilldown.masteryLevel)
                        : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {drilldown.accuracy}% accuracy
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {drilldown.totalQuestions} questions
            </span>
          </div>
        </div>

        <div className="px-6 py-5">
          {drilldown.commonMistakes.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Common Mistakes
              </h3>
              <div className="space-y-2">
                {drilldown.commonMistakes.map((mistake, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                  >
                    {mistake}
                  </div>
                ))}
              </div>
            </div>
          )}

          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Question History
          </h3>
          <div className="space-y-3">
            {drilldown.questionHistory.length > 0 ? (
              drilldown.questionHistory.map((qh) => (
                <div
                  key={qh.id}
                  className="rounded-lg border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div className="flex items-start gap-2">
                    {qh.wasCorrect ? (
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950">
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      </div>
                    ) : (
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-950">
                        <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-800 dark:text-slate-200">{qh.questionText}</p>
                      <div className="mt-1.5 flex items-center gap-2 text-xs">
                        <span className="text-slate-400 dark:text-slate-500">
                          {new Date(qh.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        {!qh.wasCorrect && qh.yourAnswer && (
                          <>
                            <span className="text-slate-300 dark:text-slate-600">·</span>
                            <span className="text-red-500 dark:text-red-400">You: {qh.yourAnswer}</span>
                            <span className="text-slate-300 dark:text-slate-600">→</span>
                            <span className="text-emerald-600 dark:text-emerald-400">{qh.correctAnswer}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-slate-200 p-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                No questions attempted for this topic yet
              </p>
            )}
          </div>

          <button
            onClick={() => onPracticeTopic?.()}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
          >
            <Zap className="h-4 w-4" />
            Practice This Topic
          </button>
        </div>
      </div>
    </div>
  )
}
