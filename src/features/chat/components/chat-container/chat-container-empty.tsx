'use client'

import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { Bot } from 'lucide-react'
import { useChatContainerContext } from './context'

export function ChatContainerEmpty({ 
  icon: Icon = Bot, 
  title,
  description,
  className 
}: { 
  icon?: React.ComponentType<{ className?: string }>
  title?: string
  description?: string
  className?: string 
}) {
  const t = useTranslations('chat')
  const { isLoading, isEmpty } = useChatContainerContext()
  
  const defaultTitle = title ?? t('noMessagesYet')
  const defaultDescription = description ?? t('startConversation')

  if (isLoading || !isEmpty) {
    return null
  }

  return (
    <div className={cn('flex-1 flex flex-col items-center justify-center text-center p-8', className)}>
      <Icon className={cn("h-12 w-12 text-muted-foreground mb-4")} />
      <h3 className={cn("text-lg font-semibold text-foreground mb-2")}>{defaultTitle}</h3>
      <p className={cn("text-sm text-muted-foreground max-w-md")}>{defaultDescription}</p>
    </div>
  )
}

