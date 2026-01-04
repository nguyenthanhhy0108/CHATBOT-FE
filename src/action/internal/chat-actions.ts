"use server";

import axiosServer from "@/lib/axios-server";
import { ChatApiResponse, ChatPayload } from "@/types/external/chat";
import { ApiResponse } from "@/types/external/general";
import to from "await-to-js";

export async function sendChatMessage(
  payload: ChatPayload
): Promise<ChatApiResponse> {
  const [err, res] = await to(
    axiosServer.post<ApiResponse<ChatApiResponse>>("/chat", payload)
  );

  if (err) {
    console.error("Error sending chat message:", err);
    throw err;
  }

  if (!res || res.status !== 200) {
    throw new Error(`Unexpected status code: ${res?.status}`);
  }

  if (!res.data?.data) {
    throw new Error("Invalid chat API response");
  }

  return res.data.data;
}
