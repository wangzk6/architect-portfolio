'use client'

import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { TabPanel } from '@/components/ui/TabPanel'
import { ArchitectureLayer } from '@/components/ui/ArchitectureLayer'
import { FlowPipeline } from '@/components/ui/FlowPipeline'
import { MetricCard } from '@/components/ui/MetricCard'
import { projects } from '@/data/projects'
import type { TabData } from '@/types'
import { cn } from '@/lib/cn'
import { useState, useCallback } from 'react'

export function AIAgentPlatform() {
  const project = projects[2]

  const renderContent = useCallback((tab: TabData) => (
    <TabContent tab={tab} />
  ), [])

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

      {/* 三大引擎卡片 */}
      {project.engines && (
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-dashboard-text text-center mb-6">
            三大核心引擎
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {project.engines.map((e, i) => (
              <div
                key={e.name}
                className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-5 text-center transition-all duration-300 hover:border-dashboard-accent/30 hover:scale-[1.02]"
              >
                <p className="text-sm font-bold text-dashboard-text mb-1">{e.name}</p>
                <p className="text-xs text-dashboard-muted mb-2">{e.description}</p>
                <div className="border-t border-dashboard-border pt-2 mt-2">
                  <p className="text-[11px] text-dashboard-muted">{e.scenarios}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 面板 */}
      {project.tabs && (
        <div className="mb-10 max-w-4xl mx-auto">
          <TabPanel
            tabs={project.tabs}
            renderContent={renderContent}
          />
        </div>
      )}

      {/* 总体指标 */}
      <div className={cn(
        'grid gap-4',
        'grid-cols-2 lg:grid-cols-4',
        'max-w-4xl mx-auto'
      )}>
        {project.metrics.map((m, i) => (
          <MetricCard key={m.label} {...m} delay={i * 200} />
        ))}
      </div>
    </SectionWrapper>
  )
}

/** Tab 内容渲染：overview + 架构层/管道 + 指标 */
function TabContent({ tab }: { tab: TabData }) {
  const [activeLayer, setActiveLayer] = useState<number | null>(null)

  return (
    <div>
      {/* Overview */}
      <p className="text-sm text-dashboard-muted leading-relaxed mb-6">
        {tab.content.overview}
      </p>

      {/* Architecture layers */}
      {tab.content.layers && (
        <div className="mb-6">
          <div className="flex flex-wrap justify-center gap-4">
            {tab.content.layers.map((layer, i) => (
              <ArchitectureLayer
                key={layer.name}
                {...layer}
                index={i}
                total={tab.content.layers!.length}
                isActive={activeLayer === i}
                onHover={(idx) => setActiveLayer(idx)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Pipeline */}
      {tab.content.pipeline && (
        <div className="mb-6">
          <FlowPipeline nodes={tab.content.pipeline} />
        </div>
      )}

      {/* Tab 内指标 */}
      {tab.content.metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl mt-6">
          {tab.content.metrics.map((m, i) => (
            <MetricCard key={m.label} {...m} delay={i * 200} />
          ))}
        </div>
      )}
    </div>
  )
}
