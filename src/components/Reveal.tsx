'use client'
import { useEffect, useRef } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'left'
  delay?: number
}

export default function Reveal({ children, className = '', direction = 'up', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cls = direction === 'left' ? 'reveal-left' : 'reveal'
    el.classList.add(cls)
    if (delay) el.style.transitionDelay = `${delay}ms`

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          obs.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [direction, delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
