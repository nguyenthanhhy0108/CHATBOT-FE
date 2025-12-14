'use client'

import { cn } from '@/lib/utils'
import { ReactNode, useState } from 'react'
import { ChatMessageContext } from './context'
import { ChatMessageAvatar } from './chat-message-avatar'
import { ChatMessageContent } from './chat-message-content'
import { ChatMessageBubble } from './chat-message-bubble'
import { ChatMessageText } from './chat-message-text'
import { ChatMessageTimestamp } from './chat-message-timestamp'
import { ChatMessageActions } from './chat-message-actions'
import { ChatMessageLoading } from './chat-message-loading'

interface ChatMessageProps {
  children: ReactNode
  role: 'user' | 'assistant'
  className?: string
}

function ChatMessageRoot({ children, role, className }: ChatMessageProps) {
  const [isCopied, setIsCopied] = useState(false)

  return (
    <ChatMessageContext.Provider value={{ role, isCopied, setIsCopied }}>
      <div
        data-role={role}
        className={cn(
          'flex gap-3 group',
          role === 'user' ? 'justify-end' : 'justify-start',
          className
        )}
      >
        {children}
      </div>
    </ChatMessageContext.Provider>
  )
}

export const ChatMessage = Object.assign(ChatMessageRoot, {
  Avatar: ChatMessageAvatar,
  Content: ChatMessageContent,
  Bubble: ChatMessageBubble,
  Text: ChatMessageText,
  Timestamp: ChatMessageTimestamp,
  Actions: ChatMessageActions,
  Loading: ChatMessageLoading,
})

