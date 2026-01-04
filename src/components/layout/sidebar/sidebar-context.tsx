'use client'

import { useRouter } from '@/i18n/navigation'
import { createContext, ReactNode, useContext, useState } from 'react'

interface SidebarContextType {
  isOpen: boolean
  toggle: () => void
  close: () => void
  open: () => void
  isCollapsed: boolean
  toggleCollapse: () => void
  navigate: (path: string) => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()
  
  const toggle = () => setIsOpen((prev) => !prev)
  const close = () => setIsOpen(false)
  const open = () => setIsOpen(true)
  const toggleCollapse = () => setIsCollapsed((prev) => !prev)
  const navigate = (path: string) => {
    router.push(path)
  }

  return (
    <SidebarContext.Provider value={{ isOpen, toggle, close, open, isCollapsed, toggleCollapse, navigate }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider')
  }
  return context
}

