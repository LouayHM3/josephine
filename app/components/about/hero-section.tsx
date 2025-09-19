export function HeroSection() {
    return (
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/therapeutic-pilates-rehabilitation-class.jpg)",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
  
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-semibold mb-6 text-balance"  style={{
                
                textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)",
           }}>À propos de nous</h1>
          <p  className="text-lg md:text-2xl font-light max-w-3xl mx-auto leading-relaxed font-[family-name:var(--font-montserrat)] will-change-transform">
            Découvrez l'histoire et la philosophie qui animent notre studio de Pilates depuis plus de 10 ans
          </p>
        </div>
      </section>
    )
  }
  