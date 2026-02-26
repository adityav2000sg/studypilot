import type {
  ReviewSession,
  ReviewCard,
  SessionSummary,
  ReadyScore,
  MasteryTrendPoint,
  CourseTopicGroup,
  TopicDrilldown,
} from '@/components/spaced-repetition/types'

export const reviewSession: ReviewSession = {
  totalDue: 12,
  completed: 7,
  remaining: 5,
  correctCount: 5,
  incorrectCount: 2,
}

export const reviewCards: ReviewCard[] = [
  {
    id: 'rc-1',
    questionId: 'q-hist-23',
    courseId: 'course-1',
    courseName: 'Organic Chemistry',
    topic: 'Stereochemistry',
    masteryLevel: 1,
    questionText: 'What is the relationship between cis-2-butene and trans-2-butene?',
    questionType: 'mcq',
    options: [
      { id: 'a', text: 'Enantiomers' },
      { id: 'b', text: 'Diastereomers' },
      { id: 'c', text: 'Constitutional isomers' },
      { id: 'd', text: 'Identical compounds' },
    ],
    previousWrongAnswer: 'Enantiomers',
    previousWrongDate: '2026-02-15',
    correctAnswer: 'b',
    correctAnswerText: 'Diastereomers',
    explanation:
      'Cis-2-butene and trans-2-butene are diastereomers — they are stereoisomers that are NOT mirror images of each other. They differ in the spatial arrangement around the double bond.',
    currentAnswer: null,
    revealed: false,
  },
  {
    id: 'rc-2',
    questionId: 'q-hist-45',
    courseId: 'course-1',
    courseName: 'Organic Chemistry',
    topic: 'Carbonyl Chemistry',
    masteryLevel: 2,
    questionText: 'Which of the following conditions would favor nucleophilic acyl substitution over nucleophilic addition?',
    questionType: 'mcq',
    options: [
      { id: 'a', text: 'A ketone substrate' },
      { id: 'b', text: 'An ester substrate' },
      { id: 'c', text: 'Low temperature' },
      { id: 'd', text: 'A weak nucleophile' },
    ],
    previousWrongAnswer: 'A ketone substrate',
    previousWrongDate: '2026-02-14',
    correctAnswer: 'b',
    correctAnswerText: 'An ester substrate',
    explanation:
      'Nucleophilic acyl substitution requires a leaving group on the carbonyl carbon. Esters have an -OR leaving group, so the tetrahedral intermediate can collapse by expelling the alkoxide.',
    currentAnswer: null,
    revealed: false,
  },
  {
    id: 'rc-3',
    questionId: 'q-hist-67',
    courseId: 'course-2',
    courseName: 'Derivatives Pricing',
    topic: 'Black-Scholes Model',
    masteryLevel: 1,
    questionText: "In the Black-Scholes formula, what does N(d₁) represent?",
    questionType: 'short-answer',
    options: [],
    previousWrongAnswer: 'The probability that the option expires in the money',
    previousWrongDate: '2026-02-16',
    correctAnswer: null,
    correctAnswerText:
      "N(d₁) represents the delta of the option — the rate of change of the option price with respect to the underlying asset price.",
    explanation:
      "N(d₂) gives the risk-neutral probability of expiring in the money, while N(d₁) gives the option's delta.",
    currentAnswer: null,
    revealed: false,
  },
]

export const sessionSummary: SessionSummary = {
  questionsReviewed: 12,
  correctCount: 9,
  incorrectCount: 3,
  nextReviewCount: 6,
  nextReviewDate: '2026-02-19',
}

export const readyScores: ReadyScore[] = [
  { courseId: 'course-1', courseName: 'Organic Chemistry', score: 72, level: 'looking-good', message: 'Looking good — polish the edges', trend: '+8% from last week' },
  { courseId: 'course-2', courseName: 'Derivatives Pricing', score: 54, level: 'getting-there', message: 'Getting there — focus on weak topics', trend: '+12% from last week' },
  { courseId: 'course-3', courseName: 'Data Structures & Algorithms', score: 88, level: 'ready', message: "You're ready", trend: '+3% from last week' },
  { courseId: 'course-4', courseName: 'Macroeconomics', score: 38, level: 'not-ready', message: 'Not ready — keep practicing', trend: '+5% from last week' },
]

export const masteryTrend: MasteryTrendPoint[] = [
  { date: '2026-01-19', percentage: 32 },
  { date: '2026-01-20', percentage: 33 },
  { date: '2026-01-21', percentage: 34 },
  { date: '2026-01-22', percentage: 36 },
  { date: '2026-01-23', percentage: 35 },
  { date: '2026-01-24', percentage: 37 },
  { date: '2026-01-25', percentage: 38 },
  { date: '2026-01-26', percentage: 40 },
  { date: '2026-01-27', percentage: 42 },
  { date: '2026-01-28', percentage: 41 },
  { date: '2026-01-29', percentage: 43 },
  { date: '2026-01-30', percentage: 45 },
  { date: '2026-01-31', percentage: 44 },
  { date: '2026-02-01', percentage: 46 },
  { date: '2026-02-02', percentage: 48 },
  { date: '2026-02-03', percentage: 50 },
  { date: '2026-02-04', percentage: 49 },
  { date: '2026-02-05', percentage: 51 },
  { date: '2026-02-06', percentage: 53 },
  { date: '2026-02-07', percentage: 55 },
  { date: '2026-02-08', percentage: 54 },
  { date: '2026-02-09', percentage: 56 },
  { date: '2026-02-10', percentage: 58 },
  { date: '2026-02-11', percentage: 60 },
  { date: '2026-02-12', percentage: 61 },
  { date: '2026-02-13', percentage: 63 },
  { date: '2026-02-14', percentage: 62 },
  { date: '2026-02-15', percentage: 65 },
  { date: '2026-02-16', percentage: 66 },
  { date: '2026-02-17', percentage: 68 },
  { date: '2026-02-18', percentage: 68 },
]

export const topicGroups: Record<string, CourseTopicGroup> = {
  'course-1': {
    courseName: 'Organic Chemistry',
    topics: [
      { id: 't-1', name: 'Reaction Mechanisms', masteryLevel: 4, lastReviewed: '2026-02-17', accuracy: 88 },
      { id: 't-2', name: 'Stereochemistry', masteryLevel: 1, lastReviewed: '2026-02-15', accuracy: 52 },
      { id: 't-3', name: 'Spectroscopy', masteryLevel: 3, lastReviewed: '2026-02-16', accuracy: 75 },
      { id: 't-4', name: 'Functional Groups', masteryLevel: 3, lastReviewed: '2026-02-14', accuracy: 72 },
      { id: 't-5', name: 'Nucleophilic Substitution', masteryLevel: 4, lastReviewed: '2026-02-17', accuracy: 85 },
      { id: 't-6', name: 'Elimination Reactions', masteryLevel: 1, lastReviewed: '2026-02-13', accuracy: 48 },
      { id: 't-7', name: 'Carbonyl Chemistry', masteryLevel: 2, lastReviewed: '2026-02-14', accuracy: 58 },
      { id: 't-8', name: 'Aromatic Compounds', masteryLevel: 3, lastReviewed: '2026-02-12', accuracy: 70 },
      { id: 't-9', name: 'Acid-Base Chemistry', masteryLevel: 5, lastReviewed: '2026-02-10', accuracy: 95 },
      { id: 't-10', name: 'Oxidation-Reduction', masteryLevel: 2, lastReviewed: '2026-02-11', accuracy: 55 },
    ],
  },
  'course-2': {
    courseName: 'Derivatives Pricing',
    topics: [
      { id: 't-11', name: 'Black-Scholes Model', masteryLevel: 1, lastReviewed: '2026-02-16', accuracy: 40 },
      { id: 't-12', name: 'Greeks', masteryLevel: 2, lastReviewed: '2026-02-15', accuracy: 55 },
      { id: 't-13', name: 'Put-Call Parity', masteryLevel: 3, lastReviewed: '2026-02-14', accuracy: 72 },
      { id: 't-14', name: 'Binomial Trees', masteryLevel: 2, lastReviewed: '2026-02-13', accuracy: 60 },
      { id: 't-15', name: 'Exotic Options', masteryLevel: 1, lastReviewed: '2026-02-12', accuracy: 35 },
      { id: 't-16', name: 'Volatility Surfaces', masteryLevel: 1, lastReviewed: '2026-02-11', accuracy: 42 },
      { id: 't-17', name: 'Risk-Neutral Pricing', masteryLevel: 3, lastReviewed: '2026-02-16', accuracy: 68 },
    ],
  },
  'course-3': {
    courseName: 'Data Structures & Algorithms',
    topics: [
      { id: 't-18', name: 'Binary Trees', masteryLevel: 5, lastReviewed: '2026-02-15', accuracy: 96 },
      { id: 't-19', name: 'Graph Algorithms', masteryLevel: 4, lastReviewed: '2026-02-14', accuracy: 85 },
      { id: 't-20', name: 'Dynamic Programming', masteryLevel: 3, lastReviewed: '2026-02-16', accuracy: 72 },
      { id: 't-21', name: 'Sorting Algorithms', masteryLevel: 5, lastReviewed: '2026-02-10', accuracy: 98 },
      { id: 't-22', name: 'Hash Tables', masteryLevel: 4, lastReviewed: '2026-02-13', accuracy: 88 },
      { id: 't-23', name: 'Complexity Analysis', masteryLevel: 4, lastReviewed: '2026-02-12', accuracy: 82 },
    ],
  },
  'course-4': {
    courseName: 'Macroeconomics',
    topics: [
      { id: 't-24', name: 'GDP & National Income', masteryLevel: 2, lastReviewed: '2026-02-10', accuracy: 58 },
      { id: 't-25', name: 'Monetary Policy', masteryLevel: 1, lastReviewed: '2026-02-09', accuracy: 40 },
      { id: 't-26', name: 'Fiscal Policy', masteryLevel: 1, lastReviewed: '2026-02-08', accuracy: 38 },
      { id: 't-27', name: 'IS-LM Model', masteryLevel: 1, lastReviewed: '2026-02-07', accuracy: 30 },
      { id: 't-28', name: 'International Trade', masteryLevel: 2, lastReviewed: '2026-02-10', accuracy: 52 },
    ],
  },
}

const drilldownByTopic: Record<string, TopicDrilldown> = {
  't-2': {
    topicId: 't-2',
    topicName: 'Stereochemistry',
    courseName: 'Organic Chemistry',
    masteryLevel: 1,
    totalQuestions: 14,
    accuracy: 52,
    commonMistakes: [
      'Confusing R/S assignments when multiple chiral centers are present',
      'Mixing up enantiomers and diastereomers for geometric isomers',
    ],
    questionHistory: [
      { id: 'qh-1', questionText: 'What is the relationship between cis-2-butene and trans-2-butene?', date: '2026-02-15', wasCorrect: false, yourAnswer: 'Enantiomers', correctAnswer: 'Diastereomers' },
      { id: 'qh-2', questionText: 'Assign R/S configuration to (2R,3S)-2-bromo-3-methylpentane', date: '2026-02-14', wasCorrect: false, yourAnswer: '(2S,3S)', correctAnswer: '(2R,3S)' },
      { id: 'qh-3', questionText: 'How many stereoisomers does 2,3-dibromobutane have?', date: '2026-02-12', wasCorrect: true, yourAnswer: '3', correctAnswer: '3' },
      { id: 'qh-4', questionText: 'Which of the following is a meso compound?', date: '2026-02-10', wasCorrect: true, yourAnswer: '(2R,3S)-tartaric acid', correctAnswer: '(2R,3S)-tartaric acid' },
      { id: 'qh-5', questionText: "What is the major product of E2 elimination of (2R,3R)-2-bromo-3-methylpentane?", date: '2026-02-08', wasCorrect: false, yourAnswer: 'cis isomer', correctAnswer: 'trans isomer' },
    ],
  },
  't-11': {
    topicId: 't-11',
    topicName: 'Black-Scholes Model',
    courseName: 'Derivatives Pricing',
    masteryLevel: 1,
    totalQuestions: 8,
    accuracy: 40,
    commonMistakes: ['Confusing N(d₁) vs N(d₂) interpretations'],
    questionHistory: [
      { id: 'qh-6', questionText: "In the Black-Scholes formula, what does N(d₁) represent?", date: '2026-02-16', wasCorrect: false, yourAnswer: 'Probability of ITM', correctAnswer: 'Option delta' },
    ],
  },
}

export function getTopicDrilldown(topicId: string): TopicDrilldown | null {
  if (drilldownByTopic[topicId]) return drilldownByTopic[topicId]
  // Fallback for topics without full history
  for (const group of Object.values(topicGroups)) {
    const topic = group.topics.find((t) => t.id === topicId)
    if (topic) {
      return {
        topicId: topic.id,
        topicName: topic.name,
        courseName: group.courseName,
        masteryLevel: topic.masteryLevel,
        totalQuestions: 0,
        accuracy: topic.accuracy,
        commonMistakes: [],
        questionHistory: [],
      }
    }
  }
  return null
}
