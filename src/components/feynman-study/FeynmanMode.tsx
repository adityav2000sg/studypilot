'use client'

import { useState } from 'react'
import { ArrowLeft, Search, Lightbulb, Mic, Send, RotateCcw, BookOpen, ChevronRight, Sparkles, TrendingUp } from 'lucide-react'
import type {
  FeynmanSelectionProps,
  FeynmanSessionProps,
  FeynmanSuggestion,
  FeynmanPrompt,
  FeynmanEvaluation,
  AttemptComparison,
  FeedbackCategory,
} from './types'
import { ClarityGauge } from './ClarityGauge'

function dotColor(level: number) {
  if (level >= 4) return 'bg-emerald-500'
  if (level === 3) return 'bg-amber-500'
  return 'bg-red-500'
}

function ConceptSelection({ suggestions, onSelectConcept }: FeynmanSelectionProps) {
  const [search, setSearch] = useState('')

  const filtered = search.trim()
    ? suggestions.filter(
        (s) =>
          s.topicName.toLowerCase().includes(search.toLowerCase()) ||
          s.courseName.toLowerCase().includes(search.toLowerCase()),
      )
    : suggestions

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">What do you want to explain?</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Pick a concept you&apos;re struggling with. If you can explain it simply, you understand it.
      </p>

      <div className="relative mt-5">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search any concept or topic..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-colors focus:border-teal-400 focus:bg-white focus:ring-1 focus:ring-teal-400/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-teal-600 dark:focus:bg-slate-900"
        />
      </div>

      <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {search.trim() ? 'Results' : 'Suggested — your weakest concepts'}
      </p>
      <div className="space-y-2">
        {filtered.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelectConcept?.(s.topicId)}
            className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left transition-all hover:border-teal-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-700"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{s.topicName}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-slate-400 dark:text-slate-500">{s.courseName}</span>
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`h-1.5 w-1.5 rounded-full ${
                        i <= s.masteryLevel ? dotColor(s.masteryLevel) : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-1 text-[11px] text-red-500 dark:text-red-400">{s.reason}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-teal-500 dark:text-slate-600" />
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-400 dark:text-slate-500">
            No concepts found. Try a different search.
          </p>
        )}
      </div>
    </div>
  )
}

function ExplainView({
  prompt,
  onSubmit,
  onBack,
}: {
  prompt: FeynmanPrompt
  onSubmit?: (text: string) => void
  onBack?: () => void
}) {
  const [text, setText] = useState('')

  return (
    <div>
      <button
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-950/50 dark:text-teal-400">
          {prompt.courseName}
        </span>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                i <= prompt.masteryLevel ? dotColor(prompt.masteryLevel) : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/50">
            <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{prompt.topicName}</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {prompt.instruction}
            </p>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start explaining in your own words... There's no timer, no word limit. Just explain it like you're talking to a friend."
          rows={10}
          className="mt-6 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-[15px] leading-[1.8] text-slate-800 placeholder-slate-400 outline-none transition-colors focus:border-teal-400 focus:bg-white focus:ring-1 focus:ring-teal-400/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-teal-600 dark:focus:bg-slate-900"
        />

        <div className="mt-4 flex items-center justify-between">
          <button
            disabled
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-400 dark:border-slate-700 dark:text-slate-500"
            title="Voice input coming soon"
          >
            <Mic className="h-3.5 w-3.5" />
            Voice (soon)
          </button>

          <button
            onClick={() => text.trim() && onSubmit?.(text.trim())}
            disabled={!text.trim()}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all ${
              text.trim()
                ? 'bg-teal-600 text-white hover:bg-teal-500 active:scale-[0.98]'
                : 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
            }`}
          >
            <Send className="h-4 w-4" />
            Submit Explanation
          </button>
        </div>
      </div>
    </div>
  )
}

const categoryConfig: Record<FeedbackCategory, { label: string; color: string; borderColor: string; bgColor: string }> = {
  correct: { label: 'What you got right', color: 'text-emerald-700 dark:text-emerald-400', borderColor: 'border-emerald-200 dark:border-emerald-800', bgColor: 'bg-emerald-50 dark:bg-emerald-950/20' },
  missed: { label: 'What you missed', color: 'text-amber-700 dark:text-amber-400', borderColor: 'border-amber-200 dark:border-amber-800', bgColor: 'bg-amber-50 dark:bg-amber-950/20' },
  wrong: { label: 'What you got wrong', color: 'text-red-700 dark:text-red-400', borderColor: 'border-red-200 dark:border-red-800', bgColor: 'bg-red-50 dark:bg-red-950/20' },
}

function EvaluationResults({
  evaluation,
  comparison,
  onTryAgain,
  onBack,
}: {
  evaluation: FeynmanEvaluation
  comparison?: AttemptComparison | null
  onTryAgain?: () => void
  onBack?: () => void
}) {
  const grouped: Record<FeedbackCategory, typeof evaluation.feedback> = {
    correct: evaluation.feedback.filter((f) => f.category === 'correct'),
    missed: evaluation.feedback.filter((f) => f.category === 'missed'),
    wrong: evaluation.feedback.filter((f) => f.category === 'wrong'),
  }

  const masteryBumped = comparison?.masteryBumped && evaluation.clarityScore >= 85
  const showTryAgain = evaluation.clarityScore < 85

  return (
    <div>
      <button
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to concepts
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{evaluation.courseName}</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{evaluation.topicName}</h2>

          <div className="relative mt-6 flex justify-center" style={{ minHeight: 180 }}>
            <ClarityGauge score={evaluation.clarityScore} />
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Clarity Score</p>

          {comparison && comparison.attempts.length > 1 && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 dark:bg-teal-950/30">
              <TrendingUp className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              <span className="text-xs font-medium text-teal-700 dark:text-teal-300">
                {comparison.attempts.map((a) => `${a.clarityScore}%`).join(' → ')}
              </span>
            </div>
          )}

          {masteryBumped && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 dark:bg-emerald-950/40">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Mastery level up! Now Level {comparison?.newMasteryLevel}
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 space-y-5">
          {(['correct', 'missed', 'wrong'] as FeedbackCategory[]).map((cat) => {
            const items = grouped[cat]
            if (items.length === 0) return null
            const config = categoryConfig[cat]
            return (
              <div key={cat}>
                <h3 className={`mb-2 text-xs font-semibold uppercase tracking-wider ${config.color}`}>
                  {config.label}
                </h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-lg border px-4 py-3 ${config.borderColor} ${config.bgColor}`}
                    >
                      <p className={`text-sm leading-relaxed ${config.color}`}>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {evaluation.suggestedRereads.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Suggested Re-read
            </h3>
            <div className="space-y-2">
              {evaluation.suggestedRereads.map((sr) => (
                <div
                  key={sr.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 px-4 py-3 dark:border-slate-800"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-teal-500 dark:text-teal-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{sr.fileName}</p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sr.section}</p>
                    <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">{sr.relevance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showTryAgain && (
          <div className="mt-8 flex gap-3">
            <button
              onClick={onTryAgain}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" />
              Try Again
            </button>
          </div>
        )}
      </div>

      <details className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <summary className="cursor-pointer px-4 py-3 text-xs font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300">
          Your explanation
        </summary>
        <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {evaluation.studentExplanation}
          </p>
        </div>
      </details>
    </div>
  )
}

type FeynmanView = 'selection' | 'explain' | 'evaluation'

interface FeynmanModeProps extends FeynmanSelectionProps, FeynmanSessionProps {}

export function FeynmanMode({
  suggestions,
  prompt,
  evaluation,
  comparison,
  onSelectConcept,
  onSearch,
  onSubmitExplanation,
  onTryAgain,
  onBack,
}: FeynmanModeProps) {
  const [view, setView] = useState<FeynmanView>(evaluation ? 'evaluation' : prompt ? 'explain' : 'selection')

  return (
    <div className="min-h-full p-4 font-[Inter] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-[640px]">
        {view === 'selection' && (
          <ConceptSelection
            suggestions={suggestions}
            onSelectConcept={(id) => {
              onSelectConcept?.(id)
              setView('explain')
            }}
            onSearch={onSearch}
          />
        )}

        {view === 'explain' && prompt && (
          <ExplainView
            prompt={prompt}
            onSubmit={(text) => {
              onSubmitExplanation?.(text)
              setView('evaluation')
            }}
            onBack={() => {
              onBack?.()
              setView('selection')
            }}
          />
        )}

        {view === 'evaluation' && evaluation && (
          <EvaluationResults
            evaluation={evaluation}
            comparison={comparison}
            onTryAgain={() => {
              onTryAgain?.()
              setView('explain')
            }}
            onBack={() => {
              onBack?.()
              setView('selection')
            }}
          />
        )}
      </div>
    </div>
  )
}
