'use client'

import { useRouter } from 'next/navigation'
import { ExamResults } from '@/components/exam'
import { sampleResults } from '@/lib/exam-data'

export default function ExamResultsPage() {
  const router = useRouter()

  return (
    <ExamResults
      results={sampleResults}
      onGenerateFocusedExam={() => router.push('/exam')}
      onReviewAnswers={() => router.push('/exam/review')}
      onBackToCourse={() => router.push('/courses/course-1')}
    />
  )
}
