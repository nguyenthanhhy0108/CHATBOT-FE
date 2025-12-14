'use client'

import { cn } from '@/lib/utils'
import { Bot } from 'lucide-react'
import { useChatContainerContext } from './context'

export function ChatContainerEmpty({ 
  icon: Icon = Bot, 
  title = "No messages yet",
  description = "Start a conversation by sending a message below",
  className 
}: { 
  icon?: React.ComponentType<{ className?: string }>
  title?: string
  description?: string
  className?: string 
}) {
  const { isLoading, isEmpty } = useChatContainerContext()

  if (isLoading || !isEmpty) {
    return null
  }

  return (
    <div className={cn('flex-1 flex flex-col items-center justify-center text-center p-8', className)}>
      <Icon className={cn("h-12 w-12 text-muted-foreground mb-4")} />
      <h3 className={cn("text-lg font-semibold text-foreground mb-2")}>{title}</h3>
      <p className={cn("text-sm text-muted-foreground max-w-md")}>{description}</p>
    </div>
  )
}

