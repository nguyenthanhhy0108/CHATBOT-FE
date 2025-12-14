'use client'

import { cn } from '@/lib/utils'
import { Bot, User } from 'lucide-react'
import { useChatMessageContext } from './context'

export function ChatMessageLoading({ className, ...props }: { className?: string } & React.ComponentProps<'div'>) {
  const { role } = useChatMessageContext()

  return (
    <div
      className={cn(
        'flex items-start gap-3',
        role === 'user' ? 'justify-end' : 'justify-start',
        className
      )}
      {...props}
    >
      {role === 'assistant' && (
        <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-secondary text-secondary-foreground">
          <Bot className="h-4 w-4" />
        </div>
      )}
      <div
        className={cn(
          'rounded-lg px-4 py-2.5',
          role === 'user'
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-foreground',
        )}
      >
        <div className="flex items-center gap-1.5">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-current opacity-60 animate-[bounce_1.4s_ease-in-out_infinite] [animation-delay:-0.32s]" />
            <div className="w-2 h-2 rounded-full bg-current opacity-60 animate-[bounce_1.4s_ease-in-out_infinite] [animation-delay:-0.16s]" />
            <div className="w-2 h-2 rounded-full bg-current opacity-60 animate-[bounce_1.4s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
      {role === 'user' && (
        <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  )
}

