"use client"
import { useEffect, useState } from "react"
import Image from "next/image"

const galleryImages = [
  "/gal1.jpg",
  "/gal2.jpg",
  "/gal3.jpg",
  "/gal4.jpg",
  "/gal5.jpg",
  "/gal6.jpg",
]

export default function Gallery() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="py-20 overflow-hidden bg-gradient-to-b from-white to-[#F3E7DA]/20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-semibold text-[#9181BC] mb-4 font-[family-name:var(--font-montserrat)] tracking-tight">
          Notre Studio
        </h2>
        <p className="text-lg md:text-xl text-gray-700 font-[family-name:var(--font-montserrat)] font-light">
          Découvrez l&apos;atmosphère sereine de notre espace dédié au bien-être
        </p>
      </div>

      <div
        className="flex gap-6 mb-6 w-max"
        style={{
          transform: `translateX(${-scrollY * 0.4}px)`,
          animation: "slideRight 30s linear infinite",
        }}
      >
        {[...galleryImages, ...galleryImages].map((image, index) => (
          <div
            key={`row1-${index}`}
            className="flex-shrink-0 w-80 h-60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 relative"
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`Studio image ${(index % galleryImages.length) + 1}`}
              fill
              className="object-cover"
              loading={index < 3 ? "eager" : "lazy"}
              sizes="320px"
            />
          </div>
        ))}
      </div>

      <div
        className="flex gap-6 w-max"
        style={{
          transform: `translateX(${scrollY * 0.3}px)`,
          animation: "slideLeft 25s linear infinite",
        }}
      >
        {[...[...galleryImages].reverse(), ...galleryImages].map((image, index) => (
          <div
            key={`row2-${index}`}
            className="flex-shrink-0 w-80 h-60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 relative"
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`Studio image ${(index % galleryImages.length) + 1}`}
              fill
              className="object-cover"
              loading="lazy"
              sizes="320px"
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes slideRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0%); }
        }
        
        @keyframes slideLeft {
          from { transform: translateX(0%); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
