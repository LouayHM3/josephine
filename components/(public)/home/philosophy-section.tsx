import Image from "next/image"

export function PhilosophySection() {
    return (
      <section className="py-40 bg-gray-50 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative w-fulg h-96 rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/philosophyhome.jpg"
              alt="Studio Pilates"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-[#9181BC] mb-6">Notre philosophie</h3>
            <p className="text-gray-800 text-xl mb-4 leading-relaxed">
              Le Pilates n&apos;est pas seulement un exercice, c&apos;est un art de vivre qui unit le corps et l&apos;esprit. Notre
              approche holistique vous permet de développer force, flexibilité et conscience corporelle.
            </p>
            <p className="text-gray-800 text-xl mb-6 leading-relaxed">
              Que vous soyez débutant ou pratiquant confirmé, nos cours personnalisés s&apos;adaptent à vos besoins et
              objectifs pour vous accompagner dans votre transformation.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-[#F3E7DA]/80 rounded-lg">
                <div className="text-3xl font-bold text-[#9181BC]">500+</div>
                <div className="text-lg text-gray-600">Élèves satisfaits</div>
              </div>
              <div className="text-center p-4 bg-[#F3E7DA]/80 rounded-lg">
                <div className="text-3xl font-bold text-[#9181BC]">10+</div>
                <div className="text-lg text-gray-600">Années d&apos;expérience</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }