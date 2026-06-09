'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

interface SectionWrapperProps {
  id: string
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
} as const

export function SectionWrapper({ id, title, subtitle, children, className }: SectionWrapperProps) {
  return (
    <section id={id} className="relative">
      <motion.div
        className={cn('mx-auto max-w-5xl px-6 py-24 md:py-32', className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
      >
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {title && <h2 className="text-3xl md:text-4xl font-bold text-dashboard-text">{title}</h2>}
            {subtitle && <p className="mt-3 text-dashboard-muted">{subtitle}</p>}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  )
}
