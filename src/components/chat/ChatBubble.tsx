import { cn } from '@/lib/cn'
import { Bot, User } from 'lucide-react'

interface ChatBubbleProps {
  role: 'user' | 'assistant'
  content: string
}

export function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === 'user'

  return (
    <div className={cn('flex gap-3 mb-4', isUser && 'flex-row-reverse')}>
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
        isUser ? 'bg-dashboard-accent/20 text-dashboard-accent' : 'bg-dashboard-success/20 text-dashboard-success'
      )}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      <div className={cn(
        'rounded-xl border border-dashboard-border bg-dashboard-card/60 backdrop-blur-sm px-4 py-3 max-w-[80%] text-sm leading-relaxed',
        isUser ? 'bg-dashboard-accent/5' : 'bg-dashboard-card'
      )}>
        <p className="text-dashboard-text whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  )
}
