"use client"
import { Button } from "../ui/button"
import Link from "next/link"
import Image from "next/image"

const courses = [
  {
    title: "Pilates Débutant",
    description: "Parfait pour découvrir les bases du Pilates en douceur",
    image: "/course1.jpg",
    level: "Débutant",
    duration: "60 min",
  },
  {
    title: "Pilates Intermédiaire",
    description: "Approfondissez votre pratique avec des mouvements plus complexes",
    image: "/course2.jpg",
    level: "Intermédiaire",
    duration: "75 min",
  },
  {
    title: "Pilates Avancé",
    description: "Défiez-vous avec des séquences avancées et du matériel spécialisé",
    image: "/course3.jpg",
    level: "Avancé",
    duration: "90 min",
  },
]

export function CoursesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-16">
          <h2 className="text-7xl md:text-6xl font-semibold text-[#9181BC] mb-6">Nos cours populaires</h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto text-balance">
            Découvrez notre sélection de cours adaptés à tous les niveaux, du débutant au pratiquant confirmé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-[#9181BC]/5 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="relative w-full h-48">
                <Image
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-[#9181BC] text-white text-sm rounded-full">{course.level}</span>
                  <span className="text-gray-800 text-sm">{course.duration}</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[#9181BC] text-lg text-[#9181BC] hover:bg-[#9181BC] hover:text-white bg-transparent"
                >
                  <Link href="/courses">En savoir plus</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-[#9181BC] text-lg hover:bg-[#7a6ba8] rounded-xl text-white px-14 py-6">
            <Link href="/courses">Voir tous nos cours</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
