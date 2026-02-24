import { Shield, Users, Lightbulb, Target } from "lucide-react"

export function ValuesSection() {
  const values = [
    {
      icon: Shield,
      title: "Sécurité",
      description: "Pratique sécurisée avec des instructeurs certifiés et un suivi personnalisé",
    },
    {
      icon: Users,
      title: "Communauté",
      description: "Esprit de groupe bienveillant où chacun trouve sa place et son rythme",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Méthodes modernes et équipements de pointe pour une expérience optimale",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Engagement constant vers la qualité et l'amélioration continue",
    },
  ]

  return (
    <section className="bg-gradient-to-r from-[#b8a9c8]/10 via-[#F3E7DA]/20 to-[#b8a9c8]/10 py-24 px-6 backdrop-blur-sm relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-semibold text-[#b8a9c8] mb-6">Nos valeurs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Les principes qui guident notre approche et définissent l'expérience unique que nous offrons à chacun de nos
            élèves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6 hover:bg-gray-100 rounded-lg transition-colors">
              <div className="w-16 h-16 bg-[#b8a9c8] rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
