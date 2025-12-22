import { Heart, Users, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-7xl md:text-6xl font-semibold text-[#9181BC] mb-6">Pourquoi choisir notre studio ?</h2>
          <p className="text-2xl text-gray-500 max-w-5xl mx-auto text-balance mb-10">
            Depuis plus de .. ans, nous accompagnons nos élèves dans leur quête de bien-être et d&apos;harmonie corporelle à
            travers la pratique du Pilates.
          </p>
        </div>
     
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#E8DACA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-[#9181BC] mb-3">Passion & Expertise</h3>
            <p className="text-gray-800 text-xl">
              Nos instructeurs certifiés vous guident avec passion et expertise pour une pratique sécurisée et efficace.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#E8DACA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-[#9181BC] mb-3">Communauté Bienveillante</h3>
            <p className="text-gray-800 text-xl">
              Rejoignez une communauté chaleureuse où chacun progresse à son rythme dans un environnement bienveillant.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-[#E8DACA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-[#9181BC] mb-3">Équipement Premium</h3>
            <p className="text-gray-800 text-xl">
              Studio équipé des derniers appareils Pilates pour une expérience optimale et des résultats visibles.
            </p>
          </div>
        </div>

        
      </div>
    </section>
  )
}
