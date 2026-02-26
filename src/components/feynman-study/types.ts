/** A concept suggested for Feynman explanation */
export interface FeynmanSuggestion {
  id: string
  topicId: string
  topicName: string
  courseName: string
  courseId: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
  reason: string
}

/** The active Feynman challenge prompt */
export interface FeynmanPrompt {
  topicId: string
  topicName: string
  courseName: string
  instruction: string
  masteryLevel: 1 | 2 | 3 | 4 | 5
}

/** Feedback category */
export type FeedbackCategory = 'correct' | 'missed' | 'wrong'

/** A single piece of evaluation feedback */
export interface FeedbackItem {
  id: string
  category: FeedbackCategory
  text: string
}

/** A suggested material to re-read */
export interface SuggestedReread {
  id: string
  materialId: string
  fileName: string
  section: string
  relevance: string
}

/** AI evaluation of a student's explanation */
export interface FeynmanEvaluation {
  topicId: string
  topicName: string
  courseName: string
  clarityScore: number
  studentExplanation: string
  feedback: FeedbackItem[]
  suggestedRereads: SuggestedReread[]
}

/** A single attempt score for comparison */
export interface AttemptScore {
  attempt: number
  clarityScore: number
  date: string
}

/** Before-and-after comparison across attempts */
export interface AttemptComparison {
  topicName: string
  attempts: AttemptScore[]
  masteryBumped: boolean
  newMasteryLevel: number
}

/** Activity type in the study plan */
export type PlanActivityType = 'exam' | 'review' | 'feynman' | 'reading'

/** A single activity within a day's plan */
export interface PlanActivity {
  id: string
  type: PlanActivityType
  title: string
  description: string
  estimatedMinutes: number
  completed: boolean
}

/** A single day in the study plan calendar */
export interface WeekDay {
  date: string
  dayLabel: string
  topicFocus: string
  totalMinutes: number
  isToday: boolean
  completed: boolean
  activities: PlanActivity[]
}

/** Study plan setup configuration */
export interface StudyPlanSetup {
  courseId: string
  courseName: string
  examDate: string
  dailyHours: number
  prioritizeTopics: string[]
  skipTopics: string[]
}

/** The Ready Score countdown header */
export interface StudyPlanHeader {
  courseId: string
  courseName: string
  examDate: string
  daysRemaining: number
  currentReadyScore: number
  projectedScore: number
  lastUpdated: string
}

/** Props for the Feynman concept selection view */
export interface FeynmanSelectionProps {
  suggestions: FeynmanSuggestion[]
  onSelectConcept?: (topicId: string) => void
  onSearch?: (query: string) => void
}

/** Props for the Feynman explain + evaluate view */
export interface FeynmanSessionProps {
  prompt?: FeynmanPrompt | null
  evaluation?: FeynmanEvaluation | null
  comparison?: AttemptComparison | null
  onSubmitExplanation?: (text: string) => void
  onTryAgain?: () => void
  onBack?: () => void
}

/** Props for the Study Planner view */
export interface StudyPlannerProps {
  header: StudyPlanHeader
  weekDays: WeekDay[]
  onToggleActivity?: (activityId: string) => void
  onStartActivity?: (activityId: string, type: PlanActivityType) => void
  onSetupPlan?: () => void
}
