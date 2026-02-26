import type { QuickStats, Course, RecentExam, UnfinishedExam, Material, ExamHistoryEntry, TopicMastery } from '@/components/dashboard/types'

export const quickStats: QuickStats = {
  totalExams: 47,
  currentStreak: 12,
  overallReadyScore: null,
}

export const courses: Course[] = [
  {
    id: 'course-1',
    name: 'Organic Chemistry',
    description: 'OChem 201 — Fall semester. Covers reaction mechanisms, stereochemistry, and spectroscopy.',
    examDate: '2026-04-22',
    examsCount: 18,
    latestScore: 81,
    lastStudied: '2026-02-17',
    masteryBreakdown: { mastered: 0.45, improving: 0.35, weak: 0.2 },
    materialsCount: 7,
  },
  {
    id: 'course-2',
    name: 'Derivatives Pricing',
    description: 'FIN 540 — Quantitative finance elective. Black-Scholes, Greeks, exotic options.',
    examDate: '2026-05-08',
    examsCount: 14,
    latestScore: 68,
    lastStudied: '2026-02-16',
    masteryBreakdown: { mastered: 0.25, improving: 0.4, weak: 0.35 },
    materialsCount: 5,
  },
  {
    id: 'course-3',
    name: 'Data Structures & Algorithms',
    description: 'CS 301 — Trees, graphs, dynamic programming, and complexity analysis.',
    examDate: null,
    examsCount: 11,
    latestScore: 92,
    lastStudied: '2026-02-15',
    masteryBreakdown: { mastered: 0.7, improving: 0.2, weak: 0.1 },
    materialsCount: 4,
  },
  {
    id: 'course-4',
    name: 'Macroeconomics',
    description: '',
    examDate: '2026-04-30',
    examsCount: 4,
    latestScore: 55,
    lastStudied: '2026-02-10',
    masteryBreakdown: { mastered: 0.1, improving: 0.3, weak: 0.6 },
    materialsCount: 2,
  },
]

export const recentExams: RecentExam[] = [
  { id: 'exam-47', courseId: 'course-1', courseName: 'Organic Chemistry', score: 81, questionCount: 20, date: '2026-02-17', timeTaken: '34 min' },
  { id: 'exam-46', courseId: 'course-2', courseName: 'Derivatives Pricing', score: 68, questionCount: 15, date: '2026-02-16', timeTaken: '42 min' },
  { id: 'exam-45', courseId: 'course-3', courseName: 'Data Structures & Algorithms', score: 92, questionCount: 25, date: '2026-02-15', timeTaken: '28 min' },
  { id: 'exam-44', courseId: 'course-1', courseName: 'Organic Chemistry', score: 76, questionCount: 20, date: '2026-02-14', timeTaken: '38 min' },
]

export const unfinishedExam: UnfinishedExam = {
  id: 'exam-in-progress',
  courseId: 'course-2',
  courseName: 'Derivatives Pricing',
  questionsAnswered: 8,
  totalQuestions: 15,
  timeRemaining: '18 min',
}

export const reviewDueCount = 23

export const materials: Material[] = [
  { id: 'mat-1', courseId: 'course-1', fileName: 'Lecture 1-4 Slides.pdf', fileType: 'pdf', fileSize: '4.2 MB', uploadedAt: '2026-01-15' },
  { id: 'mat-2', courseId: 'course-1', fileName: 'Midterm 2024 Past Paper.pdf', fileType: 'pdf', fileSize: '1.8 MB', uploadedAt: '2026-01-15' },
  { id: 'mat-3', courseId: 'course-1', fileName: 'Lecture 5-8 Slides.pdf', fileType: 'pdf', fileSize: '5.1 MB', uploadedAt: '2026-01-22' },
  { id: 'mat-4', courseId: 'course-1', fileName: 'Chapter 12-14 Textbook Excerpts.pdf', fileType: 'pdf', fileSize: '8.7 MB', uploadedAt: '2026-01-28' },
  { id: 'mat-5', courseId: 'course-1', fileName: 'Handwritten Notes — Stereochemistry.pdf', fileType: 'pdf', fileSize: '2.3 MB', uploadedAt: '2026-02-02' },
  { id: 'mat-6', courseId: 'course-1', fileName: 'Final 2023 Past Paper.pdf', fileType: 'pdf', fileSize: '1.5 MB', uploadedAt: '2026-02-05' },
  { id: 'mat-7', courseId: 'course-1', fileName: 'Lecture 9-12 Slides.pdf', fileType: 'pdf', fileSize: '6.0 MB', uploadedAt: '2026-02-10' },
]

export const examHistory: ExamHistoryEntry[] = [
  { id: 'exam-47', courseId: 'course-1', date: '2026-02-17', score: 81, questionCount: 20, timeTaken: '34 min',
    topicPerformances: [{ topic: 'Reaction Mechanisms', score: 90 }, { topic: 'Stereochemistry', score: 70 }, { topic: 'Spectroscopy', score: 85 }, { topic: 'Functional Groups', score: 75 }] },
  { id: 'exam-44', courseId: 'course-1', date: '2026-02-14', score: 76, questionCount: 20, timeTaken: '38 min',
    topicPerformances: [{ topic: 'Reaction Mechanisms', score: 85 }, { topic: 'Stereochemistry', score: 55 }, { topic: 'Spectroscopy', score: 80 }, { topic: 'Functional Groups', score: 80 }] },
  { id: 'exam-40', courseId: 'course-1', date: '2026-02-10', score: 72, questionCount: 15, timeTaken: '30 min',
    topicPerformances: [{ topic: 'Reaction Mechanisms', score: 80 }, { topic: 'Stereochemistry', score: 50 }, { topic: 'Spectroscopy', score: 75 }, { topic: 'Functional Groups', score: 85 }] },
  { id: 'exam-35', courseId: 'course-1', date: '2026-02-05', score: 65, questionCount: 20, timeTaken: '41 min',
    topicPerformances: [{ topic: 'Reaction Mechanisms', score: 70 }, { topic: 'Stereochemistry', score: 45 }, { topic: 'Spectroscopy', score: 70 }, { topic: 'Functional Groups', score: 75 }] },
  { id: 'exam-30', courseId: 'course-1', date: '2026-01-30', score: 58, questionCount: 15, timeTaken: '35 min',
    topicPerformances: [{ topic: 'Reaction Mechanisms', score: 60 }, { topic: 'Stereochemistry', score: 40 }, { topic: 'Spectroscopy', score: 65 }, { topic: 'Functional Groups', score: 65 }] },
]

export const topicMasteries: TopicMastery[] = [
  { id: 'topic-1', courseId: 'course-1', name: 'Reaction Mechanisms', masteryLevel: 4 },
  { id: 'topic-2', courseId: 'course-1', name: 'Stereochemistry', masteryLevel: 2 },
  { id: 'topic-3', courseId: 'course-1', name: 'Spectroscopy', masteryLevel: 3 },
  { id: 'topic-4', courseId: 'course-1', name: 'Functional Groups', masteryLevel: 3 },
  { id: 'topic-5', courseId: 'course-1', name: 'Nucleophilic Substitution', masteryLevel: 4 },
  { id: 'topic-6', courseId: 'course-1', name: 'Elimination Reactions', masteryLevel: 2 },
  { id: 'topic-7', courseId: 'course-1', name: 'Carbonyl Chemistry', masteryLevel: 1 },
  { id: 'topic-8', courseId: 'course-1', name: 'Aromatic Compounds', masteryLevel: 3 },
  { id: 'topic-9', courseId: 'course-1', name: 'Acid-Base Chemistry', masteryLevel: 5 },
  { id: 'topic-10', courseId: 'course-1', name: 'Oxidation-Reduction', masteryLevel: 2 },
]
