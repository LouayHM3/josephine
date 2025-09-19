"use client"

import { MapPin } from "lucide-react"

export function MapSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-foreground mb-6 font-sans">Nous Trouver</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-sans">
            Notre studio est idéalement situé au cœur de la ville, facilement accessible en métro, bus ou voiture.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-muted rounded-lg h-96 flex items-center justify-center border border-border">
            <div className="text-center text-muted-foreground">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary-foreground" />
              </div>
              <p className="text-lg font-semibold font-sans">Carte Interactive</p>
              <p className="text-sm font-sans">123 Rue du Bien-être, Centre-ville</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
