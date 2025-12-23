"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Calendar, Clock, MapPin, Users, Euro, Coins } from "lucide-react"
import Image from "next/image"

const upcomingEvents = [
  {
    id: 1,
    title: "Atelier Pilates & Méditation",
    date: "15 Décembre 2024",
    time: "14h00 - 16h00",
    duration: "2 heures",
    location: "Studio Principal",
    instructor: "- & -",
    price: 45,
    maxParticipants: 12,
    currentParticipants: 8,
    description:
      "Combinez les bienfaits du Pilates avec la sérénité de la méditation dans cet atelier unique. Découvrez comment la respiration consciente peut transformer votre pratique.",
    fullDescription:
      "Cet atelier exceptionnel vous invite à explorer la synergie entre le mouvement conscient du Pilates et la pratique méditative. Marie Dubois, notre fondatrice, s'associe à Sophie Laurent pour vous guider dans une expérience transformatrice.\n\nAu programme :\n• 45 minutes de Pilates flow avec focus sur la respiration\n• 30 minutes de méditation guidée\n• 30 minutes d'intégration et partage\n• 15 minutes de questions-réponses\n\nCet atelier s'adresse à tous les niveaux. Aucune expérience préalable en méditation n'est requise.",
    image: "/evnt1.jpg",
    category: "Atelier",
    level: "Tous niveaux",
  },
  {
    id: 2,
    title: "Masterclass Pilates Avancé",
    date: "22 Décembre 2024",
    time: "10h00 - 12h00",
    duration: "2 heures",
    location: "Studio Principal",
    instructor: "-",
    price: 55,
    maxParticipants: 8,
    currentParticipants: 6,
    description:
      "Perfectionnez votre technique avec des séquences avancées sur Reformer et Cadillac. Réservé aux pratiquants expérimentés.",
    fullDescription:
      "Cette masterclass intensive est conçue pour les pratiquants avancés souhaitant repousser leurs limites et perfectionner leur technique.\n\nThomas Martin, fort de son expertise en kinésithérapie et Pilates, vous guidera à travers :\n• Séquences complexes sur Reformer\n• Transitions fluides et contrôlées\n• Travail approfondi du centre\n• Corrections personnalisées\n• Variations avancées des exercices classiques\n\nPrérequis : Minimum 2 ans de pratique régulière du Pilates.",
    image: "/evnt2.jpg",
    category: "Masterclass",
    level: "Avancé",
  },
  {
    id: 3,
    title: "Pilates Prénatal - Atelier Découverte",
    date: "28 Décembre 2024",
    time: "16h00 - 17h30",
    duration: "1h30",
    location: "Studio Principal",
    instructor: "-",
    price: 35,
    maxParticipants: 6,
    currentParticipants: 3,
    description:
      "Découvrez les bienfaits du Pilates pendant la grossesse avec notre spécialiste. Adapté à tous les trimestres.",
    fullDescription:
      "Cet atelier découverte s'adresse aux futures mamans souhaitant maintenir leur forme physique et préparer leur corps à l'accouchement.\n\nSophie Laurent, certifiée en Pilates prénatal, vous accompagnera dans :\n• Exercices adaptés à chaque trimestre\n• Renforcement du plancher pelvien\n• Soulagement des tensions dorsales\n• Techniques de respiration\n• Conseils pour la pratique à domicile\n\nOuvert à toutes les futures mamans, quel que soit le trimestre.",
    image: "/evnt3.jpg",
    category: "Atelier Spécialisé",
    level: "Débutant",
  },
]

export function UpcomingEvents() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)

  const handleEventClick = (eventId: number) => {
    setSelectedEvent(selectedEvent === eventId ? null : eventId)
  }

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#9181BC] mb-8 font-[family-name:var(--font-montserrat)] tracking-tight will-change-transform">Événements à venir</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Découvrez nos prochains ateliers et masterclass pour enrichir votre pratique du Pilates
          </p>
        </div>

        <div className="space-y-6">
          {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="md:grid md:grid-cols-5 items-stretch">
                  <div className="relative h-64 md:h-full md:col-span-2">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    fill
                    className="object-cover"
                    loading="lazy"
                      sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                  <div className="p-6 md:col-span-3">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-[#9181BC] text-white text-sm rounded-full">{event.category}</span>
                    <span className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full">{event.level}</span>
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 text-lg mb-4">{event.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="h-4 w-4 mr-2 text-[#9181BC]" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Clock className="h-4 w-4 mr-2 text-[#9181BC]" />
                        {event.time} ({event.duration})
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-[#9181BC]" />
                        {event.location}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Users className="h-4 w-4 mr-2 text-[#9181BC]" />
                        {event.currentParticipants}/{event.maxParticipants} participants
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Coins className="h-4 w-4 mr-2 text-[#9181BC]" />
                        {event.price}DT
                      </div>
                      <div className="text-sm text-gray-600">Instructeur: {event.instructor}</div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={() => handleEventClick(event.id)}
                      variant="outline"
                      className="border-[#9181BC] text-lg text-[#9181BC] hover:bg-[#9181BC] hover:text-white"
                    >
                      {selectedEvent === event.id ? "Masquer les détails" : "Voir les détails"}
                    </Button>
                    
                  </div>

                  {selectedEvent === event.id && (
                    <div className="mt-6 p-4 bg-white rounded-lg border">
                      <h4 className="font-semibold text-lg text-gray-900 mb-3">Description complète</h4>
                      <div className="text-gray-600 whitespace-pre-line text-lg leading-relaxed">{event.fullDescription}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
