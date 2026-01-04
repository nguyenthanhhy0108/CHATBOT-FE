'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { UrlMetadata } from '@/types/internal/url-metadata'
import { ChevronDown, ChevronUp, ExternalLink, Globe } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import { useUrlsMetadata } from '../../queries/external/use-url-metadata'

interface ChatMessageUrlsProps {
  children: string[]
  className?: string
}

function UrlSkeleton() {
  return (
    <div className="flex items-center gap-2.5 p-2 rounded-md border bg-card relative overflow-hidden">
      {/* Shimmer effect overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
          animation: 'shimmer 2s infinite linear',
          transform: 'translateX(-100%)'
        }}
      />
      
      <Skeleton className="shrink-0 w-4 h-4 rounded relative z-10" />
      <div className="flex-1 space-y-2 relative z-10">
        <Skeleton className="w-3/4 h-3" />
        <Skeleton className="w-1/2 h-2" />
      </div>
      
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}

interface UrlPreviewCardProps {
  url: string
  metadata?: UrlMetadata
  isLoading: boolean
  isError: boolean
}

function UrlPreviewCard({ url, metadata, isLoading, isError }: UrlPreviewCardProps) {
  const getHostname = (url: string) => {
    try {
      return new URL(url).hostname.replace('www.', '')
    } catch {
      return 'Invalid URL'
    }
  }

  const hostname = getHostname(url)

  if (isLoading) {
    return <UrlSkeleton />
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-md border overflow-hidden bg-card hover:bg-accent transition-all duration-200 hover:border-primary/50 hover:shadow-sm cursor-pointer"
    >
      <div className="flex items-center gap-2.5 p-2">
        <div className="shrink-0">
          {metadata?.favicon && !isError ? (
            <img
              src={metadata.favicon}
              alt=""
              className="rounded w-4 h-4"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          ) : (
            <div className="rounded-lg bg-primary/10 flex items-center justify-center shrink-0 w-4 h-4">
              {isError ? (
                <ExternalLink className="text-primary w-3 h-3" />
              ) : (
                <Globe className="text-muted-foreground w-3 h-3" />
              )}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium line-clamp-1 hover:text-primary transition-colors text-xs">
            {metadata?.title || hostname}
          </h3>

          <p className="text-[10px] text-muted-foreground/60 mt-0.5 flex items-center gap-1">
            <span className="truncate">{hostname}</span>
          </p>
        </div>

        <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0 hover:text-primary transition-all" />
      </div>
    </a>
  )
}

export function ChatMessageUrls({ children, className }: ChatMessageUrlsProps) {
  const { urls, uniqueUrls, urlToQueryIndex } = useMemo(() => {
    if (!Array.isArray(children)) return { urls: [], uniqueUrls: [], urlToQueryIndex: {} }
    
    const urls = children
    const uniqueUrls: string[] = []
    const urlToQueryIndex: Record<string, number> = {}
    
    urls.forEach(url => {
      if (!(url in urlToQueryIndex)) {
        urlToQueryIndex[url] = uniqueUrls.length
        uniqueUrls.push(url)
      }
    })
    
    return { urls, uniqueUrls, urlToQueryIndex }
  }, [children])
  
  const [expanded, setExpanded] = useState(false)
  const t = useTranslations('chatUrls')

  const metadataQueries = useUrlsMetadata(uniqueUrls)

  const isCompactMode = urls.length > 3
  const displayUrls = isCompactMode && !expanded ? 3 : urls.length

  if (urls.length === 0) {
    return null
  }

  return (
    <div className={cn('mt-3', className)}>
      <div className="space-y-1.5">
        {urls.slice(0, displayUrls).map((url, index) => {
          const queryIndex = urlToQueryIndex[url]
          const query = metadataQueries[queryIndex]
          
          return (
            <UrlPreviewCard
              key={`${url}-${index}`}
              url={url}
              metadata={query?.data}
              isLoading={query?.isLoading || false}
              isError={query?.isError || false}
            />
          )
        })}
      </div>

      {isCompactMode && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 px-2 py-1 rounded-md hover:bg-accent"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              {t('collapse')}
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              {t('showMore', { count: urls.length - 3 })}
            </>
          )}
        </button>
      )}
    </div>
  )
}