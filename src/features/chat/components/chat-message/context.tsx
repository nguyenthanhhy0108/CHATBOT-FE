'use client'

import { createContext, useContext, useState } from 'react'

export interface ChatMessageContextValue {
  role: 'user' | 'assistant'
  isCopied: boolean
  setIsCopied: (copied: boolean) => void
}

export const ChatMessageContext = createContext<ChatMessageContextValue | undefined>(undefined)

export function useChatMessageContext() {
  const context = useContext(ChatMessageContext)
  if (!context) {
    throw new Error('ChatMessage components must be used within ChatMessage')
  }
  return context
}

