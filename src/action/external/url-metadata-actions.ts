'use server'

import { UrlMetadata } from "@/types/internal/url-metadata"

// Helper function với timeout
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = 10000) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    throw error
  }
}

export async function getUrlMetadata(url: string): Promise<UrlMetadata> {
  console.log('🔍 Fetching metadata for:', url)
  
  try {
    const response = await fetchWithTimeout(
      `https://api.microlink.io/?url=${encodeURIComponent(url)}`,
      {
        next: { revalidate: 3600 }
      },
      10000 // 10s timeout
    )
    
    if (!response.ok) {
      console.error('❌ Microlink API error:', response.status, response.statusText)
      throw new Error(`Failed to fetch metadata: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ Microlink response:', data.status, data.data?.title)
    
    if (data.status === 'success') {
      return {
        url,
        title: data.data.title || new URL(url).hostname,
        description: data.data.description,
        image: data.data.image?.url,
        favicon: data.data.logo?.url,
      }
    }
    
    throw new Error('Invalid response from metadata API')
  } catch (error) {
    console.error('❌ Error fetching metadata:', error)
    
    // Return fallback data thay vì throw
    // Để query không stuck ở loading state
    return {
      url,
      title: extractHostname(url),
      description: undefined,
      image: undefined,
      favicon: undefined,
    }
  }
}

function extractHostname(url: string): string {
  try {
    return new URL(url).hostname.replace('www.', '')
  } catch {
    return 'Invalid URL'
  }
}

export async function getBatchUrlMetadata(urls: string[]): Promise<UrlMetadata[]> {
  const results = await Promise.allSettled(
    urls.map(url => getUrlMetadata(url))
  )
  
  return results.map((result, index) => {
    if (result.status === 'fulfilled') {
      return result.value
    }
    // Return minimal data on error
    return {
      url: urls[index],
      title: extractHostname(urls[index]),
    }
  })
}