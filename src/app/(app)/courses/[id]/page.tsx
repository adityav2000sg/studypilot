'use client'

import { useRouter } from 'next/navigation'
import { CourseDetail } from '@/components/dashboard'
import { courses, materials, examHistory, topicMasteries } from '@/lib/dashboard-data'

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const course = courses.find((c) => c.id === params.id) ?? courses[0]

  return (
    <CourseDetail
      course={course}
      materials={materials.filter((m) => m.courseId === course.id)}
      examHistory={examHistory.filter((e) => e.courseId === course.id)}
      topicMasteries={topicMasteries.filter((t) => t.courseId === course.id)}
      onGenerateExam={() => router.push('/exam')}
      onReviewExam={(examId) => router.push(`/review?examId=${examId}`)}
      onBack={() => router.push('/dashboard')}
    />
  )
}
