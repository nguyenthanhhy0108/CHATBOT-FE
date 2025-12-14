'use client'

import { cn } from '@/lib/utils'
import { ReactNode, useEffect, useRef, useState } from 'react'
import { ChatInputField } from './chat-input-field'
import { ChatInputStopButton } from './chat-input-stop-button'
import { ChatInputSubmitButton } from './chat-input-submit-button'
import { ChatInputSwitchButton } from './chat-input-switch-button'
import { ChatInputVoiceButton } from './chat-input-voice-button'
import { ChatInputContext } from './context'

interface ChatInputProps {
  children: ReactNode
  onSubmit?: (value: string) => void
  onVoiceStart?: () => void
  onVoiceStop?: () => void
  className?: string
  isLoading?: boolean
}

function ChatInputRoot({ children, onSubmit, onVoiceStart, onVoiceStop, className, isLoading = false }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text')
  const [hasOverflow, setHasOverflow] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const adjustTextareaHeight = () => {
    const textarea = inputRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      const newHeight = Math.min(Math.max(textarea.scrollHeight, 48), 500)
      textarea.style.height = `${newHeight}px`
      setHasOverflow(textarea.scrollHeight > 500)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Prevent submission if input is empty or only whitespace
    if (!value.trim()) {
      return
    }
    if (onSubmit) {
      onSubmit(value.trim())
      setValue('')
      // Reset textarea height after submit
      if (inputRef.current) {
        inputRef.current.style.height = 'auto'
        setHasOverflow(false)
      }
    }
  }

  useEffect(() => {
    adjustTextareaHeight()
  }, [value])

  const handleVoiceStart = () => {
    setIsRecording(true)
    if (onVoiceStart) {
      onVoiceStart()
    }
  }

  const handleVoiceStop = () => {
    setIsRecording(false)
    if (onVoiceStop) {
      onVoiceStop()
    }
  }

  return (
    <ChatInputContext.Provider
      value={{
        value,
        setValue,
        isRecording,
        setIsRecording,
        inputMode,
        setInputMode,
        inputRef,
        handleVoiceStart,
        handleVoiceStop,
        adjustTextareaHeight,
        hasOverflow,
        isLoading,
      }}
    >
      <form onSubmit={handleSubmit} className={cn('flex items-end gap-2 p-4 border-t border-border bg-background', className)}>
        {children}
      </form>
    </ChatInputContext.Provider>
  )
}

export const ChatInput = Object.assign(ChatInputRoot, {
  Field: ChatInputField,
  VoiceButton: ChatInputVoiceButton,
  StopButton: ChatInputStopButton,
  SwitchButton: ChatInputSwitchButton,
  SubmitButton: ChatInputSubmitButton,
})

