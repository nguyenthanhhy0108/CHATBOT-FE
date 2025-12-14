'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSidebar } from './sidebar-context'
import { cn } from '@/lib/utils'

export default function MainContent({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar()
  const pathname = usePathname()
  const [isErrorPage, setIsErrorPage] = useState(false)

  useEffect(() => {
    // Check if we're on an error/not-found page
    const checkForErrorPage = () => {
      const errorIndicators = document.querySelectorAll('[class*="min-h-screen"]')
      if (errorIndicators.length > 0) {
        const hasErrorContent = Array.from(errorIndicators).some(el => 
          el.textContent?.includes('Something went wrong') ||
          el.textContent?.includes('Page Not Found') ||
          el.textContent?.includes('404')
        )
        setIsErrorPage(hasErrorContent)
      } else {
        setIsErrorPage(false)
      }
    }

    const timer = setTimeout(checkForErrorPage, 50)
    return () => clearTimeout(timer)
  }, [pathname, children])

  // Don't apply layout margins on error/not-found pages
  if (isErrorPage || pathname === null) {
    return <>{children}</>
  }

  return (
    <main className={cn('mt-14 min-h-[calc(100vh-3.5rem)] transition-all duration-300', isCollapsed ? 'md:ml-16' : 'md:ml-64')}>
      {children}
    </main>
  )
}

