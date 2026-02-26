'use client'

import { useState, useMemo } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Check, X, AlertTriangle, Lightbulb, ThumbsUp, HelpCircle, Tag } from 'lucide-react'
import type { AnswerReviewProps } from './types'

type FilterTab = 'all' | 'incorrect' | 'correct'

const typeLabels: Record<string, string> = {
  mcq: 'MCQ', 'short-answer': 'Short Answer', calculation: 'Calculation', 'long-form': 'Long Form',
}

function typeBadgeStyle(type: string): React.CSSProperties {
  switch (type) {
    case 'mcq': return { background: 'rgba(20,184,166,0.12)', color: '#2DD4BF' }
    case 'short-answer': return { background: 'rgba(6,182,212,0.12)', color: '#67E8F9' }
    case 'calculation': return { background: 'rgba(245,158,11,0.12)', color: '#FCD34D' }
    case 'long-form': return { background: 'rgba(16,185,129,0.12)', color: '#6EE7B7' }
    default: return { background: 'rgba(255,255,255,0.06)', color: '#71717A' }
  }
}

import React from 'react'

export function AnswerReview({ questions, mistakePatterns, courseName, overallScore, onMarkUnderstood, onMarkConfused, onBackToResults }: AnswerReviewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all')
  const [showGrid, setShowGrid] = useState(false)

  const filtered = useMemo(() => {
    if (activeFilter === 'incorrect') return questions.filter((q) => !q.isCorrect)
    if (activeFilter === 'correct') return questions.filter((q) => q.isCorrect)
    return questions
  }, [questions, activeFilter])

  const question = filtered[currentIndex]

  if (!question) {
    return (
      <div className="min-h-full p-6 lg:p-10" style={{ background: '#07070F' }}>
        <div className="mx-auto max-w-[720px]">
          <button onClick={() => onBackToResults?.()}
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-teal-400">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </button>
          <div className="flex gap-1 rounded-xl p-1" style={{ background: 'rgba(255,255,255,0.04)' }}>
            {(['all', 'incorrect', 'correct'] as FilterTab[]).map((tab) => (
              <button key={tab} onClick={() => { setActiveFilter(tab); setCurrentIndex(0) }}
                className="flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                style={activeFilter === tab
                  ? { background: '#0D0D1A', color: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }
                  : { background: 'transparent', color: '#71717A' }}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <span className="ml-1 text-[10px] opacity-50">{filterCounts[tab]}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border px-8 py-16 text-center"
            style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
            <p className="text-lg font-semibold text-white">All correct on this filter!</p>
            <p className="mt-2 text-sm text-zinc-500">
              {activeFilter === 'incorrect'
                ? 'You got every question right. Try &quot;All&quot; or &quot;Correct&quot; to review.'
                : 'No questions match this filter.'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  const filterCounts = {
    all: questions.length,
    incorrect: questions.filter((q) => !q.isCorrect).length,
    correct: questions.filter((q) => q.isCorrect).length,
  }

  const matchedPattern = question.mistakePatternId
    ? mistakePatterns.find((p) => p.id === question.mistakePatternId)
    : null

  function navigateTo(idx: number) {
    setCurrentIndex(idx)
    setShowGrid(false)
  }

  return (
    <div className="min-h-full p-6 lg:p-10" style={{ background: '#07070F' }}>
      <div className="mx-auto max-w-[720px]">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => onBackToResults?.()}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-teal-400">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </button>
          <div className="text-right">
            <p className="text-xs text-zinc-600">{courseName}</p>
            <p className="text-sm font-semibold text-zinc-300">Score: {overallScore}%</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 rounded-xl p-1" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {(['all', 'incorrect', 'correct'] as FilterTab[]).map((tab) => (
            <button key={tab} onClick={() => { setActiveFilter(tab); setCurrentIndex(0) }}
              className="flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
              style={activeFilter === tab
                ? { background: '#0D0D1A', color: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }
                : { background: 'transparent', color: '#71717A' }}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="ml-1 text-[10px] opacity-50">{filterCounts[tab]}</span>
            </button>
          ))}
        </div>

        {/* Question navigation bar */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">Question {question.index + 1}</span>
            <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold" style={typeBadgeStyle(question.type)}>
              {typeLabels[question.type] ?? question.type}
            </span>
            <span className="text-xs text-zinc-600">{question.topic}</span>
          </div>

          {/* Grid dropdown */}
          <div className="relative">
            <button onClick={() => setShowGrid(!showGrid)}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-white/4"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              {currentIndex + 1} / {filtered.length}
              <ChevronDown className="h-3 w-3" />
            </button>
            {showGrid && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowGrid(false)} />
                <div className="absolute right-0 top-full z-50 mt-1 w-64 rounded-xl border p-3"
                  style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.1)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
                  <div className="flex flex-wrap gap-1.5">
                    {filtered.map((q, i) => (
                      <button key={q.id} onClick={() => navigateTo(i)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors"
                        style={i === currentIndex
                          ? { background: 'linear-gradient(135deg, #14b8a6, #0d9488)', color: 'white' }
                          : q.isCorrect
                          ? { background: 'rgba(16,185,129,0.15)', color: '#6EE7B7' }
                          : { background: 'rgba(244,63,94,0.15)', color: '#FDA4AF' }}>
                        {q.index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Question card */}
        <div className="mt-4 rounded-2xl border p-6"
          style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-base font-medium leading-relaxed text-white">{question.text}</p>

          {/* MCQ options */}
          {question.type === 'mcq' && question.options.length > 0 && (
            <div className="mt-5 space-y-2">
              {question.options.map((opt) => {
                const isSelected = opt.id === question.selectedOptionId
                const isCorrect = opt.id === question.correctOptionId
                return (
                  <div key={opt.id} className="flex items-center gap-3 rounded-xl border px-4 py-3"
                    style={isCorrect
                      ? { borderColor: 'rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.08)' }
                      : isSelected && !isCorrect
                      ? { borderColor: 'rgba(244,63,94,0.3)', background: 'rgba(244,63,94,0.08)' }
                      : { borderColor: 'rgba(255,255,255,0.07)', background: 'transparent' }}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                      style={isCorrect
                        ? { background: '#10B981', color: 'white' }
                        : isSelected
                        ? { background: '#F43F5E', color: 'white' }
                        : { background: 'rgba(255,255,255,0.06)', color: '#71717A' }}>
                      {isCorrect ? <Check className="h-3.5 w-3.5" /> : isSelected ? <X className="h-3.5 w-3.5" /> : opt.id.toUpperCase()}
                    </span>
                    <span className={`text-sm ${isCorrect ? 'font-medium text-emerald-300' : isSelected && !isCorrect ? 'text-rose-300 line-through' : 'text-zinc-500'}`}>
                      {opt.text}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          {/* Text answer display */}
          {question.type !== 'mcq' && (
            <div className="mt-5 space-y-3">
              <div className="rounded-xl border px-4 py-3"
                style={question.isCorrect
                  ? { borderColor: 'rgba(16,185,129,0.25)', background: 'rgba(16,185,129,0.06)' }
                  : { borderColor: 'rgba(244,63,94,0.25)', background: 'rgba(244,63,94,0.06)' }}>
                <div className="flex items-center gap-2">
                  {question.isCorrect
                    ? <Check className="h-4 w-4 text-emerald-400" />
                    : <X className="h-4 w-4 text-rose-400" />}
                  <span className={`text-xs font-semibold uppercase tracking-wider ${question.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                    Your Answer
                  </span>
                </div>
                <p className={`mt-1.5 text-sm leading-relaxed ${question.isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {question.textAnswer || '(No answer provided)'}
                </p>
              </div>

              {!question.isCorrect && question.correctTextAnswer && (
                <div className="rounded-xl border px-4 py-3"
                  style={{ borderColor: 'rgba(16,185,129,0.25)', background: 'rgba(16,185,129,0.06)' }}>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Correct Answer</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-300">{question.correctTextAnswer}</p>
                </div>
              )}
            </div>
          )}

          {/* Explanation */}
          <div className="mt-5 rounded-xl border px-5 py-4"
            style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Explanation</span>
            </div>
            <p className="mt-2 text-sm leading-[1.7] text-zinc-400">{question.explanation}</p>
          </div>

          {/* Why wrong */}
          {!question.isCorrect && question.mistakeNote && (
            <div className="mt-4 rounded-xl border px-5 py-4"
              style={{ background: 'rgba(244,63,94,0.05)', borderColor: 'rgba(244,63,94,0.2)' }}>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">Why You Got This Wrong</span>
              </div>
              <p className="mt-2 text-sm leading-[1.7] text-rose-300/80">{question.mistakeNote}</p>
            </div>
          )}

          {/* Recurring pattern */}
          {matchedPattern && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border px-4 py-3"
              style={{ background: 'rgba(245,158,11,0.05)', borderColor: 'rgba(245,158,11,0.2)' }}>
              <Tag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs font-semibold text-amber-400">Recurring Pattern</p>
                <p className="mt-0.5 text-xs text-amber-300/70">{matchedPattern.pattern}</p>
                <p className="mt-1 text-[10px] text-amber-500/60">{matchedPattern.frequency}</p>
              </div>
            </div>
          )}

          {/* Understand / Confused */}
          <div className="mt-6 flex gap-3">
            <button onClick={() => onMarkUnderstood?.(question.id)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-400/10"
              style={{ borderColor: 'rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.05)' }}>
              <ThumbsUp className="h-4 w-4" />
              I Understand
            </button>
            <button onClick={() => onMarkConfused?.(question.id)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium text-rose-400 transition-colors hover:bg-rose-400/10"
              style={{ borderColor: 'rgba(244,63,94,0.2)', background: 'rgba(244,63,94,0.05)' }}>
              <HelpCircle className="h-4 w-4" />
              Still Confused
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-4 flex items-center justify-between">
          <button onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-30"
            style={{ borderColor: 'rgba(255,255,255,0.08)', color: '#A1A1AA' }}>
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>
          <span className="text-xs tabular-nums text-zinc-600">{currentIndex + 1} of {filtered.length}</span>
          <button onClick={() => currentIndex < filtered.length - 1 && setCurrentIndex(currentIndex + 1)} disabled={currentIndex === filtered.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-30"
            style={{ borderColor: 'rgba(255,255,255,0.08)', color: '#A1A1AA' }}>
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
