'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { TimelineNodeData } from '@/types'

interface TimelineNodeProps {
  data: TimelineNodeData
  index: number
  isActive: boolean
  onHover: (index: number | null) => void
}

const levelStyles = {
  primary:  { dot: 'w-5 h-5 border-2 border-dashboard-accent bg-dashboard-accent/20 shadow-lg shadow-dashboard-accent/30', card: 'min-h-[180px]' },
  secondary:{ dot: 'w-4 h-4 border border-dashboard-accent/60 bg-dashboard-accent/10', card: 'min-h-[120px]' },
  tertiary: { dot: 'w-2.5 h-2.5 border border-dashboard-border bg-dashboard-muted', card: 'min-h-[60px]' },
}

export function TimelineNode({ data, index, isActive, onHover }: TimelineNodeProps) {
  const { dot, card } = levelStyles[data.level]

  return (
    <motion.div
      className="relative flex flex-col items-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      {/* 年份 */}
      <span className="text-[10px] text-dashboard-muted mb-2 font-mono">{data.year}</span>

      {/* 圆点 + 竖线 */}
      <div className="relative flex flex-col items-center">
        <div className={cn('rounded-full transition-all duration-300 z-10', dot, isActive && 'scale-125')} />
        <div className="w-px h-3 bg-dashboard-border" />
      </div>

      {/* 卡片 */}
      {data.level !== 'tertiary' ? (
        <motion.div
          className={cn(
            'rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-3 w-36 text-center transition-all duration-300',
            card,
            isActive && 'border-dashboard-accent/50 shadow-lg shadow-dashboard-accent/10 scale-105'
          )}
          animate={isActive ? { scale: 1.05 } : { scale: 1 }}
        >
          <p className="text-xs font-bold text-dashboard-text mb-1">{data.project}</p>
          <p className="text-[10px] text-dashboard-muted mb-1">{data.role}</p>

          {isActive && (data.level === 'primary' || data.level === 'secondary') && (
            <motion.ul
              className="text-[10px] text-dashboard-muted text-left space-y-0.5 mt-2 pt-2 border-t border-dashboard-border"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              {data.highlights.map((h, i) => (
                <li key={i} className="flex gap-1">
                  <span className="text-dashboard-accent shrink-0">·</span>
                  {h}
                </li>
              ))}
            </motion.ul>
          )}
        </motion.div>
      ) : (
        isActive && (
          <motion.div
            className="absolute top-full mt-1 rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm px-2 py-1 z-20 whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-[10px] text-dashboard-text">{data.project}</p>
          </motion.div>
        )
      )}
    </motion.div>
  )
}
