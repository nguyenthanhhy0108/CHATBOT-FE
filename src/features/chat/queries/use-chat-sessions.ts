import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createChatSession, getChatSessions } from '@/action/chat-session-actions'

export type ChatSession = {
  id: string
  title: string
  userId: string
  createdAt?: string
  updatedAt?: string
}

export const CHAT_SESSIONS_QUERY_KEY = ['chat-sessions'] as const

export function useChatSessions() {
  return useQuery({
    queryKey: CHAT_SESSIONS_QUERY_KEY,
    queryFn: () => getChatSessions(),
  })
}

export function useCreateChatSession() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (title: string) => createChatSession(title),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CHAT_SESSIONS_QUERY_KEY })
    },
  })
}


