import { Star } from "lucide-react"

const testimonials = [
  {
    name: "foulen",
    role: "Pratiquante depuis 2 ans",
    content:
      "Le Pilates a transformé ma posture et ma confiance en moi. Les cours sont parfaitement adaptés à tous les niveaux.",
    rating: 5,
  },
  {
    name: "flena",
    role: "Maman de 3 enfants",
    content:
      "Après mes grossesses, le Pilates m'a aidée à retrouver ma force et ma flexibilité. L'ambiance du studio est exceptionnelle.",
    rating: 5,
  },
  {
    name: "flen el fouleni",
    role: "Débutante",
    content:
      "J'étais intimidée au début, mais l'équipe m'a mise à l'aise immédiatement. Je me sens plus forte chaque semaine.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#9181BC] mb-4">Témoignages</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Découvrez ce que nos élèves pensent de leur expérience avec nous
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg p-8 shadow-lg">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#9181BC] text-[#9181BC]" />
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.content}"</p>
              <div>
                <h4 className="font-semibold text-[#9181BC]">{testimonial.name}</h4>
                <p className="text-lg text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
