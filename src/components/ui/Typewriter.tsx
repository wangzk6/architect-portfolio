'use client'

import { useTypewriter } from '@/hooks/useTypewriter'

export function Typewriter({ texts }: { texts: string[] }) {
  const text = useTypewriter(texts, 80, 40, 2000)
  return (
    <span>
      {text}
      <span className="animate-pulse text-dashboard-accent">|</span>
    </span>
  )
}
