import { Flag, ChevronLeft, ChevronRight } from 'lucide-react'
import type { ExamQuestion, QuestionType } from './types'

function typeBadge(type: QuestionType): { label: string; bg: string; color: string } {
  switch (type) {
    case 'mcq': return { label: 'Multiple Choice', bg: 'rgba(20,184,166,0.12)', color: '#2DD4BF' }
    case 'short-answer': return { label: 'Short Answer', bg: 'rgba(6,182,212,0.12)', color: '#67E8F9' }
    case 'calculation': return { label: 'Calculation', bg: 'rgba(245,158,11,0.12)', color: '#FCD34D' }
    case 'long-form': return { label: 'Long Form', bg: 'rgba(16,185,129,0.12)', color: '#6EE7B7' }
  }
}

export function QuestionDisplay({
  question, totalQuestions, onSelectOption, onTextAnswer, onToggleFlag, onNext, onPrev, hasPrev, hasNext,
}: {
  question: ExamQuestion
  totalQuestions: number
  onSelectOption?: (optionId: string) => void
  onTextAnswer?: (text: string) => void
  onToggleFlag?: () => void
  onNext?: () => void
  onPrev?: () => void
  hasPrev: boolean
  hasNext: boolean
}) {
  const badge = typeBadge(question.type)

  return (
    <div className="flex flex-col">
      {/* Question header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-white">
            Question {question.index + 1}
            <span className="font-normal text-zinc-500"> / {totalQuestions}</span>
          </span>
          <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{ background: badge.bg, color: badge.color }}>
            {badge.label}
          </span>
        </div>
        <button onClick={() => onToggleFlag?.()}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
          style={question.flagged
            ? { background: 'rgba(245,158,11,0.12)', color: '#FCD34D' }
            : { background: 'transparent', color: '#71717A' }}>
          <Flag className={`h-3.5 w-3.5 ${question.flagged ? 'fill-current' : ''}`} />
          {question.flagged ? 'Flagged' : 'Flag'}
        </button>
      </div>

      {/* Question text */}
      <div className="mt-6 text-base leading-relaxed text-zinc-200">{question.text}</div>

      {/* Answer area */}
      <div className="mt-8">
        {question.type === 'mcq' && question.options.length > 0 && (
          <div className="space-y-2.5">
            {question.options.map((option, i) => {
              const isSelected = question.selectedOptionId === option.id
              const letter = String.fromCharCode(65 + i)
              return (
                <button key={option.id} onClick={() => onSelectOption?.(option.id)}
                  className="flex w-full items-start gap-3.5 rounded-xl border-2 px-4 py-3.5 text-left text-sm transition-all"
                  style={isSelected
                    ? { borderColor: '#14b8a6', background: 'rgba(20,184,166,0.1)', color: 'white' }
                    : { borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', color: '#D1D5DB' }}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold"
                    style={isSelected
                      ? { background: 'linear-gradient(135deg, #14b8a6, #0d9488)', color: 'white' }
                      : { background: 'rgba(255,255,255,0.06)', color: '#71717A' }}>
                    {letter}
                  </span>
                  <span className="pt-0.5">{option.text}</span>
                </button>
              )
            })}
          </div>
        )}

        {(question.type === 'short-answer') && (
          <textarea value={question.textAnswer || ''} onChange={(e) => onTextAnswer?.(e.target.value)}
            placeholder="Type your answer..." rows={4}
            className="w-full rounded-xl border-2 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-all"
            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }} />
        )}

        {question.type === 'calculation' && (
          <div>
            <p className="mb-2 text-xs font-medium text-zinc-500">Show your work</p>
            <textarea value={question.textAnswer || ''} onChange={(e) => onTextAnswer?.(e.target.value)}
              placeholder="Enter your calculation and final answer..." rows={6}
              className="w-full rounded-xl border-2 px-4 py-3 font-mono text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-all"
              style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }} />
          </div>
        )}

        {question.type === 'long-form' && (
          <textarea value={question.textAnswer || ''} onChange={(e) => onTextAnswer?.(e.target.value)}
            placeholder="Write your detailed response..." rows={10}
            className="w-full rounded-xl border-2 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-all"
            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }} />
        )}
      </div>

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between border-t pt-6"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <button onClick={() => onPrev?.()} disabled={!hasPrev}
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30">
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <button onClick={() => onNext?.()} disabled={!hasNext}
          className="inline-flex items-center gap-1.5 rounded-xl btn-primary px-5 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-30">
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
