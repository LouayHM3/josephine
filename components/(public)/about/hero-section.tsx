import Image from "next/image"

export function HeroSection() {
    return (
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/aproposhero.jpg"
            alt="À propos"
            fill
            priority
            quality={85}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
  
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 animate-float-up">
          <h1
            className="text-5xl md:text-6xl font-semibold mb-6 text-balance font-serif tracking-tight"
            style={{
              textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)",
           }}
          >
            À propos de nous
          </h1>
          <p  className="text-lg md:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
            Découvrez l'histoire et la philosophie qui animent notre studio de Pilates depuis plus de .. ans
          </p>
        </div>
      </section>
    )
  }
  