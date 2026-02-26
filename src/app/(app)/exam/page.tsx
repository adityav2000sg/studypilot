'use client'

import { useRouter } from 'next/navigation'
import { ExamConfig } from '@/components/exam'
import { courseContext, defaultExamConfig } from '@/lib/exam-data'
import type { ExamConfig as ExamConfigType } from '@/components/exam/types'

export default function ExamConfigPage() {
  const router = useRouter()

  return (
    <ExamConfig
      courseContext={courseContext}
      config={defaultExamConfig}
      onStartExam={(_config: ExamConfigType) => router.push('/exam/take')}
      onBack={() => router.push('/courses/course-1')}
    />
  )
}
