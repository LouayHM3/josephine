import { HeroSection } from "./components/home/hero-section"
import { AboutSection } from "./components/home/about-section"
import { CoursesSection } from "./components/home/courses-section"
import { EventsSection } from "./components/home/events-section"
import { ContactSection } from "./components/home/contact-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <EventsSection />
      <ContactSection />
    </div>
  )
}
