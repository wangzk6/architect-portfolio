'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { TimelineNode } from '@/components/ui/TimelineNode'
import { timelineNodes, phaseLabels, evolutionLines } from '@/data/timeline'

export function CareerTimeline() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <SectionWrapper id="timeline" title="10年能力跃迁" subtitle="从初级研发到架构师，从单体到AI Native">
      {/* 两段叙事标签 */}
      <div className="flex justify-center gap-12 mb-16">
        {phaseLabels.map((phase, i) => (
          <div key={i} className="text-center">
            <p className="text-lg font-bold text-dashboard-text">{phase.label}</p>
            <p className="text-xs text-dashboard-muted mt-1">{phase.subLabel}</p>
            <p className="text-[10px] text-dashboard-muted">{phase.range}</p>
          </div>
        ))}
      </div>

      {/* 积累期概述 */}
      <div className="max-w-2xl mx-auto mb-12 p-5 rounded-xl border border-dashboard-border bg-dashboard-card/40 backdrop-blur-sm">
        <p className="text-sm text-dashboard-muted leading-relaxed">
          <span className="text-dashboard-warning font-medium">🌱 基础积累期（亚信科技 · 2016-2021）：</span>
          5 年电信行业核心系统研发经验，从初级研发成长为高级 Java 开发。
          主导 AOP 运维监控系统从 0 到 1 搭建，为后来可观测中台的架构设计埋下种子；
          负责中国联通积分商城架构重构与全量容器化迁移，完成从单体到云原生的技术跃迁；
          支撑日均千万级统一认证请求。
          这段经历奠定了我在高并发、分布式、运维监控领域的工程底座。
        </p>
      </div>

      {/* 时间线 */}
      <div className="relative">
        {/* 水平轴线 */}
        <div className="absolute top-[22px] left-0 right-0 h-px bg-dashboard-border hidden lg:block" />

        {/* 公司切换分隔 */}
        <div className="absolute top-0 bottom-0 left-1/2 w-px border-l border-dashed border-dashboard-warning/30 hidden lg:block">
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-dashboard-warning whitespace-nowrap">
            跳槽 →
          </span>
        </div>

        {/* 节点 */}
        <div className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-between gap-y-12 gap-x-6">
          {timelineNodes.map((node, i) => (
            <TimelineNode
              key={node.year + node.project}
              data={node}
              index={i}
              isActive={activeIndex === i}
              onHover={setActiveIndex}
            />
          ))}
        </div>
      </div>

      {/* 能力进化主线 */}
      <div className="mt-16 space-y-2 text-center">
        {evolutionLines.map((line, i) => (
          <motion.p
            key={i}
            className="text-xs text-dashboard-muted"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.2 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </SectionWrapper>
  )
}
