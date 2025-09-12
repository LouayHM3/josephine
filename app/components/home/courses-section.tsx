import { Button } from "@/components/ui/button"
import Link from "next/link"

const courses = [
  {
    title: "Pilates Débutant",
    description: "Parfait pour découvrir les bases du Pilates en douceur",
    image: "/peaceful-pilates-beginner-class-with-mats.jpg",
    level: "Débutant",
    duration: "60 min",
  },
  {
    title: "Pilates Intermédiaire",
    description: "Approfondissez votre pratique avec des mouvements plus complexes",
    image: "/dynamic-pilates-intermediate-class-with-equipment.jpg",
    level: "Intermédiaire",
    duration: "75 min",
  },
  {
    title: "Pilates Avancé",
    description: "Défiez-vous avec des séquences avancées et du matériel spécialisé",
    image: "/advanced-pilates-class-with-reformer-equipment.jpg",
    level: "Avancé",
    duration: "90 min",
  },
]

export function CoursesSection() {
  return (
    <section className="py-20 bg-[#F3E7DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">Nos cours populaires</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Découvrez notre sélection de cours adaptés à tous les niveaux, du débutant au pratiquant confirmé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-[#9181BC] text-white text-sm rounded-full">{course.level}</span>
                  <span className="text-gray-500 text-sm">{course.duration}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[#9181BC] text-[#9181BC] hover:bg-[#9181BC] hover:text-white bg-transparent"
                >
                  <Link href="/courses">En savoir plus</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-[#9181BC] hover:bg-[#7a6ba8] text-white px-8 py-3">
            <Link href="/courses">Voir tous nos cours</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
