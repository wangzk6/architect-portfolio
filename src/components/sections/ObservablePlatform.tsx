'use client'

import { useState } from 'react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { ArchitectureLayer } from '@/components/ui/ArchitectureLayer'
import { MetricCard } from '@/components/ui/MetricCard'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'

export function ObservablePlatform() {
  const project = projects[0]
  const [activeLayer, setActiveLayer] = useState<number | null>(null)

  return (
    <SectionWrapper
      id={project.id}
      title={project.title}
      subtitle={`${project.role} · ${project.from} – ${project.to}`}
    >
      {/* 项目背景 */}
      <p className="text-sm text-dashboard-muted leading-relaxed mb-10 max-w-3xl mx-auto text-center">
        {project.background}
      </p>

      {/* 六层架构图 */}
      <div className="flex flex-wrap justify-center gap-4 lg:gap-6 mb-10">
        {project.layers!.map((layer, i) => (
          <ArchitectureLayer
            key={layer.name}
            {...layer}
            index={i}
            total={project.layers!.length}
            isActive={activeLayer === i}
            onHover={(idx) => setActiveLayer(idx)}
          />
        ))}
      </div>

      {/* 技术栈标签 */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {project.techs.map(t => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-full bg-dashboard-accent/5 border border-dashboard-border text-dashboard-muted"
          >
            {t}
          </span>
        ))}
      </div>

      {/* 成果指标卡片 */}
      <div className={cn(
        'grid gap-4',
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        'max-w-3xl mx-auto'
      )}>
        {project.metrics.map((m, i) => (
          <MetricCard key={m.label} {...m} delay={i * 200} />
        ))}
      </div>
    </SectionWrapper>
  )
}
