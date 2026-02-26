'use client'

import { useState } from 'react'
import type { DashboardProps } from './types'
import { QuickStatsBar } from './QuickStatsBar'
import { CourseCard } from './CourseCard'
import { CreateCourseCard } from './CreateCourseCard'
import { ActivityFeed } from './ActivityFeed'
import { EmptyState } from './EmptyState'
import { CreateCourseModal } from './CreateCourseModal'

export function Dashboard({
  quickStats, courses, recentExams, unfinishedExam, reviewDueCount,
  onViewCourse, onCreateCourse, onReviewExam, onContinueExam,
}: DashboardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const isEmpty = courses.length === 0

  const handleCreateCourse = () => {
    setModalOpen(true)
    onCreateCourse?.()
  }

  if (isEmpty) {
    return (
      <div className="p-6 lg:p-10" style={{ background: 'var(--bg)', minHeight: '100%' }}>
        <EmptyState onCreateCourse={handleCreateCourse} />
        <CreateCourseModal open={modalOpen} onClose={() => setModalOpen(false)}
          onGenerateFirstExam={() => { setModalOpen(false) }} />
      </div>
    )
  }

  return (
    <div className="min-h-full p-6 lg:p-10" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-2xl font-bold"
            style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
          >
            Dashboard
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--fg-muted)' }}>
            Welcome back. Here&apos;s where you stand.
          </p>
        </div>

        {/* Quick Stats */}
        <QuickStatsBar stats={quickStats} />

        {/* Main content: grid + sidebar */}
        <div className="mt-8 flex flex-col gap-8 xl:flex-row">
          {/* Course Cards Grid */}
          <div className="flex-1">
            <h2
              className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em]"
              style={{ color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}
            >
              Your Courses
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} onView={() => onViewCourse?.(course.id)} />
              ))}
              <CreateCourseCard onCreateCourse={handleCreateCourse} />
            </div>
          </div>

          {/* Activity Feed Sidebar */}
          <div className="w-full xl:w-80 xl:shrink-0">
            <h2
              className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em]"
              style={{ color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}
            >
              Activity
            </h2>
            <ActivityFeed
              recentExams={recentExams}
              unfinishedExam={unfinishedExam}
              reviewDueCount={reviewDueCount}
              onReviewExam={onReviewExam}
              onContinueExam={onContinueExam}
            />
          </div>
        </div>
      </div>

      <CreateCourseModal open={modalOpen} onClose={() => setModalOpen(false)}
        onGenerateFirstExam={() => { setModalOpen(false) }} />
    </div>
  )
}
