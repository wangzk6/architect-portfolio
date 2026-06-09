'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { PipelineNodeData } from '@/types'
import { cn } from '@/lib/cn'

interface FlowPipelineProps {
  nodes: PipelineNodeData[]
  animated?: boolean
  className?: string
}

export function FlowPipeline({ nodes, animated = true, className }: FlowPipelineProps) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-0', className)}>
      {nodes.map((node, i) => (
        <div key={node.id} className="flex items-center">
          <motion.div
            className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm px-5 py-3 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <p className="text-sm font-bold text-dashboard-text">{node.label}</p>
            <p className="text-[11px] text-dashboard-muted mt-0.5">{node.subLabel}</p>
          </motion.div>

          {i < nodes.length - 1 && (
            <div className="flex items-center mx-2">
              <div className="relative w-12 h-0.5 bg-dashboard-border">
                {animated && (
                  <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-dashboard-accent/60 animate-flow-right" />
                )}
              </div>
              <ArrowRight className="w-3 h-3 text-dashboard-muted -ml-1" />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
