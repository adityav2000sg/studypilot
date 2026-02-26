/** Aggregate stats for the quick stats bar */
export interface QuickStats {
  totalExams: number
  currentStreak: number
  overallReadyScore: number | null
}

export interface MasteryBreakdown {
  mastered: number
  improving: number
  weak: number
}

export interface Course {
  id: string
  name: string
  description: string
  examDate: string | null
  examsCount: number
  latestScore: number
  lastStudied: string
  masteryBreakdown: MasteryBreakdown
  materialsCount: number
}

export interface RecentExam {
  id: string
  courseId: string
  courseName: string
  score: number
  questionCount: number
  date: string
  timeTaken: string
}

export interface UnfinishedExam {
  id: string
  courseId: string
  courseName: string
  questionsAnswered: number
  totalQuestions: number
  timeRemaining: string
}

export interface Material {
  id: string
  courseId: string
  fileName: string
  fileType: 'pdf' | 'image' | 'text'
  fileSize: string
  uploadedAt: string
}

export interface TopicPerformance {
  topic: string
  score: number
}

export interface ExamHistoryEntry {
  id: string
  courseId: string
  date: string
  score: number
  questionCount: number
  timeTaken: string
  topicPerformances: TopicPerformance[]
}

export interface TopicMastery {
  id: string
  courseId: string
  name: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
}

export interface DashboardProps {
  quickStats: QuickStats
  courses: Course[]
  recentExams: RecentExam[]
  unfinishedExam: UnfinishedExam | null
  reviewDueCount: number
  onViewCourse?: (courseId: string) => void
  onCreateCourse?: () => void
  onReviewExam?: (examId: string) => void
  onContinueExam?: (examId: string) => void
}

export interface CourseDetailProps {
  course: Course
  materials: Material[]
  examHistory: ExamHistoryEntry[]
  topicMasteries: TopicMastery[]
  onGenerateExam?: () => void
  onReviewExam?: (examId: string) => void
  onUploadMaterials?: (files: File[]) => void
  onDeleteMaterial?: (materialId: string) => void
  onBack?: () => void
}

export interface CreateCourseModalProps {
  open: boolean
  onClose?: () => void
  onSubmit?: (data: { name: string; description: string; examDate: string | null }) => void
  onUploadMaterials?: (files: File[]) => void
  onGenerateFirstExam?: () => void
}
