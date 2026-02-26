'use client'

import { useRouter } from 'next/navigation'
import { Dashboard } from '@/components/dashboard'
import { quickStats, courses, recentExams, unfinishedExam, reviewDueCount } from '@/lib/dashboard-data'

export default function DashboardPage() {
  const router = useRouter()

  return (
    <Dashboard
      quickStats={quickStats}
      courses={courses}
      recentExams={recentExams}
      unfinishedExam={unfinishedExam}
      reviewDueCount={reviewDueCount}
      onViewCourse={(courseId) => router.push(`/courses/${courseId}`)}
      onReviewExam={(examId) => router.push(`/review?examId=${examId}`)}
      onContinueExam={(examId) => router.push(`/exam?examId=${examId}`)}
    />
  )
}
