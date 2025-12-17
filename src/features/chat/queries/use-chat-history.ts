import { useQuery } from "@tanstack/react-query";
import type { ChatMessage } from "./use-chat";

type SenderType = "USER" | "AI";

type ChatHistoryItem = {
  id: string;
  sessionId: string;
  message: string;
  senderType: SenderType;
};

type ApiResponse<T> = {
  code?: string;
  message?: string;
  data: T;
};

async function fetchChatHistory(sessionId: string): Promise<ChatMessage[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/chat/${sessionId}/messages`,
    {
      method: "GET",
      credentials: "include",
    },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch chat history");
  }

  const apiRes: ApiResponse<ChatHistoryItem[]> = await res.json();

  if (!apiRes || !Array.isArray(apiRes.data)) {
    throw new Error("Invalid chat history response");
  }

  // 映射为前端 ChatMessage 结构
  return apiRes.data.map<ChatMessage>((item) => ({
    role: item.senderType === "USER" ? "user" : "assistant",
    content: item.message,
  }));
}

export function useChatHistory(sessionId: string | null) {
  return useQuery({
    queryKey: ["chat-history", sessionId],
    enabled: !!sessionId,
    queryFn: () => fetchChatHistory(sessionId as string),
  });
}




