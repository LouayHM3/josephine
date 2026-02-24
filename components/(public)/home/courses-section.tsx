"use client"
import { Button } from "../ui/button"
import Link from "next/link"
import Image from "next/image"
import { Motion } from "../ui/motion"

const courses = [
  {
    title: "Pilates Débutant",
    description: "Parfait pour découvrir les bases du Pilates en douceur",
    image: "/gal2.jpg",
    level: "Débutant",
    duration: "60 min",
  },
  {
    title: "Pilates Intermédiaire",
    description: "Approfondissez votre pratique avec des mouvements plus complexes",
    image: "/gal4.jpg",
    level: "Intermédiaire",
    duration: "75 min",
  },
  {
    title: "Pilates Avancé",
    description: "Défiez-vous avec des séquences avancées et du matériel spécialisé",
    image: "/pilates 7.avif",
    level: "Avancé",
    duration: "90 min",
  },
]

export function CoursesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white/80 via-[var(--lavender-lighter)]/60 to-[var(--lavender-lighter)]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-semibold text-[#b8a9c8] mb-4 font-serif tracking-tight">
            Nos cours populaires
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Découvrez notre sélection de cours adaptés à tous les niveaux, du débutant au pratiquant confirmé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <Motion key={index} variant="scaleIn" delay={index * 0.1}>
              <div className="bg-white/90 rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-[#e0d8ee] hover:-translate-y-2 h-full"
              >
              <div className="relative w-full h-48">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-[#b8a9c8] text-white text-xs uppercase tracking-wide rounded-full shadow-sm">
                    {course.level}
                  </span>
                  <span className="text-gray-700 text-sm">{course.duration}</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2 font-serif">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                  {course.description}
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[#b8a9c8]/70 text-sm sm:text-base text-[#b8a9c8] hover:bg-[#b8a9c8] hover:text-white bg-transparent rounded-full"
                >
                  <Link href="/courses">En savoir plus</Link>
                </Button>
              </div>
            </div>
            </Motion>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-[#b8a9c8] text-lg hover:bg-[#7a6ba8] rounded-xl text-white px-14 py-6">
            <Link href="/courses">Voir tous nos cours</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
