"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "./ui/button"

const navItems = [
  { name: "Accueil", href: "/" },
  { name: "À Propos", href: "/about" },
  { name: "Cours", href: "/courses" },
  { name: "Événements", href: "/events" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
        scrolled
        ? "bg-[#9181BC]/10 backdrop-blur shadow-full" // ← Transparent sur scroll
        : "bg-white/80 backdrop-blur-md shadow-md border-b border-gray-200" 
      }`}
    >
      {/* Container compact et centré */}
      <div className="max-w-4xl  px-1 sm:px-2 lg:px-25">
        <div className="flex items-center justify-between h-18">
          {/* Logo + Nom du site - Tout à gauche */}
          <Link href="/" className="flex items-center space-x-4 flex-shrink-0">
            <img
              src="/LOGO_Josephine_pilates.png"
              alt="Josephine Pilates Academy Logo"
              className="h-20 w-20 object-contain drop-shadow-xl"
            />
            <span className="font-bold text-3xl text-[#9181BC] drop-shadow-2xl tracking-tight hidden md:block">
              Josephine Pilates Academy
            </span>
            <span className="font-bold text-2xl text-[#9181BC] drop-shadow-2xl tracking-tight md:hidden">
              Josephine Pilates
            </span>
          </Link>

          {/* Menu Desktop - Tout à droite */}
          <div className="hidden md:flex px-50 sm:px-2 lg:px-150 flex-shrink-0">
            <div className="flex items-center space-x-8 lg:space-x-10">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-xl font-medium transition-all duration-300 hover:text-[#9181BC] ${
                    pathname === item.href
                      ? "text-[#9181BC] border-b-2 border-[#9181BC] pb-1"
                      : scrolled
                      ? "text-[#9181BC]/90"
                      : "text-[#9181BC]/90"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Bouton menu mobile - À droite sur mobile */}
          <div className="md:hidden flex-shrink-0">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsOpen(!isOpen)}
              className={scrolled ? "text-[#9181BC]" : "text-[#9181BC]"}
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </Button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isOpen && (
          <div className="md:hidden pb-6">
            <div className="mx-4 pt-4 space-y-2 bg-white/20 backdrop-blur-xl rounded-b-2xl border border-[#9181BC]/30 shadow-xl">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-6 py-4 text-xl font-medium rounded-xl transition-all text-center ${
                    pathname === item.href
                      ? "text-[#9181BC] bg-white/30"
                      : "text-[#9181BC] hover:text-[#9181BC] hover:bg-[#9181BC]/50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}