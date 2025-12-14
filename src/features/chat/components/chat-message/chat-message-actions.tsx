'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Check, Copy, MoreVertical } from 'lucide-react'
import { useChatMessageContext } from './context'

export function ChatMessageActions({ 
  onCopy, 
  className, 
  ...props 
}: { 
  onCopy?: (text: string) => void
  className?: string 
} & React.ComponentProps<'div'>) {
  const { role, isCopied, setIsCopied } = useChatMessageContext()

  const handleCopy = async () => {
    // Get text from the message bubble
    const messageElement = document.querySelector(`[data-role="${role}"] [data-message-text]`)
    const text = messageElement?.textContent || ''
    
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
      if (onCopy) {
        onCopy(text)
      }
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  return (
    <div
      className={cn(
        'flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity',
        className
      )}
      {...props}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={handleCopy}
        className={cn("h-7 w-7")}
        title="Copy message"
      >
        {isCopied ? (
          <Check className={cn("h-3.5 w-3.5")} />
        ) : (
          <Copy className={cn("h-3.5 w-3.5")} />
        )}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className={cn("h-7 w-7")}
        title="More options"
      >
        <MoreVertical className={cn("h-3.5 w-3.5")} />
      </Button>
    </div>
  )
}

