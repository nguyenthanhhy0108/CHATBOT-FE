import { getBatchUrlMetadata, getUrlMetadata } from '@/action/external/url-metadata-actions'
import { useQueries, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

export const URL_METADATA_QUERY_KEY = ['url-metadata'] as const

export function useUrlMetadata(url: string | null) {
  return useQuery({
    queryKey: [...URL_METADATA_QUERY_KEY, url],
    queryFn: () => getUrlMetadata(url!),
    enabled: !!url,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
    retry: 1,
    refetchOnWindowFocus: false,
  })
}

export function useUrlsMetadata(urls: string[]) {
  const urlsKey = useMemo(() => urls.join('|'), [urls.join('|')])
  
  const queries = useMemo(
    () =>
      urls.map(url => ({
        queryKey: [...URL_METADATA_QUERY_KEY, url] as const,
        queryFn: () => getUrlMetadata(url),
        staleTime: 60 * 60 * 1000,
        gcTime: 2 * 60 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
      })),
    [urlsKey]
  )

  return useQueries({ queries })
}

export function useBatchUrlMetadata(urls: string[]) {
  const sortedUrlsKey = useMemo(() => urls.slice().sort().join(','), [urls.join(',')])
  
  return useQuery({
    queryKey: [...URL_METADATA_QUERY_KEY, 'batch', sortedUrlsKey],
    queryFn: () => getBatchUrlMetadata(urls),
    enabled: urls.length > 0,
    staleTime: 60 * 60 * 1000,
    gcTime: 2 * 60 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  })
}