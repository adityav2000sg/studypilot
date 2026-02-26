'use client'

import { useRouter } from 'next/navigation'
import { OnboardingFlow } from '@/components/landing-onboarding/OnboardingFlow'
import { onboardingSteps } from '@/lib/landing-data'

export default function OnboardingPage() {
  const router = useRouter()

  return (
    <OnboardingFlow
      steps={onboardingSteps}
      onCreateCourse={(name) => console.log('Course created:', name)}
      onUploadMaterials={(files) => console.log('Files uploaded:', files.map((f) => f.name))}
      onSkip={() => router.push('/dashboard')}
      onComplete={() => router.push('/exam')}
    />
  )
}
