import { getChatHistory } from "@/action/internal/chat-history-actions";
import { useQuery } from "@tanstack/react-query";

export const CHAT_HISTORY_QUERY_KEY = ['chat-history'] as const;

export function useChatHistory(sessionId: string | null) {
  return useQuery({
    queryKey: [CHAT_HISTORY_QUERY_KEY, sessionId],
    enabled: !!sessionId,
    queryFn: () => getChatHistory(sessionId as string),
    retry: false,
    throwOnError: true,
  });
}
