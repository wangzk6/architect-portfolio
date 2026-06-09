'use client'

import { TrendingUp, Minus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NumberTicker } from './NumberTicker'
import type { MetricData } from '@/types'

interface MetricCardProps extends MetricData {
  delay?: number
}

export function MetricCard({ value, unit, label, subLabel, trend, delay = 0 }: MetricCardProps) {
  return (
    <div className={cn(
      'rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-6 transition-all duration-300',
      'hover:scale-[1.02] hover:border-dashboard-accent/30 hover:shadow-lg hover:shadow-dashboard-accent/5'
    )}>
      {/* 顶部：标签 + 趋势图标 */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-dashboard-muted uppercase tracking-wider">{label}</span>
        <span className={cn(
          'flex items-center gap-1 text-xs',
          trend === 'up' ? 'text-dashboard-success' : 'text-dashboard-muted'
        )}>
          {trend === 'up' ? <TrendingUp className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
        </span>
      </div>

      {/* 大数字 + 单位 */}
      <div className="flex items-baseline gap-1 mb-1">
        <NumberTicker target={value} delay={delay} className="text-4xl font-bold font-mono text-dashboard-text" />
        <span className="text-lg text-dashboard-muted font-medium">{unit}</span>
      </div>

      {/* 副标题 */}
      <p className="text-xs text-dashboard-muted">{subLabel}</p>
    </div>
  )
}
