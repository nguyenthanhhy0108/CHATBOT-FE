'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import { ChatContainerContext } from './context'
import { ChatContainerMessages } from './chat-container-messages'
import { ChatContainerScrollArea } from './chat-container-scroll-area'
import { ChatContainerEmpty } from './chat-container-empty'
import { ChatContainerLoading } from './chat-container-loading'

interface ChatContainerProps {
  children: ReactNode
  isLoading?: boolean
  isEmpty?: boolean
  className?: string
}

function ChatContainerRoot({ children, isLoading = false, isEmpty = false, className }: ChatContainerProps) {
  return (
    <ChatContainerContext.Provider value={{ isLoading, isEmpty }}>
      <div className={cn('flex flex-col h-full overflow-hidden', className)}>
        {children}
      </div>
    </ChatContainerContext.Provider>
  )
}

export const ChatContainer = Object.assign(ChatContainerRoot, {
  Messages: ChatContainerMessages,
  ScrollArea: ChatContainerScrollArea,
  Empty: ChatContainerEmpty,
  Loading: ChatContainerLoading,
})

