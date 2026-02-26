import type { LandingPageProps } from './types'
import { StickyHeader } from './StickyHeader'
import { HeroSection } from './HeroSection'
import { HowItWorksSection } from './HowItWorksSection'
import { LearningScienceSection } from './LearningScienceSection'
import { FeaturesSection } from './FeaturesSection'
import { TestimonialsSection } from './TestimonialsSection'
import { PricingSection } from './PricingSection'
import { FaqSection } from './FaqSection'
import { WaitlistSection } from './WaitlistSection'
import { Footer } from './Footer'

export function LandingPage({
  heroContent,
  howItWorksSteps,
  learningScienceMethods,
  features,
  pricingTiers,
  faqItems,
  testimonials,
  stickyNav,
  onSignUp,
  onSelectTier,
  onExpandPricing,
}: LandingPageProps) {
  return (
    <div className="min-h-screen antialiased" style={{ background: 'var(--bg)' }}>
      <StickyHeader />
      <HeroSection content={heroContent} onSignUp={onSignUp} />
      <HowItWorksSection steps={howItWorksSteps} />
      <LearningScienceSection methods={learningScienceMethods} />
      <FeaturesSection features={features} />
      <TestimonialsSection testimonials={testimonials} />
      <PricingSection
        tiers={pricingTiers}
        onSelectTier={onSelectTier}
        onExpandPricing={onExpandPricing}
      />
      <FaqSection items={faqItems} />
      <WaitlistSection />
      <Footer />
    </div>
  )
}

// Also export for the waitlist-only page variant (unused but keeps compat)
export function WaitlistLanding() {
  return <div />
}
