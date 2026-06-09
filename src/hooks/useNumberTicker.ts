'use client'

import { useState, useEffect, useRef } from 'react'

interface UseNumberTickerOptions {
  target: number
  duration?: number
  delay?: number
  once?: boolean
}

export function useNumberTicker({ target, duration = 1500, delay = 0, once = true }: UseNumberTickerOptions) {
  const [value, setValue] = useState(0)
  const [hasPlayed, setHasPlayed] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (once && hasPlayed) return

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            const startTime = performance.now()
            const animate = (now: number) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setValue(Math.round(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
            }
            requestAnimationFrame(animate)
            setHasPlayed(true)
          }, delay)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, delay, once, hasPlayed])

  const formatted = value.toLocaleString('en-US')

  return { value: formatted, ref }
}
