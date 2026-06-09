export const SITE_CONFIG = {
  name: "王宗凯",
  title: "LLM 智能体架构师 / Java架构师",
  status: "🟢 ONLINE",
  email: "17610060526@163.com",
  phone: "138xxxx xxxx",
} as const;

export const NAV_HEIGHT = 64;
export const MAX_CONTENT_WIDTH = 1200;
export const SECTION_PADDING = "py-24 px-6";

export const SECTION_IDS = {
  hero: "hero",
  observable: "observable",
  log: "log",
  aiAgent: "ai-agent",
  timeline: "timeline",
  skills: "skills",
  chatbot: "chatbot",
} as const;

export const NAV_ITEMS = [
  { id: SECTION_IDS.hero, label: "首页" },
  { id: SECTION_IDS.observable, label: "可观测" },
  { id: SECTION_IDS.log, label: "日志" },
  { id: SECTION_IDS.aiAgent, label: "AI Agent" },
  { id: SECTION_IDS.timeline, label: "时间线" },
  { id: SECTION_IDS.skills, label: "技能" },
  { id: SECTION_IDS.chatbot, label: "AI对话" },
] as const;
