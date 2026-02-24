import { HeroSection } from "../../components/(public)/home/hero-section"
import { AboutSection } from "../../components/(public)/home/about-section"
import { CoursesSection } from "../../components/(public)/home/courses-section"
import { EventsSection } from "../../components/(public)/home/events-section"
import { ContactSection } from "../../components/(public)/home/contact-section"
import { TestimonialsSection } from "../../components/(public)/home/testimonials-section"
import { PhilosophySection } from "../../components/(public)/home/philosophy-section"
import { LazySection } from "../../components/(public)/ui/lazy-section"
import { AnimatedPage } from "../../components/(public)/ui/animated-page"


export default function HomePage() {
  return (
    <AnimatedPage>
      <div className="home-typography">
        <HeroSection />

        <div className="relative z-30 -mt-24 -mb-16">
          <LazySection>
            <ContactSection />
          </LazySection>
        </div>

        <LazySection>
          <PhilosophySection />
        </LazySection>

        <LazySection>
          <CoursesSection />
        </LazySection>

        <LazySection>
          <AboutSection />
        </LazySection>

        <LazySection>
          <EventsSection />
        </LazySection>

        <LazySection>
          <TestimonialsSection />
        </LazySection>
      </div>
    </AnimatedPage>
  )
}
