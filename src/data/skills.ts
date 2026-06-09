import type { SkillRadarData, TechTagData } from '@/types'

export const skillRadar: SkillRadarData = {
  dimensions: [
    { name: 'Java',       value: 95, max: 100 },
    { name: 'Python',     value: 70, max: 100 },
    { name: 'AI Agent',   value: 85, max: 100 },
    { name: '分布式',     value: 90, max: 100 },
    { name: '中间件',     value: 88, max: 100 },
    { name: '运维/DevOps', value: 85, max: 100 },
  ],
}

export const techTags: TechTagData[] = [
  // 框架
  { name: 'SpringBoot',          category: 'framework', relatedProject: 'observable' },
  { name: 'SpringCloud',         category: 'framework', relatedProject: 'observable' },
  { name: 'MyBatis',             category: 'framework', relatedProject: 'observable' },
  { name: 'FastAPI',             category: 'framework', relatedProject: 'ai-agent' },
  { name: 'Netty',               category: 'framework' },
  // AI
  { name: 'LangChain',           category: 'ai', relatedProject: 'ai-agent' },
  { name: 'LangGraph',           category: 'ai', relatedProject: 'ai-agent' },
  { name: 'ReAct',               category: 'ai', relatedProject: 'ai-agent' },
  { name: 'RAG',                 category: 'ai', relatedProject: 'ai-agent' },
  { name: 'Milvus',              category: 'ai', relatedProject: 'ai-agent' },
  { name: 'DeepSeek',            category: 'ai', relatedProject: 'ai-agent' },
  // 中间件
  { name: 'Kafka',               category: 'middleware', relatedProject: 'log' },
  { name: 'Flink',               category: 'middleware', relatedProject: 'log' },
  { name: 'RocketMQ',            category: 'middleware' },
  { name: 'Elasticsearch',       category: 'middleware', relatedProject: 'log' },
  { name: 'ClickHouse',          category: 'middleware', relatedProject: 'log' },
  { name: 'Redis',               category: 'middleware' },
  { name: 'Zookeeper',           category: 'middleware' },
  { name: 'Nacos',               category: 'middleware', relatedProject: 'ai-agent' },
  { name: 'Sentinel',            category: 'middleware' },
  // 数据库
  { name: 'MySQL',               category: 'database' },
  { name: 'Oracle',              category: 'database' },
  { name: 'PostgreSQL',          category: 'database', relatedProject: 'ai-agent' },
  { name: 'MongoDB',             category: 'database' },
  // DevOps
  { name: 'Docker',              category: 'devops' },
  { name: 'Kubernetes',          category: 'devops' },
  { name: 'Jenkins',             category: 'devops' },
  { name: 'Prometheus',          category: 'devops', relatedProject: 'observable' },
  { name: 'Grafana',             category: 'devops', relatedProject: 'observable' },
  { name: 'SkyWalking',          category: 'devops', relatedProject: 'observable' },
  { name: 'Nginx',               category: 'devops' },
]

export const softSkills = [
  '分布式系统设计', '容量评估', '架构建模(UML/Visio)',
  '弹性扩容', '高可用保障', '技术方案评审',
]
