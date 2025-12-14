'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Loader2, Send } from 'lucide-react'
import { useChatInputContext } from './context'

export function ChatInputSubmitButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { value, inputMode, isLoading } = useChatInputContext()

  if (inputMode === 'voice') {
    return null
  }

  if (isLoading) {
    return (
      <Button
        type="button"
        size="icon"
        disabled
        className={cn('shrink-0 rounded-full', className)}
        {...props}
      >
        <Loader2 className={cn("h-4 w-4 animate-spin")} />
      </Button>
    )
  }

  return (
    <Button
      type="submit"
      size="icon"
      disabled={!value.trim()}
      className={cn('shrink-0 rounded-full', className)}
      {...props}
    >
      <Send className={cn("h-4 w-4")} />
    </Button>
  )
}

