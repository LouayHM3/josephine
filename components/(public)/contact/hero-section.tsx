import { useState, useEffect } from "react"
export function HeroSection() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-card">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/contacthero.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-semibold mb-8 font-[family-name:var(--font-montserrat)] tracking-tight will-change-transform"
            style={{
                
                 textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)",
                 
            }}>Contactez-nous</h1>
        <p className="text-lg md:text-2xl font-light max-w-3xl mx-auto leading-relaxed font-[family-name:var(--font-montserrat)] will-change-transform">
          Nous sommes là pour vous accompagner dans votre parcours bien-être !
        </p>
      </div>
    </section>
  )
}

  