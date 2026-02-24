"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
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
  const pathname = usePathname()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] flex justify-center px-3 pt-3 md:pt-4 pointer-events-none">
      <nav
        className="pointer-events-auto w-full max-w-6xl rounded-2xl md:rounded-3xl overflow-hidden bg-[#1f1633] border border-white/10 shadow-xl"
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.25)" }}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-[#f3e7da] flex items-center justify-center overflow-hidden">
              <Image
                src="/LOGO_Josephine_pilates.png"
                alt="Josephine Pilates"
                width={40}
                height={40}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#d6c8ff]">
                Josephine Studio
              </p>
              <p className="font-serif text-lg sm:text-xl font-semibold text-white tracking-tight">
                Pilates ℰ bien-etre
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  px-4 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${pathname === item.href
                    ? "text-white bg-white/15"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="h-10 w-10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#2a2038]">
          <nav className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === item.href
                    ? "text-white bg-white/15"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          </div>
        )}
      </nav>
    </header>
  )
}
