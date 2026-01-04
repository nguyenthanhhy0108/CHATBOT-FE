'use client'

import type { ChatSession } from '@/features/chat/queries/internal/use-chat-sessions'
import { cn } from '@/lib/utils'
import { PanelLeftClose, PanelRightClose } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'
import { SidebarContent } from './sidebar-content'
import { useSidebar } from './sidebar-context'

interface SidebarDesktopProps {
  sessions: ChatSession[]
}

export default function SidebarDesktop({ sessions }: SidebarDesktopProps) {
  const t = useTranslations('sidebar')
  const { isCollapsed, toggleCollapse, navigate } = useSidebar()
  const [isLogoHovered, setIsLogoHovered] = useState(false)

  return (
    <aside
      data-sidebar
      className={cn(
        'hidden md:flex fixed left-0 top-0 bottom-0 border-r border-border bg-background flex-col z-50',
        'transform transition-all duration-300 ease-in-out translate-x-0',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="h-14 w-full flex items-center justify-between px-2 border-b border-border relative">
        <button 
          className={cn('flex items-center transition-all hover:cursor-pointer', isCollapsed ? 'justify-center w-full' : 'pl-3')}
          onClick={isCollapsed ? toggleCollapse : () => navigate('/chat')}
          onMouseEnter={() => isCollapsed && setIsLogoHovered(true)}
          onMouseLeave={() => isCollapsed && setIsLogoHovered(false)}
          title={isCollapsed ? (isLogoHovered ? t('expandSidebar') : t('mmlabLogo')) : t('mmlabLogo')}
        >
          {isCollapsed && isLogoHovered ? (
            <PanelRightClose className="h-5 w-5 text-foreground" />
          ) : (
            <Image 
              src="https://mmlab.uit.edu.vn/img/logo.svg" 
              alt="MMLAB LOGO" 
              width={20} 
              height={14}
              className={cn('h-auto transition-opacity', isCollapsed ? 'w-6' : 'w-9')}
            />
          )}
        </button>
        {!isCollapsed && (
          <button
            onClick={toggleCollapse}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            aria-label={t('collapseSidebar')}
            title={t('collapseSidebar')}
          >
            <PanelLeftClose className="h-5 w-5 text-foreground" />
          </button>
        )}
      </div>

      <SidebarContent isCollapsed={isCollapsed} sessions={sessions} />
    </aside>
  )
}

