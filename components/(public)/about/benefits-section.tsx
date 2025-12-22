import { Heart, Zap, Shield, Smile } from "lucide-react"

const benefits = [
  {
    icon: Heart,
    title: "Améliore la posture",
    description: "Renforce les muscles profonds pour une meilleure alignement du corps et moins de douleurs dorsales.",
  },
  {
    icon: Zap,
    title: "Augmente la flexibilité",
    description: "Développe la souplesse et la mobilité articulaire pour des mouvements plus fluides au quotidien.",
  },
  {
    icon: Shield,
    title: "Renforce le core",
    description: "Tonifie les muscles abdominaux profonds pour une meilleure stabilité et protection du dos.",
  },
  {
    icon: Smile,
    title: "Réduit le stress",
    description: "La concentration sur la respiration et les mouvements apporte détente et bien-être mental.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-semibold text-[#9181BC] mb-4">Les Bienfaits du Pilates</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Découvrez comment le Pilates peut transformer votre corps et votre esprit
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-[#F3E7DA] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#9181BC] transition-colors duration-300">
                <benefit.icon className="w-8 h-8 text-[#9181BC] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-[#9181BC] mb-4">{benefit.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
