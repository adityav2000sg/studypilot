'use client'

import { useRouter } from 'next/navigation'
import { AnswerReview } from '@/components/exam'
import { reviewQuestions, mistakePatterns, sampleResults } from '@/lib/exam-data'

export default function AnswerReviewPage() {
  const router = useRouter()

  return (
    <AnswerReview
      questions={reviewQuestions}
      mistakePatterns={mistakePatterns}
      courseName={sampleResults.courseName}
      overallScore={sampleResults.overallScore}
      onBackToResults={() => router.push('/exam/results')}
      onMarkUnderstood={(questionId) => {
        // Wire to backend: update mastery level
        console.log('Mark understood:', questionId)
      }}
      onMarkConfused={(questionId) => {
        // Wire to backend: flag for Feynman/supplementary material
        console.log('Mark confused:', questionId)
      }}
    />
  )
}
