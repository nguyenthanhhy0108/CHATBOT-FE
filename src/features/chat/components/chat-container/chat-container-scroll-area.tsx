'use client'

import { cn } from '@/lib/utils'

export function ChatContainerScrollArea({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex-1 overflow-y-auto', className)}>
      {children}
    </div>
  )
}

