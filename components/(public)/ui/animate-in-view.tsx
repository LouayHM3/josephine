"use client"

import { useEffect, useRef, useState } from "react"

interface AnimateInViewProps {
  children: React.ReactNode
  className?: string
  threshold?: number
}

export function AnimateInView({ children, className = "", threshold = 0.08 }: AnimateInViewProps) {
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: "0px 0px -30px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      className={`section-animate ${inView ? "section-in-view" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
