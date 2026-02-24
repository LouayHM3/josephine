import { HeroSection } from "../../../components/(public)/events/hero-section"
import { UpcomingEvents } from "../../../components/(public)/events/upcoming-events"
import { AnimateInView } from "../../../components/(public)/ui/animate-in-view"
import { AnimatedPage } from "../../../components/(public)/ui/animated-page"

export default function EventsPage() {
  return (
    <AnimatedPage>
      <div className="min-h-screen">
        <HeroSection />
        <AnimateInView><UpcomingEvents /></AnimateInView>
      </div>
    </AnimatedPage>
  )
}
