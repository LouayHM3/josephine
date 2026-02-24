"use client"

import Image from "next/image"
import { Motion, MotionStagger } from "../ui/motion"

export function PhilosophySection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-[#f3e7da]/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <Motion variant="slideLeft" className="relative w-full lg:w-[400px] h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden shadow-lg flex-shrink-0 bg-gray-100">
            <Image
              src="/philosophyhome.jpg"
              alt="Studio Pilates"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 380px"
            />
          </Motion>
          <MotionStagger stagger={0.1} className="lg:text-left flex-1 space-y-8">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#9181BC] tracking-wider">
              𝓃𝑜𝓉𝓇𝑒 𝓅𝒽𝒾𝓁𝑜𝓈𝑜𝓅𝒽𝒾𝑒
            </h2>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed font-light">
              Plus qu&apos;une méthode, le Pilates est un art de vivre : il réunit le corps et l&apos;esprit dans un même mouvement, pour cultiver force, souplesse et sérénité.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
              Chez Josephine Studio, nous vous accompagnons avec bienveillance, que vous débutiez ou que vous approfondissiez votre pratique. Chaque cours est pensé pour que vous repartiez plus aligné·e et plus présent·e.
            </p>
            <div className="flex flex-wrap gap-12 pt-4">
              <div>
                <span className="block text-3xl md:text-4xl font-light text-[#9181BC] font-serif">500+</span>
                <span className="text-sm text-gray-600 uppercase tracking-widest font-light">Élèves accompagnés</span>
              </div>
              <div>
                <span className="block text-3xl md:text-4xl font-light text-[#9181BC] font-serif">10+</span>
                <span className="text-sm text-gray-600 uppercase tracking-widest font-light">Années d&apos;expérience</span>
              </div>
            </div>
          </MotionStagger>
        </div>
      </div>
    </section>
  )
}
