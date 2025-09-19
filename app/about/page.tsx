import { HeroSection } from "../components/about/hero-section"
import { StorySection } from "../components/about/story-section"
import { PhilosophySection } from "../components/about/philosophy-section"

import { ValuesSection } from "../components/about/values-section"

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
