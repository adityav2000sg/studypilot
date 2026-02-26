import type {
  FeynmanSuggestion,
  FeynmanPrompt,
  FeynmanEvaluation,
  AttemptComparison,
  StudyPlanHeader,
  WeekDay,
} from '@/components/feynman-study/types'

export const feynmanSuggestions: FeynmanSuggestion[] = [
  { id: 'fs-1', topicId: 't-11', topicName: 'Black-Scholes Model', courseName: 'Derivatives Pricing', courseId: 'course-2', masteryLevel: 1, reason: 'Scored 40% on last exam' },
  { id: 'fs-2', topicId: 't-2', topicName: 'Stereochemistry', courseName: 'Organic Chemistry', courseId: 'course-1', masteryLevel: 1, reason: '3 wrong answers in last review session' },
  { id: 'fs-3', topicId: 't-27', topicName: 'IS-LM Model', courseName: 'Macroeconomics', courseId: 'course-4', masteryLevel: 1, reason: 'Scored 30% accuracy overall' },
  { id: 'fs-4', topicId: 't-15', topicName: 'Exotic Options', courseName: 'Derivatives Pricing', courseId: 'course-2', masteryLevel: 1, reason: 'Never explained — low mastery' },
  { id: 'fs-5', topicId: 't-7', topicName: 'Carbonyl Chemistry', courseName: 'Organic Chemistry', courseId: 'course-1', masteryLevel: 2, reason: 'Confused nucleophilic addition vs. substitution' },
]

const promptsByTopic: Record<string, FeynmanPrompt> = {
  't-11': {
    topicId: 't-11',
    topicName: 'Black-Scholes Model',
    courseName: 'Derivatives Pricing',
    instruction: "Explain the Black-Scholes model in your own words. Pretend you're teaching a friend who has never studied finance.",
    masteryLevel: 1,
  },
  't-2': {
    topicId: 't-2',
    topicName: 'Stereochemistry',
    courseName: 'Organic Chemistry',
    instruction: "Explain stereoisomers in your own words. What's the difference between enantiomers and diastereomers?",
    masteryLevel: 1,
  },
  't-27': {
    topicId: 't-27',
    topicName: 'IS-LM Model',
    courseName: 'Macroeconomics',
    instruction: "Explain the IS-LM model in your own words. How do fiscal and monetary policy affect output and interest rates?",
    masteryLevel: 1,
  },
  't-15': {
    topicId: 't-15',
    topicName: 'Exotic Options',
    courseName: 'Derivatives Pricing',
    instruction: "Explain exotic options in your own words. How do they differ from vanilla call and put options?",
    masteryLevel: 1,
  },
  't-7': {
    topicId: 't-7',
    topicName: 'Carbonyl Chemistry',
    courseName: 'Organic Chemistry',
    instruction: "Explain the difference between nucleophilic addition and nucleophilic acyl substitution in your own words.",
    masteryLevel: 2,
  },
}

export function getFeynmanPrompt(topicId: string): FeynmanPrompt | null {
  return promptsByTopic[topicId] ?? null
}

export const feynmanEvaluation: FeynmanEvaluation = {
  topicId: 't-11',
  topicName: 'Black-Scholes Model',
  courseName: 'Derivatives Pricing',
  clarityScore: 65,
  studentExplanation: "The Black-Scholes model is a formula used to calculate the price of stock options. It takes into account the current stock price, the strike price, time until expiration, and volatility. Basically, it tells you what an option should be worth given these inputs. Higher volatility means the option is worth more because there's more chance of the stock moving in your favor.",
  feedback: [
    { id: 'fb-1', category: 'correct', text: 'You correctly identified the key inputs: current stock price, strike price, time to expiration, and volatility.' },
    { id: 'fb-2', category: 'missed', text: "You didn't mention the risk-free interest rate, which is the fifth key input to the model." },
    { id: 'fb-3', category: 'missed', text: "No mention of the no-arbitrage assumption — fundamental to how it derives the option price." },
    { id: 'fb-4', category: 'wrong', text: "You implied the model works for all options — Black-Scholes is specifically for European-style options only. American options require different models." },
  ],
  suggestedRereads: [
    { id: 'sr-1', materialId: 'mat-deriv-3', fileName: 'Lecture 5 — Black-Scholes Derivation.pdf', section: 'Pages 3-7: Model Assumptions', relevance: 'Covers the five assumptions including no-arbitrage' },
  ],
}

export const attemptComparison: AttemptComparison = {
  topicName: 'Black-Scholes Model',
  attempts: [
    { attempt: 1, clarityScore: 65, date: '2026-02-18' },
    { attempt: 2, clarityScore: 89, date: '2026-02-18' },
  ],
  masteryBumped: true,
  newMasteryLevel: 2,
}

export const studyPlanHeader: StudyPlanHeader = {
  courseId: 'course-2',
  courseName: 'Derivatives Pricing',
  examDate: '2026-05-08',
  daysRemaining: 79,
  currentReadyScore: 54,
  projectedScore: 81,
  lastUpdated: '2026-02-18',
}

export const weekDays: WeekDay[] = [
  {
    date: '2026-02-18',
    dayLabel: 'Tuesday',
    topicFocus: 'Black-Scholes Model + Greeks',
    totalMinutes: 110,
    isToday: true,
    completed: false,
    activities: [
      { id: 'act-1', type: 'exam', title: 'Practice exam: 15 questions', description: 'Focus on Black-Scholes and Greeks', estimatedMinutes: 25, completed: false },
      { id: 'act-2', type: 'review', title: 'Spaced repetition: 8 questions due', description: 'Mixed topics from previous sessions', estimatedMinutes: 10, completed: true },
      { id: 'act-3', type: 'feynman', title: 'Explain: Put-Call Parity', description: 'Test your understanding of this core concept', estimatedMinutes: 10, completed: false },
      { id: 'act-4', type: 'reading', title: 'Review: Lecture 5-6 slides', description: 'Focus on sections covering model assumptions', estimatedMinutes: 20, completed: false },
    ],
  },
  {
    date: '2026-02-19',
    dayLabel: 'Wednesday',
    topicFocus: 'Binomial Trees + Risk-Neutral Pricing',
    totalMinutes: 105,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-5', type: 'exam', title: 'Practice exam: 12 questions', description: 'Focus on Binomial Trees', estimatedMinutes: 20, completed: false },
      { id: 'act-6', type: 'review', title: 'Spaced repetition: 6 questions due', description: "Black-Scholes questions from today's session", estimatedMinutes: 8, completed: false },
      { id: 'act-7', type: 'feynman', title: 'Explain: Risk-Neutral Valuation', description: 'Why can we assume investors are risk-neutral for pricing?', estimatedMinutes: 10, completed: false },
      { id: 'act-8', type: 'reading', title: 'Review: Chapter 12 — Binomial Models', description: 'Pages 5-15: One-step and multi-step trees', estimatedMinutes: 25, completed: false },
    ],
  },
  {
    date: '2026-02-20',
    dayLabel: 'Thursday',
    topicFocus: 'Exotic Options + Volatility Surfaces',
    totalMinutes: 120,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-9', type: 'exam', title: 'Practice exam: 15 questions', description: 'Focus on Exotic Options and Vol Surfaces', estimatedMinutes: 30, completed: false },
      { id: 'act-10', type: 'review', title: 'Spaced repetition: 10 questions due', description: 'Mixed: Greeks + Binomial Trees', estimatedMinutes: 12, completed: false },
      { id: 'act-11', type: 'reading', title: 'Review: Lecture 8 — Exotic Options', description: 'Barrier options, Asian options, lookbacks', estimatedMinutes: 30, completed: false },
    ],
  },
  {
    date: '2026-02-21',
    dayLabel: 'Friday',
    topicFocus: 'Put-Call Parity + Greeks Deep Dive',
    totalMinutes: 95,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-12', type: 'exam', title: 'Practice exam: 10 questions', description: 'Put-Call Parity focused', estimatedMinutes: 18, completed: false },
      { id: 'act-13', type: 'feynman', title: 'Explain: Delta Hedging', description: 'How does a market maker use delta to hedge?', estimatedMinutes: 10, completed: false },
      { id: 'act-14', type: 'review', title: 'Spaced repetition: 5 questions due', description: 'Exotic options from yesterday', estimatedMinutes: 7, completed: false },
      { id: 'act-15', type: 'reading', title: 'Review: Greeks cheat sheet', description: 'Re-read summary of all five Greeks', estimatedMinutes: 15, completed: false },
    ],
  },
  {
    date: '2026-02-22',
    dayLabel: 'Saturday',
    topicFocus: 'Weak Topic Review',
    totalMinutes: 130,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-16', type: 'exam', title: 'Practice exam: 20 questions', description: 'Mixed difficulty, weak topic focus ON', estimatedMinutes: 40, completed: false },
      { id: 'act-17', type: 'review', title: 'Spaced repetition: 12 questions due', description: 'All topics — weekly consolidation', estimatedMinutes: 15, completed: false },
      { id: 'act-18', type: 'feynman', title: 'Explain: Volatility Smile', description: 'Why does implied vol vary across strikes?', estimatedMinutes: 10, completed: false },
      { id: 'act-19', type: 'reading', title: 'Review: Past exam 2024', description: 'Work through questions you got wrong last time', estimatedMinutes: 25, completed: false },
    ],
  },
  {
    date: '2026-02-23',
    dayLabel: 'Sunday',
    topicFocus: 'Rest & Light Review',
    totalMinutes: 40,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-20', type: 'review', title: 'Spaced repetition: 7 questions due', description: 'Keep the streak alive — light review only', estimatedMinutes: 10, completed: false },
      { id: 'act-21', type: 'reading', title: 'Skim: Lecture 1-4 slides', description: 'Quick refresher on foundational concepts', estimatedMinutes: 20, completed: false },
    ],
  },
  {
    date: '2026-02-24',
    dayLabel: 'Monday',
    topicFocus: 'Black-Scholes Deep Dive + Mock Prep',
    totalMinutes: 115,
    isToday: false,
    completed: false,
    activities: [
      { id: 'act-22', type: 'exam', title: 'Practice exam: 15 questions', description: 'Black-Scholes + Greeks — timed conditions', estimatedMinutes: 30, completed: false },
      { id: 'act-23', type: 'review', title: 'Spaced repetition: 9 questions due', description: 'Volatility + Exotic Options', estimatedMinutes: 12, completed: false },
      { id: 'act-24', type: 'feynman', title: 'Explain: Black-Scholes Assumptions', description: 'Can you list and explain all five assumptions?', estimatedMinutes: 10, completed: false },
      { id: 'act-25', type: 'reading', title: 'Review: Lecture 5 — Derivation', description: 'Focus on the step-by-step derivation', estimatedMinutes: 20, completed: false },
    ],
  },
]
