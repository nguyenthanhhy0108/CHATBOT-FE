'use client'

import { cn } from '@/lib/utils'
import { Menu, MessageSquare, Settings, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { LocaleToggle } from '../common/locale-toggle'
import { ThemeToggle } from '../common/theme-toggle'
import { useSidebar } from './sidebar/sidebar-context'

export default function Header() {
  const { toggle, isOpen, isCollapsed } = useSidebar()
  const t = useTranslations('header')

  return (
    <header className={cn('fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 transition-all duration-300', isCollapsed ? 'md:left-16' : 'md:left-64')}>
      <div className="flex h-14 items-center justify-between px-4">
        {/* Left: Menu button (mobile) + Logo with dropdown */}
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          <button
            onClick={toggle}
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            aria-label={t('toggleSidebar')}
            title={isOpen ? t('closeSidebar') : t('openSidebar')}
          >
            {isOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
          <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <MessageSquare className="h-5 w-5 text-foreground" />
            <h1 className="text-base font-medium text-foreground">{t('chatbot')}</h1>
            {/* <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" /> */}
          </div>
        </div>

        {/* Right: User profile and settings */}
        <div className="flex items-center gap-2">
          <LocaleToggle />
          <ThemeToggle />
          <button className="p-2 rounded-lg hover:bg-accent transition-colors" title={t('settings')}>
            <Settings className="h-5 w-5 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}
