"use client"
import { ChevronDown, Clock, User, Euro, Star, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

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

interface CourseCardProps {
  course: Course
  isExpanded: boolean
  onClick: () => void
  cardIndex: number
  totalColumns: number
  wrapperClassName?: string
}

export default function CourseCard({ course, isExpanded, onClick, cardIndex, totalColumns, wrapperClassName }: CourseCardProps) {
  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "débutant":
        return "bg-emerald-50 text-emerald-700 border border-emerald-200"
      case "intermédiaire":
        return "bg-amber-50 text-amber-700 border border-amber-200"
      case "avancé":
        return "bg-rose-50 text-rose-700 border border-rose-200"
      default:
        return "bg-blue-50 text-blue-700 border border-blue-200"
    }
  }

  const isRightEdge = (cardIndex + 1) % totalColumns === 0
  const isLeftSide = cardIndex % totalColumns < totalColumns / 2

  return (
    <div
      className={
        wrapperClassName
          ? wrapperClassName
          : `${
              isExpanded
                ? `md:col-span-2 col-span-1 ${isRightEdge ? 'md:col-start-1 xl:col-start-2' : ''}`
                : "col-span-1"
            } transition-all duration-500`
      }
    >
      <Card
        className={`group overflow-hidden bg-white/90 backdrop-blur-sm border-0 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer rounded-2xl hover:bg-white h-full ${
          isExpanded ? "shadow-2xl" : ""
        }`}
      >
        <div className={`${isExpanded ? "md:flex md:h-full" : ""}`}>
          {/* Original card content */}
          <div className={`${isExpanded ? "md:flex-1 w-full" : "w-full"}`} onClick={onClick}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={course.image || "/placeholder.svg"}
                alt={course.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm ${getLevelColor(course.level)}`}
                >
                  {course.level}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-semibold text-gray-900 font-[family-name:var(--font-montserrat)] leading-tight">
                  {course.title}
                </h3>
                <div
                  className={`text-[#9181BC] ml-4 flex-shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : "group-hover:scale-110"}`}
                >
                  <ChevronDown size={24} />
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed font-[family-name:var(--font-montserrat)] text-base">
                {course.description}
              </p>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                  <User size={16} className="text-[#9181BC]" />
                  <span className="font-medium">{course.instructor}</span>
                </div>
                <div className="flex items-center gap-2 text-[#9181BC] font-semibold text-lg">
                  <span>{course.price}</span>
                </div>
              </div>
            </CardContent>
          </div>

          <div
            className={`
            md:flex-1
            bg-gradient-to-br from-[#9181BC]/10 via-white to-[#F3E7DA]/30 backdrop-blur-md 
            md:border-l md:border-[#9181BC]/20 
            border-t border-[#9181BC]/20 md:border-t-0
            transition-all duration-500 ease-out
            overflow-hidden
            ${isExpanded ? "max-h-[1200px] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-2"}
          `}
          aria-hidden={!isExpanded}
          >
            <div className="p-8 space-y-8 h-full flex flex-col">
              <div className="flex items-center justify-between border-b border-[#9181BC]/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#9181BC] rounded-full"></div>
                  <h3 className="text-2xl font-bold text-[#9181BC] font-[family-name:var(--font-montserrat)]">
                    Détails du cours
                  </h3>
                </div>
                <button
                  onClick={onClick}
                  className="text-gray-400 hover:text-[#9181BC] transition-colors p-2 hover:bg-[#9181BC]/10 rounded-full"
                >
                  <ChevronDown size={20} className="rotate-180" />
                </button>
              </div>

              <div className="flex-1 space-y-8">
                <div className="bg-white/60 p-6 rounded-xl border border-[#9181BC]/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 text-[#9181BC]" />
                    <h4 className="text-lg font-bold text-[#9181BC] font-[family-name:var(--font-montserrat)]">
                      À propos de ce cours
                    </h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-montserrat)] text-base">
                    {course.fullDescription}
                  </p>
                </div>

                <div className="bg-white/60 p-6 rounded-xl border border-[#9181BC]/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-5 h-5 text-[#9181BC]" />
                    <h4 className="text-lg font-bold text-[#9181BC] font-[family-name:var(--font-montserrat)]">
                      Horaires disponibles
                    </h4>
                  </div>
                  <div className="space-y-3">
                    {course.schedule.map((slot, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gradient-to-r from-white to-[#F3E7DA]/30 p-4 rounded-lg border border-[#9181BC]/20 hover:shadow-md transition-shadow"
                      >
                        <span className="font-bold text-gray-900 font-[family-name:var(--font-montserrat)] text-base">
                          {slot.day}
                        </span>
                        <div className="flex items-center gap-3 text-gray-700">
                          <Clock size={16} className="text-[#9181BC]" />
                          <span className="font-semibold text-sm">{slot.time}</span>
                          <span className="text-xs bg-[#9181BC]/10 px-2 py-1 rounded-full">{slot.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[#9181BC]/5 to-[#F3E7DA]/20 p-6 rounded-xl border border-[#9181BC]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#9181BC] rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-[family-name:var(--font-montserrat)]">Instructeur</p>
                      <p className="text-lg font-bold text-[#9181BC] font-[family-name:var(--font-montserrat)]">
                        {course.instructor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-[#9181BC]/20">
                <Button
                  onClick={onClick}
                  variant="outline"
                  className="flex-1 border-[#9181BC] text-[#9181BC] hover:bg-[#9181BC]/10 font-bold font-[family-name:var(--font-montserrat)] py-3 rounded-xl bg-transparent transition-all duration-300"
                >
                  Fermer
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-[#9181BC] to-[#7a6ba8] hover:from-[#7a6ba8] hover:to-[#6b5b96] text-white font-bold font-[family-name:var(--font-montserrat)] py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Réserver maintenant
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}