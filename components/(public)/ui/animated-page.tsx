"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface AnimatedPageProps {
  children: React.ReactNode
}

export function AnimatedPage({ children }: AnimatedPageProps) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 will-change-transform pointer-events-none"
        style={{
          transform: `translate3d(0, ${scrollY * 0.2}px, 0)`,
          background:
            "radial-gradient(circle at 20% 80%, var(--lavender) 0%, transparent 45%), radial-gradient(circle at 80% 20%, var(--lavender-lighter) 0%, transparent 45%)",
        }}
      />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-40 h-40 bg-[var(--lavender)]/15 rounded-full blur-2xl"
          style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
        />
        <div
          className="absolute top-3/4 right-1/4 w-56 h-56 bg-[var(--lavender-light)]/20 rounded-full blur-3xl"
          style={{ transform: `translate3d(0, ${scrollY * -0.08}px, 0)` }}
        />
        <div
          className="absolute top-1/2 left-2/3 w-32 h-32 bg-[var(--lavender)]/12 rounded-full blur-xl"
          style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
        />
      </div>
      <div className="relative z-20">{children}</div>
    </div>
  )
}
