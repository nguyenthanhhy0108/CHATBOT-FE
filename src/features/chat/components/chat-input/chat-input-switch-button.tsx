'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SwitchCamera } from 'lucide-react'
import { useChatInputContext } from './context'

export function ChatInputSwitchButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { inputMode, setInputMode } = useChatInputContext()

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setInputMode(inputMode === 'text' ? 'voice' : 'text')}
      className={cn('shrink-0', className)}
      title={`Switch to ${inputMode === 'text' ? 'voice' : 'text'} input`}
      {...props}
    >
      <SwitchCamera className={cn("h-4 w-4")} />
    </Button>
  )
}

