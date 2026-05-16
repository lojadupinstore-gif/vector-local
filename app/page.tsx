import { LandingHero } from "@/components/landing/Hero"
import { LandingProblem } from "@/components/landing/Problem"
import { LandingUseCases } from "@/components/landing/UseCases"
import { LandingHowItWorks } from "@/components/landing/HowItWorks"
import { LandingComparison } from "@/components/landing/Comparison"
import { LandingPricing } from "@/components/landing/Pricing"
import { LandingFAQ } from "@/components/landing/FAQ"
import { LandingCTA } from "@/components/landing/CTA"
import { LandingNav } from "@/components/landing/Nav"

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-zinc-950">
      <LandingNav />
      <LandingHero />
      <LandingProblem />
      <LandingUseCases />
      <LandingHowItWorks />
      <LandingComparison />
      <LandingPricing />
      <LandingFAQ />
      <LandingCTA />
    </main>
  )
}
