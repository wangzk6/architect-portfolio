import type { MetricData } from '@/types'

export const heroMetrics: MetricData[] = [
  {
    value: 10,
    unit: 'Years',
    label: '研发经验',
    subLabel: 'Java/Python/LLM 全栈',
    trend: 'up',
    iconName: 'trending-up',
  },
  {
    value: 100,
    unit: 'W TPS',
    label: '峰值吞吐',
    subLabel: '日志中台实时处理',
    trend: 'stable',
    iconName: 'minus',
  },
  {
    value: 5000,
    unit: '+',
    label: '异构文档',
    subLabel: '标准化 RAG 知识库',
    trend: 'up',
    iconName: 'trending-up',
  },
  {
    value: 88,
    unit: '%',
    label: 'AI 准确率',
    subLabel: '运维问答 Top5',
    trend: 'up',
    iconName: 'trending-up',
  },
]
