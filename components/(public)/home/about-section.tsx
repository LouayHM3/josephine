import { Heart, Users, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">Pourquoi choisir notre studio ?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Depuis plus de 10 ans, nous accompagnons nos élèves dans leur quête de bien-être et d&apos;harmonie corporelle à
            travers la pratique du Pilates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Passion & Expertise</h3>
            <p className="text-gray-600">
              Nos instructeurs certifiés vous guident avec passion et expertise pour une pratique sécurisée et efficace.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Communauté Bienveillante</h3>
            <p className="text-gray-600">
              Rejoignez une communauté chaleureuse où chacun progresse à son rythme dans un environnement bienveillant.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Équipement Premium</h3>
            <p className="text-gray-600">
              Studio équipé des derniers appareils Pilates pour une expérience optimale et des résultats visibles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/advanced-pilates-class-with-reformer-equipment.jpg"
              alt="Studio Pilates"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-6">Notre philosophie</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Le Pilates n&apos;est pas seulement un exercice, c&apos;est un art de vivre qui unit le corps et l&apos;esprit. Notre
              approche holistique vous permet de développer force, flexibilité et conscience corporelle.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Que vous soyez débutant ou pratiquant confirmé, nos cours personnalisés s&apos;adaptent à vos besoins et
              objectifs pour vous accompagner dans votre transformation.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-[#F3E7DA] rounded-lg">
                <div className="text-2xl font-bold text-[#9181BC]">500+</div>
                <div className="text-sm text-gray-600">Élèves satisfaits</div>
              </div>
              <div className="text-center p-4 bg-[#F3E7DA] rounded-lg">
                <div className="text-2xl font-bold text-[#9181BC]">10+</div>
                <div className="text-sm text-gray-600">Années d&apos;expérience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
