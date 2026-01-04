'use client'

import { useChatSessions } from '@/features/chat/queries/internal/use-chat-sessions'
import SidebarDesktop from './sidebar-desktop'
import SidebarMobile from './sidebar-mobile'

export default function Sidebar() {
  const { data: sessions = [] } = useChatSessions()

  return (
    <>
      <SidebarDesktop sessions={sessions} />
      <SidebarMobile sessions={sessions} />
    </>
  )
}
