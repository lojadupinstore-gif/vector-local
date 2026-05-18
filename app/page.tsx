import { LandingNav } from "@/components/landing/Nav"
import { LandingHero } from "@/components/landing/Hero"
import { LandingStrip } from "@/components/landing/Strip"
import { LandingComparison } from "@/components/landing/Comparison"
import { LandingProblem } from "@/components/landing/Problem"
import { LandingHowItWorks } from "@/components/landing/HowItWorks"
import { LandingUseCases } from "@/components/landing/UseCases"
import { LandingDiagnostico } from "@/components/landing/Diagnostico"
import { LandingTestimonials } from "@/components/landing/Testimonials"
import { LandingPricing } from "@/components/landing/Pricing"
import { LandingGuarantee } from "@/components/landing/Guarantee"
import { LandingFAQ } from "@/components/landing/FAQ"
import { LandingCTA } from "@/components/landing/CTA"
import { LandingFooter } from "@/components/landing/Footer"
import { ScrollReveal } from "@/components/landing/ScrollReveal"

export default function HomePage() {
  return (
    <>
      <LandingNav />
      <main>
        <LandingHero />
        <LandingStrip />
        <ScrollReveal>
          <LandingComparison />
          <LandingProblem />
          <LandingHowItWorks />
          <LandingUseCases />
          <LandingDiagnostico />
          <LandingTestimonials />
          <LandingPricing />
          <LandingGuarantee />
          <LandingFAQ />
          <LandingCTA />
        </ScrollReveal>
      </main>
      <LandingFooter />
    </>
  )
}
