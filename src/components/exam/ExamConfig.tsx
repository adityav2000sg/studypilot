'use client'

import { useState } from 'react'
import { ArrowLeft, BookOpen, Sparkles, Target, Zap, Brain, BarChart3, Settings2 } from 'lucide-react'
import type { ExamConfigProps, ExamConfig as ExamConfigType, QuestionType, Difficulty } from './types'

const questionTypeOptions = [
  { type: 'mcq' as QuestionType, label: 'Multiple Choice', description: 'Select the correct answer' },
  { type: 'short-answer' as QuestionType, label: 'Short Answer', description: 'Write a brief response' },
  { type: 'calculation' as QuestionType, label: 'Calculation', description: 'Show your work' },
  { type: 'long-form' as QuestionType, label: 'Long Form', description: 'Extended written answer' },
]

const difficultyOptions: { value: Difficulty; label: string; description: string; icon: typeof Zap }[] = [
  { value: 'easy', label: 'Easy', description: 'Foundational', icon: BookOpen },
  { value: 'medium', label: 'Medium', description: 'Application', icon: BarChart3 },
  { value: 'hard', label: 'Hard', description: 'Advanced', icon: Brain },
  { value: 'adaptive', label: 'Adaptive', description: 'AI-tuned', icon: Zap },
]

export function ExamConfig({ courseContext, config, onConfigChange, onStartExam, onBack }: ExamConfigProps) {
  const [localConfig, setLocalConfig] = useState<ExamConfigType>({ ...config })

  function update(patch: Partial<ExamConfigType>) {
    const next = { ...localConfig, ...patch }
    setLocalConfig(next)
    onConfigChange?.(next)
  }

  function toggleQuestionType(type: QuestionType) {
    const current = localConfig.questionTypes
    const next = current.includes(type) ? current.filter((t) => t !== type) : [...current, type]
    if (next.length === 0) return
    update({ questionTypes: next })
  }

  const typeLabels = localConfig.questionTypes.map((t) => questionTypeOptions.find((o) => o.type === t)?.label ?? t)
  const diffLabel = difficultyOptions.find((d) => d.value === localConfig.difficulty)?.label ?? 'Adaptive'

  return (
    <div className="min-h-full p-6 lg:p-10" style={{ background: '#07070F' }}>
      <div className="mx-auto max-w-[640px]">
        <button onClick={() => onBack?.()}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-teal-400">
          <ArrowLeft className="h-4 w-4" />
          Back to Course
        </button>

        {/* Course context */}
        <div className="rounded-2xl border px-5 py-4"
          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: 'rgba(20,184,166,0.12)', border: '1px solid rgba(20,184,166,0.2)' }}>
              <BookOpen className="h-5 w-5 text-teal-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{courseContext.courseName}</p>
              <p className="text-xs text-zinc-500">
                {courseContext.materialsCount} materials · {courseContext.topicCount} topics
                {courseContext.lastExamScore !== null && (
                  <> · Last score: <span className="font-medium text-zinc-300">{courseContext.lastExamScore}%</span></>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Config card */}
        <div className="mt-6 rounded-2xl border p-6"
          style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-zinc-500" />
            <h1 className="text-lg font-bold text-white">Configure Exam</h1>
          </div>

          {/* Question count slider */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-300">Questions</label>
              <span className="rounded-lg px-2.5 py-0.5 text-sm font-bold tabular-nums text-teal-300"
                style={{ background: 'rgba(20,184,166,0.12)' }}>
                {localConfig.questionCount}
              </span>
            </div>
            <input type="range" min={5} max={50} step={5} value={localConfig.questionCount}
              onChange={(e) => update({ questionCount: Number(e.target.value) })}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full"
              style={{ accentColor: '#14b8a6', background: 'rgba(255,255,255,0.08)' }} />
            <div className="mt-1 flex justify-between text-[10px] text-zinc-600">
              <span>5</span><span>50</span>
            </div>
          </div>

          {/* Time limit slider */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-300">Time Limit</label>
              <span className="rounded-lg px-2.5 py-0.5 text-sm font-bold tabular-nums text-teal-300"
                style={{ background: 'rgba(20,184,166,0.12)' }}>
                {localConfig.timeLimitMinutes} min
              </span>
            </div>
            <input type="range" min={10} max={120} step={5} value={localConfig.timeLimitMinutes}
              onChange={(e) => update({ timeLimitMinutes: Number(e.target.value) })}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full"
              style={{ accentColor: '#14b8a6', background: 'rgba(255,255,255,0.08)' }} />
            <div className="mt-1 flex justify-between text-[10px] text-zinc-600">
              <span>10 min</span><span>120 min</span>
            </div>
          </div>

          {/* Question types */}
          <div className="mt-6">
            <label className="text-sm font-medium text-zinc-300">Question Types</label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {questionTypeOptions.map(({ type, label, description }) => {
                const active = localConfig.questionTypes.includes(type)
                return (
                  <button key={type} onClick={() => toggleQuestionType(type)}
                    className="rounded-xl border px-3 py-2.5 text-left transition-all"
                    style={active
                      ? { borderColor: 'rgba(20,184,166,0.4)', background: 'rgba(20,184,166,0.1)', boxShadow: '0 0 0 1px rgba(20,184,166,0.2)' }
                      : { borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                    <div className="flex items-center gap-2">
                      <div className="flex h-4 w-4 items-center justify-center rounded"
                        style={active
                          ? { background: 'linear-gradient(135deg, #14b8a6, #0d9488)', border: 'none' }
                          : { border: '1px solid rgba(255,255,255,0.15)', background: 'transparent' }}>
                        {active && (
                          <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm font-medium ${active ? 'text-teal-300' : 'text-zinc-400'}`}>{label}</span>
                    </div>
                    <p className="mt-1 pl-6 text-[11px] text-zinc-600">{description}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mt-6">
            <label className="text-sm font-medium text-zinc-300">Difficulty</label>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {difficultyOptions.map(({ value, label, description, icon: Icon }) => {
                const active = localConfig.difficulty === value
                return (
                  <button key={value} onClick={() => update({ difficulty: value })}
                    className="flex flex-col items-center gap-1 rounded-xl border px-3 py-3 transition-all"
                    style={active
                      ? { borderColor: 'rgba(20,184,166,0.4)', background: 'rgba(20,184,166,0.1)' }
                      : { borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                    <Icon className={`h-4 w-4 ${active ? 'text-teal-400' : 'text-zinc-600'}`} />
                    <span className={`text-xs font-semibold ${active ? 'text-teal-300' : 'text-zinc-500'}`}>{label}</span>
                    <span className="text-[10px] text-zinc-700">{description}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Weak topic focus toggle */}
          <div className="mt-6">
            <button onClick={() => update({ focusWeakTopics: !localConfig.focusWeakTopics })}
              className="flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-colors"
              style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
              <div className="flex items-center gap-3">
                <Target className={`h-5 w-5 ${localConfig.focusWeakTopics ? 'text-teal-400' : 'text-zinc-600'}`} />
                <div className="text-left">
                  <p className="text-sm font-medium text-zinc-300">Focus on weak topics</p>
                  <p className="text-[11px] text-zinc-600">AI weights the exam toward topics with lower mastery</p>
                </div>
              </div>
              <div className="relative h-6 w-11 rounded-full transition-colors"
                style={{ background: localConfig.focusWeakTopics ? '#14b8a6' : 'rgba(255,255,255,0.1)' }}>
                <div className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform"
                  style={{ transform: localConfig.focusWeakTopics ? 'translateX(20px)' : 'translateX(2px)' }} />
              </div>
            </button>
          </div>
        </div>

        {/* Preview summary */}
        <div className="mt-4 rounded-xl border px-5 py-3"
          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-center text-sm text-zinc-500">
            <span className="font-semibold text-zinc-300">{localConfig.questionCount}</span> questions
            <span className="mx-1.5 text-zinc-700">·</span>
            <span className="font-semibold text-zinc-300">{localConfig.timeLimitMinutes} min</span>
            <span className="mx-1.5 text-zinc-700">·</span>
            {typeLabels.join(' + ')}
            <span className="mx-1.5 text-zinc-700">·</span>
            {diffLabel} difficulty
            {localConfig.focusWeakTopics && (
              <>
                <span className="mx-1.5 text-zinc-700">·</span>
                <span className="text-teal-400">Weak focus ON</span>
              </>
            )}
          </p>
        </div>

        {/* Start Exam CTA */}
        <button onClick={() => onStartExam?.(localConfig)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl btn-primary py-3.5 text-sm font-semibold text-white">
          <Sparkles className="h-4 w-4" />
          Start Exam
        </button>
      </div>
    </div>
  )
}
