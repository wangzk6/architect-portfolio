'use client'

import { useNumberTicker } from '@/hooks/useNumberTicker'

interface NumberTickerProps {
  target: number
  duration?: number
  delay?: number
  className?: string
}

export function NumberTicker({ target, duration, delay, className }: NumberTickerProps) {
  const { value, ref } = useNumberTicker({ target, duration, delay })

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
