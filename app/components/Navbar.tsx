"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { name: "Accueil", href: "/" },
  { name: "À Propos", href: "/about" },
  { name: "Cours", href: "/courses" },
  { name: "Événements", href: "/events" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img
            src="/LOGO_Josephine_pilates.png"
            alt="Josephine Pilates Academy Logo"
            className="w-18 h-18 object-contain"
          />
            <span className="font-semibold text-2xl text-gray-900">Josephine Pilates Academy </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-lg font-medium transition-colors hover:text-[#9181BC] ${
                  pathname === item.href ? "text-[#9181BC] border-b-2 border-[#9181BC] pb-1" : "text-gray-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button className="bg-[#9181BC] hover:bg-[#7a6ba8] text-white text-lg px-6 py-3">Réserver un cours</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors hover:text-[#9181BC] hover:bg-gray-50 rounded-md ${
                    pathname === item.href ? "text-[#9181BC] bg-gray-50" : "text-gray-700"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <Button className="w-full bg-[#9181BC] hover:bg-[#7a6ba8] text-white">Réserver un cours</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}