'use client'

import { useState } from 'react'
import { PanelLeftClose, PanelLeft } from 'lucide-react'
import type { ExamTakingProps } from './types'
import { ExamTimer } from './ExamTimer'
import { QuestionGrid } from './QuestionGrid'
import { QuestionDisplay } from './QuestionDisplay'
import { SubmitModal } from './SubmitModal'

export function ExamTaking({ session, onSelectOption, onTextAnswer, onNavigateQuestion, onToggleFlag, onSubmitExam }: ExamTakingProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  const currentQuestion = session.questions[session.currentQuestionIndex]
  const unansweredCount = session.questions.filter((q) => q.status === 'unanswered' || (q.status === 'flagged' && !q.textAnswer && !q.selectedOptionId)).length
  const flaggedCount = session.questions.filter((q) => q.flagged).length
  const firstFlaggedIndex = session.questions.findIndex((q) => q.flagged)

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 1px)', background: '#07070F' }}>
      {/* Top bar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b px-4 lg:px-6"
        style={{ background: '#0B0B16', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-white/6 lg:hidden">
            {sidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
          </button>
          <span className="text-sm font-medium text-white">{session.courseName}</span>
        </div>

        <ExamTimer timeRemainingSeconds={session.timeRemainingSeconds} />

        <button onClick={() => setShowSubmitModal(true)}
          className="rounded-lg btn-primary px-4 py-1.5 text-sm font-semibold text-white">
          Submit Exam
        </button>
      </div>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Question Grid Sidebar */}
        <div className={`shrink-0 overflow-y-auto border-r p-4 transition-all ${sidebarOpen ? 'w-60' : 'hidden lg:block lg:w-60'}`}
          style={{ background: '#0B0B16', borderColor: 'rgba(255,255,255,0.08)' }}>
          <QuestionGrid questions={session.questions} currentIndex={session.currentQuestionIndex}
            onNavigate={onNavigateQuestion} />
        </div>

        {/* Question Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-2xl px-6 py-8 lg:px-10 lg:py-10">
            {currentQuestion && (
              <QuestionDisplay
                question={currentQuestion}
                totalQuestions={session.totalQuestions}
                onSelectOption={(optionId) => onSelectOption?.(currentQuestion.id, optionId)}
                onTextAnswer={(text) => onTextAnswer?.(currentQuestion.id, text)}
                onToggleFlag={() => onToggleFlag?.(currentQuestion.id)}
                onNext={() => onNavigateQuestion?.(Math.min(session.currentQuestionIndex + 1, session.totalQuestions - 1))}
                onPrev={() => onNavigateQuestion?.(Math.max(session.currentQuestionIndex - 1, 0))}
                hasPrev={session.currentQuestionIndex > 0}
                hasNext={session.currentQuestionIndex < session.totalQuestions - 1}
              />
            )}
          </div>
        </div>
      </div>

      <SubmitModal open={showSubmitModal} unansweredCount={unansweredCount} flaggedCount={flaggedCount}
        onClose={() => setShowSubmitModal(false)}
        onReviewFlagged={() => { setShowSubmitModal(false); if (firstFlaggedIndex >= 0) onNavigateQuestion?.(firstFlaggedIndex) }}
        onSubmit={() => { setShowSubmitModal(false); onSubmitExam?.() }} />
    </div>
  )
}
