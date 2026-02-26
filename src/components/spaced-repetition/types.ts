/** Current review session state */
export interface ReviewSession {
  totalDue: number
  completed: number
  remaining: number
  correctCount: number
  incorrectCount: number
}

/** An MCQ option for a review card */
export interface ReviewOption {
  id: string
  text: string
}

/** A single review card in the daily queue */
export interface ReviewCard {
  id: string
  questionId: string
  courseId: string
  courseName: string
  topic: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
  questionText: string
  questionType: 'mcq' | 'short-answer'
  options: ReviewOption[]
  previousWrongAnswer: string
  previousWrongDate: string
  correctAnswer: string | null
  correctAnswerText: string
  explanation: string
  currentAnswer: string | null
  revealed: boolean
}

/** Confidence level after answering a review question */
export type ConfidenceLevel = 'easy' | 'good' | 'hard' | 'guessed'

/** End-of-session summary */
export interface SessionSummary {
  questionsReviewed: number
  correctCount: number
  incorrectCount: number
  nextReviewCount: number
  nextReviewDate: string
}

/** Readiness level for Ready Score display */
export type ReadinessLevel = 'not-ready' | 'getting-there' | 'looking-good' | 'ready'

/** Per-course Ready Score */
export interface ReadyScore {
  courseId: string
  courseName: string
  score: number
  level: ReadinessLevel
  message: string
  trend: string
}

/** A daily data point for the mastery trend chart */
export interface MasteryTrendPoint {
  date: string
  percentage: number
}

/** A topic tile in the mastery grid */
export interface TopicTile {
  id: string
  name: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
  lastReviewed: string
  accuracy: number
}

/** A course group in the mastery grid */
export interface CourseTopicGroup {
  courseName: string
  topics: TopicTile[]
}

/** A historical question attempt in topic drilldown */
export interface QuestionHistoryEntry {
  id: string
  questionText: string
  date: string
  wasCorrect: boolean
  yourAnswer: string | null
  correctAnswer: string | null
}

/** Topic drilldown detail */
export interface TopicDrilldown {
  topicId: string
  topicName: string
  courseName: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
  totalQuestions: number
  accuracy: number
  commonMistakes: string[]
  questionHistory: QuestionHistoryEntry[]
}

/** Props for the Daily Review Queue view */
export interface DailyReviewProps {
  session: ReviewSession
  cards: ReviewCard[]
  onSelectOption?: (cardId: string, optionId: string) => void
  onTextAnswer?: (cardId: string, text: string) => void
  onReveal?: (cardId: string) => void
  onConfidence?: (cardId: string, confidence: ConfidenceLevel) => void
  onFinishSession?: () => void
}

/** Props for the Mastery Dashboard view */
export interface MasteryDashboardProps {
  readyScores: ReadyScore[]
  masteryTrend: MasteryTrendPoint[]
  topicGroups: Record<string, CourseTopicGroup>
  onTopicClick?: (topicId: string) => void
  onPracticeTopic?: (topicId: string) => void
  onDrilldownClose?: () => void
}

/** Props for the Topic Drilldown panel */
export interface TopicDrilldownProps {
  drilldown: TopicDrilldown
  onClose?: () => void
  onPracticeTopic?: () => void
}
