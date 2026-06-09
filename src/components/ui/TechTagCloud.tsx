'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { TechTagData } from '@/types'

interface TechTagCloudProps {
  tags: TechTagData[]
  onTagClick?: (tag: TechTagData) => void
}

const categoryColors: Record<string, string> = {
  framework:  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  middleware: 'bg-green-500/10 text-green-400 border-green-500/20',
  database:   'bg-purple-500/10 text-purple-400 border-purple-500/20',
  ai:         'bg-amber-500/10 text-amber-400 border-amber-500/20',
  devops:     'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
}

export function TechTagCloud({ tags, onTagClick }: TechTagCloudProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {tags.map((tag, i) => (
        <motion.button
          key={tag.name}
          className={cn(
            'px-3 py-1.5 rounded-full text-xs border transition-all duration-200',
            categoryColors[tag.category] ?? 'bg-gray-500/10 text-gray-400 border-gray-500/20',
            onTagClick && 'cursor-pointer hover:scale-110'
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.03 }}
          onClick={() => onTagClick?.(tag)}
        >
          {tag.name}
        </motion.button>
      ))}
    </div>
  )
}
