'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Square } from 'lucide-react'
import { useChatInputContext } from './context'

export function ChatInputStopButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { isRecording, handleVoiceStop } = useChatInputContext()

  if (!isRecording) {
    return null
  }

  return (
    <Button
      type="button"
      variant="destructive"
      size="icon"
      onClick={handleVoiceStop}
      className={cn('shrink-0', className)}
      {...props}
    >
      <Square className={cn("h-4 w-4")} />
    </Button>
  )
}

