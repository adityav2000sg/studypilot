/** Hero section content */
export interface HeroContent {
  headline: string
  subheadline: string
  primaryCta: string
  secondaryCta: string
}

/** A step in the "How It Works" explainer */
export interface HowItWorksStep {
  step: number
  title: string
  description: string
  icon: string
}

/** An evidence-based learning method */
export interface LearningScienceMethod {
  name: string
  description: string
  icon: string
}

/** A product feature highlight */
export interface Feature {
  title: string
  description: string
  visual: string
}

/** A feature line item within a pricing tier */
export interface PricingFeature {
  text: string
  included: boolean
}

/** A subscription pricing tier */
export interface PricingTier {
  name: 'Free' | 'Student' | 'Pro' | 'Plus'
  price: number
  period: 'forever' | 'month'
  description: string
  cta: string
  highlighted: boolean
  features: PricingFeature[]
}

/** A frequently asked question */
export interface FaqItem {
  question: string
  answer: string
}

/** A user testimonial */
export interface Testimonial {
  quote: string
  name: string
  context: string
}

/** A step in the post-signup onboarding flow */
export interface OnboardingStep {
  step: number
  title: string
  description: string
  placeholder?: string
  acceptedTypes?: string[]
  maxFiles?: number
  maxSizeMb?: number
  loadingSteps?: string[]
}

/** Sticky navigation header */
export interface StickyNav {
  logo: string
  links: Array<{ label: string; href: string }>
  cta: string
}

/** Props for the Landing Page component */
export interface LandingPageProps {
  heroContent: HeroContent
  howItWorksSteps: HowItWorksStep[]
  learningScienceMethods: LearningScienceMethod[]
  features: Feature[]
  pricingTiers: PricingTier[]
  faqItems: FaqItem[]
  testimonials: Testimonial[]
  stickyNav: StickyNav
  onSignUp?: () => void
  onSelectTier?: (tierName: string) => void
  onExpandPricing?: () => void
}

/** Props for the Onboarding Flow component */
export interface OnboardingProps {
  steps: OnboardingStep[]
  onCreateCourse?: (courseName: string) => void
  onUploadMaterials?: (files: File[]) => void
  onSkip?: () => void
  onComplete?: () => void
}
