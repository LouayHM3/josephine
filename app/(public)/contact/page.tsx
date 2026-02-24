import { HeroSection } from "../../../components/(public)/contact/hero-section"
import { ContactForm } from "../../../components/(public)/contact/contact-form"
import { ContactInfo } from "../../../components/(public)/contact/contact-info"
import { MapSection } from "../../../components/(public)/contact/map-section"
import { AnimateInView } from "../../../components/(public)/ui/animate-in-view"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AnimateInView>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <ContactInfo />
            </div>
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </AnimateInView>
      <AnimateInView><MapSection /></AnimateInView>
    </div>
  )
}

