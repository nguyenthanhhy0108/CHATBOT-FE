"use server";

import axiosServer from "@/lib/axios-server";
import { ChatSession } from "@/types/external/chat-session";
import { ApiResponse } from "@/types/external/general";
import to from "await-to-js";

export async function getChatSessions(): Promise<ChatSession[]> {
  const [err, res] = await to(
    axiosServer.get<ApiResponse<ChatSession[]>>("/user/chats")
  );

  if (err || !res || res.status !== 200) throw new Error("Failed to fetch chat sessions");

  const result = res.data;

  console.log(res.data)

  if (!result || !Array.isArray(result.data)) throw new Error("Invalid chat sessions response body");

  return result.data;
}

export async function createChatSession(title: string): Promise<ChatSession> {
  const [err, res] = await to(
    axiosServer.post<ApiResponse<ChatSession>>("/user/chats", { title })
  );

  if (err || !res || res.status !== 200) throw new Error("Failed to create chat session");

  const result = res.data;
  if (!result || !result.data) throw new Error("Invalid create chat session response body");

  return result.data;
}
