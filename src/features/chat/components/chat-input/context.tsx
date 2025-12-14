'use client'

import { createContext, useContext, useRef, useState } from 'react'

export interface ChatInputContextValue {
  value: string
  setValue: (value: string) => void
  isRecording: boolean
  setIsRecording: (recording: boolean) => void
  inputMode: 'text' | 'voice'
  setInputMode: (mode: 'text' | 'voice') => void
  inputRef: React.RefObject<HTMLTextAreaElement | null>
  handleVoiceStart: () => void
  handleVoiceStop: () => void
  adjustTextareaHeight: () => void
  hasOverflow: boolean
  isLoading?: boolean
}

export const ChatInputContext = createContext<ChatInputContextValue | undefined>(undefined)

export function useChatInputContext() {
  const context = useContext(ChatInputContext)
  if (!context) {
    throw new Error('ChatInput components must be used within ChatInput')
  }
  return context
}

