'use client'

import { cn } from '@/lib/utils'
import { useChatMessageContext } from './context'

export function ChatMessageContent({ children, className, ...props }: React.ComponentProps<'div'>) {
  const { role } = useChatMessageContext()

  return (
    <div
      className={cn(
        'flex flex-col gap-1 max-w-[80%]',
        role === 'user' ? 'items-end' : 'items-start',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

