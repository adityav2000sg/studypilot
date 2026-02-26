import type {
  HeroContent,
  HowItWorksStep,
  LearningScienceMethod,
  Feature,
  PricingTier,
  FaqItem,
  Testimonial,
  StickyNav,
  OnboardingStep,
} from '@/components/landing-onboarding/types'

export const heroContent: HeroContent = {
  headline: 'Upload your course materials. Get unlimited practice exams. Actually pass.',
  subheadline:
    'StudyPilot is the AI-powered exam engine that generates realistic practice tests from your actual lecture slides, notes, and textbooks — backed by learning science that makes every study session count.',
  primaryCta: 'Get Started Free',
  secondaryCta: 'See How It Works',
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Upload Your Materials',
    description:
      'Drop in your lecture slides, past exams, textbook chapters, or handwritten notes. StudyPilot reads and understands your course content.',
    icon: 'upload',
  },
  {
    step: 2,
    title: 'Generate Practice Exams',
    description:
      'Choose your question count, time limit, and question types. The AI creates a realistic exam calibrated to your course\'s actual difficulty.',
    icon: 'sparkles',
  },
  {
    step: 3,
    title: 'Learn What You Don\'t Know',
    description:
      'Get instant grading with worked explanations, see your weak topics highlighted, and generate targeted exams that focus on what needs work.',
    icon: 'target',
  },
]

export const learningScienceMethods: LearningScienceMethod[] = [
  {
    name: 'Active Recall',
    description:
      'Practice testing is the #1 proven study method. Every exam forces retrieval from memory rather than passive re-reading.',
    icon: 'brain',
  },
  {
    name: 'Spaced Repetition',
    description:
      'Questions you got wrong resurface at scientifically optimal intervals — ensuring long-term retention, not just cramming.',
    icon: 'clock',
  },
  {
    name: 'Leitner System',
    description:
      'Every topic gets a mastery level. Weak concepts are reviewed frequently, mastered ones less often. A visual dashboard shows exactly where you stand.',
    icon: 'layers',
  },
  {
    name: 'Interleaving',
    description:
      'Exams mix questions across topics, forcing your brain to identify which method to use — just like a real exam.',
    icon: 'shuffle',
  },
  {
    name: 'Feynman Technique',
    description:
      'Explain concepts in your own words. The AI evaluates your understanding and identifies gaps you didn\'t know you had.',
    icon: 'message-circle',
  },
  {
    name: 'Elaborative Interrogation',
    description:
      'For wrong answers, the AI asks why you chose your answer and what would change under different conditions — building real understanding.',
    icon: 'help-circle',
  },
]

export const features: Feature[] = [
  {
    title: 'Unlimited Practice Exams',
    description:
      'Never run out of practice material. Generate as many unique exams as you need from your uploaded course content, each one different from the last.',
    visual: 'exam-grid',
  },
  {
    title: 'Adaptive Difficulty',
    description:
      'The AI tracks your performance and adjusts question difficulty to match your level. As you improve, the exams get harder — keeping you in the optimal learning zone.',
    visual: 'difficulty-curve',
  },
  {
    title: 'Mistake Pattern Recognition',
    description:
      'StudyPilot identifies recurring errors across your exams. It knows the difference between a conceptual misunderstanding and a calculation slip under time pressure.',
    visual: 'pattern-analysis',
  },
  {
    title: 'Ready Score Predictor',
    description:
      'Know exactly where you stand before exam day. Your Ready Score estimates your real exam performance based on your complete practice history.',
    visual: 'ready-score-gauge',
  },
]

export const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Try StudyPilot with no commitment',
    cta: 'Get Started',
    highlighted: false,
    features: [
      { text: '3 practice exams total', included: true },
      { text: '1 course', included: true },
      { text: 'MCQ questions only', included: true },
      { text: 'Basic grading & explanations', included: true },
      { text: 'Spaced repetition', included: false },
      { text: 'Mastery dashboard', included: false },
      { text: 'Adaptive difficulty', included: false },
      { text: 'Feynman mode', included: false },
      { text: 'Smart study planner', included: false },
    ],
  },
  {
    name: 'Plus',
    price: 14.99,
    period: 'month',
    description: 'Everything you need to ace your exams',
    cta: 'Start Free Trial',
    highlighted: true,
    features: [
      { text: '15 practice exams/month', included: true },
      { text: '5 courses', included: true },
      { text: 'All question types', included: true },
      { text: 'Full worked solutions', included: true },
      { text: 'Spaced repetition', included: true },
      { text: 'Full mastery dashboard', included: true },
      { text: 'Adaptive difficulty', included: true },
      { text: 'Feynman mode', included: false },
      { text: 'Smart study planner', included: false },
    ],
  },
  {
    name: 'Pro',
    price: 29.99,
    period: 'month',
    description: 'The complete AI tutor experience',
    cta: 'Start Free Trial',
    highlighted: false,
    features: [
      { text: 'Unlimited practice exams', included: true },
      { text: 'Unlimited courses', included: true },
      { text: 'All question types', included: true },
      { text: 'Full solutions + mistake analysis', included: true },
      { text: 'Spaced repetition', included: true },
      { text: 'Full mastery + analytics', included: true },
      { text: 'Adaptive difficulty', included: true },
      { text: 'Feynman mode', included: true },
      { text: 'Smart study planner + Ready Score', included: true },
    ],
  },
]

export const faqItems: FaqItem[] = [
  {
    question: 'What types of materials can I upload?',
    answer:
      'You can upload PDF lecture slides, past exam papers, textbook chapters, and handwritten notes. StudyPilot extracts and understands the content to generate relevant practice questions.',
  },
  {
    question: 'How are the practice exams different from just using ChatGPT?',
    answer:
      'ChatGPT has no memory of your previous sessions. StudyPilot builds a learning profile from every exam you take — tracking your mastery levels, identifying recurring mistakes, and generating exams that target your specific weak spots. The more you use it, the smarter it gets about you.',
  },
  {
    question: 'Does it work for STEM subjects with math and formulas?',
    answer:
      'Yes. StudyPilot supports calculation-based questions and renders mathematical notation cleanly. It generates problems that require working through formulas, not just recognizing them.',
  },
  {
    question: 'How quickly can I get my first practice exam?',
    answer:
      'Under two minutes. Upload your materials, click generate, and you\'ll have a full practice exam ready to take. No setup tutorials, no configuration guides — just upload and go.',
  },
  {
    question: 'Can I focus on specific topics I\'m struggling with?',
    answer:
      'Absolutely. You can generate exams focused on your weak topics, and the adaptive system automatically weights questions toward areas where you need the most practice.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'The Free tier lets you generate 3 practice exams with no time limit and no credit card required. Paid plans include additional features like spaced repetition, mastery tracking, and adaptive difficulty.',
  },
  {
    question: 'What subjects does StudyPilot support?',
    answer:
      'StudyPilot works with any subject. It generates practice exams from whatever materials you upload — whether that\'s organic chemistry, economics, history, computer science, or anything else.',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'I had two past papers for my derivatives pricing final. StudyPilot generated 12 unique practice exams from my lecture slides. Went from a C average to an A-.',
    name: 'Priya K.',
    context: 'MSc Finance, University of Edinburgh',
  },
  {
    quote:
      'The spaced repetition alone is worth it. I used to forget everything two days after studying. Now concepts actually stick.',
    name: 'Marcus T.',
    context: 'Pre-Med, UCLA',
  },
  {
    quote:
      'I study at night and the dark mode is perfect. But honestly, it\'s the mistake pattern analysis that changed how I study. I didn\'t realize I kept making the same errors.',
    name: 'Aisha R.',
    context: 'A-Level Chemistry',
  },
]

export const stickyNav: StickyNav = {
  logo: 'StudyPilot',
  links: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: 'Get Started',
}

export const onboardingSteps: OnboardingStep[] = [
  {
    step: 1,
    title: 'Name your course',
    description: 'What are you studying? Give your course a name.',
    placeholder: 'e.g., Organic Chemistry, Macroeconomics, Data Structures',
  },
  {
    step: 2,
    title: 'Upload your materials',
    description:
      'Drop in your lecture slides, past exams, or textbook chapters. The more you upload, the better your practice exams.',
    acceptedTypes: ['.pdf'],
    maxFiles: 10,
    maxSizeMb: 50,
  },
  {
    step: 3,
    title: 'Generating your first exam...',
    description:
      'StudyPilot is reading your materials and creating a personalized practice exam. This usually takes about 30 seconds.',
    loadingSteps: [
      'Reading your materials...',
      'Identifying key topics...',
      'Generating questions...',
      'Calibrating difficulty...',
      'Your exam is ready!',
    ],
  },
]
