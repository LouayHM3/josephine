import { Button } from "../ui/button"
import Link from "next/link"
import Image from "next/image"
import { Motion } from "../ui/motion"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -top-32">
        <Image
          src="/hero2.jpg"
          alt="Studio Pilates"
          fill
          priority
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-black/50" />
      </div>

      {/* Lower motif – soft wave at bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 h-24 md:h-32 z-[2] pointer-events-none">
        <svg viewBox="0 0 1200 120" fill="none" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <path
            d="M0 120L0 60 Q300 0 600 60 T1200 60 L1200 120 Z"
            fill="rgba(0,0,0,0.25)"
          />
          <path
            d="M0 120V80 Q150 40 300 80 T600 80 T900 80 T1200 80V120H0Z"
            fill="rgba(253,251,248,0.12)"
          />
        </svg>
      </div>

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <Motion variant="fadeIn" delay={0.1}>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6 text-balance tracking-tight">
            Découvrez l'harmonie
            <span className="block text-[#F3E7DA] font-light">corps et esprit</span>
          </h1>
        </Motion>
        <Motion variant="fadeIn" delay={0.25}>
          <p className="text-lg md:text-xl mb-8 text-gray-200/95 max-w-2xl mx-auto text-balance font-medium">
            Rejoignez notre studio de Pilates et transformez votre bien-être avec nos cours adaptés à tous les niveaux
          </p>
        </Motion>
        <Motion variant="fadeIn" delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#b8a9c8] hover:bg-[#9d8bb5] rounded-full text-white px-8 py-3 text-lg font-medium shadow-lg shadow-[#b8a9c8]/25 border-0"
            >
              <Link href="/courses">Découvrez nos cours</Link>
            </Button>
          </div>
        </Motion>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/80 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/90 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}