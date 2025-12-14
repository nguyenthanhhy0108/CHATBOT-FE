'use client'

import { cn } from '@/lib/utils'

export function ChatMessageTimestamp({ timestamp, className, ...props }: { timestamp: Date | string; className?: string } & React.ComponentProps<'span'>) {
  const formatTime = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(d)
  }

  return (
    <span
      className={cn('text-xs text-muted-foreground px-1', className)}
      {...props}
    >
      {formatTime(timestamp)}
    </span>
  )
}

