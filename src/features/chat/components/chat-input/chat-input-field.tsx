'use client'

import { cn } from '@/lib/utils'
import { useChatInputContext } from './context'

export function ChatInputField({ className, ...props }: Omit<React.ComponentProps<'textarea'>, 'ref' | 'value' | 'onChange' | 'onInput' | 'onKeyDown'>) {
  const { value, setValue, inputMode, inputRef, adjustTextareaHeight, hasOverflow } = useChatInputContext()

  if (inputMode === 'voice') {
    return null
  }

  return (
    <textarea
      ref={inputRef}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setValue(e.target.value)}
      onInput={adjustTextareaHeight}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault()
          const form = e.currentTarget.closest('form')
          if (form) {
            form.requestSubmit()
          }
        }
      }}
      placeholder="Type your message..."
      rows={1}
      className={cn(
        'flex-1 min-h-[48px] max-h-[500px] resize-none overflow-hidden',
        'px-3 py-2.5 text-base rounded-md border border-input bg-transparent',
        'placeholder:text-muted-foreground leading-6',
        'focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-50',
        hasOverflow && 'overflow-y-auto',
        '[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent',
        '[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 [&::-webkit-scrollbar-thumb]:rounded-full',
        'hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30',
        className
      )}
      style={{
        overflowY: hasOverflow ? 'auto' : 'hidden',
      }}
      {...props}
    />
  )
}

