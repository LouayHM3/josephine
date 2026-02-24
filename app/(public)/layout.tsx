import type React from "react"
import type { Metadata } from "next"
import { Poppins, Playfair_Display } from "next/font/google"

import { Suspense } from "react"
import { Navigation } from "../../components/(public)/Navbar"
import { Footer } from "../../components/(public)/footer"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Pilates Studio - Bien-être et Harmonie",
  description:
    "Découvrez notre studio de Pilates à Paris. Cours pour tous niveaux, instructeurs certifiés, équipement premium. Transformez votre corps et votre esprit.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} ${playfair.variable} font-sans text-gray-900 antialiased relative`}>
        <div className="floral-bg" aria-hidden />
        <div className="relative z-10">
          <Navigation />
          <main className="pt-24 md:pt-28">
            <Suspense fallback={null}>{children}</Suspense>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

