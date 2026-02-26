'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ExamTaking } from '@/components/exam'
import { sampleSession } from '@/lib/exam-data'
import type { ExamSession } from '@/components/exam/types'

export default function ExamTakingPage() {
  const router = useRouter()
  const [session, setSession] = useState<ExamSession>({ ...sampleSession, currentQuestionIndex: 0 })

  function handleSelectOption(questionId: string, optionId: string) {
    setSession((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId
          ? { ...q, selectedOptionId: optionId, status: 'answered' as const }
          : q
      ),
    }))
  }

  function handleTextAnswer(questionId: string, text: string) {
    setSession((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId
          ? { ...q, textAnswer: text, status: text.trim() ? 'answered' as const : 'unanswered' as const }
          : q
      ),
    }))
  }

  function handleNavigateQuestion(index: number) {
    setSession((prev) => ({ ...prev, currentQuestionIndex: index }))
  }

  function handleToggleFlag(questionId: string) {
    setSession((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === questionId
          ? { ...q, flagged: !q.flagged, status: (!q.flagged && q.status === 'unanswered') ? 'flagged' as const : q.status }
          : q
      ),
    }))
  }

  return (
    <ExamTaking
      session={session}
      onSelectOption={handleSelectOption}
      onTextAnswer={handleTextAnswer}
      onNavigateQuestion={handleNavigateQuestion}
      onToggleFlag={handleToggleFlag}
      onSubmitExam={() => router.push('/exam/results')}
    />
  )
}
