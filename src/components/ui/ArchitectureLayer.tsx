'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { ArchitectureLayerData } from '@/types'

interface ArchitectureLayerProps extends ArchitectureLayerData {
  index: number
  total: number
  isActive: boolean
  onHover: (index: number | null) => void
}

export function ArchitectureLayer({
  index, total, isActive, onHover,
  name, techs, problem, solution, responsibilities,
}: ArchitectureLayerProps) {
  return (
    <div className="relative">
      {/* 节点卡片 */}
      <motion.div
        className={cn(
          'rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-4 cursor-pointer transition-all duration-300 text-center min-w-[120px]',
          isActive
            ? 'border-dashboard-accent shadow-lg shadow-dashboard-accent/20 scale-105 z-10'
            : 'opacity-60 hover:opacity-80'
        )}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12 }}
      >
        <p className="text-sm font-bold text-dashboard-accent mb-1">{name}</p>
        <div className="flex flex-wrap justify-center gap-1">
          {techs.map(t => (
            <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-dashboard-accent/10 text-dashboard-muted">
              {t}
            </span>
          ))}
        </div>
      </motion.div>

      {/* 连接线（非最后一个节点） */}
      {index < total - 1 && (
        <div className="absolute top-1/2 -right-2 w-4 h-px bg-dashboard-border hidden lg:block">
          <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-dashboard-accent/50 animate-flow-right" />
        </div>
      )}

      {/* Hover 详情浮层 */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute top-full mt-3 left-0 w-72 rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-4 z-20"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p className="text-xs text-dashboard-warning mb-1">痛点：{problem}</p>
            <p className="text-xs text-dashboard-success mb-2">方案：{solution}</p>
            <ul className="text-xs text-dashboard-muted space-y-1">
              {responsibilities.map((r, i) => (
                <li key={i} className="flex gap-1">
                  <span className="text-dashboard-accent shrink-0">·</span>
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
