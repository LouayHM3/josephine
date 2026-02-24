import { Button } from "../ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const events = [
  {
    title: "Atelier Pilates & Méditation",
    date: "15 Décembre 2024",
    time: "14h00 - 16h00",
    location: "Studio Principal",
    description: "Combinez Pilates et méditation pour une relaxation profonde",
    image: "/evnt1.jpg",
  },
  {
    title: "Masterclass Pilates Avancé",
    date: "22 Décembre 2024",
    time: "10h00 - 12h00",
    location: "Studio Principal",
    description: "Perfectionnez votre technique avec notre instructeur expert",
    image: "/evnt2.jpg",
  },
]

export function EventsSection() {
  return (
    <section className="py-20 bg-[#9181BC]/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#9181BC] mb-6 font-serif">
            Événements à venir
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Participez à nos ateliers spéciaux et masterclass pour enrichir votre pratique du Pilates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {events.map((event, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:grid md:grid-cols-2 items-stretch">
                <div className="relative h-56 md:h-full">
                  <Image
                    src={event.image || "/gal1.jpg"}
                    alt={event.title}
                    fill
                    className="object-cover"
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-500 text-lg">
                      <Calendar className="h-4 w-4 mr-2 text-[#9181BC]" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-500 text-lg">
                      <Clock className="h-4 w-4 mr-2 text-[#9181BC]" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-500 text-lg">
                      <MapPin className="h-4 w-4 mr-2 text-[#9181BC]" />
                      {event.location}
                    </div>
                  </div>
                  <Button className="bg-[#9181BC] hover:bg-[#9d8bb5] text-white text-lg">
                    <Link href="/contact">S&apos;inscrire</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#9181BC] text-xl text-[#9181BC] hover:bg-[#9181BC] hover:text-white rounded-xl px-8 py-3 bg-transparent"
          >
            <Link href="/events">Voir tous les événements</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
