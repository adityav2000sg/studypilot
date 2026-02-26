'use client'

import { useState } from 'react'
import { AlertTriangle, Eye } from 'lucide-react'
import type { ReviewCard, ConfidenceLevel } from './types'
import { ConfidenceSelector } from './ConfidenceSelector'

interface ReviewCardDisplayProps {
  card: ReviewCard
  onSelectOption?: (cardId: string, optionId: string) => void
  onTextAnswer?: (cardId: string, text: string) => void
  onReveal?: (cardId: string) => void
  onConfidence?: (cardId: string, confidence: ConfidenceLevel) => void
}

function dotColor(level: number) {
  if (level >= 4) return 'bg-emerald-500'
  if (level === 3) return 'bg-amber-500'
  return 'bg-red-500'
}

export function ReviewCardDisplay({
  card,
  onSelectOption,
  onTextAnswer,
  onReveal,
  onConfidence,
}: ReviewCardDisplayProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(card.currentAnswer)
  const [textInput, setTextInput] = useState(card.currentAnswer ?? '')
  const [revealed, setRevealed] = useState(card.revealed)

  const hasAnswered = card.questionType === 'mcq' ? selectedOption !== null : textInput.trim().length > 0

  function handleReveal() {
    setRevealed(true)
    onReveal?.(card.id)
  }

  function handleSelectOption(optionId: string) {
    if (revealed) return
    setSelectedOption(optionId)
    onSelectOption?.(card.id, optionId)
  }

  return (
    <div className="mx-auto w-full max-w-[600px]">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-950/50 dark:text-teal-400">
          {card.courseName}
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500">{card.topic}</span>
        <div className="ml-auto flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                i <= card.masteryLevel ? dotColor(card.masteryLevel) : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
          <span className="ml-1 text-[10px] text-slate-400 dark:text-slate-500">L{card.masteryLevel}</span>
        </div>
      </div>

      <div className="mb-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
          <div>
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              Your previous answer · {new Date(card.previousWrongDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
            <p className="mt-0.5 text-sm text-slate-500 line-through decoration-slate-300 dark:text-slate-400 dark:decoration-slate-600">
              {card.previousWrongAnswer}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
          {card.questionText}
        </p>

        {card.questionType === 'mcq' && (
          <div className="mt-5 space-y-2">
            {card.options.map((opt) => {
              const isSelected = selectedOption === opt.id
              const isAnswer = opt.id === card.correctAnswer
              let optionStyles = 'border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-700 dark:hover:bg-teal-950/30'

              if (revealed && isAnswer) {
                optionStyles = 'border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40'
              } else if (revealed && isSelected && !isAnswer) {
                optionStyles = 'border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950/40'
              } else if (isSelected) {
                optionStyles = 'border-teal-400 bg-teal-50 ring-1 ring-teal-400/30 dark:border-teal-600 dark:bg-teal-950/40 dark:ring-teal-600/30'
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={revealed}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${optionStyles} ${revealed ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      revealed && isAnswer
                        ? 'bg-emerald-500 text-white'
                        : revealed && isSelected && !isAnswer
                          ? 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-teal-500 text-white'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {opt.id.toUpperCase()}
                  </span>
                  <span
                    className={`text-sm ${
                      revealed && isAnswer
                        ? 'font-medium text-emerald-800 dark:text-emerald-300'
                        : revealed && isSelected && !isAnswer
                          ? 'text-red-800 line-through dark:text-red-300'
                          : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {opt.text}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {card.questionType === 'short-answer' && (
          <div className="mt-5">
            <textarea
              value={textInput}
              onChange={(e) => {
                if (revealed) return
                setTextInput(e.target.value)
                onTextAnswer?.(card.id, e.target.value)
              }}
              disabled={revealed}
              placeholder="Type your answer..."
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-colors focus:border-teal-400 focus:bg-white focus:ring-1 focus:ring-teal-400/30 disabled:cursor-default disabled:opacity-70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-teal-600 dark:focus:bg-slate-900"
            />
          </div>
        )}

        {!revealed && (
          <button
            onClick={handleReveal}
            disabled={!hasAnswered}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
              hasAnswered
                ? 'bg-teal-600 text-white hover:bg-teal-500 active:scale-[0.98]'
                : 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
            }`}
          >
            <Eye className="h-4 w-4" />
            Reveal Answer
          </button>
        )}

        {revealed && (
          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950/30">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Correct Answer
              </p>
              <p className="mt-1 text-sm font-medium text-emerald-800 dark:text-emerald-300">
                {card.correctAnswerText}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Explanation
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {card.explanation}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Confidence selector — visually grouped with card */}
      {revealed && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <ConfidenceSelector onSelect={(level) => onConfidence?.(card.id, level)} />
        </div>
      )}
    </div>
  )
}
