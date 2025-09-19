import { HeroSection } from "../../../components/(public)/contact/hero-section"
import { ContactForm } from "../../../components/(public)/contact/contact-form"
import { ContactInfo } from "../../../components/(public)/contact/contact-info"
import { MapSection } from "../../../components/(public)/contact/map-section"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info - Now takes 1/3 of space on left */}
          <div className="lg:col-span-1">
            <ContactInfo />
          </div>
          {/* Contact Form - Now takes 2/3 of space on right */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
      <MapSection />
    </div>
  )
}

