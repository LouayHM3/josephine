import { HeroSection } from "../../../components/(public)/about/hero-section"
import { StorySection } from "../../../components/(public)/about/story-section"
import { PhilosophySection } from "../../../components/(public)/about/philosophy-section"

import { ValuesSection } from "../../../components/(public)/about/values-section"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StorySection />
      <PhilosophySection />
      <ValuesSection />
  
    </div>
  )
}
