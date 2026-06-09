'use client'

import { useState, useRef, useEffect } from 'react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { ChatBubble } from '@/components/chat/ChatBubble'
import { ChatInput } from '@/components/chat/ChatInput'
import { SuggestedQuestions } from '@/components/chat/SuggestedQuestions'
import { SITE_CONFIG } from '@/lib/constants'

const MAX_ROUNDS = 15

const SUGGESTED = [
  '他在日志中台是怎么解决百亿级查询卡顿的？',
  'RAG知识库是怎么做到准确率从65%提升到88%的？',
  '四级记忆体系怎么解决多轮对话断裂的问题？',
  'AI Agent中台跟市面上其他Agent有什么区别？',
]

interface Msg {
  id: string
  role: 'user' | 'assistant'
  content: string
}

let msgId = 0

export function AIChatbot() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  const userMessageCount = messages.filter(m => m.role === 'user').length
  const isAtLimit = userMessageCount >= MAX_ROUNDS

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim() || isStreaming || isAtLimit) return

    setError(null)

    const userMsg: Msg = { id: `u-${++msgId}`, role: 'user', content: text }
    const updated = [...messages, userMsg]
    setMessages(updated)

    const assistantId = `a-${++msgId}`
    setMessages(prev => [...prev, { id: assistantId, role: 'assistant', content: '' }])
    setIsStreaming(true)

    const abort = new AbortController()
    abortRef.current = abort

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updated.map(m => ({
            role: m.role,
            parts: [{ type: 'text' as const, text: m.content }],
          })),
        }),
        signal: abort.signal,
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: '请求失败' }))
        // 回滚最后一条空 assistant 消息并显示错误
        setMessages(prev => prev.filter(m => m.id !== assistantId))
        setError(err.error || `错误 ${res.status}`)
        return
      }

      const reader = res.body?.getReader()
      if (!reader) return
      const decoder = new TextDecoder()

      let full = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        full += decoder.decode(value, { stream: true })
        setMessages(prev =>
          prev.map(m => (m.id === assistantId ? { ...m, content: full } : m))
        )
      }
    } catch (e: any) {
      if (e.name !== 'AbortError') {
        setMessages(prev => prev.filter(m => m.id !== assistantId))
        setError('网络异常，请重试')
      }
    } finally {
      setIsStreaming(false)
      abortRef.current = null
    }
  }

  return (
    <SectionWrapper id="chatbot" title="AI 面试官" subtitle="和我的数字分身聊聊项目 · 基于真实经历回答">
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dashboard-success opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-dashboard-success" />
        </span>
        <span className="text-xs text-dashboard-muted">🟢 在线 · 基于真实项目经验回答</span>
      </div>

      <div className="max-w-2xl mx-auto">
        <div
          ref={scrollRef}
          className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm p-4 mb-4 h-[420px] overflow-y-auto"
        >
          {messages.length === 0 && (
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-dashboard-success/20 text-dashboard-success text-xs font-bold">
                AI
              </div>
              <div className="rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm px-4 py-3 max-w-[80%] text-sm leading-relaxed">
                <p className="text-dashboard-text">
                  你好！我是王宗凯的AI数字分身。我基于他真实的项目经历回答你的问题。你可以问我关于可观测中台、日志中台、AI Agent中台或他的职业经历。有什么想了解的吗？
                </p>
              </div>
            </div>
          )}
          {messages.map(m => (
            <ChatBubble key={m.id} role={m.role} content={m.content} />
          ))}
          {isStreaming && (
            <div className="flex items-center gap-2 text-dashboard-muted text-sm px-4">
              <span className="w-2 h-2 rounded-full bg-dashboard-accent animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 rounded-full bg-dashboard-accent animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 rounded-full bg-dashboard-accent animate-bounce [animation-delay:300ms]" />
            </div>
          )}
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="rounded-xl border border-dashboard-warning/30 bg-dashboard-warning/5 p-3 mb-4 text-center">
            <p className="text-xs text-dashboard-warning">{error}</p>
          </div>
        )}

        {/* 超限提示 */}
        {isAtLimit && (
          <div className="rounded-xl border border-dashboard-warning/30 bg-dashboard-warning/5 p-4 mb-4 text-center">
            <p className="text-sm text-dashboard-warning font-medium mb-1">会话轮次已达上限</p>
            <p className="text-xs text-dashboard-muted">
              深入交流请联系 <a href={`mailto:${SITE_CONFIG.email}`} className="text-dashboard-accent underline">{SITE_CONFIG.email}</a>
            </p>
          </div>
        )}

        {!isAtLimit && (
          <SuggestedQuestions questions={SUGGESTED} onSelect={sendMessage} />
        )}

        <ChatInput onSend={sendMessage} disabled={isStreaming || isAtLimit} />
      </div>
    </SectionWrapper>
  )
}
