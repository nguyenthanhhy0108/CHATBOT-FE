'use client'

import type { ChatSession } from '@/features/chat/queries/internal/use-chat-sessions'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useEffect } from 'react'
import { SidebarContent } from './sidebar-content'
import { useSidebar } from './sidebar-context'

interface SidebarMobileProps {
  sessions: ChatSession[]
}

export default function SidebarMobile({ sessions }: SidebarMobileProps) {
  const { isOpen, close, navigate } = useSidebar()

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (isOpen) {
        const sidebar = document.querySelector('[data-sidebar-mobile]')
        if (sidebar && !sidebar.contains(target)) {
          close()
        }
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Prevent body scroll when sidebar is open on mobile
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = ''
    }
  }, [isOpen, close])

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ease-in-out',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={close}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        data-sidebar-mobile
        className={cn(
          'fixed left-0 top-0 bottom-0 w-64 border-r border-border bg-background flex flex-col z-50',
          'transform transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        >
        <div className="h-14 w-full flex items-center px-2 border-b border-border">
          <button className="flex items-center pl-3 hover:cursor-pointer" onClick={() => navigate('/chat')}>
            <Image 
              src="https://mmlab.uit.edu.vn/img/logo.svg" 
              alt="MMLAB LOGO" 
              width={20} 
              height={14}
              className="w-9 h-auto"
            />
          </button>
        </div>

        <SidebarContent isCollapsed={false} onClose={close} sessions={sessions} />
      </aside>
    </>
  )
}

