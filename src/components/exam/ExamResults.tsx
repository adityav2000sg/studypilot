import { AlertTriangle, TrendingDown, ArrowRight, RotateCcw, ChevronLeft } from 'lucide-react'
import type { ExamResultsProps } from './types'
import { ScoreRing } from './ScoreRing'
import { TopicScoreBar } from './TopicScoreBar'
import { TimeAnalysisBar } from './TimeAnalysisBar'

export function ExamResults({ results, onGenerateFocusedExam, onReviewAnswers, onBackToCourse }: ExamResultsProps) {
  const maxAvgTime = Math.max(...results.topicScores.map((t) => t.avgTimeSeconds))
  const sortedByScore = [...results.topicScores].sort((a, b) => a.score - b.score)
  const sortedByTime = [...results.topicScores].sort((a, b) => b.avgTimeSeconds - a.avgTimeSeconds)

  return (
    <div className="min-h-full" style={{ background: '#07070F' }}>
      <div className="mx-auto max-w-3xl px-6 py-10">
        <button onClick={() => onBackToCourse?.()}
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-teal-400">
          <ChevronLeft className="h-4 w-4" />
          {results.courseName}
        </button>

        {/* Score Hero */}
        <div className="flex flex-col items-center rounded-2xl border px-8 py-10 text-center"
          style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
          <ScoreRing score={results.overallScore} />
          <h1 className="mt-6 text-2xl font-bold text-white">
            {results.overallScore >= 80 ? 'Great work!' : results.overallScore >= 60 ? 'Good effort — room to improve' : 'Keep practicing — you\'ll get there'}
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            {results.correctCount}/{results.totalQuestions} correct · {results.timeTaken} · {results.difficulty.charAt(0).toUpperCase() + results.difficulty.slice(1)} difficulty
          </p>
        </div>

        {/* Per-Topic Score Breakdown */}
        <div className="mt-8 rounded-2xl border p-6"
          style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
          <h2 className="mb-6 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Score by Topic</h2>
          <div className="space-y-4">
            {sortedByScore.map((ts) => <TopicScoreBar key={ts.topic} topicScore={ts} />)}
          </div>
        </div>

        {/* Time Analysis */}
        <div className="mt-6 rounded-2xl border p-6"
          style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
          <h2 className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Time per Question by Topic</h2>
          <p className="mb-6 text-xs text-zinc-600">Average seconds per question — slower topics highlighted in amber</p>
          <div className="space-y-4">
            {sortedByTime.map((ts) => <TimeAnalysisBar key={ts.topic} topicScore={ts} maxAvgTime={maxAvgTime} />)}
          </div>
        </div>

        {/* Weak Areas */}
        {results.weakAreaCallouts.length > 0 && (
          <div className="mt-6 rounded-2xl border p-6"
            style={{ background: 'rgba(245,158,11,0.05)', borderColor: 'rgba(245,158,11,0.2)' }}>
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-semibold text-amber-300">Your Weak Areas</h2>
            </div>
            <div className="mt-4 space-y-3">
              {results.weakAreaCallouts.map((wa) => (
                <div key={wa.topic}>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{wa.topic}</span>
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold text-rose-300"
                      style={{ background: 'rgba(244,63,94,0.12)' }}>
                      {wa.score}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-500">{wa.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mistake Patterns */}
        {results.mistakePatterns.length > 0 && (
          <div className="mt-6 rounded-2xl border p-6"
            style={{ background: '#0D0D1A', borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-zinc-500" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-600">Recurring Patterns</h2>
            </div>
            <div className="mt-4 space-y-4">
              {results.mistakePatterns.map((mp) => (
                <div key={mp.id} className="rounded-xl border p-4"
                  style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.06)' }}>
                  <p className="text-sm text-zinc-300">{mp.pattern}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-zinc-600">{mp.frequency}</span>
                    <span className="text-zinc-700">·</span>
                    {mp.affectedTopics.map((t) => (
                      <span key={t} className="rounded-md px-2 py-0.5 text-[10px] font-medium text-teal-300"
                        style={{ background: 'rgba(20,184,166,0.12)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action CTAs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => onGenerateFocusedExam?.()}
            className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl btn-primary px-6 py-3.5 text-sm font-semibold text-white">
            <RotateCcw className="h-4 w-4" />
            Generate Focused Exam
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button onClick={() => onReviewAnswers?.()}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/4"
            style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
            Review All Answers
          </button>
        </div>
      </div>
    </div>
  )
}
