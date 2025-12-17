import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CHAT_SESSIONS_QUERY_KEY } from "./use-chat-sessions";

type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

// 对应后端的 ChatResponse
type ChatApiResponse = {
  sessionId: string;
  sessionTitle: string;
  message: string;
  senderType: "USER" | "AI";
  urls: string[];
};

type ApiResponse<T> = {
  code?: string;
  message?: string;
  data: T;
};

type ChatPayload = {
  sessionId: string | null;
  message: string;
};

async function chatApi(payload: ChatPayload): Promise<ChatApiResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to call chat API");
  }

  const apiRes: ApiResponse<ChatApiResponse> = await res.json();

  if (!apiRes || !apiRes.data) {
    throw new Error("Invalid chat API response");
  }

  return apiRes.data;
}

export function useChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: chatApi,
    onSuccess: () => {
      // 聊天成功后，自动刷新侧边栏的会话列表
      queryClient.invalidateQueries({ queryKey: CHAT_SESSIONS_QUERY_KEY });
    },
  });
}


