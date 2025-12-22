import { Brain, Heart, Zap } from "lucide-react"

export function PhilosophySection() {
  return (
    <section className="py-20 bg-[#F3E7DA]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#9181BC] mb-6">Notre philosophie</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Le Pilates selon Joseph Pilates : "En 10 séances, vous sentirez la différence. En 20 séances, vous verrez la
            différence. En 30 séances, vous aurez un corps totalement nouveau."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-white rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Conscience Corporelle</h3>
            <p className="text-gray-600 leading-relaxed">
              Développer une connexion profonde entre le corps et l'esprit pour un mouvement plus conscient et efficace
              dans la vie quotidienne.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Bienveillance</h3>
            <p className="text-gray-600 leading-relaxed">
              Créer un environnement sûr et accueillant où chacun peut progresser à son rythme, sans jugement, dans le
              respect de ses limites.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-lg shadow-sm">
            <div className="w-16 h-16 bg-[#9181BC] rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Transformation</h3>
            <p className="text-gray-600 leading-relaxed">
              Accompagner chaque élève dans sa transformation physique et mentale, en révélant son potentiel et sa force
              intérieure.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-8 shadow-sm">
          <blockquote className="text-center">
            <p className="text-2xl text-gray-700 italic mb-6 leading-relaxed">
              "Le Pilates développe le corps de façon uniforme, corrige les mauvaises postures, restaure la vitalité
              physique, vivifie l'esprit et élève l'âme."
            </p>
            <footer className="text-gray-500">
              <cite>— Joseph Pilates, fondateur de la méthode</cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
