'use client'

import { createContext, useContext } from 'react'

export interface ChatContainerContextValue {
  isLoading?: boolean
  isEmpty?: boolean
}

export const ChatContainerContext = createContext<ChatContainerContextValue | undefined>(undefined)

export function useChatContainerContext() {
  const context = useContext(ChatContainerContext)
  if (!context) {
    throw new Error('ChatContainer components must be used within ChatContainer')
  }
  return context
}

