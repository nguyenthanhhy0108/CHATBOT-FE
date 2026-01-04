'use client'

import { cn } from '@/lib/utils'
import { Loader2, MessageSquare } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useChatContainerContext } from './context'

export function ChatContainerMessages({ children, className, ref }: { children: React.ReactNode; className?: string; ref?: React.RefObject<HTMLDivElement> }) {
  const { isLoading, isEmpty } = useChatContainerContext()
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className={cn('flex-1 flex items-center justify-center', className)}>
        <Loader2 className={cn("h-6 w-6 animate-spin text-muted-foreground")} />
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className={cn('flex-1 flex flex-col items-center justify-center text-center p-8', className)}>
        <MessageSquare className={cn("h-12 w-12 text-muted-foreground mb-4")} />
        <h3 className={cn("text-lg font-semibold text-foreground mb-2")}>No messages yet</h3>
        <p className={cn("text-sm text-muted-foreground max-w-md")}>
          Start a conversation by sending a message below
        </p>
      </div>
    )
  }

  return (
    <div className={cn('flex-1 overflow-y-auto p-4 space-y-4', className)} ref={ref}>
      {children}
    </div>
  )
}

