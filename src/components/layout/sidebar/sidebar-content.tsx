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
import { useChatSessions, useCreateChatSession } from '@/features/chat/queries/use-chat-sessions'
import { useRouter } from '@/i18n/navigation'
import { usePathname } from '@/i18n/navigation'

type SidebarChatSession = {
  id: string
  title: string
}

interface SidebarContentProps {
  isCollapsed: boolean
  onClose?: () => void
  sessions?: SidebarChatSession[]
}

export function SidebarContent({ isCollapsed, onClose, sessions }: SidebarContentProps) {
  const t = useTranslations('sidebar')
  const pathname = usePathname()
  const router = useRouter()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const { data: chatSessions, isLoading } = useChatSessions()
  const createChatSessionMutation = useCreateChatSession()

  // 如果当前还没有任何会话（首屏初始对话状态），禁用「新建对话」按钮
  const hasAnySession =
    (sessions && sessions.length > 0) ||
    (chatSessions && chatSessions.length > 0)

  // 如果当前正停留在“新建对话”页面（无 sessionId），禁用新建按钮，避免重复进入
  const pathParts = pathname.split('/').filter(Boolean) // e.g. ['en','chat'] or ['en','chat','123']
  const isOnChatRoot = pathParts[1] === 'chat' && pathParts.length === 2

  const disableNewChat = isOnChatRoot || (!hasAnySession && !isLoading)

  const handleNewChat = () => {
    createChatSessionMutation.mutate(t('newChat'))
    if (onClose) {
      onClose()
    }
  }

  const handleConversationClick = (sessionId: string) => {
    router.push(`/chat/${sessionId}`)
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
          disabled={createChatSessionMutation.isPending || disableNewChat}
          className={cn(
            'w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-sm font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed',
            isCollapsed ? 'justify-center' : 'gap-3'
          )}
          title={t('newChat')}
        >
          {createChatSessionMutation.isPending ? (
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
        ) : sessions && sessions.length > 0 ? (
          <div className={cn('space-y-1 pb-2', isCollapsed ? 'px-2' : 'px-2')}>
            {sessions.map((session) => (
              <div
                key={session.id}
                onMouseEnter={() => setHoveredId(session.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleConversationClick(session.id)}
                className={cn(
                  'group relative flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors cursor-pointer',
                  isCollapsed ? 'justify-center' : 'gap-2'
                )}
                title={isCollapsed ? session.title : undefined}
              >
                <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                {!isCollapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">
                      {session.title}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : chatSessions && chatSessions.length > 0 ? (
          <div className={cn('space-y-1 pb-2', isCollapsed ? 'px-2' : 'px-2')}>
            {chatSessions.map((session) => (
              <div
                key={session.id}
                onMouseEnter={() => setHoveredId(session.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleConversationClick(session.id)}
                className={cn(
                  'group relative flex items-center px-3 py-2.5 rounded-lg hover:bg-accent transition-colors cursor-pointer',
                  isCollapsed ? 'justify-center' : 'gap-2'
                )}
                title={isCollapsed ? session.title : undefined}
              >
                <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                {!isCollapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">
                      {session.title}
                    </p>
                  </div>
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

