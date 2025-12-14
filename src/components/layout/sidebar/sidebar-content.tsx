'use client'

import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import {
  ChevronDown,
  Folder,
  Library,
  Loader2,
  MessageSquare,
  Plus,
  Search,
  Trash2,
  User
} from 'lucide-react'
import { useState } from 'react'
import {
  useConversations,
  useCreateConversation,
  useDeleteConversation
} from '../../../features/chat/queries/use-conversations'

interface SidebarContentProps {
  isCollapsed: boolean
  onClose?: () => void
}

export function SidebarContent({ isCollapsed, onClose }: SidebarContentProps) {
  const t = useTranslations('sidebar')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { data, isLoading } = useConversations()
  const createMutation = useCreateConversation()
  const deleteMutation = useDeleteConversation()

  const handleNewChat = () => {
    createMutation.mutate(t('newChat'))
    if (onClose) {
      onClose()
    }
  }

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    if (confirm(t('confirmDelete'))) {
      deleteMutation.mutate(id)
    }
  }

  const handleConversationClick = () => {
    if (onClose) {
      onClose()
    }
  }

  return (
    <>
      {/* Top Section: New chat, Search, Library, Projects */}
      <div className="p-2 space-y-1 border-b border-border">
        <button
          onClick={handleNewChat}
          disabled={createMutation.isPending}
          className={cn(
            'w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed',
            isCollapsed ? 'justify-center' : 'gap-3'
          )}
          title={t('newChat')}
        >
          {createMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {!isCollapsed && <span>{t('newChat')}</span>}
        </button>
        
        <button 
          className={cn(
            'w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm text-foreground',
            isCollapsed ? 'justify-center' : 'gap-3'
          )}
          title={t('searchChats')}
        >
          <Search className="h-4 w-4" />
          {!isCollapsed && <span>{t('searchChats')}</span>}
        </button>
        
        <button 
          className={cn(
            'w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm text-foreground',
            isCollapsed ? 'justify-center' : 'gap-3'
          )}
          title={t('library')}
        >
          <Library className="h-4 w-4" />
          {!isCollapsed && <span>{t('library')}</span>}
        </button>
        
        <button 
          className={cn(
            'w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm text-foreground',
            isCollapsed ? 'justify-center' : 'gap-3'
          )}
          title={t('projects')}
        >
          <Folder className="h-4 w-4" />
          {!isCollapsed && <span>{t('projects')}</span>}
        </button>
      </div>

      {/* Your chats section */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {!isCollapsed && (
          <div className="px-3 py-2">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t('yourChats')}
            </h2>
          </div>
        )}
        
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : data?.conversations && data.conversations.length > 0 ? (
          <div className={cn('space-y-1 pb-2', isCollapsed ? 'px-2' : 'px-2')}>
            {data.conversations.map((conversation) => (
              <div
                key={conversation.id}
                onMouseEnter={() => setHoveredId(conversation.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={handleConversationClick}
                className={cn(
                  'group relative flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors cursor-pointer',
                  isCollapsed ? 'justify-center' : 'gap-2'
                )}
                title={isCollapsed ? conversation.title : undefined}
              >
                <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                {!isCollapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">
                      {conversation.title}
                    </p>
                  </div>
                )}
                {!isCollapsed && hoveredId === conversation.id && (
                  <button
                    onClick={(e) => handleDelete(e, conversation.id)}
                    className="absolute right-2 p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    title={t('deleteConversation')}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : !isCollapsed ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <MessageSquare className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">{t('noConversationsYet')}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {t('startNewChat')}
            </p>
          </div>
        ) : null}
      </div>

      {/* Bottom: User profile */}
      <div className="border-t border-border p-2">
        <div className={cn(
          'flex items-center px-2 py-2 rounded-lg hover:bg-accent transition-colors cursor-pointer group',
          isCollapsed ? 'justify-center' : 'gap-3'
        )}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium shrink-0">
            <User className="h-4 w-4" />
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {t('userName')}
                </p>
                <p className="text-xs text-muted-foreground">{t('free')}</p>
              </div>
              <div className="flex items-center gap-1">
                <button className="px-2 py-1 text-xs font-medium text-foreground hover:bg-accent rounded transition-colors" title={t('upgradeAccount')}>
                  {t('upgrade')}
                </button>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

