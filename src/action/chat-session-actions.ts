"use server";

import to from "await-to-js";
import { cookies } from "next/headers";
import axios from "axios";

export type ChatSession = {
  id: string;
  title: string;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
};

type ChatSessionApiResponse = {
  code: string;
  message: string;
  data: ChatSession[];
};

export async function getChatSessions(): Promise<ChatSession[]> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const [err, res] = await to(
    axios.get<ChatSessionApiResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/user/chats`,
      {
        headers: {
          Cookie: cookieHeader,
        },
      },
    ),
  );

  if (err || !res || res.status !== 200) {
    throw new Error("Failed to fetch chat sessions");
  }

  const result = res.data;

  if (!result || !Array.isArray(result.data)) {
    throw new Error("Invalid chat sessions response body");
  }

  return result.data;
}

type ChatSessionSingleApiResponse = {
  code: string;
  message: string;
  data: ChatSession;
};

export async function createChatSession(title: string): Promise<ChatSession> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const [err, res] = await to(
    axios.post<ChatSessionSingleApiResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/user/chats`,
      { title },
      {
        headers: {
          Cookie: cookieHeader,
        },
      },
    ),
  );

  console.log(res);
  console.log(err);

  if (err || !res || res.status !== 200) {
    throw new Error("Failed to create chat session");
  }

  const result = res.data;

  if (!result || !result.data) {
    throw new Error("Invalid create chat session response body");
  }

  return result.data;
}
