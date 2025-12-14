'use client'

import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import { useChatContainerContext } from './context'

export function ChatContainerLoading({ className }: { className?: string }) {
  const { isLoading } = useChatContainerContext()

  if (!isLoading) {
    return null
  }

  return (
    <div className={cn('flex-1 flex items-center justify-center', className)}>
      <Loader2 className={cn("h-6 w-6 animate-spin text-muted-foreground")} />
    </div>
  )
}

