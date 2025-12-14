'use client'

import { cn } from '@/lib/utils'
import { Bot, User } from 'lucide-react'
import { useChatMessageContext } from './context'

export function ChatMessageAvatar({ className, ...props }: React.ComponentProps<'div'>) {
  const { role } = useChatMessageContext()

  return (
    <div
      className={cn(
        'shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
        role === 'user'
          ? 'bg-primary text-primary-foreground'
          : 'bg-secondary text-secondary-foreground',
        className
      )}
      {...props}
    >
      {role === 'user' ? (
        <User className={cn("h-4 w-4")} />
      ) : (
        <Bot className={cn("h-4 w-4")} />
      )}
    </div>
  )
}

