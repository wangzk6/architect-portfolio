'use client'

import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { FlowPipeline } from '@/components/ui/FlowPipeline'
import { MetricCard } from '@/components/ui/MetricCard'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'

export function LogPlatform() {
  const project = projects[1]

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

      {/* 流式管道 */}
      {project.pipeline && (
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-dashboard-text text-center mb-6">
            流式处理管道
          </h3>
          <FlowPipeline nodes={project.pipeline} />
        </div>
      )}

      {/* 冷热分层对比 */}
      <div className="mb-10 max-w-xl mx-auto">
        <h3 className="text-lg font-semibold text-dashboard-text text-center mb-6">
          🔥 冷热分层存储架构
        </h3>
        <div className="grid grid-cols-3 gap-4 items-center">
          {/* ES 热集群 */}
          <div className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-5 text-center">
            <p className="text-sm font-bold text-dashboard-accent mb-2">ES 热集群</p>
            <ul className="text-xs text-dashboard-muted space-y-1">
              <li>近 10 天热点数据</li>
              <li>按天拆分索引</li>
              <li>高频检索优化</li>
            </ul>
          </div>

          {/* 中间智能路由 */}
          <div className="flex items-center justify-center text-xs text-dashboard-warning text-center">
            ↕ 智能查询路由 ↕
          </div>

          {/* CH 冷集群 */}
          <div className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-5 text-center">
            <p className="text-sm font-bold text-dashboard-success mb-2">CH 冷集群</p>
            <ul className="text-xs text-dashboard-muted space-y-1">
              <li>历史全量数据</li>
              <li>低成本归档</li>
              <li>列式聚合查询</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 关键技术标签 */}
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

      {/* 指标卡片 */}
      <div className={cn(
        'grid gap-4',
        'grid-cols-1 sm:grid-cols-3',
        'max-w-3xl mx-auto'
      )}>
        {project.metrics.map((m, i) => (
          <MetricCard key={m.label} {...m} delay={i * 200} />
        ))}
      </div>
    </SectionWrapper>
  )
}
