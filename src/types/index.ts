// ==================== Metric ====================
export interface MetricData {
  iconName: string;
  label: string;
  value: number;
  unit: string;
  trend: "up" | "stable";
  subValue?: string;
  subLabel: string;
}

// ==================== Project Data (Phase 2+) ====================
export type NodeLevel = "primary" | "secondary" | "tertiary";

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  from: string;
  to: string;
  level: NodeLevel;
  background: string;
  techs: string[];
  metrics: MetricData[];
  /** 架构分层（可观测中台、服务治理用） */
  layers?: ArchitectureLayerData[];
  /** 流式管道（日志中台、RAG用） */
  pipeline?: PipelineNodeData[];
  /** Tab 模块（AI Agent 用） */
  tabs?: TabData[];
  /** 引擎卡片（AI Agent 用） */
  engines?: EngineData[];
}

// ==================== Timeline ====================
export interface TimelineNodeData {
  year: string;
  project: string;
  company: "亚信" | "云智互动";
  role: string;
  level: NodeLevel;
  techs: string[];
  highlights: string[];
}

// ==================== Skill Radar ====================
export interface SkillRadarData {
  dimensions: SkillDimension[];
}

// ==================== Pipeline Node ====================
export interface PipelineNodeData {
  id: string;
  label: string;
  subLabel: string;
  iconName: string;
}

// ==================== Skill ====================
export interface SkillDimension {
  name: string;
  value: number;
  max: number;
}

export interface TechTag {
  name: string;
  weight?: number;
  relatedProject?: string;
  category: string;
}

// 别名，兼容组件导入
export type TechTagData = TechTag;

// ==================== Architecture ====================
export interface ArchitectureLayerData {
  name: string;
  techs: string[];
  problem: string;
  solution: string;
  responsibilities: string[];
}

// ==================== Tab Module (AI Agent) ====================
export interface TabData {
  id: string;
  label: string;
  iconName: string;
  content: {
    overview: string;
    layers?: ArchitectureLayerData[];
    pipeline?: PipelineNodeData[];
    metrics?: MetricData[];
  };
}

// ==================== Engine Card ====================
export interface EngineData {
  name: string;
  description: string;
  scenarios: string;
  metric: string;
}

// ==================== Chat ====================
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}
