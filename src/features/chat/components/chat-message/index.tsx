'use client'

import { cn } from '@/lib/utils'
import { ReactNode, useState } from 'react'
import { ChatMessageActions } from './chat-message-actions'
import { ChatMessageAvatar } from './chat-message-avatar'
import { ChatMessageBubble } from './chat-message-bubble'
import { ChatMessageContent } from './chat-message-content'
import { ChatMessageLoading } from './chat-message-loading'
import { ChatMessageText } from './chat-message-text'
import { ChatMessageTimestamp } from './chat-message-timestamp'
import { ChatMessageUrls } from './chat-message-urls'
import { ChatMessageContext } from './context'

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
  Urls: ChatMessageUrls,
  Timestamp: ChatMessageTimestamp,
  Actions: ChatMessageActions,
  Loading: ChatMessageLoading,
})

