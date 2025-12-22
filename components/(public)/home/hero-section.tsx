import { Button } from "../ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Make the whole section taller to allow upward overflow */}
      <div className="absolute inset-0 -top-32"> {/* This pulls everything up by 192px. Adjust if needed */}
        <Image
          src="/homehero.jpg"
          alt="Studio Pilates"
          fill
          priority
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content - stays perfectly centered on screen */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-balance">
          Découvrez l&apos;harmonie
          <span className="block text-[#F3E7DA]">corps et esprit</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto text-balance">
          Rejoignez notre studio de Pilates et transformez votre bien-être avec nos cours adaptés à tous les niveaux
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-[#9181BC] hover:bg-[#7a6ba8] rounded-full text-white px-8 py-3 text-xl">
            <Link href="/courses">Découvrez nos cours</Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}