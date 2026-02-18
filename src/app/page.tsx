import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { FeatureGrid } from '@/components/FeatureGrid'
import { StatsCounter } from '@/components/StatsCounter'
import { Testimonials } from '@/components/Testimonials'
import { CTASection } from '@/components/CTASection'
import { AnimatedSection } from '@/components/AnimatedSection'

export default function Home() {
  return (
    <>
      <Hero />
      <AnimatedSection>
        <HowItWorks />
      </AnimatedSection>
      <AnimatedSection>
        <FeatureGrid />
      </AnimatedSection>
      <AnimatedSection>
        <StatsCounter />
      </AnimatedSection>
      <AnimatedSection>
        <Testimonials />
      </AnimatedSection>
      <CTASection />
    </>
  )
}
