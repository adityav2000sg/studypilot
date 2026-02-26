export interface CourseContext {
  courseId: string
  courseName: string
  materialsCount: number
  lastExamScore: number | null
  topicCount: number
}

export type QuestionType = 'mcq' | 'short-answer' | 'calculation' | 'long-form'
export type Difficulty = 'easy' | 'medium' | 'hard' | 'adaptive'

export interface ExamConfig {
  questionCount: number
  timeLimitMinutes: number
  questionTypes: QuestionType[]
  difficulty: Difficulty
  focusWeakTopics: boolean
}

export interface McqOption {
  id: string
  text: string
}

export type QuestionStatus = 'unanswered' | 'answered' | 'flagged'

export interface ExamQuestion {
  id: string
  index: number
  type: QuestionType
  text: string
  options: McqOption[]
  selectedOptionId: string | null
  textAnswer: string | null
  flagged: boolean
  status: QuestionStatus
}

export interface ExamSession {
  id: string
  courseId: string
  courseName: string
  totalQuestions: number
  timeLimitMinutes: number
  timeRemainingSeconds: number
  currentQuestionIndex: number
  questions: ExamQuestion[]
}

export interface TopicScore {
  topic: string
  score: number
  questionCount: number
  avgTimeSeconds: number
}

export interface WeakAreaCallout {
  topic: string
  score: number
  note: string
}

export interface MistakePattern {
  id: string
  pattern: string
  frequency: string
  affectedTopics: string[]
}

export interface ExamResults {
  examId: string
  courseId: string
  courseName: string
  overallScore: number
  correctCount: number
  totalQuestions: number
  timeTaken: string
  difficulty: Difficulty
  topicScores: TopicScore[]
  weakAreaCallouts: WeakAreaCallout[]
  mistakePatterns: MistakePattern[]
}

export interface ReviewQuestion {
  id: string
  index: number
  type: QuestionType
  text: string
  options: McqOption[]
  selectedOptionId: string | null
  correctOptionId: string | null
  textAnswer?: string | null
  correctTextAnswer?: string | null
  isCorrect: boolean
  topic: string
  explanation: string
  mistakeNote: string | null
  mistakePatternId: string | null
}

export interface ExamConfigProps {
  courseContext: CourseContext
  config: ExamConfig
  onConfigChange?: (config: ExamConfig) => void
  onStartExam?: (config: ExamConfig) => void
  onBack?: () => void
}

export interface ExamTakingProps {
  session: ExamSession
  onSelectOption?: (questionId: string, optionId: string) => void
  onTextAnswer?: (questionId: string, text: string) => void
  onNavigateQuestion?: (index: number) => void
  onToggleFlag?: (questionId: string) => void
  onSubmitExam?: () => void
}

export interface ExamResultsProps {
  results: ExamResults
  onGenerateFocusedExam?: () => void
  onReviewAnswers?: () => void
  onBackToCourse?: () => void
}

export interface AnswerReviewProps {
  questions: ReviewQuestion[]
  mistakePatterns: MistakePattern[]
  courseName: string
  overallScore: number
  onMarkUnderstood?: (questionId: string) => void
  onMarkConfused?: (questionId: string) => void
  onBackToResults?: () => void
}
