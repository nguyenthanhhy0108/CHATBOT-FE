'use client'

import { cn } from '@/lib/utils'

export function ChatMessageText({ children, className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p data-message-text className={cn('whitespace-pre-wrap wrap-break-words', className)} {...props}>
      {children}
    </p>
  )
}

