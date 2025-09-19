



export function PhilosophySection() {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/philosophyhome.jpg"
              alt="Studio Pilates"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div>
            <h3 className="text-4xl font-semibold text-[#9181BC] mb-6">Notre philosophie</h3>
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
      </section>
    )
  }