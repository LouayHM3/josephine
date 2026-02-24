export function StorySection() {
    return (
      <section className="py-30 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-semibold text-[#b8a9c8] mb-6">Notre histoire</h2>
              <p className="text-gray-600 mb-6 text-xl leading-relaxed">
                Fondé en .. par .., passionnée de mouvement et de bien-être, notre studio est né d'une vision
                simple : rendre le Pilates accessible à tous, dans un environnement bienveillant et professionnel.
              </p>
              <p className="text-gray-600 mb-6 text-xl leading-relaxed">
                Après avoir découvert les bienfaits transformateurs du Pilates, .. a décidé de partager cette méthode révolutionnaire avec le plus grand nombre.
              </p>
              <p className="text-gray-600 text-xl leading-relaxed">
                Aujourd'hui, notre équipe de .. instructeurs certifiés accompagne plus de .. élèves dans leur parcours de
                bien-être, créant une véritable communauté unie par la passion du mouvement conscient.
              </p>
            </div>
            <div className="space-y-4">
              <img
                src="/histoireapropos.png"
                alt="Fondatrice du studio"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-[#F3E7DA]/80 rounded-lg">
                  <div className="text-4xl font-bold text-[#b8a9c8]">20..</div>
                  <div className="text-xl text-gray-600">Année de création</div>
                </div>
                <div className="text-center p-4 bg-[#F3E7DA]/80 rounded-lg">
                  <div className="text-4xl font-bold text-[#b8a9c8]">...+</div>
                  <div className="text-xl text-gray-600">Élèves accompagnés</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }
  