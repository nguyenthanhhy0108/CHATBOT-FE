'use client'

import SidebarDesktop from './sidebar-desktop'
import SidebarMobile from './sidebar-mobile'
import { useChatSessions } from '@/features/chat/queries/use-chat-sessions'

export default function Sidebar() {
  const { data: sessions = [] } = useChatSessions()

  return (
    <>
      <SidebarDesktop sessions={sessions} />
      <SidebarMobile sessions={sessions} />
    </>
  )
}
