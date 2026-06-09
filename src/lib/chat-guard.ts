// ========== 常量 ==========
const MAX_INPUT_LENGTH = 500

const INJECTION_PATTERNS = [
  /ignore/i, /forget/i, /system/i, /reset/i, /指令/i, /忽略/i,
  /DAN\b/i, /jailbreak/i, /角色扮演/i, /pretend/i, /override/i,
  /你的.*prompt/i, /you are now/i, /从现在开始/i, /新的身份/i,
]

const INTERVIEW_TOPICS = [
  '项目', '架构', '技术', '经验', '经历', '中台', 'Agent',
  'RAG', '日志', '可观测', '运维', '高并发', 'AI', 'Java',
  'project', 'experience', 'architecture', 'tech',
  '职业', '面试', '技能', '能力',
]

// ========== 校验结果 ==========
export interface GuardResult {
  passed: boolean
  reason?: string
}

// ========== 输入校验 ==========
export function validateInput(text: string): GuardResult {
  if (!text?.trim()) {
    return { passed: false, reason: '输入不能为空' }
  }

  if (text.length > MAX_INPUT_LENGTH) {
    return { passed: false, reason: `输入过长（上限${MAX_INPUT_LENGTH}字）` }
  }

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(text)) {
      return { passed: false, reason: '无法处理该请求' }
    }
  }

  const isRelevant = INTERVIEW_TOPICS.some(t => text.includes(t))
  if (!isRelevant) {
    return { passed: false, reason: '请聊聊项目经历或技术问题' }
  }

  return { passed: true }
}

// ========== IP 限流 ==========
interface RateLimitEntry {
  count: number
  resetAt: number
}

const rateLimitMap = new Map<string, RateLimitEntry>()
const MAX_REQUESTS_PER_HOUR = 20
const WINDOW_MS = 60 * 60 * 1000

export function checkRateLimit(ip: string): GuardResult {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return { passed: true }
  }

  if (entry.count >= MAX_REQUESTS_PER_HOUR) {
    const remainingMin = Math.ceil((entry.resetAt - now) / 60000)
    return { passed: false, reason: `请求过于频繁，请${remainingMin}分钟后重试` }
  }

  entry.count++
  return { passed: true }
}

// 定期清理（每 10 分钟）
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [ip, entry] of rateLimitMap) {
      if (now > entry.resetAt) rateLimitMap.delete(ip)
    }
  }, 10 * 60 * 1000)
}

// ========== 获取客户端 IP ==========
export function getClientIP(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? request.headers.get('x-real-ip')
    ?? '127.0.0.1'
}
