import { streamText } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { buildSystemPrompt } from '@/lib/chat-prompt'
import { validateInput, checkRateLimit, getClientIP } from '@/lib/chat-guard'

const llm = createOpenAI({
  baseURL: process.env.LLM_BASE_URL ?? 'https://api.openai.com/v1',
  apiKey: process.env.LLM_API_KEY ?? '',
})

export async function POST(req: Request) {
  // 第 3 层：IP 限流
  const ip = getClientIP(req)
  const rateResult = checkRateLimit(ip)
  if (!rateResult.passed) {
    return new Response(JSON.stringify({ error: rateResult.reason }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const { messages } = await req.json()

  // 第 1 层：输入校验
  const lastUserMsg = [...messages].reverse().find((m: any) => m.role === 'user')
  if (lastUserMsg) {
    const text = typeof lastUserMsg.content === 'string'
      ? lastUserMsg.content
      : lastUserMsg.parts?.find((p: any) => p.type === 'text')?.text ?? ''
    const inputResult = validateInput(text)
    if (!inputResult.passed) {
      return new Response(JSON.stringify({ error: inputResult.reason }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }
  }

  const result = streamText({
    model: llm('deepseek-chat'),
    system: buildSystemPrompt(),
    messages: messages.slice(-10),
    temperature: 0.3,
  })

  return result.toTextStreamResponse()
}
