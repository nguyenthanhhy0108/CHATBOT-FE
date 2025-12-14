'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Mic, MicOff } from 'lucide-react'
import { useChatInputContext } from './context'

export function ChatInputVoiceButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { isRecording, inputMode, handleVoiceStart, handleVoiceStop } = useChatInputContext()

  if (inputMode === 'text') {
    return null
  }

  return (
    <Button
      type="button"
      variant={isRecording ? 'destructive' : 'outline'}
      size="icon"
      onClick={isRecording ? handleVoiceStop : handleVoiceStart}
      className={cn('shrink-0', className)}
      {...props}
    >
      {isRecording ? (
        <MicOff className={cn("h-4 w-4")} />
      ) : (
        <Mic className={cn("h-4 w-4")} />
      )}
    </Button>
  )
}

