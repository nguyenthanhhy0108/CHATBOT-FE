"use server";

import axiosServer from "@/lib/axios-server";
import { ChatHistoryItem, ChatMessage } from "@/types/external/chat";
import { ApiResponse } from "@/types/external/general";

export async function getChatHistory(sessionId: string): Promise<ChatMessage[]> {
  const res = await axiosServer.get<ApiResponse<ChatHistoryItem[]>>(
    `/chat/${sessionId}/messages`,
  );

  if (!res.data || !Array.isArray(res.data.data)) {
    console.error("Invalid response structure:", res.data);
    throw new Error("Invalid chat history response");
  }

  return res.data.data.map<ChatMessage>((item) => ({
    role: item.senderType === "USER" ? "user" : "assistant",
    content: item.message,
    urls: item.urls,
  }));
}