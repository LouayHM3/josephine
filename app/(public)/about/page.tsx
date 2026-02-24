import { HeroSection } from "../../../components/(public)/about/hero-section"
import { StorySection } from "../../../components/(public)/about/story-section"
import { PhilosophySection } from "../../../components/(public)/about/philosophy-section"
import { BenefitsSection } from "../../../components/(public)/about/benefits-section"
import { ValuesSection } from "../../../components/(public)/about/values-section"
import { AnimateInView } from "../../../components/(public)/ui/animate-in-view"
import { AnimatedPage } from "../../../components/(public)/ui/animated-page"

export default function AboutPage() {
  return (
    <AnimatedPage>
      <div className="min-h-screen">
        <HeroSection />
        <AnimateInView><StorySection /></AnimateInView>
        <AnimateInView><PhilosophySection /></AnimateInView>
        <AnimateInView><BenefitsSection /></AnimateInView>
        <AnimateInView><ValuesSection /></AnimateInView>
      </div>
    </AnimatedPage>
  )
}
