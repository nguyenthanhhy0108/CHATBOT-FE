'use client'

import { cn } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'
import { useChatMessageContext } from './context'

export function ChatMessageBubble({ children, className, ...props }: React.ComponentProps<'div'>) {
  const { role } = useChatMessageContext()
  const bubbleRef = useRef<HTMLDivElement>(null)
  const [hasOverflow, setHasOverflow] = useState(false)

  const adjustBubbleHeight = () => {
    const bubble = bubbleRef.current
    if (bubble) {
      const maxHeight = 500 // Max height in pixels
      const scrollHeight = bubble.scrollHeight
      setHasOverflow(scrollHeight > maxHeight)
      
      if (scrollHeight > maxHeight) {
        bubble.style.maxHeight = `${maxHeight}px`
        bubble.style.overflowY = 'auto'
      } else {
        bubble.style.maxHeight = 'none'
        bubble.style.overflowY = 'hidden'
      }
    }
  }

  useEffect(() => {
    adjustBubbleHeight()
    // Adjust height when content changes
    const observer = new ResizeObserver(() => {
      adjustBubbleHeight()
    })
    
    if (bubbleRef.current) {
      observer.observe(bubbleRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [children])

  return (
    <div
      ref={bubbleRef}
      className={cn(
        'rounded-lg px-4 py-2.5 text-sm',
        'transition-all',
        hasOverflow && '[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30',
        role === 'user'
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

