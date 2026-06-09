import type { TimelineNodeData } from '@/types'

export const timelineNodes: TimelineNodeData[] = [
  // ==================================================================
  // 亚信时期 · 基础积累期（2016-2021）
  // ==================================================================
  {
    year: '2016.11',
    project: 'AOP运维监控系统',
    company: '亚信',
    role: '初级→Java开发',
    level: 'secondary',
    techs: ['SpringMVC', 'MyBatis', 'Oracle', 'Kafka', 'ELK', 'ECharts'],
    highlights: [
      '从0到1搭建全维度监控体系，覆盖主机/中间件/数据库/业务日志四大维度',
      '自研Shell脚本实现主机/网络/进程自动化采集，JSON标准化封装',
      '系统上线后故障感知从"用户投诉驱动"变为"系统主动发现"',
    ],
  },
  {
    year: '2017.08',
    project: 'AOP接口集成平台',
    company: '亚信',
    role: 'Java开发',
    level: 'secondary',
    techs: ['Servlet', 'EQL', 'Oracle', 'MySQL', 'Redis', 'Zookeeper', 'WebLogic'],
    highlights: [
      '搭建AOP统一接口集成平台，将繁重的多接口调用业务处理集中化',
      '负责全国多省份定制化接口方案设计与落地',
      '引入Redis+Zookeeper实现分布式会话与配置管理',
    ],
  },
  {
    year: '2018.05',
    project: '中国联通新客服系统',
    company: '亚信',
    role: 'Java开发',
    level: 'tertiary',
    techs: ['SpringBoot', 'MySQL', 'Druid', 'Redis', 'Pinpoint', 'Docker', '联通天宫云'],
    highlights: ['客服系统版本跃迁，首次接触容器化部署与链路追踪，支撑全国线上业务办理'],
  },
  {
    year: '2019.05',
    project: '积分商城2.0云化',
    company: '亚信',
    role: '核心开发',
    level: 'secondary',
    techs: ['SpringMVC', 'EQL', 'Druid', 'MySQL', 'Docker', '联通天宫云'],
    highlights: [
      '主导单体架构拆分，将商城划分为订单/支付/用户等独立微服务',
      '独立负责支付中心的架构设计与核心功能开发',
      '完成物理机到天宫云的全量容器化迁移，扩缩容从小时级降至分钟级',
    ],
  },
  {
    year: '2020.08',
    project: '中国联通统一认证',
    company: '亚信',
    role: '高级Java开发',
    level: 'secondary',
    techs: ['SpringBoot', 'MySQL', 'Redis', 'Nginx', 'Docker'],
    highlights: [
      '负责统一认证中心后端核心链路，承接手厅/网厅/微信厅等多渠道登录认证',
      '设计Ticket换Token、Token换用户信息的高并发认证链路',
      '支撑日均千万级认证请求，保障多渠道高可用',
    ],
  },

  // ==================================================================
  // 云智互动 · 架构跃迁期（2021-至今）
  // ==================================================================
  {
    year: '2021.08',
    project: '可观测中台',
    company: '云智互动',
    role: 'Java架构师',
    level: 'primary',
    techs: ['SpringCloud', 'Kafka', 'ES', 'ClickHouse', 'SkyWalking', 'Prometheus'],
    highlights: [
      '统筹六层一体化架构设计与落地，覆盖679个运维资源节点',
      '搭建ES+ClickHouse多引擎混搭存储，消除数据孤岛',
      '全链路追踪100%覆盖，故障感知从被动变主动',
    ],
  },
  {
    year: '2022.06',
    project: '日志中台',
    company: '云智互动',
    role: '架构师',
    level: 'primary',
    techs: ['Kafka', 'Flink', 'ES', 'ClickHouse', 'XXL-Job', 'SpringBoot'],
    highlights: [
      '重构Kafka+Flink流式架构，支撑100W TPS高并发日志处理',
      '搭建ES+ClickHouse冷热分层，突破百亿级查询性能瓶颈',
      '实现日志采集与业务读写资源完全隔离，杜绝业务TPS抖动',
    ],
  },
  {
    year: '2022.12',
    project: '低代码平台',
    company: '云智互动',
    role: '架构师',
    level: 'secondary',
    techs: ['SpringBoot', 'MyBatis', 'PostgreSQL', 'ServiceNow'],
    highlights: [
      '基于ServiceNow搭建企业级低代码ITSM平台，自研内部逻辑流转框架替代传统Activiti',
      '采用敏捷开发模式实现快速迭代与持续交付，以最经济成本助力客户快速搭建IT服务体系',
      '建立严格质量管理与风险应对机制，项目成功上线并完成成果展示与全面复盘',
    ],
  },
  {
    year: '2024.08',
    project: 'AI Agent中台',
    company: '云智互动',
    role: '架构师',
    level: 'primary',
    techs: ['LangChain', 'LangGraph', 'RAG', 'ReAct', 'Milvus', 'FastAPI', 'Nacos'],
    highlights: [
      '搭建ReAct/DAG/Harness三大引擎，构建能听能懂能记能做的数字化运维员工',
      'RAG知识库底座问答准确率65%→88%，MRR 0.50→0.92',
      'P1/P2故障诊断时间从小时级压缩至5分钟内',
    ],
  },
]

export const phaseLabels = [
  { label: '🌱 基础积累期', subLabel: '亚信科技 · 5年 · 初级→高级开发', range: '2016-2021' },
  { label: '🚀 架构跃迁期', subLabel: '云智互动 · 4年+ · Java架构师', range: '2021-至今' },
]

export const evolutionLines = [
  '单体架构 → SOA → 微服务 → 云原生 → AI Native',
  '脚本运维 → 自动化运维 → 平台化运维 → AI 智能运维',
  '执行者 → 核心骨干 → 架构师 → 技术领导者',
]
