'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { MetricCard } from '@/components/ui/MetricCard'
import { Typewriter } from '@/components/ui/Typewriter'
import { profile } from '@/data/profile'
import { heroMetrics } from '@/data/metrics'

const roles = ['LLM 智能体架构师', 'Java架构师', 'AI Agent 落地者']

export function HeroDashboard() {
  const scrollToNext = () => {
    document.getElementById('observable')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center">
      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* 名字 */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-dashboard-text mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {profile.name}
        </motion.h1>

        {/* 打字机岗位 */}
        <motion.div
          className="text-xl md:text-2xl text-dashboard-accent mb-2 h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Typewriter texts={roles} />
        </motion.div>

        {/* 一句话 */}
        <motion.p
          className="text-dashboard-muted mt-4 mb-16 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {profile.subtitle}
        </motion.p>

        {/* 指标卡片 */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {heroMetrics.map((metric, i) => (
            <MetricCard key={metric.label} {...metric} delay={i * 200} />
          ))}
        </motion.div>
      </div>

      {/* 向下滚动箭头 */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-dashboard-muted hover:text-dashboard-accent transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, duration: 1.5, y: { repeat: Infinity, duration: 2 } }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  )
}
