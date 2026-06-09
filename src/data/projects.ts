import type { ProjectData } from '@/types'

export const projects: ProjectData[] = [
  // ==================================================================
  // Project 1: DOSM可观测中台架构
  // ==================================================================
  {
    id: 'observable',
    title: 'DOSM可观测中台架构',
    subtitle: '全域运维数据底座',
    role: 'Java架构师',
    from: '2021.08',
    to: '2022.06',
    level: 'primary',
    background:
      '传统运维体系中，主机、中间件、数据库、业务日志、服务调用等运维数据分散独立，形成大量数据孤岛，且缺乏标准化的日志处理、链路追踪、智能告警能力，导致生产故障排查周期长、运维人力成本高、业务风险不可控。本中台搭建"日志+链路追踪+监控告警"三位一体全域可观测数据底座，实现全域运维资源可视化、故障快速定位、自动化预警处置。',
    techs: [
      'SpringBoot', 'SpringCloud', 'MyBatis', 'Oracle',
      'Kafka', 'Elasticsearch', 'Logstash', 'Filebeat',
      'SkyWalking', 'Prometheus', 'Grafana', 'ECharts',
      'Redis', 'Nginx', 'Zookeeper',
    ],
    metrics: [
      { iconName: 'trending-up', label: '资源节点', value: 679, unit: '个', trend: 'up', subLabel: '全域运维数据采集覆盖' },
      { iconName: 'trending-up', label: '链路覆盖', value: 100, unit: '%', trend: 'up', subLabel: '微服务全链路追踪' },
      { iconName: 'minus', label: '架构层级', value: 6, unit: '层', trend: 'stable', subLabel: '一体化架构设计' },
    ],
    layers: [
      {
        name: '采集层',
        techs: ['Filebeat', 'Flume', 'Logstash', 'Shell'],
        problem: '采集碎片化、格式不统一',
        solution: '标准化采集体系搭建 + 自研 Shell 脚本方案',
        responsibilities: [
          '主导全场景业务日志标准化采集体系设计与落地',
          '自研基础设施自动化采集方案，批量 Shell 脚本采集主机/网络/进程数据',
          '搭建基于 SkyWalking 的微服务链路采集架构',
        ],
      },
      {
        name: '传输层',
        techs: ['Kafka 集群'],
        problem: '海量数据瞬时冲击',
        solution: 'Kafka 消息队列缓冲解耦架构',
        responsibilities: [
          '搭建 Kafka 消息队列缓冲解耦传输架构',
          '通过队列削峰填谷、异步解耦机制规避流量冲击',
        ],
      },
      {
        name: '处理层',
        techs: ['Logstash', 'Kafka API'],
        problem: '原始数据杂乱无规范',
        solution: '自研数据预处理转换程序 + 标准化日志处理',
        responsibilities: [
          '自研自定义业务数据预处理转换程序（Kafka Java API）',
          '落地全域日志标准化结构化处理机制',
          '优化数据处理链路性能阈值与适配能力',
        ],
      },
      {
        name: '存储层',
        techs: ['Elasticsearch', 'ClickHouse', 'Redis'],
        problem: '单一存储无法兼容多数据类型',
        solution: 'ES+ClickHouse+Redis 多引擎混搭存储架构',
        responsibilities: [
          '设计适配多场景的分层高效存储架构',
          '落地 ClickHouse 结构化时序数据存储方案',
          '搭建 ES 海量日志链路分布式存储检索体系',
          '引入 Redis 缓存机制优化平台响应效率',
        ],
      },
      {
        name: '查询层',
        techs: ['自研路由策略'],
        problem: '海量数据检索缓慢',
        solution: '智能查询路由机制',
        responsibilities: [
          '设计智能查询路由调度策略',
          '根据数据热度、存储分区自动匹配最优存储引擎',
        ],
      },
      {
        name: '可视化',
        techs: ['ECharts', 'Grafana'],
        problem: '运维感知滞后',
        solution: '自定义可视化大屏 + 多维度数据看板',
        responsibilities: [
          '搭建自定义可视化大屏与数据看板',
          '实现运维指标实时监控与展示',
        ],
      },
    ],
  },

  // ==================================================================
  // Project 2: DOSM日志中台
  // ==================================================================
  {
    id: 'log',
    title: 'DOSM日志中台',
    subtitle: '100W TPS 高并发日志处理架构',
    role: '架构师',
    from: '2022.06',
    to: '2024.06',
    level: 'primary',
    background:
      '传统日志系统存在两大核心瓶颈：高并发场景下海量日志同步采集挤压业务读写带宽，造成核心业务 TPS 抖动；单一 ES 架构在数据量突破百亿级后查询聚合性能断崖式下跌，无法支撑千亿、万亿级日志存储。本项目牵头完成日志中台全架构升级，搭建高并发、低延迟、可无限扩容的海量日志处理架构。',
    techs: [
      'SpringBoot', 'SpringCloud', 'Kafka', 'Flink',
      'Elasticsearch', 'ClickHouse', 'XXL-Job',
      'Filebeat', 'Oracle', 'MySQL', 'ECharts',
    ],
    metrics: [
      { iconName: 'trending-up', label: '峰值吞吐', value: 100, unit: 'W TPS', trend: 'up', subLabel: '日志中台实时处理' },
      { iconName: 'minus', label: '存储容量', value: 10000, unit: '亿+', trend: 'stable', subLabel: '冷热分层异构存储' },
      { iconName: 'trending-up', label: '查询延迟', value: 99, unit: '%', trend: 'up', subLabel: '智能路由查询 秒级响应' },
    ],
    pipeline: [
      { id: 'collect', label: '采集', subLabel: '100W TPS 资源隔离', iconName: 'Upload' },
      { id: 'transport', label: '传输', subLabel: 'Kafka 削峰解耦', iconName: 'Zap' },
      { id: 'compute', label: '计算', subLabel: 'Flink 实时清洗聚合', iconName: 'Cpu' },
      { id: 'store', label: '存储', subLabel: 'ES/ClickHouse 冷热分层', iconName: 'Database' },
    ],
  },

  // ==================================================================
  // Project 3: DOSM AI运维Agent智能体中台
  // ==================================================================
  {
    id: 'ai-agent',
    title: 'DOSM AI运维Agent智能体中台',
    subtitle: 'DOSM 智能助理「云小慧」核心大脑',
    role: '架构师',
    from: '2024.08',
    to: '至今',
    level: 'primary',
    background:
      '伴随企业 IT 架构云原生化，运维场景愈发复杂，传统"问答机器人+固定流程"模式存在意图识别不准、多轮对话断裂、记忆丢失、无法处理复杂任务等痛点。本中台作为 DOSM 智能助理"云小慧"的核心大脑，依托 LLM + ReAct 推理、DAG 流程编排、Harness 长任务三大核心引擎，构建"能听、能懂、能记、能做、能学"的数字化运维员工体系。',
    techs: [
      'SpringBoot', 'Spring Cloud Alibaba', 'FastAPI',
      'LangChain', 'LangGraph', 'ReAct', 'RAG',
      'Nacos', 'RocketMQ', 'Flink', 'Redis Cluster',
      'Milvus', 'Elasticsearch 8.x', 'PostgreSQL',
      'Docker', 'Kubernetes',
    ],
    metrics: [
      { iconName: 'trending-up', label: '问答准确率', value: 88, unit: '%', trend: 'up', subLabel: 'Top5 从 65% 提升至 88%' },
      { iconName: 'trending-up', label: '检索 MRR', value: 92, unit: '%', trend: 'up', subLabel: '从 0.50 提升至 0.92' },
      { iconName: 'trending-up', label: '故障诊断', value: 5, unit: 'min', trend: 'up', subLabel: 'P1/P2 从小时级降至 5 分钟' },
      { iconName: 'trending-up', label: '落地效率', value: 60, unit: '%', trend: 'up', subLabel: '新 Agent 落地周期缩短' },
    ],
    engines: [
      {
        name: 'ReAct 推理',
        description: '思考→行动→观察→反思',
        scenarios: '知识问答、资产查询、工单进度查询',
        metric: '意图识别准确',
      },
      {
        name: 'DAG 编排',
        description: '有向无环图流程编排',
        scenarios: '智能提单、告警根因分析、故障自愈',
        metric: '任务编排效率',
      },
      {
        name: 'Harness 长任务',
        description: '状态持久化 + 断点续跑',
        scenarios: '资源调度、数据库调优、自动化巡检',
        metric: '长任务成功率',
      },
    ],
    tabs: [
      {
        id: 'infra',
        label: '服务治理',
        iconName: 'Server',
        content: {
          overview:
            '搭建标准化、可观测、高可用、可复用、跨异构语言（Java + Go + Python）的智能体底层治理底座。主导打通 SpringCloud Java 生态与 Python AIGC 微服务生态壁垒，基于 Nacos 统一实现服务注册、配置管理与动态 RPC 通信。重构智能体中台接入层，设计全渠道统一会话网关体系。',
          layers: [
            {
              name: '服务治理 Infra',
              techs: ['SpringCloud', 'FastAPI', 'Nacos', 'Sentinel', 'Langfuse'],
              problem: 'Go/Java/Python 微服务异构割裂，Agent 开发碎片化',
              solution: '标准化 AgentService 分层架构 + 全链路异步 + SSE 流式通信',
              responsibilities: [
                '打通 SpringCloud Java 与 Python AIGC 微服务生态',
                '搭建 AgentService 标准化分层架构，新 Agent 落地缩短 60%',
                '设计 ReAct / Plan-Exec / Reflect 三类执行组合策略',
                '引入 Langfuse 搭建 AI 智能体可观测运维平台',
                '设计全渠道统一会话网关（企微/钉钉/飞书/Web）',
              ],
            },
          ],
          metrics: [
            { iconName: 'trending-up', label: '落地效率', value: 60, unit: '%', trend: 'up', subLabel: '新 Agent 落地周期缩短' },
          ],
        },
      },
      {
        id: 'rag',
        label: 'RAG 知识库',
        iconName: 'BookOpen',
        content: {
          overview:
            '主导 AIOps 领域高阶 RAG 知识库底座整体架构设计。搭建 BM25 + Embedding 混合检索架构，微调 BGE 运维领域适配模型，引入 Cross-Encoder 重排机制。完成 5000+ 份异构运维文档标准化处理，实现问答准确率从 65% 提升至 88%。',
          pipeline: [
            { id: 'parse', label: '文档解析', subLabel: '5000+ 异构文档标准化', iconName: 'FileText' },
            { id: 'chunk', label: '知识加工', subLabel: '智能切分 + 结构化入库', iconName: 'Cog' },
            { id: 'retrieve', label: '混合检索', subLabel: 'BM25 + Embedding + 重排', iconName: 'Search' },
            { id: 'generate', label: '问答生成', subLabel: '可溯源 + 合规审计', iconName: 'MessageSquare' },
          ],
          metrics: [
            { iconName: 'trending-up', label: '问答准确率', value: 88, unit: '%', trend: 'up', subLabel: 'Top5，从 65% 提升至 88%' },
            { iconName: 'trending-up', label: '检索 MRR', value: 92, unit: '%', trend: 'up', subLabel: '从 0.50 提升至 0.92' },
            { iconName: 'minus', label: '文档库', value: 5000, unit: '+', trend: 'stable', subLabel: '异构运维文档标准化' },
          ],
        },
      },
      {
        id: 'memory',
        label: '记忆体系',
        iconName: 'Brain',
        content: {
          overview:
            '设计四级分层记忆架构：槽位瞬时状态 → 对话栈工作记忆 → Flow 长期历史记忆 → 轮次原子状态。研发 Token 感知对话栈提纯机制，动态自适应裁剪对话内容。构建长期记忆分层体系，实现记忆自我修正。复杂运维场景对话准确率提升 40% 以上。',
          layers: [
            {
              name: '四级记忆',
              techs: ['Prompt', 'MemoryUpdateQueue', 'PostgreSQL', 'Redis'],
              problem: '多轮对话断裂、记忆丢失、LLM 窗口溢出、高并发状态错乱',
              solution: '分层记忆架构 + Token 感知提纯 + 双重锁并发控制',
              responsibilities: [
                '搭建槽位/工作记忆/长期记忆/原子快照四级分层架构',
                '研发 Token 感知对话栈提纯机制，解决上下文溢出',
                '实现原子状态快照 + MySQL 持久化 + 内存缓存',
                '攻坚双重锁防重入 + 防抖更新并发一致性',
                '搭建记忆自我修正机制，自动清理过期信息',
              ],
            },
          ],
          metrics: [
            { iconName: 'trending-up', label: '对话准确率', value: 40, unit: '%', trend: 'up', subLabel: '复杂场景提升' },
          ],
        },
      },
      {
        id: 'diagnosis',
        label: '日志诊断 Agent',
        iconName: 'Search',
        content: {
          overview:
            '搭建分布式链路归因推理引擎，设计实时日志调用链故障归因推理。创建五专业智能体协同诊断架构，复刻资深 SRE 排障逻辑。构建"智能巡检-实时诊断-复盘沉淀-迭代优化"全生命周期运维闭环。P1/P2 故障诊断从小时级压缩至 5 分钟，排查效率提升 70%。',
          pipeline: [
            { id: 'trace', label: '链路归因', subLabel: 'TraceID + 故障传播矩阵', iconName: 'GitBranch' },
            { id: 'collab', label: '多 Agent 协同', subLabel: '五大专业智能体诊断', iconName: 'Users' },
            { id: 'rag', label: 'RAG 联动', subLabel: '故障案例库 + 预案 Wiki', iconName: 'Database' },
            { id: 'evolve', label: '自进化闭环', subLabel: '巡检→诊断→复盘→迭代', iconName: 'RefreshCw' },
          ],
          metrics: [
            { iconName: 'trending-up', label: '诊断时间', value: 5, unit: 'min', trend: 'up', subLabel: 'P1/P2 故障，从小时级降至 5 分钟' },
            { iconName: 'trending-up', label: '排查效率', value: 70, unit: '%', trend: 'up', subLabel: '故障收敛效率提升' },
            { iconName: 'trending-up', label: '方案可执行率', value: 85, unit: '%', trend: 'up', subLabel: '从 50% 提升至 85%' },
          ],
        },
      },
      {
        id: 'report',
        label: '报告 Agent',
        iconName: 'FileText',
        content: {
          overview:
            '基于 LangGraph 框架设计整体架构，Create-Analyze-Plan-Write-Format-Review 六智能体闭环协作。研发长任务实时进度反馈架构（asyncio.Queue + SSE），设计断点容错恢复机制。打通监控/日志/工单/CMDB 全栈数据源接口，定制日报/周报/月报专属结构化模板。',
          pipeline: [
            { id: 'collect2', label: '数据采集', subLabel: '监控/日志/工单/CMDB', iconName: 'Database' },
            { id: 'analyze', label: '智能分析', subLabel: '指标聚合 + 趋势洞察', iconName: 'BarChart' },
            { id: 'write', label: '文案生成', subLabel: '多模板自适应匹配', iconName: 'Pen' },
            { id: 'review', label: '合规审核', subLabel: '内容可溯源 + 格式校验', iconName: 'CheckCircle' },
          ],
          metrics: [
            { iconName: 'trending-up', label: '编制效率', value: 90, unit: '%', trend: 'up', subLabel: '单份报表从 1-3h 缩至 5 分钟' },
            { iconName: 'trending-up', label: '格式错误率', value: 0, unit: '%', trend: 'up', subLabel: '趋近于零' },
          ],
        },
      },
    ],
  },
]
