import { sendChatMessage } from "@/action/internal/chat-actions";
import { ChatApiResponse, ChatPayload } from "@/types/external/chat";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CHAT_SESSIONS_QUERY_KEY } from "./use-chat-sessions";

export function useChat() {
  const queryClient = useQueryClient();

  return useMutation<ChatApiResponse, Error, ChatPayload>({
    mutationFn: sendChatMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CHAT_SESSIONS_QUERY_KEY });
    },
  });
}
