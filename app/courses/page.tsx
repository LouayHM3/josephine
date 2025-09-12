"use client"

import { useState, useEffect } from "react"
import CourseCard from "../components/CourseCard"
import Gallery from "../components/gallery"

interface Course {
  id: number
  title: string
  description: string
  level: string
  image: string
  fullDescription: string
  schedule: {
    day: string
    time: string
    duration: string
  }[]
  instructor: string
  price: string
}

const courses: Course[] = [
  {
    id: 1,
    title: "Pilates Débutant",
    description: "Découvrez les bases du Pilates dans une atmosphère bienveillante et progressive.",
    level: "Débutant",
    image: "../../public/peaceful-pilates-beginner-class-with-mats.jpg",
    fullDescription:
      "Ce cours est parfait pour ceux qui découvrent le Pilates. Nous nous concentrons sur les mouvements fondamentaux, la respiration et l'alignement corporel. Chaque séance est conçue pour renforcer votre centre et améliorer votre flexibilité en douceur.",
    schedule: [
      { day: "Lundi", time: "18:00", duration: "60 min" },
      { day: "Mercredi", time: "10:00", duration: "60 min" },
      { day: "Vendredi", time: "19:00", duration: "60 min" },
    ],
    instructor: "Marie Dubois",
    price: "25DT",
  },
  {
    id: 2,
    title: "Pilates Intermédiaire",
    description: "Approfondissez votre pratique avec des mouvements plus complexes et dynamiques.",
    level: "Intermédiaire",
    image: "../../public/dynamic-pilates-intermediate-class-with-equipment.jpg",
    fullDescription:
      "Pour ceux qui maîtrisent les bases, ce cours propose des défis plus avancés. Nous intégrons des accessoires comme les ballons et les élastiques pour intensifier les exercices et développer force et coordination.",
    schedule: [
      { day: "Mardi", time: "18:30", duration: "75 min" },
      { day: "Jeudi", time: "12:00", duration: "75 min" },
      { day: "Samedi", time: "09:00", duration: "75 min" },
    ],
    instructor: "Sophie Martin",
    price: "30DT",
  },
  {
    id: 3,
    title: "Pilates Avancé",
    description: "Maîtrisez les techniques avancées pour une pratique complète et exigeante.",
    level: "Avancé",
    image: "../../public/advanced-pilates-class-with-reformer-equipment.jpg",
    fullDescription:
      "Ce cours s'adresse aux pratiquants expérimentés. Nous explorons les mouvements les plus complexes du répertoire Pilates, incluant les transitions fluides et les séquences avancées sur machines.",
    schedule: [
      { day: "Mardi", time: "20:00", duration: "90 min" },
      { day: "Jeudi", time: "19:00", duration: "90 min" },
      { day: "Dimanche", time: "10:00", duration: "90 min" },
    ],
    instructor: "Claire Rousseau",
    price: "35DT",
  },
  {
    id: 4,
    title: "Pilates Prénatal",
    description: "Un cours spécialement adapté aux futures mamans pour rester en forme en toute sécurité.",
    level: "Tous niveaux",
    image: "../../public/prenatal-pilates-class-with-pregnant-women.jpg",
    fullDescription:
      "Conçu spécifiquement pour les femmes enceintes, ce cours aide à maintenir la forme physique, soulager les tensions et préparer le corps à l'accouchement. Tous les exercices sont adaptés selon le trimestre de grossesse.",
    schedule: [
      { day: "Lundi", time: "14:00", duration: "60 min" },
      { day: "Mercredi", time: "16:00", duration: "60 min" },
      { day: "Vendredi", time: "11:00", duration: "60 min" },
    ],
    instructor: "Anne Leroy",
    price: "28DT",
  },
  {
    id: 5,
    title: "Pilates Seniors",
    description: "Une pratique douce et adaptée pour maintenir mobilité et équilibre.",
    level: "Débutant",
    image: "../../public/gentle-pilates-class-for-seniors-with-chairs.jpg",
    fullDescription:
      "Ce cours est spécialement conçu pour les seniors souhaitant maintenir leur forme physique. L'accent est mis sur la mobilité articulaire, l'équilibre et le renforcement musculaire en douceur, avec des adaptations selon les besoins individuels.",
    schedule: [
      { day: "Lundi", time: "10:00", duration: "45 min" },
      { day: "Mercredi", time: "14:00", duration: "45 min" },
      { day: "Vendredi", time: "10:00", duration: "45 min" },
    ],
    instructor: "Isabelle Moreau",
    price: "20DT",
  },
  {
    id: 6,
    title: "Pilates Thérapeutique",
    description: "Une approche thérapeutique pour soulager les douleurs et améliorer la posture.",
    level: "Tous niveaux",
    image: "../../public/therapeutic-pilates-rehabilitation-class.jpg",
    fullDescription:
      "Ce cours combine les principes du Pilates avec une approche thérapeutique. Idéal pour ceux qui souffrent de douleurs chroniques, de problèmes de dos ou qui se remettent d'une blessure. Chaque séance est personnalisée selon les besoins.",
    schedule: [
      { day: "Mardi", time: "16:00", duration: "60 min" },
      { day: "Jeudi", time: "14:00", duration: "60 min" },
      { day: "Samedi", time: "11:00", duration: "60 min" },
    ],
    instructor: "Dr. Philippe Durand",
    price: "40DT",
  },
]

export default function CoursesPage() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null)
  const [scrollY, setScrollY] = useState(0)
  const [columns, setColumns] = useState(1)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleResize = () => {
      const width = window.innerWidth
      if (width >= 1280) {
        setColumns(3)
      } else if (width >= 768) {
        setColumns(2)
      } else {
        setColumns(1)
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleCardClick = (courseId: number) => {
    setExpandedCard(expandedCard === courseId ? null : courseId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3E7DA] via-white to-[#F3E7DA]/30 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.3}px, 0)`,
          background:
            "radial-gradient(circle at 20% 80%, #9181BC 0%, transparent 50%), radial-gradient(circle at 80% 20%, #F3E7DA 0%, transparent 50%)",
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#9181BC]/10 rounded-full blur-xl"
          style={{ transform: `translate3d(0, ${scrollY * 0.2}px, 0)` }}
        />
        <div
          className="absolute top-3/4 right-1/4 w-48 h-48 bg-[#F3E7DA]/20 rounded-full blur-2xl"
          style={{ transform: `translate3d(0, ${scrollY * -0.1}px, 0)` }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-24 h-24 bg-[#9181BC]/15 rounded-full blur-lg"
          style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
        />
      </div>

      <div className="relative z-10">
        <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
            style={{
              backgroundImage: "url('/peaceful-pilates-beginner-class-with-mats.jpg')",
              transform: `translate3d(0, ${scrollY * 0.5}px, 0) scale(1.1)`,
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
            <h1
              className="text-6xl md:text-8xl font-semibold mb-8 font-[family-name:var(--font-montserrat)] tracking-tight will-change-transform"
              style={{
                transform: `translate3d(0, ${scrollY * -0.2}px, 0)`,
                textShadow: "0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6)",
              }}
            >
              Pilates Academy
            </h1>
            <p
              className="text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed font-[family-name:var(--font-montserrat)] will-change-transform"
              style={{
                transform: `translate3d(0, ${scrollY * -0.1}px, 0)`,
                textShadow: "0 2px 10px rgba(0,0,0,0.6), 0 1px 5px rgba(0,0,0,0.4)",
              }}
            >
              Transformez votre corps et votre esprit
            </p>
            <div
              className="mt-12 will-change-transform"
              style={{ transform: `translate3d(0, ${scrollY * -0.05}px, 0)` }}
            >
              <button className="bg-white text-[#9181BC] px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 font-[family-name:var(--font-montserrat)] text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
                Découvrir nos cours
              </button>
            </div>
          </div>
        </div>

        <div className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="text-5xl md:text-7xl font-semibold text-[#9181BC] mb-8 font-[family-name:var(--font-montserrat)] tracking-tight will-change-transform"
              style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
            >
              Nos Cours


            </h2>
            <p
              className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-[family-name:var(--font-montserrat)] font-light will-change-transform"
              style={{ transform: `translate3d(0, ${scrollY * 0.05}px, 0)` }}
            >
              Découvrez notre gamme de cours Pilates adaptés à tous les niveaux, dans un environnement bienveillant et
              professionnel. Chaque cours est conçu pour vous accompagner dans votre parcours de bien-être.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 relative">
            {columns === 3
              ? Array.from({ length: Math.ceil(courses.length / 3) }).map((_, groupIdx) => {
                  const base = groupIdx * 3
                  const first = courses[base]
                  const middle = courses[base + 1]
                  const last = courses[base + 2]
                  if (!first) return null

                  const firstExpanded = expandedCard === (first?.id ?? -1)
                  const middleExpanded = expandedCard === (middle?.id ?? -1)
                  const lastExpanded = expandedCard === (last?.id ?? -1)

                  // If the last card of this row is expanded, rearrange: first, spacer, last(span-2), then middle
                  if (last && lastExpanded) {
                    return (
                      <div className="contents" key={`group-${groupIdx}`}> 
                        <CourseCard
                          course={first}
                          isExpanded={firstExpanded}
                          onClick={() => handleCardClick(first.id)}
                          cardIndex={base}
                          totalColumns={columns}
                        />
                        <div className="xl:col-start-2 xl:col-span-2">
                          <CourseCard
                            course={last}
                            isExpanded={true}
                            onClick={() => handleCardClick(last.id)}
                            cardIndex={base + 2}
                            totalColumns={columns}
                          />
                        </div>
                        {middle && (
                          <CourseCard
                            course={middle}
                            isExpanded={middleExpanded}
                            onClick={() => handleCardClick(middle.id)}
                            cardIndex={base + 1}
                            totalColumns={columns}
                          />
                        )}
                      </div>
                    )
                  }

                  // Default order for the group
                  return (
                    <div className="contents" key={`group-${groupIdx}`}> 
                      <CourseCard
                        course={first}
                        isExpanded={firstExpanded}
                        onClick={() => handleCardClick(first.id)}
                        cardIndex={base}
                        totalColumns={columns}
                      />
                      {middle && (
                        <CourseCard
                          course={middle}
                          isExpanded={middleExpanded}
                          onClick={() => handleCardClick(middle.id)}
                          cardIndex={base + 1}
                          totalColumns={columns}
                        />
                      )}
                      {last && (
                        <CourseCard
                          course={last}
                          isExpanded={lastExpanded}
                          onClick={() => handleCardClick(last.id)}
                          cardIndex={base + 2}
                          totalColumns={columns}
                        />
                      )}
                    </div>
                  )
                })
              : courses.map((course, index) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isExpanded={expandedCard === course.id}
                    onClick={() => handleCardClick(course.id)}
                    cardIndex={index}
                    totalColumns={columns}
                  />
                ))}
          </div>
        </div>

        <Gallery />

        <div className="bg-gradient-to-r from-[#9181BC]/10 via-[#F3E7DA]/20 to-[#9181BC]/10 py-24 px-6 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/peaceful-pilates-beginner-class-with-mats.jpg')] bg-cover bg-center opacity-5" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-semibold text-[#9181BC] mb-8 font-[family-name:var(--font-montserrat)] tracking-tight">
              Commencez votre parcours
            </h2>
            <p className="text-xl text-gray-700 mb-12 font-[family-name:var(--font-montserrat)] font-light leading-relaxed max-w-2xl mx-auto">
              Rejoignez notre Academy et découvrez les bienfaits du Pilates dans un cadre serein et professionnel. Votre
              première séance vous attend.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#9181BC] text-white px-10 py-4 rounded-full font-medium hover:bg-[#9181BC]/90 transition-all duration-300 font-[family-name:var(--font-montserrat)] text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
                Cours d&apos;essai gratuit
              </button>
              <button className="border-2 border-[#9181BC] text-[#9181BC] px-10 py-4 rounded-full font-medium hover:bg-[#9181BC]/10 transition-all duration-300 font-[family-name:var(--font-montserrat)] text-lg">
                Nous contacter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
