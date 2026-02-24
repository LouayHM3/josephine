"use client"

import { Children, useEffect, useRef, useState, type ReactNode } from "react"

type MotionVariant = "fadeIn" | "slideLeft" | "scaleIn"

const variantClass: Record<MotionVariant, string> = {
  fadeIn: "motion-fade-in",
  slideLeft: "motion-slide-left",
  scaleIn: "motion-scale-in",
}

interface MotionProps {
  children: ReactNode
  variant?: MotionVariant
  delay?: number
  threshold?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export function Motion({
  children,
  variant = "fadeIn",
  delay = 0,
  threshold = 0.08,
  className = "",
  as: Tag = "div",
}: MotionProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold, rootMargin: "0px 0px -20px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const baseClass = variantClass[variant]
  const visibleClass = visible ? "motion-visible" : ""

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${baseClass} ${visibleClass} ${className}`.trim()}
      style={visible && delay > 0 ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  )
}

interface MotionStaggerProps {
  children: ReactNode
  stagger?: number
  threshold?: number
  className?: string
}

export function MotionStagger({
  children,
  stagger = 0.08,
  threshold = 0.06,
  className = "",
}: MotionStaggerProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold, rootMargin: "0px 0px -30px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <div
          key={i}
          className={`motion-fade-in ${visible ? "motion-visible" : ""}`}
          style={visible ? { animationDelay: `${i * stagger}s` } : undefined}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
